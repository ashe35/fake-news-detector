# 🚀 GitHub Setup Guide

Complete guide to push your Fake News Detector project to GitHub.

**Author**: Ashetu Desta  
**GitHub**: [@ashe35](https://github.com/ashe35)

---

## 📋 Prerequisites

1. ✅ Git installed on your computer
2. ✅ GitHub account created (username: ashe35)
3. ✅ Project is working locally

---

## 🔧 Step-by-Step Guide

### Step 1: Check Git Installation

```bash
git --version
```

If not installed, download from: https://git-scm.com/downloads

---

### Step 2: Configure Git (First Time Only)

```bash
git config --global user.name "Ashetu Desta"
git config --global user.email "your-email@example.com"
```

Replace `your-email@example.com` with your GitHub email.

---

### Step 3: Navigate to Project Directory

```bash
cd C:\Users\ashet\news_Detection\fake-news-detector
```

Or wherever your project is located.

---

### Step 4: Initialize Git Repository

```bash
git init
```

This creates a `.git` folder in your project.

---

### Step 5: Check What Will Be Committed

```bash
git status
```

This shows all files that will be added. Red files = not tracked yet.

---

### Step 6: Add Files to Git

```bash
# Add all files
git add .

# Or add specific files
git add README.md
git add backend/
git add frontend-pro/
```

---

### Step 7: Create Initial Commit

```bash
git commit -m "Initial commit: Fake News Detector with ML and Semantic Analysis"
```

---

### Step 8: Create Repository on GitHub

1. Go to https://github.com/ashe35
2. Click the **"+"** icon (top right) → **"New repository"**
3. Fill in:
   - **Repository name**: `fake-news-detector`
   - **Description**: "AI-powered fake news detection with semantic analysis"
   - **Visibility**: Public (or Private if you prefer)
   - **DO NOT** check "Initialize with README" (we already have one)
4. Click **"Create repository"**

---

### Step 9: Link Local Repository to GitHub

```bash
git remote add origin https://github.com/ashe35/fake-news-detector.git
```

---

### Step 10: Rename Branch to Main (if needed)

```bash
git branch -M main
```

---

### Step 11: Push to GitHub

```bash
git push -u origin main
```

You may be asked to login to GitHub. Use your credentials.

---

### Step 12: Verify on GitHub

Go to https://github.com/ashe35/fake-news-detector

You should see all your files!

---

## 🔄 Making Updates After Initial Push

### When You Make Changes:

1. **Check what changed**:
```bash
git status
```

2. **Add changes**:
```bash
git add .
```

3. **Commit with message**:
```bash
git commit -m "Updated landing page design"
```

4. **Push to GitHub**:
```bash
git push
```

---

## 📝 Good Commit Message Examples

```bash
git commit -m "Added semantic analysis feature"
git commit -m "Fixed login authentication bug"
git commit -m "Updated README with setup instructions"
git commit -m "Improved UI with glassmorphism design"
git commit -m "Added AI insights display"
git commit -m "Cleaned up documentation files"
```

---

## 🌿 Working with Branches

### Create a New Branch:
```bash
git checkout -b feature-name
```

### Switch Branches:
```bash
git checkout main
git checkout feature-name
```

### Merge Branch to Main:
```bash
git checkout main
git merge feature-name
```

### Push Branch to GitHub:
```bash
git push -u origin feature-name
```

---

## 🛠️ Common Git Commands

| Command | Description |
|---------|-------------|
| `git status` | Check current status |
| `git add .` | Add all changes |
| `git add filename` | Add specific file |
| `git commit -m "message"` | Commit changes |
| `git push` | Push to GitHub |
| `git pull` | Pull latest changes |
| `git log` | View commit history |
| `git diff` | See changes |
| `git branch` | List branches |
| `git checkout -b name` | Create new branch |
| `git clone url` | Clone repository |

---

## ⚠️ Important Notes

### Files NOT Pushed to GitHub (in .gitignore):

- ❌ `node_modules/` - Too large, can be reinstalled
- ❌ `venv/` - Python virtual environment
- ❌ `*.pkl` - ML models (too large for GitHub)
- ❌ `*.db` - Database files
- ❌ `.env` - Contains secrets
- ❌ `dataset/*.csv` - Large dataset files
- ❌ `__pycache__/` - Python cache

### What IS Pushed:

- ✅ Source code (`.py`, `.js`, `.jsx`)
- ✅ Configuration files (`package.json`, `requirements.txt`)
- ✅ Documentation (`README.md`)
- ✅ Frontend assets
- ✅ Backend API code

---

## 🔐 Security Checklist

Before pushing, make sure:

- [ ] No passwords in code
- [ ] No API keys in code
- [ ] `.env` files are in `.gitignore`
- [ ] Database files are in `.gitignore`
- [ ] No personal information exposed

---

## 📦 Large Files (ML Models & Dataset)

GitHub has a 100MB file size limit. Your ML models and dataset are excluded via `.gitignore`.

### Options for Large Files:

1. **Git LFS (Large File Storage)**:
```bash
git lfs install
git lfs track "*.pkl"
git lfs track "*.csv"
```

2. **External Storage**:
   - Upload to Google Drive
   - Add download link in README
   - Users download separately

3. **Model Training**:
   - Include `train_model.py`
   - Users train their own model
   - Add instructions in README

---

## 🐛 Troubleshooting

### Problem: "fatal: not a git repository"
**Solution**: Run `git init` first

### Problem: "remote origin already exists"
**Solution**: 
```bash
git remote remove origin
git remote add origin https://github.com/ashe35/fake-news-detector.git
```

### Problem: "failed to push some refs"
**Solution**: Pull first, then push
```bash
git pull origin main --allow-unrelated-histories
git push
```

### Problem: Authentication failed
**Solution**: Use Personal Access Token instead of password
1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Generate new token
3. Use token as password when pushing

---

## 📚 Additional Resources

- **Git Documentation**: https://git-scm.com/doc
- **GitHub Guides**: https://guides.github.com/
- **Git Cheat Sheet**: https://education.github.com/git-cheat-sheet-education.pdf

---

## ✅ Quick Reference

```bash
# First time setup
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/ashe35/fake-news-detector.git
git branch -M main
git push -u origin main

# Regular updates
git add .
git commit -m "Your message"
git push
```

---

## 🎉 Success!

Once pushed, your repository will be live at:
**https://github.com/ashe35/fake-news-detector**

Share it with:
- Employers
- Recruiters
- Portfolio
- LinkedIn
- Resume

---

**Good luck with your project!** 🚀

**Author**: Ashetu Desta  
**GitHub**: [@ashe35](https://github.com/ashe35)
