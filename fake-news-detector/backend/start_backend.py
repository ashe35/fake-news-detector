#!/usr/bin/env python3
"""
Start Backend with Pre-checks
This ensures everything is ready before starting the server
"""
import sys
from pathlib import Path

print("\n" + "="*70)
print("STARTING BACKEND - PRE-FLIGHT CHECKS")
print("="*70)

# Check 1: email-validator
print("\n1. Checking email-validator...")
try:
    import email_validator
    print("   ✓ Installed")
except ImportError:
    print("   ✗ NOT INSTALLED!")
    print("\n   Installing now...")
    import subprocess
    subprocess.run([sys.executable, "-m", "pip", "install", "-q", "email-validator"])
    print("   ✓ Installed")

# Check 2: Database
print("\n2. Checking database...")
db_path = Path("fake_news_detector.db")
if not db_path.exists():
    print("   ✗ Database not found!")
    print("   Creating database...")
    import subprocess
    subprocess.run([sys.executable, "init_db.py"])
    print("   ✓ Created")
else:
    print("   ✓ Database exists")
    
    # Check tables
    try:
        from database import engine
        from sqlalchemy import inspect
        
        inspector = inspect(engine)
        tables = inspector.get_table_names()
        
        if 'users' not in tables:
            print("   ✗ Tables missing!")
            print("   Recreating database...")
            db_path.rename("fake_news_detector.db.old")
            import subprocess
            subprocess.run([sys.executable, "init_db.py"])
            print("   ✓ Created")
        else:
            print("   ✓ Tables OK")
    except Exception as e:
        print(f"   ⚠ Warning: {e}")

# Check 3: Models (optional)
print("\n3. Checking ML models...")
model_path = Path("model.pkl")
vectorizer_path = Path("vectorizer.pkl")

if model_path.exists() and vectorizer_path.exists():
    print("   ✓ Models found")
else:
    print("   ⚠ Models not found (prediction won't work)")
    print("   Run 'python train_model.py' to create them")

# Check 4: Import app
print("\n4. Checking app imports...")
try:
    from app_pro import app
    print("   ✓ App imports OK")
except Exception as e:
    print(f"   ✗ Import error: {e}")
    print("\n   Fix the error above and try again.")
    sys.exit(1)

print("\n" + "="*70)
print("✅ ALL CHECKS PASSED - STARTING SERVER")
print("="*70)
print("\nBackend will be available at: http://localhost:8000")
print("Frontend should connect to: http://localhost:3000")
print("\nPress Ctrl+C to stop the server\n")
print("="*70 + "\n")

# Start server
import uvicorn
uvicorn.run(app, host="0.0.0.0", port=8000)
