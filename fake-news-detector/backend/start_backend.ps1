# PowerShell script to start the backend server properly

Write-Host "🚀 Starting Fake News Detection Backend..." -ForegroundColor Cyan
Write-Host ""

# Check if virtual environment exists
if (-not (Test-Path "venv")) {
    Write-Host "❌ Virtual environment not found!" -ForegroundColor Red
    Write-Host "Creating virtual environment..." -ForegroundColor Yellow
    python -m venv venv
    Write-Host "✓ Virtual environment created" -ForegroundColor Green
}

# Activate virtual environment
Write-Host "Activating virtual environment..." -ForegroundColor Yellow
& "venv\Scripts\Activate.ps1"

# Upgrade scikit-learn in venv
Write-Host "Checking scikit-learn version..." -ForegroundColor Yellow
python -m pip install --upgrade scikit-learn --quiet

# Check if model files exist
if (-not (Test-Path "model.pkl")) {
    Write-Host "⚠️  model.pkl not found!" -ForegroundColor Yellow
    Write-Host "Please train the model first: python train_model.py" -ForegroundColor Yellow
}

if (-not (Test-Path "vectorizer.pkl")) {
    Write-Host "⚠️  vectorizer.pkl not found!" -ForegroundColor Yellow
    Write-Host "Please train the model first: python train_model.py" -ForegroundColor Yellow
}

# Start the server
Write-Host ""
Write-Host "Starting FastAPI server..." -ForegroundColor Green
Write-Host "API will be available at: http://localhost:8000" -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

python app.py
