from flask import Flask, request, jsonify
from flask_pymongo import PyMongo
from flask_jwt_extended import (
    JWTManager,
    create_access_token,
    jwt_required,
    get_jwt_identity
)
from bson.objectid import ObjectId
from datetime import datetime, timedelta, timezone
import bcrypt
import pymongo
from flask_cors import CORS
import google.generativeai as genai
from pymongo.errors import ConnectionFailure    
from summarizer import *
import json
import os
from dotenv import load_dotenv
from functools import lru_cache
import concurrent.futures
import time
import traceback
import redis
from apscheduler.schedulers.background import BackgroundScheduler
from bson.json_util import dumps
import logging
import re
from bson.errors import InvalidId

app = Flask(__name__)

# Load environment variables from .env
load_dotenv()
# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app.config["MONGO_URI"] = os.getenv("MONGO_URI")
app.config["JWT_SECRET_KEY"] = os.getenv("SECRET_KEY")
app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(days=7)

# Redis setup
redis_url = os.getenv("REDIS_URL", "redis://localhost:6379")
redis_client = redis.from_url(redis_url, decode_responses=True)
try:
    redis_client.ping()
    logger.info("Redis connection successful")
except redis.exceptions.ConnectionError as e:
    logger.error(f"Failed to connect to Redis: {e}")
    redis_client = None

mongo = PyMongo(app)
jwt = JWTManager(app)
allowed_origins = [
    "http://localhost:5173",  # Local dev
    os.getenv("FRONTEND_URL", "https://quizup-frontend.vercel.app")  # Production frontend
]
CORS(app, resources={r"/*": {"origins": allowed_origins}})

# Gemini API Configuration
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel('gemini-1.5-flash')

# APS Scheduler setup
import os

if os.getenv("VERCEL") == "1":
    # Disable scheduler in Vercel serverless environment
    scheduler = None
else:
    scheduler = BackgroundScheduler()
    scheduler.start()

    def schedule_weekly_contest():
        logger.info("Scheduling weekly contest: Generating questions...")
        questions = generate_contest_questions_route(num_questions=10)
        logger.info(f"questions = {questions}")
        if not questions:
            logger.error("Failed to generate contest questions.")
            return
        contest_data = {
            "start_time": datetime.now(timezone.utc) + timedelta(days=1),
            "end_time": datetime.now(timezone.utc) + timedelta(days=1, hours=3),
            "questions": questions,
            "created_at": datetime.now(timezone.utc),
            "participants": [],
            "leaderboard": []
        }
        mongo.db.contests.insert_one(contest_data)
        logger.info("Weekly contest scheduled and questions stored.")

    scheduler.add_job(schedule_weekly_contest, 'cron', day_of_week='mon', hour=0, minute=0)

    # Modified fetch_live_updates to only run during active contest
    def fetch_live_updates():
        try:
            now = datetime.now(timezone.utc)
            active_contest = mongo.db.contests.find_one({
                "start_time": {"$lte": now},
                "end_time": {"$gte": now}
            })
            if active_contest:
                logger.info(f"Active contest found: {active_contest['_id']}. Fetching live updates from Redis...")
                # Add logic to process or cache live updates if needed
                # For example, you could sync Redis leaderboard to MongoDB or log participant activity
            else:
                logger.info("No active contest found. Skipping live updates.")
        except Exception as e:
            logger.error(f"Error in fetch_live_updates: {e}")

    # Schedule fetch_live_updates every 5 minutes
    scheduler.add_job(fetch_live_updates, 'interval', minutes=5)

@jwt.user_identity_loader
def user_identity_lookup(user):
    return str(user["_id"])

@jwt.user_lookup_loader
def user_lookup_callback(_jwt_header, jwt_data):
    identity = jwt_data["sub"]
    return mongo.db.users.find_one({"_id": ObjectId(identity)})

@app.route('/test', methods=['GET'])
def test():
    return jsonify({"message": "Hello from Flask backend!", "status": "success"}), 200

@app.route('/api/current_contest', methods=['GET'])
def get_current_contest():
    try:
        now = datetime.now(timezone.utc)
        active_contest = mongo.db.contests.find_one({
            "start_time": {"$lte": now},
            "end_time": {"$gte": now}
        })
        next_contest = mongo.db.contests.find_one(
            {"start_time": {"$gt": now}},
            sort=[("start_time", 1)]
        )
        response = {
            "active": False,
            "next_contest": None
        }
        if active_contest:
            response["active"] = True
            response["active_contest"] = {
                "_id": str(active_contest["_id"]),
                "start_time": active_contest["start_time"].isoformat(),
                "end_time": active_contest["end_time"].isoformat(),
                "questions": active_contest["questions"]
            }
        if next_contest:
            response["next_contest"] = {
                "_id": str(next_contest["_id"]),
                "start_time": next_contest["start_time"].isoformat(),
                "end_time": next_contest["end_time"].isoformat()
            }
            response["next_contest_start"] = next_contest["start_time"].isoformat()
        if not active_contest and not next_contest:
            return jsonify({
                "active": False,
                "message": "No contests scheduled"
            }), 200
        return jsonify(response), 200
    except Exception as e:
        logger.error(f"Error in get_current_contest: {e}")
        return jsonify({"error": "Internal server error"}), 500

