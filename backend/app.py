from flask import Flask, request, jsonify
from flask_cors import CORS
from models import db, Mood, User, Activity
from datetime import datetime



app = Flask(__name__)
CORS(app)

# SQLite database
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///wellness.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

# Create tables
with app.app_context():
    db.create_all()

@app.route("/api/register", methods=["POST"])
def register():
    data = request.json

    # check if email already exists
    existing_user = User.query.filter_by(email=data["email"]).first()

    if existing_user:
        return {"message": "Email already registered"}, 400

    user = User(
        name=data["name"],
        email=data["email"],
        password=data["password"]
    )

    db.session.add(user)
    db.session.commit()

    return {"message": "User registered"}


@app.route("/api/login", methods=["POST"])
def login():
    data = request.json

    user = User.query.filter_by(
        email=data["email"],
        password=data["password"]
    ).first()

    if user:
        return {
            "message": "Login success",
            "user_id": user.id
        }
    else:
        return {"message": "Invalid credentials"}, 401


# POST mood
@app.route("/api/moods", methods=["POST"])
def add_mood():
    data = request.json

    mood = Mood(
        user_id=data["user_id"],
        mood=data["mood"],
        note=data.get("note"),
        date=datetime.now()
    )

    db.session.add(mood)
    db.session.commit()

    return jsonify({"message": "Mood saved"})

@app.route("/api/moods/<int:user_id>", methods=["GET"])
def get_moods(user_id):
    moods = Mood.query.filter_by(user_id=user_id).all()

    result = []

    for m in moods:
        result.append({
            "mood": m.mood,
            "date": m.date.strftime("%Y-%m-%d")
        })

    return jsonify(result)

@app.route("/api/activity", methods=["POST"])
def add_activity():
    data = request.json

    activity = Activity(
        user_id=data["user_id"],
        activity=data["activity"],
        duration=data["duration"],
        date=datetime.now()
    )

    db.session.add(activity)
    db.session.commit()

    return {"message": "Activity saved"}

# GET activities for a user
@app.route("/api/activity/<int:user_id>", methods=["GET"])
def get_activities(user_id):
    activities = Activity.query.filter_by(user_id=user_id).all()

    result = []

    for a in activities:
        result.append({
            "activity": a.activity,
            "duration": a.duration,
            "date": a.date.strftime("%Y-%m-%d")
        })

    return jsonify(result)



# Test route
@app.route("/")
def home():
    return {"msg": "API running"}

if __name__ == "__main__":
    app.run(debug=True, use_reloader=False)
