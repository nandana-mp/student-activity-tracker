from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

import models
from database import engine, SessionLocal

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
models.Base.metadata.create_all(bind=engine)


# ------------------ MODEL ------------------
class ActivityCreate(BaseModel):
    name: str
    activity: str
    hours: int


# ------------------ HOME ------------------
@app.get("/")
def home():
    return {"message": "Welcome to Student Activity Tracker "}


# ------------------ ADD ACTIVITY ------------------

@app.post("/activities")
def add_activity(activity: ActivityCreate):
    db = SessionLocal()
    try:
        new_activity = models.Activity(
            name     = activity.name,
            activity = activity.activity,
            hours    = activity.hours
        )

        db.add(new_activity)
        db.commit()
        db.refresh(new_activity)

        return {"message": "Activity added successfully"}

    finally:
        db.close()


# ------------------ GET ACTIVITIES ------------------

@app.get("/activities")
def get_activities():
    db = SessionLocal()
    activities = db.query(models.Activity).all()  #  Fetch Data from Database
    db.close()

    return [
        {
            "id": a.id,
            "name": a.name,
            "activity": a.activity,
            "hours": a.hours
        }
        for a in activities
    ]


# ------------------ SUMMARY  ------------------

@app.get("/summary")
def get_summary():
    db = SessionLocal()
    activities = db.query(models.Activity).all()
    db.close()

    total_entities = len(activities)
    total_hours = sum(a.hours for a in activities)

    most_active_user = None
    if activities:
        most_active = max(activities, key=lambda a: a.hours)
        most_active_user = most_active.name

    return {
        "total_entities": total_entities,
        "total_hours": total_hours,
        "most_active_user": most_active_user
    }