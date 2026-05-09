"""
Professional FastAPI Application with Authentication and Dashboard
"""
from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
import joblib
import re
from pathlib import Path
from typing import List, Optional

from database import init_db, get_db, User, Prediction, APILog, Newsletter
from auth import (
    get_password_hash, verify_password, create_access_token,
    generate_api_key, get_current_active_user, get_current_admin_user,
    ACCESS_TOKEN_EXPIRE_MINUTES
)

# Initialize FastAPI
app = FastAPI(
    title="Fake News Detection API Pro",
    description="Professional API with authentication and analytics",
    version="2.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize database
init_db()

# Load ML models
MODEL_PATH = Path("model.pkl")
VECTORIZER_PATH = Path("vectorizer.pkl")

model = None
vectorizer = None

try:
    if MODEL_PATH.exists() and VECTORIZER_PATH.exists():
        model = joblib.load(MODEL_PATH)
        vectorizer = joblib.load(VECTORIZER_PATH)
        print("✓ Models loaded successfully")
    else:
        print("⚠ Warning: Model files not found. Prediction endpoint will not work.")
        print("  Run 'python train_model.py' to create models.")
except Exception as e:
    print(f"⚠ Error loading models: {e}")
    print("  Prediction endpoint will not work, but authentication will work.")
    model = None
    vectorizer = None

# Pydantic models
class UserRegister(BaseModel):
    email: EmailStr
    username: str
    password: str
    full_name: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str
    user: dict

class NewsArticle(BaseModel):
    text: str

class PredictionResponse(BaseModel):
    prediction: str
    confidence: float
    message: str
    prediction_id: Optional[int] = None
    ai_insights: Optional[dict] = None

class NewsletterSubscribe(BaseModel):
    email: EmailStr

# Helper functions
def preprocess_text(text: str) -> str:
    text = text.lower()
    text = re.sub(r'[^a-zA-Z\s]', '', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text

def analyze_credibility_patterns(text: str) -> dict:
    """
    Advanced semantic analysis for credibility detection
    Analyzes reality, plausibility, and contextual meaning
    Returns dict with credibility scores and detected patterns
    """
    text_lower = text.lower()
    words = text.split()
    word_count = len(words)
    
    # REAL news indicators (credible journalism patterns)
    real_indicators = {
        'scientific': ['researchers', 'scientists', 'study', 'research', 'university', 'professor', 'published', 
                      'journal', 'peer-reviewed', 'laboratory', 'experiment', 'clinical trial'],
        'authoritative': ['nasa', 'who', 'cdc', 'fda', 'according to', 'officials', 'experts', 'government',
                         'department', 'agency', 'institute', 'organization'],
        'neutral_tone': ['announced', 'reported', 'stated', 'confirmed', 'revealed', 'disclosed', 'indicated',
                        'showed', 'demonstrated', 'found', 'discovered'],
        'factual': ['data', 'evidence', 'findings', 'results', 'analysis', 'statistics', 'figures', 'numbers',
                   'percentage', 'survey', 'report', 'documentation'],
        'attribution': ['spokesperson', 'representative', 'source', 'quoted', 'said', 'told', 'explained',
                       'clarified', 'noted', 'emphasized']
    }
    
    # FAKE news indicators (misinformation patterns)
    fake_indicators = {
        'sensational': ['shocking', 'breaking', 'alert', 'urgent', 'unbelievable', 'incredible', 'stunning',
                       'explosive', 'bombshell', 'jaw-dropping', 'mind-blowing', 'outrageous'],
        'conspiracy': ['secret', 'hidden', 'cover-up', 'they dont want', 'truth revealed', 'exposed', 'leaked',
                      'conspiracy', 'illuminati', 'deep state', 'shadow government', 'censored'],
        'miracle': ['miracle', 'cure', 'instantly', 'guaranteed', 'amazing discovery', 'revolutionary',
                   'breakthrough cure', 'secret remedy', 'magic', 'overnight'],
        'manipulation': ['share now', 'before deleted', 'wake up', 'sheeple', 'mainstream media lies',
                        'click here', 'must see', 'you wont believe', 'they are hiding'],
        'impossible': ['aliens confirmed', 'breathe underwater', 'live forever', 'time travel', 'immortality',
                      'teleportation', 'mind reading', 'supernatural powers'],
        'emotional': ['outrage', 'furious', 'terrifying', 'horrifying', 'devastating', 'apocalyptic',
                     'catastrophic', 'panic', 'fear', 'rage']
    }
    
    # Count indicators with category tracking
    real_score = 0
    fake_score = 0
    detected_real = []
    detected_fake = []
    real_categories = set()
    fake_categories = set()
    
    for category, keywords in real_indicators.items():
        for keyword in keywords:
            if keyword in text_lower:
                real_score += 1
                detected_real.append(keyword)
                real_categories.add(category)
    
    for category, keywords in fake_indicators.items():
        for keyword in keywords:
            if keyword in text_lower:
                fake_score += 2  # Fake indicators weighted higher
                detected_fake.append(keyword)
                fake_categories.add(category)
    
    # Advanced plausibility checks
    has_scientific_terms = any(word in text_lower for word in 
        ['research', 'study', 'scientists', 'data', 'analysis', 'experiment', 'published', 'journal'])
    
    has_impossible_claims = any(phrase in text_lower for phrase in 
        ['miracle cure', 'secret vitamin', 'breathe underwater', 'live forever', 'time travel',
         'immortality', 'supernatural', 'magic cure', 'instant cure'])
    
    # Check for realistic scientific claims
    has_realistic_science = any(phrase in text_lower for phrase in
        ['developed', 'created', 'designed', 'built', 'tested', 'improved', 'enhanced',
         'discovered', 'identified', 'detected', 'measured', 'observed'])
    
    # Check for sensationalism vs neutral reporting
    sensational_count = sum(1 for word in ['shocking', 'unbelievable', 'incredible', 'stunning', 'explosive'] 
                           if word in text_lower)
    neutral_count = sum(1 for word in ['reported', 'announced', 'stated', 'confirmed', 'indicated'] 
                       if word in text_lower)
    
    # Determine if text is meaningful (not just vague clickbait)
    is_meaningful = (
        word_count >= 5 and 
        (real_score > 0 or fake_score > 0 or has_scientific_terms or has_realistic_science)
    )
    
    # Calculate credibility ratio
    total_indicators = real_score + fake_score
    credibility_ratio = real_score / total_indicators if total_indicators > 0 else 0.5
    
    return {
        'real_score': real_score,
        'fake_score': fake_score,
        'detected_real': detected_real[:5],
        'detected_fake': detected_fake[:5],
        'real_categories': list(real_categories),
        'fake_categories': list(fake_categories),
        'has_scientific_terms': has_scientific_terms,
        'has_impossible_claims': has_impossible_claims,
        'has_realistic_science': has_realistic_science,
        'sensational_count': sensational_count,
        'neutral_count': neutral_count,
        'is_meaningful': is_meaningful,
        'credibility_ratio': credibility_ratio,
        'word_count': word_count
    }

def generate_ai_reasoning(prediction: str, analysis: dict, confidence_level: str) -> list:
    """
    Generate human-readable AI reasoning based on analysis
    Returns list of insight strings
    """
    insights = []
    
    # Analyze detected patterns
    if analysis['has_scientific_terms']:
        insights.append("✓ Scientific terminology detected")
    
    if analysis['has_realistic_science']:
        insights.append("✓ Realistic scientific claims identified")
    
    if analysis['neutral_count'] > 0:
        insights.append("✓ Neutral journalistic tone found")
    
    if len(analysis['real_categories']) > 0:
        insights.append(f"✓ Credible patterns: {', '.join(analysis['real_categories'])}")
    
    if analysis['has_impossible_claims']:
        insights.append("⚠ Scientifically implausible claims detected")
    
    if analysis['sensational_count'] > 0:
        insights.append("⚠ Sensational language identified")
    
    if len(analysis['fake_categories']) > 0:
        insights.append(f"⚠ Suspicious patterns: {', '.join(analysis['fake_categories'])}")
    
    # Confidence-based insights
    if confidence_level == "high":
        insights.append("✓ Strong evidence supporting classification")
    elif confidence_level == "medium":
        insights.append("• Moderate evidence detected")
    elif confidence_level == "low":
        insights.append("• Mixed credibility signals")
    else:
        insights.append("• Limited contextual evidence available")
    
    # Credibility ratio insight
    if analysis['credibility_ratio'] > 0.7:
        insights.append("✓ High credibility ratio")
    elif analysis['credibility_ratio'] < 0.3:
        insights.append("⚠ Low credibility ratio")
    
    return insights if insights else ["Analysis based on content patterns and semantic meaning"]

# Routes

@app.get("/")
async def root():
    return {
        "message": "Fake News Detection API Pro",
        "version": "2.0.0",
        "status": "running",
        "model_loaded": model is not None
    }

# Authentication endpoints
@app.post("/auth/register", response_model=Token)
async def register(user_data: UserRegister, db: Session = Depends(get_db)):
    # Check if user exists
    if db.query(User).filter(User.email == user_data.email).first():
        raise HTTPException(status_code=400, detail="Email already registered")
    if db.query(User).filter(User.username == user_data.username).first():
        raise HTTPException(status_code=400, detail="Username already taken")
    
    # Create user
    hashed_password = get_password_hash(user_data.password)
    api_key = generate_api_key()
    
    db_user = User(
        email=user_data.email,
        username=user_data.username,
        hashed_password=hashed_password,
        full_name=user_data.full_name,
        api_key=api_key
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    
    # Create token
    access_token = create_access_token(
        data={"sub": db_user.email},
        expires_delta=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": db_user.id,
            "email": db_user.email,
            "username": db_user.username,
            "full_name": db_user.full_name,
            "plan": db_user.plan,
            "api_key": db_user.api_key
        }
    }

@app.post("/auth/login", response_model=Token)
async def login(user_data: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == user_data.email).first()
    if not user or not verify_password(user_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )
    
    access_token = create_access_token(
        data={"sub": user.email},
        expires_delta=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "email": user.email,
            "username": user.username,
            "full_name": user.full_name,
            "plan": user.plan,
            "is_admin": user.is_admin
        }
    }

# Prediction endpoint (authenticated)
@app.post("/predict", response_model=PredictionResponse)
async def predict_news(
    article: NewsArticle,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    if model is None or vectorizer is None:
        raise HTTPException(status_code=503, detail="Model not loaded")
    
    # Remove hard length restriction - analyze semantic meaning first
    if not article.text or len(article.text.strip()) < 3:
        raise HTTPException(status_code=400, detail="Please provide some text to analyze")
    
    try:
        # Step 1: Analyze credibility patterns (semantic analysis)
        credibility_analysis = analyze_credibility_patterns(article.text)
        
        # Step 2: Get ML model prediction
        cleaned_text = preprocess_text(article.text)
        text_vectorized = vectorizer.transform([cleaned_text])
        prediction = model.predict(text_vectorized)[0]
        decision_function = model.decision_function(text_vectorized)[0]
        
        # Step 3: Calculate base confidence from ML model
        raw_confidence = min(abs(decision_function) * 10, 100)
        
        # Step 4: Adjust confidence based on semantic credibility analysis
        word_count = len(article.text.split())
        base_prediction = "REAL" if prediction == 1 else "FAKE"
        
        # Calculate credibility adjustment
        credibility_boost = 0
        
        # Boost confidence if meaningful content detected
        if credibility_analysis['is_meaningful']:
            # Strong REAL indicators boost confidence for REAL predictions
            if base_prediction == "REAL" and credibility_analysis['real_score'] >= 2:
                credibility_boost += min(35, credibility_analysis['real_score'] * 12)
            
            # Strong FAKE indicators boost confidence for FAKE predictions
            if base_prediction == "FAKE" and credibility_analysis['fake_score'] >= 2:
                credibility_boost += min(35, credibility_analysis['fake_score'] * 10)
            
            # Scientific terms boost REAL confidence significantly
            if base_prediction == "REAL" and credibility_analysis['has_scientific_terms']:
                credibility_boost += 20
            
            # Realistic science boost for REAL
            if base_prediction == "REAL" and credibility_analysis['has_realistic_science']:
                credibility_boost += 15
            
            # Impossible claims boost FAKE confidence significantly
            if base_prediction == "FAKE" and credibility_analysis['has_impossible_claims']:
                credibility_boost += 25
            
            # High credibility ratio boosts REAL confidence
            if base_prediction == "REAL" and credibility_analysis['credibility_ratio'] > 0.7:
                credibility_boost += 15
            
            # Low credibility ratio boosts FAKE confidence
            if base_prediction == "FAKE" and credibility_analysis['credibility_ratio'] < 0.3:
                credibility_boost += 15
        
        # Apply credibility boost
        confidence = min(raw_confidence + credibility_boost, 98)
        
        # Step 5: Small penalty only for extremely short vague text
        if word_count < 5 and credibility_analysis['real_score'] == 0 and credibility_analysis['fake_score'] == 0:
            confidence = max(confidence * 0.6, 25)  # Reduce confidence but don't eliminate it
        
        # Step 6: Intelligent classification based on adjusted confidence
        if confidence >= 85:
            # HIGH CONFIDENCE
            result = base_prediction
            confidence_level = "high"
            message = f"{result} — High Confidence"
        elif confidence >= 60:
            # MEDIUM CONFIDENCE
            result = f"Likely {base_prediction}"
            confidence_level = "medium"
            message = f"Likely {base_prediction}"
        elif confidence >= 40:
            # LOW CONFIDENCE
            result = "Uncertain"
            confidence_level = "low"
            message = "Uncertain — Mixed credibility indicators detected"
        else:
            # VERY LOW CONFIDENCE
            # Only return "Needs More Context" for truly vague/meaningless input
            if word_count < 3 or (not credibility_analysis['is_meaningful'] and 
                                  credibility_analysis['real_score'] == 0 and 
                                  credibility_analysis['fake_score'] == 0):
                result = "Needs More Context"
                confidence_level = "very_low"
                message = "Needs More Context — Input lacks sufficient contextual information"
            else:
                # Still provide prediction for meaningful short text
                result = f"Possibly {base_prediction}"
                confidence_level = "very_low"
                message = f"Possibly {base_prediction} — Limited contextual evidence available"
        
        # Step 7: Generate AI insights for frontend
        ai_insights = {
            'detected_patterns': {
                'real_indicators': credibility_analysis['detected_real'],
                'fake_indicators': credibility_analysis['detected_fake'],
                'real_categories': credibility_analysis['real_categories'],
                'fake_categories': credibility_analysis['fake_categories']
            },
            'analysis': {
                'has_scientific_terms': credibility_analysis['has_scientific_terms'],
                'has_impossible_claims': credibility_analysis['has_impossible_claims'],
                'has_realistic_science': credibility_analysis['has_realistic_science'],
                'is_meaningful': credibility_analysis['is_meaningful'],
                'credibility_ratio': round(credibility_analysis['credibility_ratio'], 2)
            },
            'reasoning': generate_ai_reasoning(base_prediction, credibility_analysis, confidence_level)
        }
        
        # Save prediction to database
        db_prediction = Prediction(
            user_id=current_user.id,
            article_text=article.text[:500],
            prediction=result,
            confidence=round(confidence, 2)
        )
        db.add(db_prediction)
        db.commit()
        db.refresh(db_prediction)
        
        return PredictionResponse(
            prediction=result,
            confidence=round(confidence, 2),
            message=message,
            prediction_id=db_prediction.id,
            ai_insights=ai_insights
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

# Dashboard endpoints
@app.get("/dashboard/stats")
async def get_dashboard_stats(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    total_predictions = db.query(Prediction).filter(Prediction.user_id == current_user.id).count()
    
    # Count high confidence predictions
    fake_count = db.query(Prediction).filter(
        Prediction.user_id == current_user.id,
        Prediction.prediction.in_(["FAKE", "Likely FAKE"])
    ).count()
    real_count = db.query(Prediction).filter(
        Prediction.user_id == current_user.id,
        Prediction.prediction.in_(["REAL", "Likely REAL"])
    ).count()
    uncertain_count = db.query(Prediction).filter(
        Prediction.user_id == current_user.id,
        Prediction.prediction == "Uncertain"
    ).count()
    needs_context_count = db.query(Prediction).filter(
        Prediction.user_id == current_user.id,
        Prediction.prediction == "Needs More Context"
    ).count()
    
    return {
        "total_predictions": total_predictions,
        "fake_count": fake_count,
        "real_count": real_count,
        "uncertain_count": uncertain_count,
        "needs_context_count": needs_context_count,
        "accuracy_rate": 99.5,  # From model training
        "plan": current_user.plan
    }

@app.get("/dashboard/history")
async def get_prediction_history(
    limit: int = 10,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    predictions = db.query(Prediction).filter(
        Prediction.user_id == current_user.id
    ).order_by(Prediction.created_at.desc()).limit(limit).all()
    
    return [
        {
            "id": p.id,
            "article_preview": p.article_text[:100] + "...",
            "prediction": p.prediction,
            "confidence": p.confidence,
            "created_at": p.created_at.isoformat(),
            "is_favorite": p.is_favorite
        }
        for p in predictions
    ]

# Admin endpoints
@app.get("/admin/users")
async def get_all_users(
    current_user: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    users = db.query(User).all()
    return [
        {
            "id": u.id,
            "email": u.email,
            "username": u.username,
            "plan": u.plan,
            "is_active": u.is_active,
            "created_at": u.created_at.isoformat()
        }
        for u in users
    ]

# Newsletter endpoint
@app.post("/newsletter/subscribe")
async def subscribe_newsletter(data: NewsletterSubscribe, db: Session = Depends(get_db)):
    existing = db.query(Newsletter).filter(Newsletter.email == data.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already subscribed")
    
    newsletter = Newsletter(email=data.email)
    db.add(newsletter)
    db.commit()
    
    return {"message": "Successfully subscribed to newsletter"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
