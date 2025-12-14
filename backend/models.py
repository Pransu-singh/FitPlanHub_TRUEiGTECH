from db import db


class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100))
    email = db.Column(db.String(100), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)
    role = db.Column(db.String(20), nullable=False)  # USER / TRAINER (stored uppercase)

    plans = db.relationship('FitnessPlan', backref='trainer', lazy=True)
    subscriptions = db.relationship('Subscription', backref='user', lazy=True)
    # follows: relationships for users following trainers
    follows = db.relationship('Follow', foreign_keys='Follow.user_id', backref='follower', lazy=True)
    followers = db.relationship('Follow', foreign_keys='Follow.trainer_id', backref='trainer_rel', lazy=True)


class FitnessPlan(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    price = db.Column(db.Float, default=0.0)
    duration = db.Column(db.Integer, comment='Duration in days')
    trainer_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)

    subscriptions = db.relationship('Subscription', backref='plan', lazy=True)


class Subscription(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    plan_id = db.Column(db.Integer, db.ForeignKey('fitness_plan.id'), nullable=False)


class Follow(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    trainer_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
