# PowerShell script to copy model files from dataset to backend

Write-Host "🔍 Searching for model files in dataset folder..." -ForegroundColor Cyan

$datasetPath = "dataset"
$backendPath = "backend"

# Find all .pkl files in dataset
$pklFiles = Get-ChildItem -Path $datasetPath -Filter "*.pkl"

if ($pklFiles.Count -eq 0) {
    Write-Host "❌ No .pkl files found in dataset folder!" -ForegroundColor Red
    exit 1
}

Write-Host "`nFound $($pklFiles.Count) file(s):" -ForegroundColor Yellow
foreach ($file in $pklFiles) {
    $sizeMB = [math]::Round($file.Length / 1MB, 2)
    Write-Host "  - $($file.Name) ($sizeMB MB)" -ForegroundColor White
}

# Copy and rename files
foreach ($file in $pklFiles) {
    if ($file.Name -like "*vectorizer*") {
        $destination = Join-Path $backendPath "vectorizer.pkl"
        Copy-Item -Path $file.FullName -Destination $destination -Force
        Write-Host "✅ Copied $($file.Name) → vectorizer.pkl" -ForegroundColor Green
    }
    elseif ($file.Name -like "*model*") {
        $destination = Join-Path $backendPath "model.pkl"
        Copy-Item -Path $file.FullName -Destination $destination -Force
        Write-Host "✅ Copied $($file.Name) → model.pkl" -ForegroundColor Green
    }
    else {
        Write-Host "⚠️  Unknown file: $($file.Name) - skipping" -ForegroundColor Yellow
    }
}

Write-Host "`n📋 Checking backend folder..." -ForegroundColor Cyan
$backendFiles = @("model.pkl", "vectorizer.pkl")
$allPresent = $true

foreach ($fileName in $backendFiles) {
    $filePath = Join-Path $backendPath $fileName
    if (Test-Path $filePath) {
        $size = [math]::Round((Get-Item $filePath).Length / 1MB, 2)
        Write-Host "  ✓ $fileName ($size MB)" -ForegroundColor Green
    }
    else {
        Write-Host "  ✗ $fileName - MISSING" -ForegroundColor Red
        $allPresent = $false
    }
}

if ($allPresent) {
    Write-Host "`n🎉 All model files are ready!" -ForegroundColor Green
    Write-Host "You can now start the backend server:" -ForegroundColor Cyan
    Write-Host "  cd backend" -ForegroundColor White
    Write-Host "  python app.py" -ForegroundColor White
}
else {
    Write-Host "`n⚠️  Some files are missing. Please ensure you have both:" -ForegroundColor Yellow
    Write-Host "  - model.pkl (trained classifier)" -ForegroundColor White
    Write-Host "  - vectorizer.pkl (TF-IDF vectorizer)" -ForegroundColor White
}