@app.route('/api/leaderboard', methods=['GET'])
def get_leaderboard():
    try:
        if redis_client is None:
            logger.warning("Redis unavailable, returning empty leaderboard")
            return jsonify({"leaderboard": []}), 200
        contest_id = request.args.get('contest_id')
        leaderboard_key = f"contest_leaderboard:{contest_id}" if contest_id else "contest_leaderboard"
        leaderboard_data = redis_client.zrevrange(leaderboard_key, 0, -1, withscores=True)
        leaderboard = [{"username": user, "score": int(score)} for user, score in leaderboard_data]
        logger.info(f"Leaderboard for {leaderboard_key}: {leaderboard}")
        return jsonify({"leaderboard": leaderboard}), 200
    except redis.exceptions.ConnectionError as e:
        logger.error(f"Redis connection error: {e}")
        return jsonify({"leaderboard": []}), 200
    except Exception as e:
        logger.error(f"Error fetching leaderboard: {e}")
        return jsonify({"leaderboard": []}), 200

@app.route('/api/submit_answer', methods=['POST'])
def submit_answer():
    try:
        if redis_client is None:
            logger.error("Redis unavailable, cannot process submission")
            return jsonify({"error": "Leaderboard unavailable"}), 503

        data = request.get_json()
        username = data.get("username")
        question_id = data.get("question_id")
        selected_option = data.get("selected_option")
        contest_id = data.get("contest_id")

        if not all([username, question_id, selected_option, contest_id]):
            logger.error("Missing required fields in submission")
            return jsonify({"error": "Missing required fields"}), 400

        contest = mongo.db.contests.find_one({"_id": ObjectId(contest_id)})
        if not contest:
            logger.error(f"Contest {contest_id} not found")
            return jsonify({"error": "Contest not found"}), 404

        question = next((q for q in contest["questions"] if q.get("id") == question_id or q.get("question_text") == question_id), None)
        if not question:
            logger.error(f"Question {question_id} not found in contest {contest_id}")
            return jsonify({"error": "Question not found in contest"}), 404

        correct_answer = question.get("correct_answer")
        is_correct = selected_option == correct_answer
        score_increment = 10 if is_correct else 0

        leaderboard_key = f"contest_leaderboard:{contest_id}"
        if is_correct:
            redis_client.zincrby(leaderboard_key, score_increment, username)
            logger.info(f"Updated score for {username} in {leaderboard_key}: +{score_increment}")

        user_answers_key = f"user_answers:{contest_id}:{username}"
        redis_client.hset(user_answers_key, question_id, selected_option)
        logger.info(f"Stored answer for {username} in {user_answers_key}: {question_id} -> {selected_option}")

        if username not in contest.get("participants", []):
            mongo.db.contests.update_one(
                {"_id": ObjectId(contest_id)},
                {"$addToSet": {"participants": username}}
            )

        return jsonify({
            "correct": is_correct,
            "score_increment": score_increment
        }), 200
    except redis.exceptions.ConnectionError as e:
        logger.error(f"Redis connection error during submission: {e}")
        return jsonify({"error": "Leaderboard unavailable"}), 503
    except Exception as e:
        logger.error(f"Error in submit_answer: {e}")
        return jsonify({"error": "Server error"}), 500

@app.route('/api/user_answers', methods=['GET'])
def get_user_answers():
    try:
        contest_id = request.args.get('contest_id')
        username = request.args.get('username')
        
        if not contest_id or not username:
            return jsonify({"error": "Missing contest_id or username"}), 400
            
        # Get user answers from Redis
        user_answers_key = f"user_answers:{contest_id}:{username}"
        
        if redis_client is None:
            logger.error("Redis unavailable, cannot retrieve user answers")
            return jsonify({"error": "Service unavailable"}), 503
            
        # Get all answers the user has submitted for this contest
        answered_questions = redis_client.hgetall(user_answers_key)
        
        # Convert to list of question IDs
        answered_question_ids = list(answered_questions.keys())
        
        # Get user's current score from leaderboard
        leaderboard_key = f"contest_leaderboard:{contest_id}"
        user_score = redis_client.zscore(leaderboard_key, username)
        
        # Get the contest to get all question details
        contest = mongo.db.contests.find_one({"_id": ObjectId(contest_id)})
        
        if not contest:
            return jsonify({"error": "Contest not found"}), 404
            
        total_questions = len(contest["questions"])
        
        return jsonify({
            "username": username,
            "contest_id": contest_id,
            "answered_questions": answered_question_ids,
            "total_questions": total_questions,
            "score": int(user_score) if user_score is not None else 0
        }), 200
        
    except redis.exceptions.ConnectionError as e:
        logger.error(f"Redis connection error: {e}")
        return jsonify({"error": "Service unavailable"}), 503
    except Exception as e:
        logger.error(f"Error getting user answers: {e}")
        return jsonify({"error": "Server error"}), 500
    
