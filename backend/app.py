# app.py
# Main Flask backend for the Road Damage Detection System.
#
# Endpoints:
#   POST /report          — receive detection data from camera_simulation.py
#   GET  /notifications   — return all reports sorted by priority + time
#   GET  /uploads/<file>  — serve saved images to the frontend
#
# Run with:  python app.py

import os
import uuid
from datetime import datetime

from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS

from config import UPLOAD_FOLDER, PRIORITY_MAP, ALLOWED_EXTENSIONS
from utils.db import get_collection

# ── App setup ─────────────────────────────────────────────────────────────────

app = Flask(__name__)

# Allow ALL origins so the React dev server (usually port 5173) can call us.
# Tighten this in production by replacing "*" with your frontend URL.
CORS(app)

# Make sure the uploads directory exists when the app starts
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


# ── Helper ────────────────────────────────────────────────────────────────────

def allowed_file(filename: str) -> bool:
    """Return True if the file extension is in the allowed set."""
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


# ── Routes ────────────────────────────────────────────────────────────────────

@app.route("/report", methods=["POST"])
def receive_report():
    """
    Accept a road-damage detection from camera_simulation.py.

    Expected form fields:
        latitude   (float)  — GPS latitude
        longitude  (float)  — GPS longitude
        severity   (str)    — HIGH | MEDIUM | LOW
        confidence (float)  — model confidence score 0–1

    Expected file:
        image      (file)   — the frame captured at detection time
    """
    try:
        # ── 1. Validate required text fields ──────────────────────────────────
        required_fields = ["latitude", "longitude", "severity", "confidence"]
        for field in required_fields:
            if field not in request.form:
                return jsonify({"error": f"Missing field: {field}"}), 400

        latitude   = float(request.form["latitude"])
        longitude  = float(request.form["longitude"])
        severity   = request.form["severity"].upper()
        confidence = float(request.form["confidence"])

        # Validate severity value
        if severity not in PRIORITY_MAP:
            return jsonify({"error": "severity must be HIGH, MEDIUM, or LOW"}), 400

        # ── 2. Handle image upload ─────────────────────────────────────────────
        if "image" not in request.files:
            return jsonify({"error": "No image file provided"}), 400

        image_file = request.files["image"]

        if image_file.filename == "":
            return jsonify({"error": "Image filename is empty"}), 400

        if not allowed_file(image_file.filename):
            return jsonify({"error": "File type not allowed"}), 400

        # Give the image a unique name so files never overwrite each other
        extension     = image_file.filename.rsplit(".", 1)[1].lower()
        unique_name   = f"{uuid.uuid4().hex}.{extension}"
        save_path     = os.path.join(UPLOAD_FOLDER, unique_name)
        image_file.save(save_path)

        # ── 3. Build the MongoDB document ──────────────────────────────────────
        document = {
            "latitude":   latitude,
            "longitude":  longitude,
            "severity":   severity,
            "priority":   PRIORITY_MAP[severity],   # 3 / 2 / 1
            "confidence": confidence,
            "image_path": unique_name,              # filename only — URL built on GET
            "timestamp":  datetime.utcnow(),
        }

        # ── 4. Insert into MongoDB ─────────────────────────────────────────────
        collection = get_collection()
        result     = collection.insert_one(document)

        return jsonify({
            "message": "Report saved successfully",
            "id":      str(result.inserted_id),
        }), 201

    except ValueError as e:
        return jsonify({"error": f"Invalid value: {str(e)}"}), 400

    except Exception as e:
        print(f"[ERROR] /report → {e}")
        return jsonify({"error": "Internal server error"}), 500


# ── ─────────────────────────────────────────────────────────────────────────

@app.route("/notifications", methods=["GET"])
def get_notifications():
    """
    Return all reports sorted by:
      1. priority   descending  (HIGH first)
      2. timestamp  descending  (newest first within same priority)

    Each item includes an image_url so the frontend can display the image
    directly without knowing the server's file layout.
    """
    try:
        collection = get_collection()

        # Fetch and sort — pymongo sort() takes a list of (field, direction) pairs
        reports = list(
            collection.find(
                {},
                {"_id": 0}   # exclude MongoDB internal _id from response
            ).sort([
                ("priority",  -1),   # 3 → 2 → 1
                ("timestamp", -1),   # newest first
            ])
        )

        # Build response list
        notifications = []
        for report in reports:
            notifications.append({
                "latitude":   report.get("latitude"),
                "longitude":  report.get("longitude"),
                "severity":   report.get("severity"),
                "priority":   report.get("priority"),
                "confidence": report.get("confidence"),
                "image_url":  f"http://127.0.0.1:5000/uploads/{report.get('image_path')}",
                "timestamp":  report.get("timestamp").isoformat() if report.get("timestamp") else None,
            })

        return jsonify(notifications), 200

    except Exception as e:
        print(f"[ERROR] /notifications → {e}")
        return jsonify({"error": "Internal server error"}), 500


# ── Static image serving ──────────────────────────────────────────────────────

@app.route("/uploads/<filename>", methods=["GET"])
def serve_image(filename):
    """
    Serve a saved image file.
    The frontend uses URLs like:  http://127.0.0.1:5000/uploads/<filename>
    """
    return send_from_directory(UPLOAD_FOLDER, filename)


# ── Health check (handy for quick testing) ────────────────────────────────────

@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "message": "Road damage backend is running"}), 200


# ── Entry point ───────────────────────────────────────────────────────────────

if __name__ == "__main__":
    print("=" * 50)
    print("  Road Damage Detection Backend")
    print("  Running at http://127.0.0.1:5000")
    print("=" * 50)
    app.run(debug=True, host="127.0.0.1", port=5000)
