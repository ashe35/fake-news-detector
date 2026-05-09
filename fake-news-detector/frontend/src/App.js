import React, { useState, useEffect } from 'react';
import axios from 'axios';
import NewsInput from './components/NewsInput';
import ResultCard from './components/ResultCard';
import LoadingSpinner from './components/LoadingSpinner';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

function App() {
  const [articleText, setArticleText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({ total: 0, fake: 0, real: 0 });

  // Load stats from localStorage
  useEffect(() => {
    const savedStats = localStorage.getItem('fnd_stats');
    if (savedStats) {
      setStats(JSON.parse(savedStats));
    }
  }, []);

  const updateStats = (prediction) => {
    const newStats = {
      total: stats.total + 1,
      fake: prediction === 'FAKE' ? stats.fake + 1 : stats.fake,
      real: prediction === 'REAL' ? stats.real + 1 : stats.real
    };
    setStats(newStats);
    localStorage.setItem('fnd_stats', JSON.stringify(newStats));
  };

  const handlePredict = async () => {
    if (!articleText.trim()) {
      setError('Please enter a news article');
      setTimeout(() => setError(null), 3000);
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await axios.post(`${API_URL}/predict`, {
        text: articleText
      });

      setResult(response.data);
      updateStats(response.data.prediction);
    } catch (err) {
      setError(
        err.response?.data?.detail || 
        'Failed to analyze article. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setArticleText('');
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 animate-gradient">
      {/* Animated Background Shapes */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl relative z-10">
        {/* Header with Animation */}
        <header className="text-center mb-12 animate-fade-in">
          <div className="inline-block mb-4">
            <div className="text-6xl animate-bounce-slow">🔍</div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4 animate-slide-down">
            Fake News Detector
          </h1>
          <p className="text-gray-600 text-lg mb-6 animate-slide-up">
            Powered by Machine Learning | 99.5% Accuracy
          </p>
          
          {/* Stats Bar */}
          {stats.total > 0 && (
            <div className="flex justify-center gap-4 mt-6 animate-fade-in">
              <div className="bg-white px-4 py-2 rounded-full shadow-md">
                <span className="text-gray-600 text-sm">Total: </span>
                <span className="font-bold text-blue-600">{stats.total}</span>
              </div>
              <div className="bg-white px-4 py-2 rounded-full shadow-md">
                <span className="text-gray-600 text-sm">Fake: </span>
                <span className="font-bold text-red-600">{stats.fake}</span>
              </div>
              <div className="bg-white px-4 py-2 rounded-full shadow-md">
                <span className="text-gray-600 text-sm">Real: </span>
                <span className="font-bold text-green-600">{stats.real}</span>
              </div>
            </div>
          )}
        </header>

        {/* Main Content with Enhanced Shadow */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8 backdrop-blur-sm bg-opacity-95 transform transition-all duration-300 hover:shadow-3xl animate-fade-in-up">
          <NewsInput
            value={articleText}
            onChange={setArticleText}
            onPredict={handlePredict}
            onClear={handleClear}
            disabled={loading}
          />

          {/* Error Message with Animation */}
          {error && (
            <div className="mt-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded animate-shake">
              <p className="font-medium flex items-center gap-2">
                <span className="text-xl">⚠️</span> Error
              </p>
              <p className="text-sm mt-1">{error}</p>
            </div>
          )}

          {/* Loading Spinner */}
          {loading && (
            <div className="mt-8 animate-fade-in">
              <LoadingSpinner />
            </div>
          )}

          {/* Result Card with Animation */}
          {result && !loading && (
            <div className="mt-8 animate-scale-in">
              <ResultCard result={result} />
            </div>
          )}
        </div>

        {/* Enhanced Footer */}
        <footer className="text-center text-gray-500 text-sm animate-fade-in">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <p className="font-medium">System Online</p>
          </div>
          <p>Built with React, FastAPI, and Scikit-learn</p>
          <p className="mt-2">Using SGDClassifier & TF-IDF Vectorization</p>
          <p className="mt-4 text-xs text-gray-400">© 2026 Fake News Detector. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
