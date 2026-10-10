from database import db
from flask_login import UserMixin


class User(UserMixin, db.Model):

    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)

    username = db.Column(db.String(80), nullable=False)

    email = db.Column(db.String(120), unique=True, nullable=False)

    password_hash = db.Column(db.String(255), nullable=False)

    google_id = db.Column(db.String(255), unique=True)

    profile_picture = db.Column(db.String(255), default="default.png")

    created_at = db.Column(db.DateTime, server_default=db.func.now())

     # NEW
    generations = db.relationship(
        "Generation",
        back_populates="user",
        lazy=True,
        cascade="all, delete-orphan"
    )


    def __repr__(self):
        return f"<User {self.username}>"