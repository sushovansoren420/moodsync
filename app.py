from flask import Flask

from config import Config

from database import db

from flask_login import LoginManager

login_manager = LoginManager()

login_manager.login_view = "auth.login" 




def create_app():

    app = Flask(__name__)

    app.config.from_object(Config)

    db.init_app(app)

    login_manager.init_app(app)

    from main.routes import main
    from auth.routes import auth
    from music import music

    app.register_blueprint(main)
    app.register_blueprint(auth)
    app.register_blueprint(music,url_prefix="/music")

    from auth.models import User

    @login_manager.user_loader
    def load_user(user_id):
        return User.query.get(int(user_id))

    with app.app_context():
        db.create_all()

    return app
app = create_app()


if __name__ == "__main__":
    app.run(debug=True)