# utils/db.py
# Handles the MongoDB connection.
# Call get_collection() anywhere you need to read/write reports.

from pymongo import MongoClient
from config import MONGO_URI, DB_NAME, COLLECTION

# Create a single client that is reused across requests (connection pooling)
client = MongoClient(MONGO_URI)
db     = client[DB_NAME]

def get_collection():
    """Return the 'reports' collection object."""
    return db[COLLECTION]
