"""
Complete Training Script for Fake News Detection
This script trains a PassiveAggressiveClassifier with TF-IDF vectorization
"""
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import PassiveAggressiveClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
import joblib
import re
from datetime import datetime

def preprocess_text(text):
    """Clean and preprocess text"""
    if pd.isna(text):
        return ""
    text = str(text).lower()
    text = re.sub(r'[^a-zA-Z\s]', '', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text

def load_data(fake_path, real_path):
    """Load and combine fake and real news datasets"""
    print("📂 Loading datasets...")
    
    try:
        # Load fake news
        fake_df = pd.read_csv(fake_path)
        fake_df['label'] = 0  # 0 for fake
        print(f"  ✓ Loaded {len(fake_df)} fake news articles")
        
        # Load real news
        real_df = pd.read_csv(real_path)
        real_df['label'] = 1  # 1 for real
        print(f"  ✓ Loaded {len(real_df)} real news articles")
        
        # Combine datasets
        df = pd.concat([fake_df, real_df], ignore_index=True)
        print(f"  ✓ Total articles: {len(df)}")
        
        return df
        
    except FileNotFoundError as e:
        print(f"  ❌ Error: Dataset file not found - {e}")
        print("\n  Please place your Kaggle dataset files in the dataset folder:")
        print("    - Fake.csv")
        print("    - True.csv")
        return None

def train_model(df):
    """Train the fake news detection model"""
    print("\n🔧 Preprocessing data...")
    
    # Combine title and text (adjust column names based on your dataset)
    if 'title' in df.columns and 'text' in df.columns:
        df['content'] = df['title'] + ' ' + df['text']
    elif 'text' in df.columns:
        df['content'] = df['text']
    else:
        print("  ❌ Error: No 'text' or 'title' column found in dataset")
        return None, None
    
    # Preprocess
    df['content'] = df['content'].apply(preprocess_text)
    
    # Remove empty content
    df = df[df['content'].str.len() > 10]
    print(f"  ✓ Preprocessed {len(df)} articles")
    
    # Split data
    print("\n📊 Splitting data...")
    X = df['content']
    y = df['label']
    
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    print(f"  ✓ Training set: {len(X_train)} articles")
    print(f"  ✓ Test set: {len(X_test)} articles")
    
    # Create and fit vectorizer
    print("\n🔤 Creating TF-IDF vectorizer...")
    vectorizer = TfidfVectorizer(
        max_features=5000,
        stop_words='english',
        ngram_range=(1, 2),
        max_df=0.7,
        min_df=2
    )
    
    # FIT the vectorizer on training data (CRITICAL!)
    X_train_tfidf = vectorizer.fit_transform(X_train)
    X_test_tfidf = vectorizer.transform(X_test)
    
    print(f"  ✓ Vocabulary size: {len(vectorizer.vocabulary_)}")
    print(f"  ✓ Feature matrix shape: {X_train_tfidf.shape}")
    
    # Train model
    print("\n🤖 Training PassiveAggressiveClassifier...")
    model = PassiveAggressiveClassifier(
        max_iter=50,
        random_state=42,
        n_jobs=-1
    )
    
    model.fit(X_train_tfidf, y_train)
    print("  ✓ Model training complete!")
    
    # Evaluate
    print("\n📈 Evaluating model...")
    y_pred = model.predict(X_test_tfidf)
    accuracy = accuracy_score(y_test, y_pred)
    
    print(f"  ✓ Accuracy: {accuracy * 100:.2f}%")
    print("\n  Classification Report:")
    print(classification_report(y_test, y_pred, target_names=['FAKE', 'REAL']))
    
    print("\n  Confusion Matrix:")
    cm = confusion_matrix(y_test, y_pred)
    print(f"    True Negatives (Fake as Fake): {cm[0][0]}")
    print(f"    False Positives (Fake as Real): {cm[0][1]}")
    print(f"    False Negatives (Real as Fake): {cm[1][0]}")
    print(f"    True Positives (Real as Real): {cm[1][1]}")
    
    return model, vectorizer

def save_models(model, vectorizer):
    """Save trained model and vectorizer"""
    print("\n💾 Saving models...")
    
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    
    # Save with timestamp (backup)
    model_backup = f"model_{timestamp}.pkl"
    vectorizer_backup = f"vectorizer_{timestamp}.pkl"
    
    joblib.dump(model, model_backup)
    joblib.dump(vectorizer, vectorizer_backup)
    print(f"  ✓ Backup saved: {model_backup}")
    print(f"  ✓ Backup saved: {vectorizer_backup}")
    
    # Save as main files (for API)
    joblib.dump(model, 'model.pkl')
    joblib.dump(vectorizer, 'vectorizer.pkl')
    print("  ✓ Saved: model.pkl")
    print("  ✓ Saved: vectorizer.pkl")
    
    # Verify
    print("\n✅ Verifying saved files...")
    try:
        loaded_model = joblib.load('model.pkl')
        loaded_vectorizer = joblib.load('vectorizer.pkl')
        
        # Test transformation
        test_text = ["This is a test article about news"]
        test_tfidf = loaded_vectorizer.transform(test_text)
        test_pred = loaded_model.predict(test_tfidf)
        
        print("  ✓ Model loaded successfully")
        print("  ✓ Vectorizer loaded successfully")
        print("  ✓ Test prediction works!")
        print(f"  ✓ Test result: {'REAL' if test_pred[0] == 1 else 'FAKE'}")
        
    except Exception as e:
        print(f"  ❌ Verification failed: {e}")

def main():
    print("=" * 70)
    print("🔍 Fake News Detection - Model Training")
    print("=" * 70)
    
    # Dataset paths (adjust if needed)
    fake_path = "../dataset/Fake.csv"
    real_path = "../dataset/True.csv"
    
    # Load data
    df = load_data(fake_path, real_path)
    
    if df is None:
        print("\n❌ Training aborted: Could not load datasets")
        print("\nPlease download the Kaggle Fake and Real News Dataset:")
        print("https://www.kaggle.com/datasets/clmentbisaillon/fake-and-real-news-dataset")
        return
    
    # Train model
    model, vectorizer = train_model(df)
    
    if model is None or vectorizer is None:
        print("\n❌ Training failed")
        return
    
    # Save models
    save_models(model, vectorizer)
    
    print("\n" + "=" * 70)
    print("✨ Training Complete!")
    print("=" * 70)
    print("\nNext steps:")
    print("1. The model files are saved in the backend folder")
    print("2. Restart your FastAPI server: python app.py")
    print("3. Test the API at http://localhost:3000")
    print("\n" + "=" * 70)

if __name__ == "__main__":
    main()
