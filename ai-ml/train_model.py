"""
ElderEase - AI/ML health-risk model training

This model is a prototype risk classifier trained on synthetic data.
It is NOT a clinical diagnostic model.
"""

from pathlib import Path
import pickle

import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
from sklearn.model_selection import train_test_split


BASE_DIR = Path(__file__).resolve().parent
DATA_PATH = BASE_DIR / "dataset" / "health_data.csv"
MODEL_PATH = BASE_DIR / "model.pkl"
RESULTS_DIR = BASE_DIR / "evaluation"
RESULTS_DIR.mkdir(exist_ok=True)
RESULTS_PATH = RESULTS_DIR / "results.txt"

FEATURES = ["heartRate", "spo2", "temperature"]
TARGET = "riskLevel"


def main():
    if not DATA_PATH.exists():
        raise FileNotFoundError(f"Dataset not found: {DATA_PATH}")

    df = pd.read_csv(DATA_PATH)

    required_columns = FEATURES + [TARGET]
    missing = [col for col in required_columns if col not in df.columns]
    if missing:
        raise ValueError(f"Missing columns: {missing}")

    X = df[FEATURES]
    y = df[TARGET]

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.20,
        random_state=42,
        stratify=y,
    )

    model = RandomForestClassifier(
        n_estimators=150,
        random_state=42,
        class_weight="balanced",
    )

    model.fit(X_train, y_train)
    predictions = model.predict(X_test)

    accuracy = accuracy_score(y_test, predictions)
    report = classification_report(y_test, predictions, zero_division=0)
    matrix = confusion_matrix(y_test, predictions, labels=model.classes_)

    with open(MODEL_PATH, "wb") as file:
        pickle.dump(model, file)

    with open(RESULTS_PATH, "w", encoding="utf-8") as file:
        file.write("ElderEase Prototype ML Evaluation\n")
        file.write("=" * 40 + "\n")
        file.write("Model: Random Forest Classifier\n")
        file.write("Dataset: Synthetic prototype health data\n")
        file.write("Features: heartRate, spo2, temperature\n")
        file.write(f"Training samples: {len(X_train)}\n")
        file.write(f"Test samples: {len(X_test)}\n")
        file.write(f"Accuracy: {accuracy:.4f}\n\n")
        file.write("Classification Report\n")
        file.write("-" * 40 + "\n")
        file.write(report)
        file.write("\nConfusion Matrix\n")
        file.write("-" * 40 + "\n")
        file.write(f"Labels: {list(model.classes_)}\n")
        file.write(str(matrix))
        file.write("\n\nNote: This model is a software prototype and is not clinically validated.\n")

    print(f"Model saved to: {MODEL_PATH}")
    print(f"Evaluation saved to: {RESULTS_PATH}")
    print(f"Accuracy: {accuracy:.4f}")
    print("\nClassification report:")
    print(report)


if __name__ == "__main__":
    main()
