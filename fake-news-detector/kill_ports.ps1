# Kill processes using ports 8000 and 3000
Write-Host "======================================" -ForegroundColor Cyan
Write-Host "Killing processes on ports 8000 & 3000" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan

# Find and kill process on port 8000
Write-Host "`nChecking port 8000..." -ForegroundColor Yellow
$port8000 = netstat -ano | Select-String ":8000" | Select-String "LISTENING"
if ($port8000) {
    $pid = ($port8000 -split '\s+')[-1]
    Write-Host "Found process $pid on port 8000" -ForegroundColor Red
    taskkill /PID $pid /F
    Write-Host "✓ Killed process on port 8000" -ForegroundColor Green
} else {
    Write-Host "✓ Port 8000 is free" -ForegroundColor Green
}

# Find and kill process on port 3000
Write-Host "`nChecking port 3000..." -ForegroundColor Yellow
$port3000 = netstat -ano | Select-String ":3000" | Select-String "LISTENING"
if ($port3000) {
    $pid = ($port3000 -split '\s+')[-1]
    Write-Host "Found process $pid on port 3000" -ForegroundColor Red
    taskkill /PID $pid /F
    Write-Host "✓ Killed process on port 3000" -ForegroundColor Green
} else {
    Write-Host "✓ Port 3000 is free" -ForegroundColor Green
}

Write-Host "`n======================================" -ForegroundColor Cyan
Write-Host "✅ Ports are now free!" -ForegroundColor Green
Write-Host "======================================" -ForegroundColor Cyan
Write-Host "`nYou can now start the backend and frontend:" -ForegroundColor White
Write-Host "  Backend:  python start_backend.py" -ForegroundColor Yellow
Write-Host "  Frontend: npm start" -ForegroundColor Yellow
