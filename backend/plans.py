from flask import Blueprint, request, jsonify
from models import FitnessPlan, Subscription
from db import db
from flask_jwt_extended import jwt_required, get_jwt_identity, verify_jwt_in_request
from middleware import trainer_only
from sqlalchemy.orm import joinedload

plans_bp = Blueprint("plans", __name__)

@plans_bp.route("/plans", methods=["POST"])
@jwt_required()
@trainer_only
def create_plan():
    u = int(get_jwt_identity())
    d = request.json
    plan = FitnessPlan(
        title=d["title"],
        description=d["description"],
        price=d["price"],
        duration=d["duration"],
        trainer_id=u
    )
    db.session.add(plan)
    db.session.commit()
    return jsonify({"msg": "Plan created"})


@plans_bp.route("/plans", methods=["GET"])
def all_plans():
    plans = FitnessPlan.query.options(joinedload(FitnessPlan.trainer)).all()
    return jsonify([{
        "id": p.id,
        "title": p.title,
        "price": p.price,
        "duration": p.duration,
        "trainer_name": p.trainer.name if p.trainer else "Unknown"
    } for p in plans])


@plans_bp.route("/plans/my", methods=["GET"])
@jwt_required()
@trainer_only
def my_plans():
    u = int(get_jwt_identity())
    plans = FitnessPlan.query.filter_by(trainer_id=u).all()
    return jsonify([{
        "id": p.id,
        "title": p.title,
        "description": p.description,
        "price": p.price,
        "duration": p.duration
    } for p in plans])


@plans_bp.route("/plans/<int:pid>", methods=["GET"])
def plan_details(pid):
    # allow anonymous users; if JWT present, we will detect subscription
    try:
        verify_jwt_in_request(optional=True)
        u = get_jwt_identity()
        if u:
            u = int(u)
    except Exception:
        u = None

    plan = FitnessPlan.query.get(pid)
    if not plan:
        return jsonify({"msg": "Plan not found"}), 404

    subscribed = None
    if u:
        subscribed = Subscription.query.filter_by(user_id=u, plan_id=pid).first()

    if subscribed:
        return jsonify({
            "id": plan.id,
            "title": plan.title,
            "description": plan.description,
            "price": plan.price,
            "duration": plan.duration,
            "trainer_name": plan.trainer.name if plan.trainer else "Unknown"
        })
    else:
        return jsonify({
            "id": plan.id,
            "title": plan.title,
            "price": plan.price,
            "trainer_name": plan.trainer.name if plan.trainer else "Unknown"
        })


@plans_bp.route("/subscribe/<int:pid>", methods=["POST"])
@jwt_required()
def subscribe(pid):
    u = int(get_jwt_identity())
    sub = Subscription(user_id=u, plan_id=pid)
    db.session.add(sub)
    db.session.commit()
    return jsonify({"msg": "Subscription successful"})


@plans_bp.route("/plans/<int:pid>", methods=["PUT"])
@jwt_required()
@trainer_only
def edit_plan(pid):
    u = int(get_jwt_identity())
    plan = FitnessPlan.query.get(pid)
    if not plan or plan.trainer_id != u:
        return jsonify({"msg": "Unauthorized"}), 403

    d = request.json
    plan.title = d.get("title", plan.title)
    plan.description = d.get("description", plan.description)
    plan.price = d.get("price", plan.price)
    plan.duration = d.get("duration", plan.duration)
    db.session.commit()
    return jsonify({"msg": "Plan updated"})


@plans_bp.route("/plans/<int:pid>", methods=["DELETE"])
@jwt_required()
@trainer_only
def delete_plan(pid):
    u = int(get_jwt_identity())
    plan = FitnessPlan.query.get(pid)
    if not plan or plan.trainer_id != u:
        return jsonify({"msg": "Unauthorized"}), 403

    db.session.delete(plan)
    db.session.commit()
    return jsonify({"msg": "Plan deleted"})
