
import os

class Config:
    SECRET_KEY = os.environ.get("SECRET_KEY")

    SQLALCHEMY_DATABASE_URI = os.environ.get(
        "DATABASE_URL",
        "sqlite:///moodsync.db"
    )

    SQLALCHEMY_TRACK_MODIFICATIONS = False

    MUSICGEN_API_URL = os.environ.get("MUSICGEN_API_URL")
    GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY")
