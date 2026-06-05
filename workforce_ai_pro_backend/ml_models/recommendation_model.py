import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
import joblib

MODEL_PATH = "ml_models/recommendation_model.pkl"

def train_recommendation_model(dataset_path: str):
    # Load dataset
    df = pd.read_csv(dataset_path)

    # Example features: performance_score, attendance_rate, department
    X = df[["performance_score", "attendance_rate"]]
    y = df["recommendation_label"]  # 0 = No suggestion, 1 = Suggest improvement

    # Train/test split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    # Train model
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)

    # Evaluate
    y_pred = model.predict(X_test)
    print("Recommendation Model Accuracy:", accuracy_score(y_test, y_pred))

    # Save model
    joblib.dump(model, MODEL_PATH)
    return model

def load_recommendation_model():
    return joblib.load(MODEL_PATH)

def predict_recommendation(performance_score: float, attendance_rate: float):
    model = load_recommendation_model()
    prediction = model.predict([[performance_score, attendance_rate]])
    return int(prediction[0])
