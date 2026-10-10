import os
import uuid
import requests

from flask import current_app


class MusicGenerator:

    @staticmethod
    def generate(prompt):

        api_url = current_app.config["MUSICGEN_API_URL"]

        response = requests.post(

            api_url,

            json={

                "prompt": prompt

            },

            timeout=600

        )

        response.raise_for_status()

        upload_folder = os.path.join(

            current_app.root_path,

            "static",

            "uploads",

            "audio"

        )

        os.makedirs(upload_folder, exist_ok=True)

        filename = f"{uuid.uuid4()}.wav"

        absolute_path = os.path.join(

            upload_folder,

            filename

        )

        with open(absolute_path, "wb") as audio_file:

            audio_file.write(response.content)

        return f"uploads/audio/{filename}"