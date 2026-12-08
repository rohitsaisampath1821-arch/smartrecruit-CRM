from flask import Blueprint, request, jsonify

upload_bp = Blueprint("upload", __name__)

@upload_bp.route("/upload", methods=["POST"])
def upload_resume():

    # Check if file is present
    if "resume" not in request.files:
        return jsonify({
            "error": "No resume file uploaded"
        }), 400

    file = request.files["resume"]

    # Check if filename is empty
    if file.filename == "":
        return jsonify({
            "error": "No file selected"
        }), 400

    # (Later we'll save the file here)

    return jsonify({
        "message": "Resume uploaded successfully",
        "filename": file.filename
    }), 200