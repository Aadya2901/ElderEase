from pathlib import Path
import pickle

BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "model.pkl"


def load_model():
    with open(MODEL_PATH, "rb") as file:
        return pickle.load(file)


def predict_risk(heart_rate, spo2, temperature):
    model = load_model()

    values = [[
        float(heart_rate),
        float(spo2),
        float(temperature)
    ]]

    prediction = model.predict(values)[0]

    probabilities = model.predict_proba(values)[0]
    classes = list(model.classes_)
    index = classes.index(prediction)

    confidence = float(probabilities[index])

    return {
        "riskLevel": str(prediction),
        "confidence": round(confidence, 4),
        "features": {
            "heartRate": float(heart_rate),
            "spo2": float(spo2),
            "temperature": float(temperature)
        }
    }


if __name__ == "__main__":
    result = predict_risk(
        heart_rate=128,
        spo2=89,
        temperature=38.7
    )

    print("Risk Level:", result["riskLevel"])
    print("Confidence:", result["confidence"] * 100, "%")