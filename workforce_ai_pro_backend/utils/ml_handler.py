import os
import joblib

# Build absolute path to the model file
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "..", "ml_models", "attrition_model.pkl")

class MLHandler:
    def __init__(self, model_path: str = MODEL_PATH):
        try:
            self.model = joblib.load(model_path)
        except Exception as e:
            raise RuntimeError(f"Error loading ML model: {e}")

    def predict(self, features: list) -> dict:
        """
        Run prediction and return risk percentage + confidence score.
        Example input: [age, tenure, salary, department_code]
        """
        y_pred = self.model.predict([features])[0]
        y_prob = self.model.predict_proba([features])[0]

        return {
            "prediction": int(y_pred),
            "risk_percentage": round(y_prob[1] * 100, 2),
            "confidence_score": round(max(y_prob) * 100, 2)
        }
