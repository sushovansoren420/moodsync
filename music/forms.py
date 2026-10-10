from flask_wtf import FlaskForm

from flask_wtf.file import FileField
from flask_wtf.file import FileAllowed
from flask_wtf.file import FileRequired

from wtforms import SubmitField


class UploadForm(FlaskForm):

    image = FileField(

        "Image",

        validators=[

            FileRequired(),

            FileAllowed(

                ["jpg", "jpeg", "png", "webp"],

                "Images only!"

            )

        ]

    )

    submit = SubmitField("Generate Soundtrack")