# Route to get past quizzes for user
@app.route('/api/past_quizzes', methods=['GET'])
@jwt_required()
def get_past_quizzes():
    try:
        current_user_id = get_jwt_identity()
        quizzes = list(mongo.db.quizzes.find({"user_id": current_user_id}).sort("contest_date", -1))
        # Convert ObjectId and datetime to string for JSON serialization
        for quiz in quizzes:
            quiz["_id"] = str(quiz["_id"])
            quiz["contest_date"] = quiz["contest_date"].isoformat() if "contest_date" in quiz else None
        return jsonify({"quizzes": quizzes}), 200
    except Exception as e:
        print(f"Error in get_past_quizzes: {e}")
        return jsonify({"error": "Server error"}), 500

@app.route('/register', methods=['POST'])
def register():
    try:
        data = request.get_json()
        print('Register request data:', data)
        
        if not data or 'username' not in data or 'password' not in data or 'email' not in data:
            return jsonify({"error": "Missing fields"}), 400
        
        users = mongo.db.users
        if users.find_one({'username': data['username']}):
            return jsonify({"error": "Username exists"}), 409
        if users.find_one({'email': data['email']}):
            return jsonify({"error": "Email exists"}), 409
        
        hashed_pw = bcrypt.hashpw(data['password'].encode('utf-8'), bcrypt.gensalt())
        
        user_data = {
            'username': data['username'],
            'password': hashed_pw,
            'email': data['email'],
            'created_at': datetime.now(timezone.utc),
            'algebra_r': 100,    # Added initial rating fields
            'geometry_r': 100,
            'calculus_r': 100,
            'global_r': 100,
            'quizzes_taken': {
                'algebra': 0,
                'geometry': 0,
                'calculus': 0,
                'contests': 0
            },
            'questions_solved': {
                'algebra': 0,
                'geometry': 0,
                'calculus': 0
            },
            'rating_history': {
                'algebra': [100],
                'geometry': [100],
                'calculus': [100],
                'global': [100]
            },

        }
        
        user_id = users.insert_one(user_data).inserted_id
        
        access_token = create_access_token(identity=user_data)
        return jsonify({"user_id": str(user_id), "access_token": access_token}), 201
    except Exception as e:
        print(f"Error in /register: {str(e)}")
        return jsonify({"error": f"Server error: {str(e)}"}), 500

@app.route('/login', methods=['POST'])
def login():
    try:
        data = request.get_json()
        print('Login request data:', data)
        
        if not data or 'email' not in data or 'password' not in data:
            print("Missing fields in login request")
            return jsonify({"error": "Missing email or password"}), 400
        
        user = mongo.db.users.find_one({'email': data['email']})
        print('Found user:', user)
        if not user:
            print(f"User {data['email']} not found")
            return jsonify({"error": "Invalid email or password"}), 401
        
        password_match = bcrypt.checkpw(data['password'].encode('utf-8'), user['password'])
        print('Password match:', password_match)
        if password_match:
            access_token = create_access_token(identity=user)
            print('Generated token:', access_token)
            return jsonify({"access_token": access_token}), 200
        else:
            print(f"Password mismatch for {data['email']}")
            return jsonify({"error": "Invalid email or password"}), 401
    except Exception as e:
        print(f"Error in /login: {str(e)}")
        return jsonify({"error": f"Server error: {str(e)}"}), 500

@app.route('/profile', methods=['GET'])
@jwt_required()
def profile():
    try:
        current_user_id = get_jwt_identity()
        user = mongo.db.users.find_one({"_id": ObjectId(current_user_id)})
        if not user:
            return jsonify({"error": "User not found"}), 404
        
        return jsonify({
            "username": user['username'],
            "email": user['email'],
            "created_at": user['created_at'].isoformat(),
            "algebra_r": user.get('algebra_r', 100),
            "geometry_r": user.get('geometry_r', 100),
            "calculus_r": user.get('calculus_r', 100),
            "global_r": user.get('global_r', 100),
            "quizzes_taken": user.get('quizzes_taken', {
                'algebra': 0,
                'geometry': 0,
                'calculus': 0,
                'contests': 0
            }),
            "questions_solved": user.get('questions_solved', {
                'algebra': 0,
                'geometry': 0,
                'calculus': 0
            }),
            "rating_history": user.get('rating_history', {
                'algebra': [100],
                'geometry': [100],
                'calculus': [100],
                'global': [100]
            })
        }), 200
    except Exception as e:
        print(f"Error in /profile: {str(e)}")
        return jsonify({"error": f"Server error: {str(e)}"}), 500
    
