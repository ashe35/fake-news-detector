# 🔍 Fake News Detector

A full-stack web application that uses Machine Learning and advanced semantic analysis to detect fake news articles. Built with React, FastAPI, and Scikit-learn.

**Author**: Ashetu Desta  
**GitHub**: [@ashe35](https://github.com/ashe35)

---

## 🚀 Quick Start

### Run the Application

1. **Start Backend**:
```bash
cd fake-news-detector/backend
python start_backend.py
```

2. **Start Frontend** (in new terminal):
```bash
cd fake-news-detector/frontend-pro
npm start
```

3. **Access Application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs

### Test Login Credentials
- Email: `demo@test.com`
- Password: `demo123`

---

## 🌟 Features

- **Real-time Analysis**: Paste any news article and get instant predictions
- **Advanced Semantic Analysis**: 60+ credibility indicators for accurate detection
- **AI Insights**: Explainable AI with reasoning and detected patterns
- **4-Tier Confidence System**: High, Medium, Low, and Very Low confidence levels
- **User Authentication**: JWT-based secure login and registration
- **Dashboard**: Track your prediction history and statistics
- **Modern UI**: Beautiful, responsive interface with glassmorphism design
- **Premium Landing Page**: Live demo section with futuristic design
- **REST API**: FastAPI backend with CORS support
- **ML Model**: 99.53% accuracy on 44,898 articles
- **No Length Restrictions**: Analyzes meaningful short articles

## 🏗️ Project Structure

```
fake-news-detector/
├── backend/
│   ├── app.py                 # FastAPI application
│   ├── train_model.py         # Model training script (user provided)
│   ├── requirements.txt       # Python dependencies
│   ├── model.pkl             # Trained model (generated)
│   └── vectorizer.pkl        # TF-IDF vectorizer (generated)
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── NewsInput.js
│   │   │   ├── ResultCard.js
│   │   │   └── LoadingSpinner.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── dataset/                   # Place your Kaggle dataset here
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd fake-news-detector/backend
```

2. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Train your model (place your trained model.pkl and vectorizer.pkl in the backend folder)

5. Run the FastAPI server:
```bash
python app.py
```

The API will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd fake-news-detector/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
REACT_APP_API_URL=http://localhost:8000
```

4. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## 📊 Model Training

Your `train_model.py` should:

1. Load the Kaggle Fake and Real News Dataset
2. Preprocess text using regex (lowercase, remove special characters)
3. Use TF-IDF Vectorizer for feature extraction
4. Train a PassiveAggressiveClassifier
5. Save the model and vectorizer as pickle files:

```python
import pickle

# After training
with open('model.pkl', 'wb') as f:
    pickle.dump(model, f)

with open('vectorizer.pkl', 'wb') as f:
    pickle.dump(vectorizer, f)
```

## 🔌 API Endpoints

### GET `/`
Health check endpoint
```json
{
  "message": "Fake News Detection API",
  "status": "running",
  "model_loaded": true
}
```

### GET `/health`
Detailed health status
```json
{
  "status": "healthy",
  "model_loaded": true,
  "vectorizer_loaded": true
}
```

### POST `/predict`
Predict if a news article is fake or real

**Request:**
```json
{
  "text": "Your news article text here..."
}
```

**Response:**
```json
{
  "prediction": "FAKE",
  "confidence": 87.5,
  "message": "This article is predicted to be FAKE"
}
```

## 🎨 Frontend Components

- **App.js**: Main application component with state management
- **NewsInput.js**: Textarea and action buttons for article input
- **ResultCard.js**: Displays prediction results with confidence score
- **LoadingSpinner.js**: Animated loading indicator

## 🛠️ Technologies Used

### Backend
- **FastAPI**: Modern Python web framework
- **Scikit-learn**: Machine learning library
- **Pandas**: Data manipulation
- **Uvicorn**: ASGI server

### Frontend
- **React.js**: UI library
- **Axios**: HTTP client
- **Tailwind CSS**: Utility-first CSS framework

### Machine Learning
- **TF-IDF Vectorizer**: Text feature extraction
- **PassiveAggressiveClassifier**: Online learning algorithm
- **Pickle**: Model serialization

## 📦 Deployment

### Backend Deployment (Heroku/Railway/Render)

1. Add a `Procfile`:
```
web: uvicorn app:app --host 0.0.0.0 --port $PORT
```

2. Ensure `model.pkl` and `vectorizer.pkl` are included

3. Deploy using your platform's CLI or Git integration

### Frontend Deployment (Vercel/Netlify)

1. Build the production version:
```bash
npm run build
```

2. Update the API URL in environment variables

3. Deploy the `build` folder

## 🧪 Testing the API

Using curl:
```bash
curl -X POST "http://localhost:8000/predict" \
  -H "Content-Type: application/json" \
  -d '{"text": "Your news article text here"}'
```

Using Python:
```python
import requests

response = requests.post(
    "http://localhost:8000/predict",
    json={"text": "Your news article text here"}
)
print(response.json())
```

## 🔒 Security Features

- CORS enabled for cross-origin requests
- Input validation and sanitization
- Error handling for malformed requests
- Text preprocessing to prevent injection attacks

## 📈 Performance Tips

- Model loads once at startup for fast predictions
- Text preprocessing is optimized with regex
- Frontend uses React's efficient rendering
- API responses are cached where appropriate

## 🐛 Troubleshooting

**Model not loading:**
- Ensure `model.pkl` and `vectorizer.pkl` are in the backend directory
- Check file permissions
- Verify pickle compatibility with your Python version

**CORS errors:**
- Verify the API URL in frontend `.env` file
- Check that CORS middleware is properly configured

**Prediction errors:**
- Ensure article text is at least 10 characters
- Check that the model was trained with compatible data

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 👨‍💻 Author

**Ashetu Desta**
- GitHub: [@ashe35](https://github.com/ashe35)
- Project: [Fake News Detector](https://github.com/ashe35/fake-news-detector)

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

## 🚀 Push to GitHub

### First Time Setup

1. **Initialize Git repository** (if not already done):
```bash
cd fake-news-detector
git init
```

2. **Add all files**:
```bash
git add .
```

3. **Create initial commit**:
```bash
git commit -m "Initial commit: Fake News Detector with ML and Semantic Analysis"
```

4. **Create repository on GitHub**:
   - Go to https://github.com/ashe35
   - Click "New repository"
   - Name it: `fake-news-detector`
   - Don't initialize with README (we already have one)
   - Click "Create repository"

5. **Link local repository to GitHub**:
```bash
git remote add origin https://github.com/ashe35/fake-news-detector.git
```

6. **Push to GitHub**:
```bash
git branch -M main
git push -u origin main
```

### Subsequent Updates

After making changes:

```bash
# Check what changed
git status

# Add all changes
git add .

# Commit with a message
git commit -m "Your commit message here"

# Push to GitHub
git push
```

### Common Git Commands

```bash
# Check status
git status

# Add specific file
git add filename.py

# Add all files
git add .

# Commit changes
git commit -m "Description of changes"

# Push to GitHub
git push

# Pull latest changes
git pull

# View commit history
git log

# Create new branch
git checkout -b feature-name

# Switch branches
git checkout main
```

### Before Pushing

Make sure to:
1. ✅ Add `.gitignore` to exclude sensitive files
2. ✅ Remove any API keys or passwords
3. ✅ Test that the application works
4. ✅ Update README with accurate information

---

Built with ❤️ by Ashetu Desta using React, FastAPI, and Machine Learning
