from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import pandas as pd
import numpy as np
import os
import joblib
import warnings

# Suppress harmless sklearn unpickling version warnings across different scikit-learn installations
try:
    from sklearn.exceptions import InconsistentVersionWarning
    warnings.filterwarnings("ignore", category=InconsistentVersionWarning)
except ImportError:
    pass
warnings.filterwarnings("ignore", category=UserWarning)
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, mean_absolute_error

app = FastAPI(title="Travel Budget Predictor API (ML Service)")

# Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount Scikit-Learn Content-Based Recommendation Engine from separate module
from recommendation_model import router as recommendation_router
app.include_router(recommendation_router)

MODEL_FILE = "trained_budget_models.pkl"
DATASET_FILE = "travel_costs.csv"


# Request Schema matching Next.js payload
class BudgetRequest(BaseModel):
    days: int = Field(..., gt=0, description="Duration in days")
    travelers: int = Field(..., gt=0, description="Number of travelers")
    travel_style: str = Field(default="Mid-range")
    accommodation_type: str = Field(default="Hotel")
    transportation_type: str = Field(default="Public")
    city_tier: str = Field(default="Tier1")


def train_and_evaluate_models():
    """Reads travel_costs.csv, trains Random Forest Regression pipelines for daily rates,

    evaluates performance metrics, and saves trained models to disk.

    """
    if not os.path.exists(DATASET_FILE):
        raise FileNotFoundError(
            f"Dataset '{DATASET_FILE}' not found! Run preprocess_dataset.py first."
        )

    print(f"Loading dataset from {DATASET_FILE}...")
    df = pd.read_csv(DATASET_FILE)

    # Feature matrix
    feature_cols = [
        'days',
        'travelers',
        'travel_style',
        'accommodation_type',
        'transportation_type',
        'city_tier',
    ]
    X = df[feature_cols]

    # Categorical features requiring One-Hot Encoding
    categorical_features = [
        'travel_style',
        'accommodation_type',
        'transportation_type',
        'city_tier',
    ]

    preprocessor = ColumnTransformer(
        transformers=[
            (
                'cat',
                OneHotEncoder(handle_unknown='ignore', sparse_output=False),
                categorical_features,
            )
        ],
        remainder='passthrough',
    )

    targets = [
        'accommodation_cost',
        'food_cost',
        'activities_cost',
        'transport_cost',
    ]
    trained_models = {}

    print("\n--- Training Machine Learning Models ---")
    for target in targets:
        y = df[target]

        # Train/Test Split (80/20) for accuracy evaluation
        X_train, X_test, y_train, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42
        )

        pipeline = Pipeline(
            steps=[
                ('preprocessor', preprocessor),
                (
                    'regressor',
                    RandomForestRegressor(n_estimators=100, random_state=42),
                ),
            ]
        )

        pipeline.fit(X_train, y_train)

        # Evaluation metrics
        predictions = pipeline.predict(X_test)
        r2 = r2_score(y_test, predictions)
        mae = mean_absolute_error(y_test, predictions)

        print(f"[{target.upper()}] R² Score: {r2:.3f} | MAE: ${mae:.2f}/day")

        # Retrain pipeline on full dataset for optimal production accuracy
        pipeline.fit(X, y)
        trained_models[target] = pipeline

    # Save trained models to disk
    joblib.dump(trained_models, MODEL_FILE)
    print("----------------------------------------")
    print(f"All models successfully trained and saved to '{MODEL_FILE}'\n")

    return trained_models


# Load pre-trained models on startup or trigger training
if os.path.exists(MODEL_FILE):
    try:
        ml_models = joblib.load(MODEL_FILE)
        print(
            f"Loaded existing pre-trained model pipeline from '{MODEL_FILE}'."
        )
    except Exception as e:
        print(f"Failed to load existing model: {e}. Retraining...")
        ml_models = train_and_evaluate_models()
else:
    ml_models = train_and_evaluate_models()


@app.get("/")
def health_check():
    return {"status": "ok", "message": "Travel Budget ML Service is operational."}


@app.post("/predict-budget")
async def predict_budget(req: BudgetRequest):
    try:
        # Convert request payload to DataFrame format expected by scikit-learn
        input_data = pd.DataFrame([
            {
                'days': req.days,
                'travelers': req.travelers,
                'travel_style': req.travel_style,
                'accommodation_type': req.accommodation_type,
                'transportation_type': req.transportation_type,
                'city_tier': req.city_tier,
            }
        ])

        # Predict daily per-person rates from ML models
        daily_acc = float(
            ml_models['accommodation_cost'].predict(input_data)[0]
        )
        daily_food = float(ml_models['food_cost'].predict(input_data)[0])
        daily_act = float(ml_models['activities_cost'].predict(input_data)[0])
        daily_trans = float(ml_models['transport_cost'].predict(input_data)[0])

        # Multiply by total duration and traveler count
        multiplier = req.days * req.travelers

        total_acc = max(0.0, round(daily_acc * multiplier, 2))
        total_food = max(0.0, round(daily_food * multiplier, 2))
        total_act = max(0.0, round(daily_act * multiplier, 2))
        total_trans = max(0.0, round(daily_trans * multiplier, 2))

        grand_total = round(
            total_acc + total_food + total_act + total_trans, 2
        )
        daily_avg = round(grand_total / multiplier, 2)

        return {
            "grand_total_usd": grand_total,
            "breakdown": {
                "accommodation": total_acc,
                "food": total_food,
                "activities": total_act,
                "transportation": total_trans,
            },
            "daily_per_person_avg": daily_avg,
        }

    except Exception as e:
        raise HTTPException(
            status_code=500, detail=f"Prediction Error: {str(e)}"
        )


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)