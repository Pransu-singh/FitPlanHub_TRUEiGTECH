from flask import Flask, render_template
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from db import db

app = Flask(
    __name__,
    template_folder="templates",
    static_folder="static"
)

CORS(app)

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///database.db"
app.config["JWT_SECRET_KEY"] = "fitplanhub-secret"

db.init_app(app)
JWTManager(app)

from auth import auth_bp
from plans import plans_bp
from users import users_bp

app.register_blueprint(auth_bp)
app.register_blueprint(plans_bp)
app.register_blueprint(users_bp)

# 👇 THIS IS THE KEY PART
@app.route("/")
def home():
    return render_template("index.html")

@app.route("/login")
def login_page():
    return render_template("login.html")

@app.route("/signup")
def signup_page():
    return render_template("signup.html")

@app.route("/user")
def user_page():
    return render_template("user.html")

@app.route("/trainer")
def trainer_page():
    return render_template("trainer.html")

@app.route("/plan")
def plan_page():
    return render_template("plan.html")

with app.app_context():
    db.create_all()

if __name__ == "__main__":
    app.run(debug=True)
