from flask import Blueprint

music = Blueprint(
    "music",
    __name__,
    template_folder="../templates/music"
)

from . import routes