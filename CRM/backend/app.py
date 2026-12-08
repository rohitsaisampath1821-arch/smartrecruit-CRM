from flask import Flask
from flask_cors import CORS
from routes.ocr import ocr_bp

# Database
from database.db import get_db_connection

# Routes
from routes.auth import auth_bp
from routes.candidates import candidate_bp
from routes.jobs import job_bp
from routes.resume import resume_bp
from routes.upload import upload_bp
from routes.export import export_bp
from routes.matching import matching_bp
from routes.profile import profile_bp



app = Flask(__name__)

CORS(app)


# -----------------------------------
# Database Connection
# -----------------------------------

connection = get_db_connection()


# -----------------------------------
# Home Route
# -----------------------------------

@app.route("/")
def home():
    return "🚀 SmartRecruit CRM Backend Running Successfully!"


# -----------------------------------
# Register Blueprints
# -----------------------------------

app.register_blueprint(auth_bp)
app.register_blueprint(candidate_bp)
app.register_blueprint(job_bp)
app.register_blueprint(resume_bp)
app.register_blueprint(upload_bp)
app.register_blueprint(export_bp)
app.register_blueprint(ocr_bp)
app.register_blueprint(matching_bp)
app.register_blueprint(profile_bp)



# -----------------------------------
# Run Flask
# -----------------------------------

if __name__ == "__main__":
    app.run(debug=True)