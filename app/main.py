from fastapi import FastAPI
from app.database import Base, engine
from app.models import user
from app.routes import auth

app = FastAPI()

Base.metadata.create_all(bind=engine)

app.include_router(auth.router)

@app.get("/")
def home():
    return {"message": "Hackathon API is running 🚀"}