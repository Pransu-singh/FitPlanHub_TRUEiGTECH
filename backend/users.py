from flask import Blueprint, jsonify
from models import Follow, FitnessPlan, Subscription
from flask_jwt_extended import jwt_required, get_jwt_identity
from db import db
from sqlalchemy.orm import joinedload


users_bp = Blueprint("users", __name__)


@users_bp.route('/trainers', methods=['GET'])
def list_trainers():
    from models import User
    trainers = User.query.filter_by(role='TRAINER').all()
    return jsonify([{"id": t.id, "name": t.name, "email": t.email} for t in trainers])


@users_bp.route('/trainers/<int:tid>', methods=['GET'])
def trainer_profile(tid):
    from models import User
    trainer = User.query.get(tid)
    if not trainer or trainer.role != 'TRAINER':
        return jsonify({"msg": "Trainer not found"}), 404

    plans = FitnessPlan.query.filter_by(trainer_id=tid).all()
    return jsonify({
        "id": trainer.id,
        "name": trainer.name,
        "plans": [{"id": p.id, "title": p.title, "price": p.price, "duration": p.duration} for p in plans]
    })


@users_bp.route('/subscriptions', methods=['GET'])
@jwt_required()
def my_subscriptions():
    uid = int(get_jwt_identity())
    subs = Subscription.query.filter_by(user_id=uid).all()
    return jsonify([{"plan_id": s.plan_id} for s in subs])


@users_bp.route('/followed', methods=['GET'])
@jwt_required()
def followed_trainers():
    uid = int(get_jwt_identity())
    follows = Follow.query.filter_by(user_id=uid).all()
    return jsonify([{"trainer_id": f.trainer_id} for f in follows])


@users_bp.route("/follow/<int:tid>", methods=["POST"])
@jwt_required()
def follow(tid):
    uid = int(get_jwt_identity())
    f = Follow(user_id=uid, trainer_id=tid)
    db.session.add(f)
    db.session.commit()
    return jsonify({"msg": "Followed"})


@users_bp.route("/unfollow/<int:tid>", methods=["POST"])
@jwt_required()
def unfollow(tid):
    uid = int(get_jwt_identity())
    Follow.query.filter_by(user_id=uid, trainer_id=tid).delete()
    db.session.commit()
    return jsonify({"msg": "Unfollowed"})


@users_bp.route("/feed")
@jwt_required()
def feed():
    uid = int(get_jwt_identity())
    follows = Follow.query.filter_by(user_id=uid).all()
    trainer_ids = [f.trainer_id for f in follows]
    plans = FitnessPlan.query.options(joinedload(FitnessPlan.trainer)).filter(FitnessPlan.trainer_id.in_(trainer_ids)).all()

    # gather user's subscriptions for quick lookup
    subs = Subscription.query.filter_by(user_id=uid).all()
    subscribed_plan_ids = {s.plan_id for s in subs}

    return jsonify([{
        "id": p.id,
        "title": p.title,
        "trainer_id": p.trainer_id,
        "trainer_name": p.trainer.name if p.trainer else "Unknown",
        "subscribed": p.id in subscribed_plan_ids
    } for p in plans])
