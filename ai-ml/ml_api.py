from fastapi import FastAPI
from pydantic import BaseModel

from predict import predict_risk

app = FastAPI(title="ElderEase ML API")


class HealthData(BaseModel):
    heartRate: float
    spo2: float
    temperature: float


@app.get("/")
def root():
    return {"message": "ElderEase ML API is running"}


@app.post("/predict")
def predict(data: HealthData):
    return predict_risk(
        heart_rate=data.heartRate,
        spo2=data.spo2,
        temperature=data.temperature
    )