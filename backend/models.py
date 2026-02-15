from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class Mood(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer)
    mood = db.Column(db.String(50))
    note = db.Column(db.Text)
    date = db.Column(db.DateTime)

class Activity(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer)
    activity = db.Column(db.String(100))
    duration = db.Column(db.Integer)
    date = db.Column(db.DateTime)


class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100))
    email = db.Column(db.String(120), unique=True)
    password = db.Column(db.String(200))