app.config['PROCESSING_TIMEOUT'] = 10
@app.route('/api/generate_questions', methods=['POST'])
def generate_questions():
    try:
        data = request.get_json()
        video_url = data.get('video_url')
        num_questions = data.get('num_questions', 5)
        
        if not video_url:
            return jsonify({"error": "Missing video_url"}), 400

        prompt = (
            f"Based on the content from this YouTube video: {video_url}, generate {num_questions} multiple-choice quiz questions. "
            "For each question, provide 4 options (A, B, C, D) with ONE correct answer. "
            "Format the response as a JSON array with each object having: "
            "\"question\" (the question text), "
            "\"options\" (an object with keys A, B, C, D and their text values), and "
            "\"correct_answer\" (the key of the correct option, such as 'A'). "
            "Example format: [{\"question\": \"What is 2+2?\", \"options\": {\"A\": \"3\", \"B\": \"4\", \"C\": \"5\", \"D\": \"6\"}, \"correct_answer\": \"B\"}]"
        )

        response = model.generate_content(prompt)
        raw_response = response.text.strip()
        cleaned_response = raw_response
        if raw_response.startswith("```json"):
            cleaned_response = raw_response[len("```json"):].strip()
        if cleaned_response.endswith("```"):
            cleaned_response = cleaned_response[:-len("```")].strip()

        questions = json.loads(cleaned_response)
        if isinstance(questions, dict) and "questions" in questions:
            questions = questions["questions"]
        
        return jsonify({"questions": questions}), 200
    except Exception as e:
        print(f"Error in /generate_questions: {str(e)}")
        return jsonify({"error": f"Server error: {str(e)}"}), 500

@app.route('/api/update_rating', methods=['POST'])
@jwt_required()
def update_rating():
    try:
        current_user_id = get_jwt_identity()
        user = mongo.db.users.find_one({"_id": ObjectId(current_user_id)})
        if not user:
            return jsonify({"error": "User not found"}), 404
        
        data = request.get_json()
        
        if not data or 'subject' not in data or 'rating' not in data:
            return jsonify({"error": "Missing subject or rating"}), 400
        
        subject = data['subject']  # 'algebra', 'geometry', or 'calculus'
        new_rating = int(data['rating'])
        correct_count = int(data.get('correctCount', 0))
        total_questions = int(data.get('totalQuestions', 10))
        
        # Validate subject
        if subject not in ['algebra', 'geometry', 'calculus']:
            return jsonify({"error": "Invalid subject"}), 400
        
        # Get the subject-specific rating field name
        rating_field = f"{subject}_r"
        
        # Update rating history
        rating_history_field = f"rating_history.{subject}"
        rating_history = user.get('rating_history', {}).get(subject, [100])
        rating_history.append(new_rating)
        
        # Update questions solved count
        questions_solved_field = f"questions_solved.{subject}"
        questions_solved = user.get('questions_solved', {}).get(subject, 0) + correct_count
        
        # Update quizzes taken count
        quizzes_taken_field = f"quizzes_taken.{subject}"
        quizzes_taken = user.get('quizzes_taken', {}).get(subject, 0) + 1
        
        # Calculate global rating as average of all subject ratings
        current_algebra_r = new_rating if subject == 'algebra' else user.get('algebra_r', 100)
        current_geometry_r = new_rating if subject == 'geometry' else user.get('geometry_r', 100)
        current_calculus_r = new_rating if subject == 'calculus' else user.get('calculus_r', 100)
        
        global_rating = (current_algebra_r + current_geometry_r + current_calculus_r) // 3
        
        # Update global rating history
        global_history = user.get('rating_history', {}).get('global', [100])
        global_history.append(global_rating)
        
        # Update the user document
        update_result = mongo.db.users.update_one(
            {"_id": ObjectId(current_user_id)},
            {"$set": {
                rating_field: new_rating,
                rating_history_field: rating_history,
                questions_solved_field: questions_solved,
                quizzes_taken_field: quizzes_taken,
                "global_r": global_rating,
                "rating_history.global": global_history
            }}
        )
        
        if update_result.modified_count == 0:
            return jsonify({"error": "Failed to update rating"}), 500
        
        return jsonify({
            "success": True, 
            "new_rating": new_rating,
            "global_rating": global_rating
        }), 200
        
    except Exception as e:
        print(f"Error in /api/update_rating: {str(e)}")
        return jsonify({"error": f"Server error: {str(e)}"}), 500
    

