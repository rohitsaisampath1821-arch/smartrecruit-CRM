from flask import Blueprint, jsonify
from database.db import get_db_connection

import json
import os


profile_bp = Blueprint(
    "profile",
    __name__
)


RESUME_JSON_FILE = os.path.join(
    "data",
    "resumes.json"
)


# =========================================================
# GET CANDIDATE PROFILE + JOB MATCHES
# =========================================================

@profile_bp.route(
    "/api/candidate-profile/<int:candidate_id>",
    methods=["GET"]
)
def get_candidate_profile(candidate_id):

    try:

        # =================================================
        # GET CANDIDATE FROM MYSQL
        # =================================================

        conn = get_db_connection()
        cursor = conn.cursor()

        query = """
            SELECT
                id,
                full_name,
                email,
                phone,
                experience,
                education,
                skills,
                resume_path,
                status,
                created_at
            FROM candidates
            WHERE id = %s
        """

        cursor.execute(
            query,
            (candidate_id,)
        )

        row = cursor.fetchone()

        cursor.close()
        conn.close()

        if not row:

            return jsonify({
                "success": False,
                "message": "Candidate not found."
            }), 404


        candidate = {

            "id": row[0],

            "name": row[1],

            "email": row[2],

            "phone": row[3],

            "experience": row[4],

            "education": row[5],

            "skills": row[6],

            "resume_path": row[7],

            "status": row[8],

            "created_at": (
                str(row[9])
                if row[9]
                else None
            ),

            "job_matches": []

        }


        # =================================================
        # LOAD RESUMES.JSON
        # =================================================

        if os.path.exists(
            RESUME_JSON_FILE
        ):

            with open(
                RESUME_JSON_FILE,
                "r",
                encoding="utf-8"
            ) as file:

                resumes = json.load(file)


            # =================================================
            # FIND RESUME BELONGING TO CANDIDATE
            # =================================================

            for resume in resumes:

                if str(
                    resume.get("candidate_id")
                ) == str(candidate_id):

                    candidate["job_matches"] = (
                        resume.get(
                            "job_matches",
                            []
                        )
                    )

                    break


        # =================================================
        # RESPONSE
        # =================================================

        return jsonify({

            "success": True,

            "candidate": candidate

        }), 200


    except Exception as e:

        print(
            "PROFILE ERROR:",
            str(e)
        )

        return jsonify({

            "success": False,

            "message": str(e)

        }), 500