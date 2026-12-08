from flask import Blueprint, request, jsonify
from database.db import get_db_connection

candidate_bp = Blueprint("candidate", __name__)


# =========================================================
# GET ALL CANDIDATES
# =========================================================

@candidate_bp.route("/api/candidates", methods=["GET"])
def get_candidates():

    try:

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
            ORDER BY id DESC
        """

        cursor.execute(query)

        rows = cursor.fetchall()

        cursor.close()
        conn.close()

        candidates = []

        for row in rows:

            candidates.append({

                "id": row[0],

                "name": row[1],

                "email": row[2],

                "phone": row[3],

                "experience": row[4],

                "education": row[5],

                "skills": row[6],

                "resume_path": row[7],

                "status": row[8],

                "created_at":
                    str(row[9])
                    if row[9]
                    else None
            })

        return jsonify({

            "success": True,

            "candidates": candidates

        }), 200


    except Exception as e:

        print(
            "CANDIDATES GET ERROR:",
            str(e)
        )

        return jsonify({

            "success": False,

            "message": str(e)

        }), 500


# =========================================================
# GET SINGLE CANDIDATE
# =========================================================

@candidate_bp.route(
    "/api/candidates/<int:candidate_id>",
    methods=["GET"]
)
def get_candidate(candidate_id):

    try:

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


        # Candidate does not exist

        if not row:

            return jsonify({

                "success": False,

                "message":
                    "Candidate not found."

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

            "created_at":
                str(row[9])
                if row[9]
                else None
        }


        return jsonify({

            "success": True,

            "candidate": candidate

        }), 200


    except Exception as e:

        print(
            "SINGLE CANDIDATE GET ERROR:",
            str(e)
        )

        return jsonify({

            "success": False,

            "message": str(e)

        }), 500


# =========================================================
# ADD CANDIDATE
# =========================================================

@candidate_bp.route(
    "/api/candidates",
    methods=["POST"]
)
def add_candidate():

    try:

        data = request.get_json()

        if not data:

            return jsonify({

                "success": False,

                "message":
                    "No data received."

            }), 400


        full_name = (
            data.get("name")
            or data.get("full_name")
        )

        email = data.get("email")

        phone = data.get("phone")

        experience = data.get(
            "experience",
            ""
        )

        education = data.get(
            "education",
            ""
        )

        skills = data.get(
            "skills",
            ""
        )

        resume_path = data.get(
            "resume_path",
            ""
        )

        status = data.get(
            "status",
            "Applied"
        )


        # -------------------------------------------------
        # REQUIRED FIELDS
        # -------------------------------------------------

        if (
            not full_name
            or not email
            or not phone
        ):

            return jsonify({

                "success": False,

                "message":
                    "Name, email and phone are required."

            }), 400


        # -------------------------------------------------
        # DATABASE CONNECTION
        # -------------------------------------------------

        conn = get_db_connection()
        cursor = conn.cursor()


        # -------------------------------------------------
        # INSERT CANDIDATE
        # -------------------------------------------------

        query = """
            INSERT INTO candidates
            (
                full_name,
                email,
                phone,
                experience,
                education,
                skills,
                resume_path,
                status
            )
            VALUES
            (
                %s,
                %s,
                %s,
                %s,
                %s,
                %s,
                %s,
                %s
            )
        """


        cursor.execute(

            query,

            (
                full_name,
                email,
                phone,
                experience,
                education,
                skills,
                resume_path,
                status
            )

        )


        conn.commit()


        candidate_id = (
            cursor.lastrowid
        )


        cursor.close()
        conn.close()


        return jsonify({

            "success": True,

            "message":
                "Candidate added successfully.",

            "candidate_id":
                candidate_id

        }), 201


    except Exception as e:

        print(
            "CANDIDATE ADD ERROR:",
            str(e)
        )

        return jsonify({

            "success": False,

            "message": str(e)

        }), 500


# =========================================================
# DELETE CANDIDATE
# =========================================================

@candidate_bp.route(
    "/api/candidates/<int:candidate_id>",
    methods=["DELETE"]
)
def delete_candidate(candidate_id):

    try:

        conn = get_db_connection()
        cursor = conn.cursor()


        # -------------------------------------------------
        # CHECK WHETHER CANDIDATE EXISTS
        # -------------------------------------------------

        check_query = """
            SELECT id
            FROM candidates
            WHERE id = %s
        """

        cursor.execute(
            check_query,
            (candidate_id,)
        )

        candidate = cursor.fetchone()


        if not candidate:

            cursor.close()
            conn.close()

            return jsonify({

                "success": False,

                "message":
                    "Candidate not found."

            }), 404


        # -------------------------------------------------
        # DELETE CANDIDATE
        # -------------------------------------------------

        delete_query = """
            DELETE FROM candidates
            WHERE id = %s
        """

        cursor.execute(
            delete_query,
            (candidate_id,)
        )


        conn.commit()


        cursor.close()
        conn.close()


        return jsonify({

            "success": True,

            "message":
                "Candidate deleted successfully."

        }), 200


    except Exception as e:

        print(
            "CANDIDATE DELETE ERROR:",
            str(e)
        )

        return jsonify({

            "success": False,

            "message": str(e)

        }), 500


# =========================================================
# GET COSINE MATCHES FOR A CANDIDATE
# =========================================================

@candidate_bp.route(
    "/api/candidates/<int:candidate_id>/matches",
    methods=["GET"]
)
def get_candidate_matches(candidate_id):

    import json
    import os

    try:

        # =================================================
        # CHECK CANDIDATE EXISTS
        # =================================================

        conn = get_db_connection()
        cursor = conn.cursor()

        cursor.execute(
            """
            SELECT id
            FROM candidates
            WHERE id = %s
            """,
            (candidate_id,)
        )

        candidate = cursor.fetchone()

        cursor.close()
        conn.close()


        if not candidate:

            return jsonify({

                "success": False,

                "message":
                    "Candidate not found."

            }), 404


        # =================================================
        # FIND resumes.json
        # =================================================

        base_dir = os.path.dirname(
            os.path.dirname(
                os.path.abspath(__file__)
            )
        )

        json_path = os.path.join(
            base_dir,
            "data",
            "resumes.json"
        )


        print(
            "Looking for resumes.json at:",
            json_path
        )


        # =================================================
        # CHECK FILE EXISTS
        # =================================================

        if not os.path.exists(json_path):

            print(
                "resumes.json does not exist."
            )

            return jsonify({

                "success": True,

                "job_matches": []

            }), 200


        # =================================================
        # READ resumes.json
        # =================================================

        with open(
            json_path,
            "r",
            encoding="utf-8"
        ) as file:

            content = file.read().strip()


            if not content:

                return jsonify({

                    "success": True,

                    "job_matches": []

                }), 200


            resumes = json.loads(content)


        # =================================================
        # MAKE SURE resumes.json IS A LIST
        # =================================================

        if not isinstance(resumes, list):

            return jsonify({

                "success": False,

                "message":
                    "resumes.json must contain a list of resumes."

            }), 500


        # =================================================
        # FIND RESUME BELONGING TO THIS CANDIDATE
        # =================================================

        job_matches = []


        for resume in resumes:

            if not isinstance(
                resume,
                dict
            ):
                continue


            resume_candidate_id = resume.get(
                "candidate_id"
            )


            print(
                "Checking resume:",
                resume.get("filename"),
                "| candidate_id:",
                resume_candidate_id,
                "| requested:",
                candidate_id
            )


            if (
                resume_candidate_id is not None
                and
                str(resume_candidate_id)
                == str(candidate_id)
            ):

                job_matches = resume.get(
                    "job_matches",
                    []
                )


                print(
                    "MATCHES FOUND:",
                    job_matches
                )


                break


        # =================================================
        # RETURN COSINE RESULTS
        # =================================================

        return jsonify({

            "success": True,

            "job_matches": job_matches

        }), 200


    except json.JSONDecodeError as e:

        print(
            "RESUMES JSON ERROR:",
            str(e)
        )

        return jsonify({

            "success": False,

            "message":
                "resumes.json contains invalid JSON."

        }), 500


    except Exception as e:

        print(
            "CANDIDATE MATCH ERROR:",
            str(e)
        )

        return jsonify({

            "success": False,

            "message": str(e)

        }), 500