@app.route('/profile', methods=['PUT'])
@jwt_required()
def update_profile():
    try:
        current_user_id = get_jwt_identity()
        user = mongo.db.users.find_one({"_id": ObjectId(current_user_id)})
        if not user:
            return jsonify({"error": "User not found"}), 404

        data = request.get_json()
        if not data or 'username' not in data or 'email' not in data:
            return jsonify({"error": "Missing username or email"}), 400

        # Update fields
        update_data = {
            "username": data['username'],
            "email": data['email']
        }
        if 'profilePhoto' in data and data['profilePhoto']:
            update_data['profilePhoto'] = data['profilePhoto']

        result = mongo.db.users.update_one(
            {"_id": ObjectId(current_user_id)},
            {"$set": update_data}
        )

        if result.modified_count == 0:
            return jsonify({"error": "No changes made or user not found"}), 400

        updated_user = mongo.db.users.find_one({"_id": ObjectId(current_user_id)})
        return jsonify({
            "username": updated_user['username'],
            "email": updated_user['email'],
            "profilePhoto": updated_user.get('profilePhoto', None)
        }), 200
    except Exception as e:
        print(f"Error in /profile PUT: {str(e)}")
        return jsonify({"error": f"Server error: {str(e)}"}), 500
    
# Add this new route to your app.py file
@app.route('/api/submit_feedback', methods=['POST'])
@jwt_required()
def submit_feedback():
    try:
        # Print debugging information
        print("Received feedback submission request")
        
        current_user_id = get_jwt_identity()
        print(f"JWT identity: {current_user_id}")
        
        user = mongo.db.users.find_one({"_id": ObjectId(current_user_id)})
        if not user:
            print(f"User not found with ID: {current_user_id}")
            return jsonify({"error": "User not found"}), 404
        
        print(f"Found user: {user['username']}")
        
        data = request.get_json()
        print(f"Request data: {data}")
        
        if not data or 'question_id' not in data or 'message' not in data:
            return jsonify({"error": "Missing question_id or message"}), 400
        
        feedback_data = {
            "user_id": current_user_id,
            "username": user['username'],
            "question_id": data['question_id'],
            "message": data['message'],
            "timestamp": datetime.now(timezone.utc)
        }
        
        # Insert feedback into the database
        result = mongo.db.feedback.insert_one(feedback_data)
        print(f"Inserted feedback with ID: {result.inserted_id}")
        
        return jsonify({
            "success": True,
            "feedback_id": str(result.inserted_id)
        }), 201
        
    except Exception as e:
        print(f"Error in /api/submit_feedback: {str(e)}")
        return jsonify({"error": f"Server error: {str(e)}"}), 500
    
# Add this test endpoint to verify JWT authentication
@app.route('/api/test_auth', methods=['GET'])
@jwt_required()
def test_auth():
    try:
        current_user_id = get_jwt_identity()
        user = mongo.db.users.find_one({"_id": ObjectId(current_user_id)})
        
        if not user:
            return jsonify({"error": "User not found"}), 404
            
        return jsonify({
            "message": "Authentication successful",
            "user_id": current_user_id,
            "username": user['username']
        }), 200
        
    except Exception as e:
        print(f"Error in /api/test_auth: {str(e)}")
        return jsonify({"error": f"Server error: {str(e)}"}), 500
    
# Add this new endpoint for token refresh
@app.route('/refresh', methods=['POST'])
@jwt_required()
def refresh():
    try:
        current_user_id = get_jwt_identity()
        user = mongo.db.users.find_one({"_id": ObjectId(current_user_id)})
        
        if not user:
            return jsonify({"error": "User not found"}), 404
            
        # Create a new token with a fresh expiration time
        access_token = create_access_token(identity=user)
        
        return jsonify({"access_token": access_token}), 200
        
    except Exception as e:
        print(f"Error in /refresh: {str(e)}")
        return jsonify({"error": f"Server error: {str(e)}"}), 500
    
