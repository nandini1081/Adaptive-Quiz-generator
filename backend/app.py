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
app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(hours=1)
app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(hours=1)



mongo = PyMongo(app)
jwt = JWTManager(app)
CORS(app, supports_credentials=True)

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
            "Here’s the summary:\n\n"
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

if __name__ == '__main__':
    try:
        mongo.db.command('ping')
        print("MongoDB connection successful!")
        test_response = model.generate_content("Say hello")
        print("Gemini says:", test_response.text)
    except Exception as e:
        print(f"Startup error: {e}")
    app.run(debug=True, port=5000)