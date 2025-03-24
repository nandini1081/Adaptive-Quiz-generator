from flask import Flask, request, jsonify
from flask_pymongo import PyMongo
from flask_jwt_extended import (
    JWTManager,
    create_access_token,
    jwt_required,
    get_jwt_identity
)
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from bson.objectid import ObjectId
from datetime import datetime, timedelta
import bcrypt
from flask_cors import CORS
import google.generativeai as genai
from summarizer import summarize_youtube_video
import json
import os
from dotenv import load_dotenv


app = Flask(__name__)

# Load environment variables from .env
load_dotenv()

app.config["MONGO_URI"] = os.getenv("MONGO_URI")
app.config["JWT_SECRET_KEY"] = os.getenv("SECRET_KEY")
app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(days=7)
app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(hours=1)



mongo = PyMongo(app)
jwt = JWTManager(app)
CORS(app, origins=[os.getenv("CORS_ORIGIN", "*")], supports_credentials=True)

# Gemini API Configuration
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel('gemini-1.5-flash')

# JWT Helper Functions
@jwt.user_identity_loader
def user_identity_lookup(user):
    return str(user["_id"])

@jwt.user_lookup_loader
def user_lookup_callback(_jwt_header, jwt_data):
    identity = jwt_data["sub"]
    return mongo.db.users.find_one({"_id": ObjectId(identity)})

# Auth Routes
@app.route('/test', methods=['GET'])
def test():
    return jsonify({"message": "Hello from Flask backend!", "status": "success"}), 200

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
            'created_at': datetime.utcnow(),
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
            }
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
    
# Gemini Questions Route
@app.route('/generate_questions', methods=['POST'])
def generate_questions():
    try:
        data = request.get_json()
        video_url = data.get('video_url')
        if not video_url:
            return jsonify({"error": "Missing video_url"}), 400

        summary = summarize_youtube_video(video_url)
        print("Summary:", summary)

        prompt = (
            "Based on the following summarized text, generate 10 questions with their solutions. "
            "Return the response as a valid JSON string with a list of dictionaries, each containing "
            "\"question\" and \"solution\" keys. Do not include any extra text outside the JSON. Example:\n\n"
            "[\n"
            "  {{\"question\": \"What is 2+2?\", \"solution\": \"4\"}},\n"
            "  {{\"question\": \"What is the capital of France?\", \"solution\": \"Paris\"}}\n"
            "]\n\n"
            "Here's the summary:\n\n"
            f"{summary}"
        )

        response = model.generate_content(prompt)
        raw_response = response.text.strip()
        cleaned_response = raw_response
        if raw_response.startswith("```json"):
            cleaned_response = raw_response[len("```json"):].strip()
        if cleaned_response.endswith("```"):
            cleaned_response = cleaned_response[:-len("```")].strip()

        questions_and_solutions = json.loads(cleaned_response)
        if isinstance(questions_and_solutions, dict) and "questions" in questions_and_solutions:
            questions = questions_and_solutions["questions"]
        elif isinstance(questions_and_solutions, list):
            questions = questions_and_solutions
        else:
            raise ValueError("Unexpected JSON structure")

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
            "timestamp": datetime.utcnow()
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
    
if __name__ == '__main__':
    try:
        mongo.db.command('ping')
        print("MongoDB connection successful!")
    except Exception as e:
        print(f"MongoDB error: {e}")
    app.run(debug=True, port=5000)

