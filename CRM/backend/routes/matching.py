from flask import Blueprint, jsonify

import json
import os

from database.db import get_db_connection
from services.job_matcher import match_resume_to_jobs


matching_bp = Blueprint(
    "matching",
    __name__
)


RESUME_JSON_FILE = os.path.join(
    "data",
    "resumes.json"
)


# =========================================================
# MATCH ONE RESUME AGAINST ALL JOBS
# =========================================================

@matching_bp.route(
    "/api/match-resume/<resume_id>",
    methods=["GET"]
)
def match_resume(resume_id):

    try:

        # =================================================
        # LOAD RESUMES
        # =================================================

        if not os.path.exists(
            RESUME_JSON_FILE
        ):

            return jsonify({

                "success": False,

                "message":
                    "resumes.json not found."

            }), 404


        with open(
            RESUME_JSON_FILE,
            "r",
            encoding="utf-8"
        ) as file:

            resumes = json.load(file)


        # =================================================
        # FIND RESUME
        # =================================================

        resume = None

        for item in resumes:

            if str(
                item.get("resume_id")
            ) == str(resume_id):

                resume = item

                break


        if not resume:

            return jsonify({

                "success": False,

                "message":
                    "Resume not found."

            }), 404


        resume_text = (
            resume.get(
                "extracted_text",
                ""
            )
        )


        if not resume_text:

            return jsonify({

                "success": False,

                "message":
                    "Resume has no extracted text."

            }), 400


        # =================================================
        # GET JOBS FROM MYSQL
        # =================================================

        conn = get_db_connection()
        cursor = conn.cursor()


        query = """
            SELECT
                id,
                title,
                description,
                required_skills,
                priority,
                demand,
                deadline,
                status,
                created_at
            FROM jobss
            WHERE status = 'Open'
        """


        cursor.execute(query)

        rows = cursor.fetchall()


        cursor.close()
        conn.close()


        # =================================================
        # CONVERT MYSQL JOBS
        # =================================================

        jobs = []

        for row in rows:

            jobs.append({

                "id": row[0],

                "title": row[1],

                "description": row[2],

                "required_skills": row[3],

                "priority": row[4],

                "demand": row[5],

                "deadline":
                    str(row[6])
                    if row[6]
                    else None,

                "status": row[7],

                "created_at":
                    str(row[8])
                    if row[8]
                    else None

            })


        # =================================================
        # CALCULATE MATCHES
        # =================================================

        matches = match_resume_to_jobs(
            resume_text,
            jobs
        )


        # =================================================
        # SAVE MATCHES INTO resumes.json
        # =================================================

        resume["job_matches"] = matches


        with open(
            RESUME_JSON_FILE,
            "w",
            encoding="utf-8"
        ) as file:

            json.dump(
                resumes,
                file,
                indent=4,
                ensure_ascii=False
            )


        # =================================================
        # RESPONSE
        # =================================================

        return jsonify({

            "success": True,

            "resume_id":
                resume_id,

            "matches":
                matches

        }), 200


    except Exception as e:

        print(
            "MATCHING ERROR:",
            str(e)
        )

        return jsonify({

            "success": False,

            "message": str(e)

        }), 500