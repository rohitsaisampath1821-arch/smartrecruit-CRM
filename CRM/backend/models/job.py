from flask import Blueprint, request, jsonify
from database.db import get_db_connection

job_bp = Blueprint("job", __name__)


# =========================================================
# GET ALL JOBS
# =========================================================

@job_bp.route("/api/jobs", methods=["GET"])
def get_jobs():

    try:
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
            ORDER BY priority DESC, demand DESC, id DESC
        """

        cursor.execute(query)
        rows = cursor.fetchall()

        jobs = []

        for row in rows:

            jobs.append({
                "id": row[0],
                "title": row[1],
                "description": row[2],
                "required_skills": row[3],
                "priority": row[4],
                "demand": row[5],
                "deadline": str(row[6]) if row[6] else "",
                "status": row[7],
                "created_at": str(row[8]) if row[8] else ""
            })

        cursor.close()
        conn.close()

        return jsonify({
            "success": True,
            "jobs": jobs
        }), 200

    except Exception as e:

        print("GET JOBS ERROR:", str(e))

        return jsonify({
            "success": False,
            "message": str(e)
        }), 500


# =========================================================
# ADD NEW JOB
# =========================================================

@job_bp.route("/api/jobs", methods=["POST"])
def add_job():

    try:

        data = request.get_json()

        if not data:
            return jsonify({
                "success": False,
                "message": "No data received."
            }), 400

        title = data.get("title")
        description = data.get("description", "")
        required_skills = data.get("required_skills")

        priority = data.get("priority", 3)
        demand = data.get("demand", 3)

        deadline = data.get("deadline") or None
        status = data.get("status", "Active")

        # Required fields
        if not title or not required_skills:

            return jsonify({
                "success": False,
                "message": "Job title and required skills are required."
            }), 400

        conn = get_db_connection()
        cursor = conn.cursor()

        query = """
            INSERT INTO jobss
            (
                title,
                description,
                required_skills,
                priority,
                demand,
                deadline,
                status
            )
            VALUES (%s, %s, %s, %s, %s, %s, %s)
        """

        cursor.execute(
            query,
            (
                title,
                description,
                required_skills,
                priority,
                demand,
                deadline,
                status
            )
        )

        conn.commit()

        job_id = cursor.lastrowid

        cursor.close()
        conn.close()

        return jsonify({
            "success": True,
            "message": "Job added successfully.",
            "job_id": job_id
        }), 201

    except Exception as e:

        print("ADD JOB ERROR:", str(e))

        return jsonify({
            "success": False,
            "message": str(e)
        }), 500


# =========================================================
# UPDATE JOB
# =========================================================

@job_bp.route("/api/jobs/<int:job_id>", methods=["PUT"])
def update_job(job_id):

    try:

        data = request.get_json()

        if not data:

            return jsonify({
                "success": False,
                "message": "No data received."
            }), 400

        title = data.get("title")
        description = data.get("description", "")
        required_skills = data.get("required_skills")

        priority = data.get("priority", 3)
        demand = data.get("demand", 3)

        deadline = data.get("deadline") or None
        status = data.get("status", "Active")

        if not title or not required_skills:

            return jsonify({
                "success": False,
                "message": "Job title and required skills are required."
            }), 400

        conn = get_db_connection()
        cursor = conn.cursor()

        # Check whether job exists
        cursor.execute(
            """
            SELECT id
            FROM jobss
            WHERE id = %s
            """,
            (job_id,)
        )

        job = cursor.fetchone()

        if not job:

            cursor.close()
            conn.close()

            return jsonify({
                "success": False,
                "message": "Job not found."
            }), 404

        # Update job
        query = """
            UPDATE jobss
            SET
                title = %s,
                description = %s,
                required_skills = %s,
                priority = %s,
                demand = %s,
                deadline = %s,
                status = %s
            WHERE id = %s
        """

        cursor.execute(
            query,
            (
                title,
                description,
                required_skills,
                priority,
                demand,
                deadline,
                status,
                job_id
            )
        )

        conn.commit()

        cursor.close()
        conn.close()

        return jsonify({
            "success": True,
            "message": "Job updated successfully."
        }), 200

    except Exception as e:

        print("UPDATE JOB ERROR:", str(e))

        return jsonify({
            "success": False,
            "message": str(e)
        }), 500


# =========================================================
# DELETE JOB
# =========================================================

@job_bp.route("/api/jobs/<int:job_id>", methods=["DELETE"])
def delete_job(job_id):

    try:

        conn = get_db_connection()
        cursor = conn.cursor()

        # Check whether job exists
        cursor.execute(
            """
            SELECT id
            FROM jobss
            WHERE id = %s
            """,
            (job_id,)
        )

        job = cursor.fetchone()

        if not job:

            cursor.close()
            conn.close()

            return jsonify({
                "success": False,
                "message": "Job not found."
            }), 404

        # Delete
        cursor.execute(
            """
            DELETE FROM jobss
            WHERE id = %s
            """,
            (job_id,)
        )

        conn.commit()

        cursor.close()
        conn.close()

        return jsonify({
            "success": True,
            "message": "Job deleted successfully."
        }), 200

    except Exception as e:

        print("DELETE JOB ERROR:", str(e))

        return jsonify({
            "success": False,
            "message": str(e)
        }), 500