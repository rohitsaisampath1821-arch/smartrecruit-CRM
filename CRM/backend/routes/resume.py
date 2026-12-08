from flask import Blueprint

resume_bp = Blueprint("resume", __name__)

@resume_bp.route("/upload-resume", methods=["POST"])
def upload_resume():

    return "Resume Uploaded"