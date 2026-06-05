import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error
import joblib

MODEL_PATH = "ml_models/stability_model.pkl"

def train_stability_model(dataset_path: str):
    # Load dataset
    df = pd.read_csv(dataset_path)

    # Example features: total_employees, attrition_count
    X = df[["total_employees", "attrition_count"]]
    y = df["stability_score"]  # Pre-calculated stability score in dataset

    # Train/test split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    # Train model
    model = LinearRegression()
    model.fit(X_train, y_train)

    # Evaluate
    y_pred = model.predict(X_test)
    print("Stability Model MSE:", mean_squared_error(y_test, y_pred))

    # Save model
    joblib.dump(model, MODEL_PATH)
    return model

def load_stability_model():
    return joblib.load(MODEL_PATH)

def predict_stability(total_employees: int, attrition_count: int):
    model = load_stability_model()
    prediction = model.predict([[total_employees, attrition_count]])
    return float(prediction[0])
