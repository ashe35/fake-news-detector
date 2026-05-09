from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pickle
import re
from pathlib import Path
import joblib

app = FastAPI(title="Fake News Detection API")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model and vectorizer
MODEL_PATH = Path("model.pkl")
VECTORIZER_PATH = Path("vectorizer.pkl")

model = None
vectorizer = None

print("Loading models with joblib...")
try:
    model = joblib.load(MODEL_PATH)
    vectorizer = joblib.load(VECTORIZER_PATH)
    print(f"✓ Model and vectorizer loaded successfully")
    print(f"  Vectorizer vocabulary size: {len(vectorizer.vocabulary_)}")
    print(f"  Vectorizer has idf_: {hasattr(vectorizer, 'idf_')}")
except FileNotFoundError:
    print("⚠ Model files not found. Please train the model first.")
except Exception as e:
    print(f"⚠ Error loading models: {e}")
    import traceback
    traceback.print_exc()

if model is None or vectorizer is None:
    print("⚠ Could not load model files")

class NewsArticle(BaseModel):
    text: str

class PredictionResponse(BaseModel):
    prediction: str
    confidence: float
    message: str

def preprocess_text(text: str) -> str:
    """Clean and preprocess text"""
    text = text.lower()
    text = re.sub(r'[^a-zA-Z\s]', '', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text

@app.get("/")
async def root():
    return {
        "message": "Fake News Detection API",
        "status": "running",
        "model_loaded": model is not None
    }

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "model_loaded": model is not None,
        "vectorizer_loaded": vectorizer is not None
    }

@app.post("/predict", response_model=PredictionResponse)
async def predict_news(article: NewsArticle):
    if model is None or vectorizer is None:
        raise HTTPException(
            status_code=503,
            detail="Model not loaded. Please train the model first."
        )
    
    if not article.text or len(article.text.strip()) < 10:
        raise HTTPException(
            status_code=400,
            detail="Article text is too short. Please provide a valid news article."
        )
    
    try:
        # Preprocess text
        cleaned_text = preprocess_text(article.text)
        
        # Vectorize
        text_vectorized = vectorizer.transform([cleaned_text])
        
        # Predict
        prediction = model.predict(text_vectorized)[0]
        
        # Get confidence score
        decision_function = model.decision_function(text_vectorized)[0]
        confidence = abs(decision_function)
        confidence_percentage = min(confidence * 10, 100)
        
        result = "REAL" if prediction == 1 else "FAKE"
        
        return PredictionResponse(
            prediction=result,
            confidence=round(confidence_percentage, 2),
            message=f"This article is predicted to be {result}"
        )
    
    except Exception as e:
        import traceback
        error_details = traceback.format_exc()
        print(f"Error details:\n{error_details}")
        raise HTTPException(
            status_code=500,
            detail=f"Prediction error: {str(e)}"
        )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
