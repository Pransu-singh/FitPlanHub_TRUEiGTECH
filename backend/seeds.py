from db import db
from models import User, FitnessPlan
from werkzeug.security import generate_password_hash

# Run this script with the Flask app running to add demo data

def seed(app):
    with app.app_context():
        # create two trainers and two users
        t1 = User(name='Alex Trainer', email='alex@trainer.com', password=generate_password_hash('pass123'), role='TRAINER')
        t2 = User(name='Maya Trainer', email='maya@trainer.com', password=generate_password_hash('pass123'), role='TRAINER')
        u1 = User(name='Demo User', email='demo@user.com', password=generate_password_hash('pass123'), role='USER')
        db.session.add_all([t1, t2, u1])
        db.session.commit()

        p1 = FitnessPlan(title='Fat Loss Beginner', description='30 day fat loss beginner plan', price=19.99, duration=30, trainer_id=t1.id)
        p2 = FitnessPlan(title='Muscle Gain Starter', description='8-week hypertrophy plan', price=29.99, duration=56, trainer_id=t2.id)
        db.session.add_all([p1, p2])
        db.session.commit()
        print('Seeded demo users and plans')

if __name__ == '__main__':
    from app import app
    seed(app)
