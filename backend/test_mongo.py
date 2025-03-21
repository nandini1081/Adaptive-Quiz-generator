from pymongo import MongoClient
import datetime

uri = "mongodb+srv://nandini4715:rpb9i4WPJTYYEaOq@cluster1.0ftfa.mongodb.net/quizuserdata?retryWrites=true&w=majority&tls=true&authMechanism=SCRAM-SHA-256"
try:
    client = MongoClient(uri)
    db = client.quizuserdata  # Explicitly access the database
    client.admin.command('ping')
    print("Connected successfully!")
    
    # Test retrieving a user
    users = db.users.find_one()
    print("Sample user:", users)
    
    # Test adding feedback to the database
    feedback_data = {
        "username": "test_user",
        "question_id": "test123",
        "message": "This is a test feedback message",
        "timestamp": datetime.datetime.utcnow()
    }
    
    # Create feedback collection if it doesn't exist
    if "feedback" not in db.list_collection_names():
        db.create_collection("feedback")
        print("Created feedback collection")
    
    # Insert test feedback
    result = db.feedback.insert_one(feedback_data)
    print(f"Inserted feedback with ID: {result.inserted_id}")
    
    # Retrieve the feedback to verify
    test_feedback = db.feedback.find_one({"_id": result.inserted_id})
    print("Retrieved feedback:", test_feedback)
    
except Exception as e:
    print(f"Connection failed: {e}")
finally:
    client.close()