# Add this new endpoint to update user stats
@app.route('/api/update_user_stats', methods=['POST'])
@jwt_required()
def update_user_stats():
    try:
        # Get current user from JWT token
        current_user_id = get_jwt_identity()
        print(f"Updating stats for user ID: {current_user_id}")
        
        user = mongo.db.users.find_one({"_id": ObjectId(current_user_id)})
        if not user:
            print(f"User not found with ID: {current_user_id}")
            return jsonify({"error": "User not found"}), 404
            
        print(f"Found user: {user.get('username', 'unknown')}")
        
        # Get data from request
        data = request.get_json()
        print(f"Received data: {data}")
        
        if not data:
            return jsonify({"error": "No data provided"}), 400
            
        subject = data.get('subject')
        new_rating = data.get('newRating')
        questions_attempted = data.get('questionsAttempted', 0)
        questions_solved = data.get('questionsSolved', 0)
        
        print(f"Subject: {subject}, New Rating: {new_rating}")
        
        if not subject or new_rating is None:
            return jsonify({"error": "Missing required fields"}), 400
        
        # Handle both new and legacy data structures
        # For legacy structure (algebra_r, geometry_r, etc.)
        subject_field = f"{subject}_r"
        
        # Update the subject rating in the legacy format
        update_data = {subject_field: new_rating}
        
        # Update questions solved count
        questions_solved_field = f"questions_solved.{subject}"
        current_solved = user.get('questions_solved', {}).get(subject, 0)
        update_data[questions_solved_field] = current_solved + questions_solved
        
        # Update quizzes taken count
        quizzes_taken_field = f"quizzes_taken.{subject}"
        current_quizzes = user.get('quizzes_taken', {}).get(subject, 0)
        update_data[quizzes_taken_field] = current_quizzes + 1
        
        # Update rating history
        rating_history_field = f"rating_history.{subject}"
        current_history = user.get('rating_history', {}).get(subject, [100])
        current_history.append(new_rating)
        update_data[rating_history_field] = current_history
        
        # Calculate global rating as average of all subject ratings
        current_algebra_r = new_rating if subject == 'algebra' else user.get('algebra_r', 100)
        current_geometry_r = new_rating if subject == 'geometry' else user.get('geometry_r', 100)
        current_calculus_r = new_rating if subject == 'calculus' else user.get('calculus_r', 100)
        
        global_rating = (current_algebra_r + current_geometry_r + current_calculus_r) // 3
        update_data["global_r"] = global_rating
        
        # Update global rating history
        global_history = user.get('rating_history', {}).get('global', [100])
        global_history.append(global_rating)
        update_data["rating_history.global"] = global_history
        
        print(f"Updating user with data: {update_data}")
        
        # Update the user document
        result = mongo.db.users.update_one(
            {"_id": ObjectId(current_user_id)},
            {"$set": update_data}
        )
        
        if result.modified_count == 0:
            print("Warning: No document was modified")
        
        return jsonify({
            "success": True,
            "message": "User stats updated successfully",
            "new_rating": new_rating,
            "global_rating": global_rating
        }), 200
        
    except Exception as e:
        print(f"Error in /api/update_user_stats: {str(e)}")
        return jsonify({"error": f"Server error: {str(e)}"}), 500

@app.route('/api/generate_contest_questions', methods=['GET'])
def generate_contest_questions_route():
    try:
        questions = generate_contest_questions(num_questions=10)
        if not questions:
            return jsonify({"error": "Failed to generate questions"}), 500
        return jsonify({"questions": questions}), 200
    except Exception as e:
        print(f"Error generating contest questions: {e}")
        return jsonify({"error": "Server error generating questions"}), 500
    
# Threshold below which a topic is considered weak
WEAKNESS_THRESHOLD = 80

# Static study materials links for topics
STUDY_MATERIALS_LINKS = {
    "algebra": [
        "https://www.khanacademy.org/math/algebra",
        "https://www.mathsisfun.com/algebra/index.html"
    ],
    "geometry": [
        "https://www.khanacademy.org/math/geometry",
        "https://www.mathsisfun.com/geometry/index.html"
    ],
    "calculus": [
        "https://www.khanacademy.org/math/calculus-1",
        "https://tutorial.math.lamar.edu/Classes/CalcI/CalcI.aspx"
    ]
}

def determine_weak_topics(user):
    weak_topics = []
    for topic in ["algebra", "geometry", "calculus"]:
        performance_key = f"{topic}_r"
        if performance_key in user and user[performance_key] < WEAKNESS_THRESHOLD:
            weak_topics.append(topic)
    return weak_topics

@app.route("/api/study-material/<username>", methods=["GET"])
def get_study_materials(username):
    user = mongo.db.users.find_one({"username": username})
    if not user:
        return jsonify({"error": "User not found"}), 404

    weak_topics = determine_weak_topics(user)

    # Gather study materials links for weak topics
    study_materials = []
    for topic in weak_topics:
        links = STUDY_MATERIALS_LINKS.get(topic, [])
        for link in links:
            study_materials.append({"topic": topic, "link": link})

    # Update user document with weak topics and study materials
    mongo.db.users.update_one(
        {"_id": user["_id"]},
        {"$set": {"weak_topics": weak_topics, "study_materials": study_materials}}
    )

    return jsonify({
        "username": username,
        "weak_topics": weak_topics,
        "study_materials": study_materials
    })

