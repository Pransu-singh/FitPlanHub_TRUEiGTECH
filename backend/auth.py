from flask import Blueprint, request, jsonify
from models import User
from db import db
from werkzeug.security import generate_password_hash, check_password_hash
from flask_jwt_extended import create_access_token
from sqlalchemy.exc import IntegrityError

auth_bp = Blueprint("auth", __name__)


@auth_bp.route("/signup", methods=["POST"])
def signup():
    d = request.json or {}
    name = d.get('name')
    email = d.get('email')
    password = d.get('password')
    role = d.get('role', 'USER').upper()

    if not name or not email or not password:
        return jsonify({"msg": "Missing fields"}), 400

    user = User(
        name=name,
        email=email,
        password=generate_password_hash(password),
        role=role
    )
    try:
        db.session.add(user)
        db.session.commit()
    except IntegrityError:
        db.session.rollback()
        return jsonify({"msg": "Email already registered"}), 400
    except Exception as e:
        db.session.rollback()
        return jsonify({"msg": "Signup failed", "error": str(e)}), 500

    return jsonify({"msg": "Signup successful"})


@auth_bp.route("/login", methods=["POST"])
def login():
    d = request.json or {}
    email = d.get('email')
    password = d.get('password')
    if not email or not password:
        return jsonify({"msg": "Missing credentials"}), 400

    user = User.query.filter_by(email=email).first()
    if not user or not check_password_hash(user.password, password):
        return jsonify({"msg": "Invalid credentials"}), 401
    token = create_access_token(identity=str(user.id), additional_claims={"role": user.role.upper()})
    return jsonify({"token": token, "role": user.role.upper()})
