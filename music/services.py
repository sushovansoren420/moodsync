import os
import uuid

from flask import current_app
from werkzeug.utils import secure_filename

from database import db


from music.models import Generation
from music.ai import GeminiService


class MusicService:

    @staticmethod
    def save_uploaded_image(file, user_id):

        filename = secure_filename(file.filename)

        extension = filename.rsplit(".", 1)[1].lower()

        unique_filename = f"{uuid.uuid4()}.{extension}"

        upload_folder = os.path.join(
            current_app.root_path,
            "static",
            "uploads",
            "images"
        )

        os.makedirs(upload_folder, exist_ok=True)

        absolute_path = os.path.join(
            upload_folder,
            unique_filename
        )

        file.save(absolute_path)

        relative_path = f"uploads/images/{unique_filename}"

        generation = Generation(

            user_id=user_id,

            image_path=relative_path,

            status="processing"

        )

        db.session.add(generation)

        db.session.commit()

        # ---------------------------------------
        # Gemini Vision
        # ---------------------------------------
        try:
            gemini = GeminiService()

            analysis = gemini.analyze_image(absolute_path)

            generation.scene = analysis.get("scene", "")

            generation.mood = analysis.get("mood", "")

            generation.prompt = analysis.get("music_prompt", "")

            from music.music_generator import MusicGenerator

            audio_path = MusicGenerator.generate(generation.prompt)
        
            generation.audio_path = audio_path

            

            generation.status = "completed"

        except Exception as e:

            generation.status = "failed"

            print(f"Gemini Error: {e}")
        finally :
            db.session.commit()

        return generation