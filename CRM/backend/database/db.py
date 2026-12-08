import pymysql
from config import Config

def get_db_connection():
    try:
        connection = pymysql.connect(
            host=Config.DB_HOST,
            user=Config.DB_USER,
            password=Config.DB_PASSWORD,
            database=Config.DB_NAME,
            port=Config.DB_PORT
        )

        print("✅ Connected to MySQL Successfully!")

        return connection

    except Exception as e:
        print("❌ Database Connection Failed!")
        print(e)

        return None