# Discussion forum routes

@app.route('/api/discussion_threads', methods=['GET'])
def get_discussion_threads():
    try:
        search_query = request.args.get('search', '').strip()
        query = {}
        if search_query:
            regex = re.compile(re.escape(search_query), re.IGNORECASE)
            query = {
                "$or": [
                    {"title": regex},
                    {"messages.content": regex}
                ]
            }
        threads = list(mongo.db.discussion_threads.find(query).sort("created_at", -1))
        for thread in threads:
            thread["_id"] = str(thread["_id"])
            for msg in thread.get("messages", []):
                msg["timestamp"] = msg["timestamp"].isoformat() if "timestamp" in msg else None
        return jsonify({"threads": threads}), 200
    except Exception as e:
        logger.error(f"Error fetching discussion threads: {e}")
        return jsonify({"error": "Server error fetching threads"}), 500

@app.route('/api/discussion_threads', methods=['POST'])
@jwt_required()
def create_discussion_thread():
    try:
        # Validate JWT
        current_user_id = get_jwt_identity()
        logger.info(f"JWT Identity: {current_user_id}")

        # Validate ObjectId
        try:
            user = mongo.db.users.find_one({"_id": ObjectId(current_user_id)})
        except InvalidId:
            logger.error(f"Invalid ObjectId: {current_user_id}")
            return jsonify({"error": "Invalid user ID format"}), 400

        if not user or "username" not in user:
            logger.error(f"User not found or missing username for ID: {current_user_id}")
            return jsonify({"error": "User not found or invalid"}), 404

        # Validate payload
        data = request.get_json(silent=True)
        if not data:
            logger.error("No JSON data provided")
            return jsonify({"error": "Invalid request body"}), 400

        title = data.get("title", "").strip()
        content = data.get("content", "").strip()
        if not title or not content:
            logger.error("Missing title or content")
            return jsonify({"error": "Missing title or content"}), 400

        # Check if thread with same title already exists
        existing_thread = mongo.db.discussion_threads.find_one({"title": title})
        if existing_thread:
            logger.error(f"Thread with title '{title}' already exists")
            return jsonify({"error": "A thread with this title already exists"}), 409

        # Test MongoDB connection
        mongo.db.command('ping')
        logger.info("MongoDB ping successful")

        # Create thread
        thread = {
            "title": title,
            "created_at": datetime.now(timezone.utc),
            "messages": [
                {
                    "username": user["username"],
                    "content": content,
                    "timestamp": datetime.now(timezone.utc),
                    "tagged_message_id": None
                }
            ]
        }
        result = mongo.db.discussion_threads.insert_one(thread)
        logger.info(f"Inserted thread with ID: {result.inserted_id}")
        thread["_id"] = str(result.inserted_id)

        # Format timestamp
        for msg in thread.get("messages", []):
            msg["timestamp"] = msg["timestamp"].isoformat()

        logger.info(f"Thread created: {thread['_id']}")
        return jsonify(thread), 201

    except ConnectionError as e:
        logger.error(f"MongoDB connection error: {str(e)}", exc_info=True)
        return jsonify({"error": "Database connection error"}), 503
    except jwt.exceptions.InvalidTokenError as e:
        logger.error(f"Invalid JWT token: {str(e)}")
        return jsonify({"error": "Invalid or expired token"}), 401
    except Exception as e:
        logger.error(f"Error creating discussion thread: {str(e)}", exc_info=True)
        return jsonify({"error": "Server error creating thread"}), 500

