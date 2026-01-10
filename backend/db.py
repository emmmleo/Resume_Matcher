from pymongo import MongoClient
import os

def get_db():
    uri = os.environ.get('MONGODB_URI', 'mongodb://mongo:27017/resumematcher')
    try:
        client = MongoClient(uri, serverSelectionTimeoutMS=5000)
        # Check connection
        client.server_info()
        return client.resumematcher
    except Exception as e:
        print(f"Error connecting to MongoDB: {e}")
        return None
