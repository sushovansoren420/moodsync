from flask import (render_template,
 request,
 redirect,
 url_for,
 flash,)

from flask_login import login_required
from flask_login import current_user

from . import music

from music.services import MusicService
from music.models import Generation


@music.route("/dashboard")
@login_required
def dashboard():

    return render_template("music/dashboard.html")


@music.route("/generate", methods=["POST"])
@login_required
def generate():

    if "image" not in request.files:

        flash("Please select an image.", "danger")

        return redirect(url_for("music.dashboard"))

    image = request.files["image"]

    if image.filename == "":

        flash("Please select an image.", "danger")

        return redirect(url_for("music.dashboard"))

    generation = MusicService.save_uploaded_image(

        file=image,

        user_id=current_user.id

    )

    return redirect(

        url_for(

            "music.result",

            generation_uuid=generation.uuid

        )

    )


@music.route("/result/<generation_uuid>")
@login_required
def result(generation_uuid):

    generation = Generation.query.filter_by(

        uuid=generation_uuid,

        user_id=current_user.id

    ).first_or_404()
    print("Audio path:", generation.audio_path)

    return render_template(

        "music/result.html",

        generation=generation

    )

