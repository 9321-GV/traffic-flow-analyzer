from fastapi import FastAPI
import joblib
import numpy as np
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # development ke liye
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# load trained model
model = joblib.load("model/traffic_model.pkl")

@app.get("/")
def home():
    return {"message": "Traffic Flow Prediction API"}

@app.get("/predict")
def predict(vehicle_count:int, speed:int, weather:int, time:int):

    data = np.array([[vehicle_count, speed, weather, time]])

    prediction = model.predict(data)
    probability = model.predict_proba(data)

    confidence = round(max(probability[0]) * 100, 2)

    return {
        "traffic_prediction": prediction[0],
        "confidence": confidence
    }