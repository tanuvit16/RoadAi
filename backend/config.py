# config.py
# Central configuration for the backend.
# Change MONGO_URI if your MongoDB is hosted remotely.

MONGO_URI = "mongodb://localhost:27017/"   # Local MongoDB instance
DB_NAME   = "road_damage_db"               # Database name
COLLECTION = "reports"                     # Collection name

UPLOAD_FOLDER = "uploads"                  # Folder where images are saved
ALLOWED_EXTENSIONS = {"jpg", "jpeg", "png", "webp"}

# Priority mapping — used when storing reports
PRIORITY_MAP = {
    "HIGH":   3,
    "MEDIUM": 2,
    "LOW":    1,
}
