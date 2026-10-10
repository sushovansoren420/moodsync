from werkzeug.security import (
    generate_password_hash,
    check_password_hash
)

from database import db
from .models import User


class AuthService:

    @staticmethod
    def register_user(username, email, password):

        username_exists = User.query.filter_by(
            username=username
        ).first()

        if username_exists:
            return False, "Username already exists.",None

        email_exists = User.query.filter_by(
            email=email
        ).first()

        if email_exists:
            return False, "Email already registered.",None

        user = User(

            username=username,

            email=email,

            password_hash=generate_password_hash(password)

        )

        db.session.add(user)

        db.session.commit()

        return True, "Account created successfully.",user


    @staticmethod
    def authenticate(email, password):

        user = User.query.filter_by(
            email=email
        ).first()

        if not user:
            return None

        if check_password_hash(
            user.password_hash,
            password
        ):
            return user

        return None