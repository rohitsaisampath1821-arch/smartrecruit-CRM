from flask import Blueprint, request, jsonify
from database.db import get_db_connection

auth_bp = Blueprint("auth", __name__)


@auth_bp.route("/login", methods=["POST"])
def login():

    try:
    
        data = request.get_json()

        if not data:
            return jsonify({
                "success": False,
                "message": "No data received."
            }), 400

        email = data.get("email")
        password = data.get("password")

       
        if not email or not password:
            return jsonify({
                "success": False,
                "message": "Email and password are required."
            }), 400

        # Connect to MySQL
        conn = get_db_connection()

        if conn is None:
            return jsonify({
                "success": False,
                "message": "Database connection failed."
            }), 500

        cursor = conn.cursor()

        # Find user
        query = """
            SELECT id, full_name, email, password, role
            FROM users
            WHERE email = %s
        """

        cursor.execute(query, (email,))
        row = cursor.fetchone()

        cursor.close()
        conn.close()

        if not row:
            return jsonify({
                "success": False,
                "message": "User not found."
            }), 404

       
        user = {
            "id": row[0],
            "full_name": row[1],
            "email": row[2],
            "password": row[3],
            "role": row[4]
        }

        # Check password
        if user["password"] != password:
            return jsonify({
                "success": False,
                "message": "Invalid password."
            }), 401

        # Login successful
        return jsonify({
            "success": True,
            "message": "Login successful.",
            "user": {
                "id": user["id"],
                "name": user["full_name"],
                "email": user["email"],
                "role": user["role"]
            }
        }), 200

    except Exception as e:

        print("================================")
        print("LOGIN ERROR:")
        print(str(e))
        print("================================")

        return jsonify({
            "success": False,
            "message": "Server error during login.",
            "error": str(e)
        }), 500