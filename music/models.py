from datetime import datetime
import uuid

from database import db


class Generation(db.Model):

    __tablename__ = "generations"

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    uuid = db.Column(
        db.String(36),
        unique=True,
        nullable=False,
        default=lambda: str(uuid.uuid4())
    )

    user_id = db.Column(
        db.Integer,
        db.ForeignKey("users.id"),
        nullable=False
    )

    image_path = db.Column(
        db.String(255),
        nullable=False
    )

    mood = db.Column(
        db.Text
    )

    prompt = db.Column(
        db.Text
    )

    audio_path = db.Column(
        db.String(255)
    )

    status = db.Column(
        db.String(20),
        nullable=False,
        default="processing"
    )

    created_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

    scene = db.Column(db.Text)

    # Relationship

    user = db.relationship(
        "User",
        back_populates="generations"
    )

    def __repr__(self):

        return f"<Generation {self.uuid}>"