@app.route('/api/discussion_threads/<thread_id>/messages', methods=['POST'])
@jwt_required()
def add_message_to_thread(thread_id):
    try:
        # Validate MongoDB connection
        mongo.db.command('ping')
        current_user_id = get_jwt_identity()
        logger.info(f"JWT Identity: {current_user_id}")

        # Validate ObjectId
        try:
            user = mongo.db.users.find_one({"_id": ObjectId(current_user_id)})
        except InvalidId:
            logger.error(f"Invalid ObjectId: {current_user_id}")
            return jsonify({"error": "Invalid user ID format"}), 400

        if not user or "username" not in user:
            logger.error(f"User not found or missing username for ID: {current_user_id}")
            return jsonify({"error": "User not found or invalid"}), 404

        # Validate JSON request body
        data = request.get_json(silent=True)
        if not data:
            logger.error("No JSON data provided in request")
            return jsonify({"error": "Invalid request body"}), 400

        content = data.get("content", "").strip()
        tagged_message_id = data.get("tagged_message_id", None)

        if not content:
            logger.error("Missing content")
            return jsonify({"error": "Missing content"}), 400

        # Validate tagged_message_id
        if tagged_message_id:
            try:
                thread = mongo.db.discussion_threads.find_one(
                    {"_id": ObjectId(thread_id), "messages._id": ObjectId(tagged_message_id)}
                )
                if not thread:
                    logger.error(f"Invalid tagged_message_id: {tagged_message_id} for thread {thread_id}")
                    return jsonify({"error": "Tagged message not found in thread"}), 400
            except Exception as e:
                logger.error(f"Invalid tagged_message_id format: {tagged_message_id}, error: {str(e)}")
                return jsonify({"error": "Invalid tagged message ID"}), 400

        # Create message
        message = {
            "_id": ObjectId(),
            "username": user["username"],
            "content": content,
            "timestamp": datetime.now(timezone.utc),
            "tagged_message_id": tagged_message_id
        }

        # Update thread with new message
        logger.info(f"Adding message to thread {thread_id} by {user["username"]}")
        result = mongo.db.discussion_threads.update_one(
            {"_id": ObjectId(thread_id)},
            {"$push": {"messages": message}}
        )

        if result.matched_count == 0:
            logger.error(f"Thread not found: {thread_id}")
            return jsonify({"error": "Thread not found"}), 404

        message["_id"] = str(message["_id"])
        logger.info(f"Message added to thread {thread_id}")
        return jsonify({"message": message}), 201

    except pymongo.errors.ConnectionFailure as e:
        logger.error(f"MongoDB connection error: {str(e)}", exc_info=True)
        return jsonify({"error": "Database connection error"}), 503
    except Exception as e:
        logger.error(f"Error adding message to thread: {str(e)}", exc_info=True)
        return jsonify({"error": f"Server error adding message: {str(e)}"}), 500


@app.route('/api/save_wrong_questions', methods=['POST'])
@jwt_required()
def save_wrong_questions():
    try:
        current_user_id = get_jwt_identity()
        user = mongo.db.users.find_one({"_id": ObjectId(current_user_id)})
        if not user:
            return jsonify({"error": "User not found"}), 404

        data = request.get_json()
        new_wrong_questions = data.get('wrongQuestions', [])

        # Get existing wrong questions
        existing_wrong_questions = user.get('wrong_questions', {}).get('algebra', [])

        # Merge new wrong questions, avoiding duplicates by ID
        wrong_question_ids = {q['id'] for q in existing_wrong_questions}
        for question in new_wrong_questions:
            if question['id'] not in wrong_question_ids:
                existing_wrong_questions.append(question)

        # Update user document
        mongo.db.users.update_one(
            {"_id": ObjectId(current_user_id)},
            {"$set": {
                "wrong_questions.algebra": existing_wrong_questions
            }}
        )

        return jsonify({"success": True}), 200

    except Exception as e:
        print(f"Error in /api/save_wrong_questions: {str(e)}")
        return jsonify({"error": f"Server error: {str(e)}"}), 500

@app.route('/api/get_wrong_questions', methods=['GET'])
@jwt_required()
def get_wrong_questions():
    try:
        current_user_id = get_jwt_identity()
        user = mongo.db.users.find_one({"_id": ObjectId(current_user_id)})
        if not user:
            return jsonify({"error": "User not found"}), 404

        wrong_questions = user.get('wrong_questions', {}).get('algebra', [])
        return jsonify({"wrongQuestions": wrong_questions}), 200

    except Exception as e:
        print(f"Error in /api/get_wrong_questions: {str(e)}")
        return jsonify({"error": f"Server error: {str(e)}"}), 500

@app.route('/api/update_wrong_questions', methods=['POST'])
@jwt_required()
def update_wrong_questions():
    try:
        current_user_id = get_jwt_identity()
        user = mongo.db.users.find_one({"_id": ObjectId(current_user_id)})
        if not user:
            return jsonify({"error": "User not found"}), 404

        data = request.get_json()
        updated_wrong_questions = data.get('wrongQuestions', [])

        # Update user document with the new wrong questions list
        mongo.db.users.update_one(
            {"_id": ObjectId(current_user_id)},
            {"$set": {
                "wrong_questions.algebra": updated_wrong_questions
            }}
        )

        return jsonify({"success": True, "wrongQuestions": updated_wrong_questions}), 200

    except Exception as e:
        print(f"Error in /api/update_wrong_questions: {str(e)}")
        return jsonify({"error": f"Server error: {str(e)}"}), 500
    

if __name__ == '__main__':
    # schedule_weekly_contest()
    try:
        mongo.db.command('ping')
        print("MongoDB connection successful!")
    except Exception as e:
        print(f"MongoDB error: {e}")
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)))