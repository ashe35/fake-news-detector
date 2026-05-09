# Push to GitHub Script
# Author: Ashetu Desta (@ashe35)

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Fake News Detector - GitHub Push" -ForegroundColor Cyan
Write-Host "  Author: Ashetu Desta (@ashe35)" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if git is installed
Write-Host "Checking Git installation..." -ForegroundColor Yellow
$gitVersion = git --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Git is not installed!" -ForegroundColor Red
    Write-Host "  Download from: https://git-scm.com/downloads" -ForegroundColor Yellow
    exit 1
}
Write-Host "✓ Git is installed: $gitVersion" -ForegroundColor Green
Write-Host ""

# Check if already initialized
if (Test-Path ".git") {
    Write-Host "✓ Git repository already initialized" -ForegroundColor Green
} else {
    Write-Host "Initializing Git repository..." -ForegroundColor Yellow
    git init
    Write-Host "✓ Git repository initialized" -ForegroundColor Green
}
Write-Host ""

# Check git config
Write-Host "Checking Git configuration..." -ForegroundColor Yellow
$userName = git config user.name
$userEmail = git config user.email

if (-not $userName) {
    Write-Host "Setting up Git user name..." -ForegroundColor Yellow
    git config --global user.name "Ashetu Desta"
    Write-Host "✓ User name set to: Ashetu Desta" -ForegroundColor Green
} else {
    Write-Host "✓ User name: $userName" -ForegroundColor Green
}

if (-not $userEmail) {
    Write-Host "⚠ Email not configured" -ForegroundColor Yellow
    Write-Host "  Run: git config --global user.email 'your-email@example.com'" -ForegroundColor Yellow
} else {
    Write-Host "✓ User email: $userEmail" -ForegroundColor Green
}
Write-Host ""

# Show status
Write-Host "Checking repository status..." -ForegroundColor Yellow
git status --short
Write-Host ""

# Ask for commit message
Write-Host "Enter commit message (or press Enter for default):" -ForegroundColor Cyan
$commitMessage = Read-Host
if (-not $commitMessage) {
    $commitMessage = "Update: $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
}
Write-Host ""

# Add all files
Write-Host "Adding files to Git..." -ForegroundColor Yellow
git add .
Write-Host "✓ Files added" -ForegroundColor Green
Write-Host ""

# Commit
Write-Host "Creating commit..." -ForegroundColor Yellow
git commit -m "$commitMessage"
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Commit created: $commitMessage" -ForegroundColor Green
} else {
    Write-Host "⚠ No changes to commit" -ForegroundColor Yellow
}
Write-Host ""

# Check if remote exists
$remoteUrl = git remote get-url origin 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Setting up GitHub remote..." -ForegroundColor Yellow
    git remote add origin https://github.com/ashe35/fake-news-detector.git
    Write-Host "✓ Remote added: https://github.com/ashe35/fake-news-detector.git" -ForegroundColor Green
} else {
    Write-Host "✓ Remote already configured: $remoteUrl" -ForegroundColor Green
}
Write-Host ""

# Rename branch to main
Write-Host "Ensuring branch is named 'main'..." -ForegroundColor Yellow
git branch -M main
Write-Host "✓ Branch set to 'main'" -ForegroundColor Green
Write-Host ""

# Push to GitHub
Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
Write-Host "  Repository: https://github.com/ashe35/fake-news-detector" -ForegroundColor Cyan
Write-Host ""
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "  ✓ Successfully pushed to GitHub!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "View your repository at:" -ForegroundColor Cyan
    Write-Host "  https://github.com/ashe35/fake-news-detector" -ForegroundColor Yellow
    Write-Host ""
} else {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Red
    Write-Host "  ✗ Push failed!" -ForegroundColor Red
    Write-Host "========================================" -ForegroundColor Red
    Write-Host ""
    Write-Host "Common solutions:" -ForegroundColor Yellow
    Write-Host "  1. Make sure you're logged into GitHub" -ForegroundColor White
    Write-Host "  2. Check your internet connection" -ForegroundColor White
    Write-Host "  3. Verify repository exists on GitHub" -ForegroundColor White
    Write-Host "  4. Try: git pull origin main --allow-unrelated-histories" -ForegroundColor White
    Write-Host ""
}
