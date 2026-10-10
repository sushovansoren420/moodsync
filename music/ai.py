import json
import os

from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()


class GeminiService:

    def __init__(self):

        self.client = genai.Client(
            api_key=os.getenv("GEMINI_API_KEY")
        )

    def analyze_image(self, image_path):

        with open(image_path, "rb") as image_file:

            image_bytes = image_file.read()

        prompt = """
You are MoodSync's AI music analyst.

Analyze the uploaded image and return ONLY valid JSON.

The JSON format must be:

{
    "scene": "...",
    "mood": "...",
    "colors": "...",
    "music_prompt": "..."
}

Rules:

- scene:
  Describe what is happening in one sentence.

- mood:
  One dominant emotional mood only.

- colors:
  Mention the dominant color palette.

- music_prompt:
  Write a detailed MusicGen prompt for generating cinematic background music.

Return ONLY JSON.
"""

        response = self.client.models.generate_content(

            model="gemini-2.5-flash",

            contents=[

                types.Part.from_bytes(
                    data=image_bytes,
                    mime_type="image/jpeg"
                ),

                prompt

            ]

        )

        text = response.text.strip()

        if text.startswith("```"):

            text = text.replace("```json", "")

            text = text.replace("```", "")

            text = text.strip()

        try:

            return json.loads(text)

        except json.JSONDecodeError:

            return {

                "scene": "",
                "mood": "Unknown",
                "colors": "",
                "music_prompt": ""
                    }