from flask import (
    render_template,
    redirect,
    url_for,
    flash
)

from flask_login import (
    login_user,
    logout_user,
    login_required,
    current_user
)

from . import auth
from .forms import RegisterForm, LoginForm
from .services import AuthService


@auth.route("/register", methods=["GET", "POST"])
def register():

    if current_user.is_authenticated:
        return redirect(url_for("music.dashboard"))

    form = RegisterForm()

    if form.validate_on_submit():

        success, message , user = AuthService.register_user(

            username=form.username.data.strip(),

            email=form.email.data.strip().lower(),

            password=form.password.data

        )

        flash(message, "success" if success else "danger")

        if success:

            login_user(user)

            flash(
            "Welcome to MoodSync! 🎵",
            "success"
            )

            return redirect(url_for("music.dashboard"))

    return render_template(
        "auth/register.html",
        form=form
    )


@auth.route("/login", methods=["GET", "POST"])
def login():

    if current_user.is_authenticated:
        return redirect(url_for("main.home"))

    form = LoginForm()

    if form.validate_on_submit():

        user = AuthService.authenticate(

            form.email.data.strip().lower(),

            form.password.data

        )

        if user:

            login_user(user)

            flash("Welcome back!", "success")

            return redirect(url_for("music.dashboard"))

        flash("Invalid email or password.", "danger")

    return render_template(
        "auth/login.html",
        form=form
    )


@auth.route("/logout")
@login_required
def logout():

    logout_user()

    flash("Logged out successfully.", "success")

    return redirect(url_for("main.home"))