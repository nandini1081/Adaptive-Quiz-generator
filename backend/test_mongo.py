from pymongo import MongoClient

uri = "mongodb+srv://nandini4715:rpb9i4WPJTYYEaOq@cluster1.0ftfa.mongodb.net/quizuserdata?retryWrites=true&w=majority&tls=true&authMechanism=SCRAM-SHA-256"
try:
    client = MongoClient(uri)
    db = client.quizuserdata  # Explicitly access the database
    client.admin.command('ping')
    print("Connected successfully!")
    users = db.users.find_one()
    print("Sample user:", users)
except Exception as e:
    print(f"Connection failed: {e}")
finally:
    client.close()