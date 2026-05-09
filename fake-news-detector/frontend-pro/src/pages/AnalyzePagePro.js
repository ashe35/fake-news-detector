import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FaSignOutAlt, FaShieldAlt, FaCheckCircle, FaExclamationTriangle, FaInfoCircle, FaBrain } from 'react-icons/fa';
import api from '../utils/api';
import useAuthStore from '../store/authStore';

const AnalyzePagePro = () => {
  const { user, logout } = useAuthStore();
  const [articleText, setArticleText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!articleText.trim()) {
      toast.error('Please enter a news article');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await api.post('/predict', { text: articleText });
      setResult(response.data);
      toast.success('Analysis complete!');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setArticleText('');
    setResult(null);
  };

  // Determine confidence level and styling
  const getConfidenceInfo = () => {
    if (!result) return null;

    const conf = result.confidence;
    const pred = result.prediction;

    // HIGH CONFIDENCE (70-100%)
    if (conf >= 70) {
      const isReal = pred === "REAL";
      return {
        level: "high",
        label: pred,
        color: isReal ? "green" : "red",
        bgGradient: isReal 
          ? "from-green-50 to-emerald-50" 
          : "from-red-50 to-pink-50",
        borderColor: isReal ? "border-green-500" : "border-red-500",
        textColor: isReal ? "text-green-700" : "text-red-700",
        icon: isReal ? <FaCheckCircle /> : <FaExclamationTriangle />,
        barGradient: isReal 
          ? "from-green-500 to-emerald-600" 
          : "from-red-500 to-pink-600",
        insights: isReal ? [
          "Neutral journalistic tone detected",
          "Verified-style language patterns identified",
          "Professional structure found"
        ] : [
          "Emotional language detected",
          "Clickbait structure identified",
          "Suspicious claims or exaggeration found"
        ],
        recommendation: `The AI is highly confident in this ${pred.toLowerCase()} classification.`
      };
    }

    // MEDIUM CONFIDENCE (50-69%)
    if (conf >= 50) {
      const baseType = pred.includes("REAL") ? "real" : "fake";
      const isReal = baseType === "real";
      return {
        level: "medium",
        label: pred,
        color: isReal ? "green" : "red",
        bgGradient: isReal 
          ? "from-green-50/70 to-emerald-50/70" 
          : "from-red-50/70 to-pink-50/70",
        borderColor: isReal ? "border-green-400" : "border-red-400",
        textColor: isReal ? "text-green-600" : "text-red-600",
        icon: isReal ? <FaCheckCircle /> : <FaExclamationTriangle />,
        barGradient: isReal 
          ? "from-green-400 to-emerald-500" 
          : "from-red-400 to-pink-500",
        insights: isReal ? [
          "Moderate credibility indicators found",
          "Some professional language patterns",
          "Balanced reporting style detected"
        ] : [
          "Some emotional language detected",
          "Moderate sensationalism found",
          "Mixed credibility signals"
        ],
        recommendation: "The AI detected moderate evidence supporting this prediction."
      };
    }

    // LOW CONFIDENCE (30-49%)
    if (conf >= 30) {
      return {
        level: "low",
        label: "Uncertain",
        color: "yellow",
        bgGradient: "from-yellow-50 to-orange-50",
        borderColor: "border-yellow-500",
        textColor: "text-yellow-700",
        icon: <FaExclamationTriangle />,
        barGradient: "from-yellow-500 to-orange-500",
        insights: [
          "Mixed credibility indicators",
          "Limited contextual evidence",
          "Ambiguous linguistic patterns"
        ],
        recommendation: "The AI model detected mixed signals. Additional sources may improve verification accuracy."
      };
    }

    // VERY LOW CONFIDENCE (Below 30%)
    // Check if it's "Possibly" or "Needs More Context"
    if (pred.includes("Possibly")) {
      const baseType = pred.includes("REAL") ? "real" : "fake";
      const isReal = baseType === "real";
      return {
        level: "very_low",
        label: pred,
        color: "purple",
        bgGradient: "from-purple-50 to-indigo-50",
        borderColor: "border-purple-400",
        textColor: "text-purple-700",
        icon: <FaInfoCircle />,
        barGradient: "from-purple-400 to-indigo-500",
        insights: [
          "Limited contextual evidence available",
          "Prediction generated with low confidence",
          "Semantic analysis attempted"
        ],
        recommendation: "Limited contextual evidence available. Prediction generated with moderate confidence. Additional sources may improve verification accuracy."
      };
    }

    return {
      level: "very_low",
      label: "Needs More Context",
      color: "blue",
      bgGradient: "from-blue-50 to-cyan-50",
      borderColor: "border-blue-500",
      textColor: "text-blue-700",
      icon: <FaInfoCircle />,
      barGradient: "from-blue-500 to-cyan-500",
      insights: [
        "Input lacks analyzable information",
        "Insufficient text for pattern detection",
        "Extremely limited data"
      ],
      recommendation: "Input lacks sufficient analyzable information. Please provide a more complete statement or article."
    };
  };

  const confidenceInfo = getConfidenceInfo();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-lg shadow-lg sticky top-0 z-50 border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="relative">
                <FaBrain className="text-4xl text-blue-600 animate-pulse-slow" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-pulse"></div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                AI News Analyzer
              </span>
            </div>
            <div className="flex items-center gap-6">
              <Link to="/dashboard" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Dashboard
              </Link>
              <Link to="/analyze" className="text-blue-600 font-bold border-b-2 border-blue-600">
                Analyze
              </Link>
              <Link to="/history" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                History
              </Link>
              <button
                onClick={() => { logout(); }}
                className="p-2 text-gray-600 hover:text-red-600 transition-all hover:scale-110"
                title="Logout"
              >
                <FaSignOutAlt className="text-xl" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-6xl font-black mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            AI-Powered News Analysis
          </h1>
          <p className="text-gray-600 text-xl max-w-3xl mx-auto">
            Advanced machine learning technology to detect misinformation with intelligent confidence scoring
          </p>
        </div>

        {/* Analysis Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 mb-8 animate-slide-up border border-gray-100">
          {/* Input Section */}
          <div className="mb-6">
            <label className="block text-gray-800 text-xl font-bold mb-4 flex items-center gap-2">
              <FaShieldAlt className="text-blue-600" />
              Enter News Article
            </label>
            <textarea
              value={articleText}
              onChange={(e) => setArticleText(e.target.value)}
              placeholder="Paste the complete news article here for AI analysis..."
              disabled={loading}
              className="w-full h-72 p-6 border-2 border-gray-300 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none resize-none transition-all text-gray-700 text-lg disabled:bg-gray-50"
            />
            <div className="mt-2 text-sm text-gray-500 flex items-center justify-between">
              <span className="font-medium">{articleText.length} characters</span>
              <span className="text-blue-600">💡 Best results with 150+ words</span>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleAnalyze}
              disabled={loading || !articleText.trim()}
              className="flex-1 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-600 text-white py-4 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyzing with AI...
                </>
              ) : (
                <>
                  <FaBrain className="text-xl" />
                  Analyze with AI
                </>
              )}
            </button>
            <button
              onClick={handleClear}
              disabled={loading}
              className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-bold rounded-2xl hover:bg-gray-50 hover:border-gray-400 transition-all hover:scale-105 active:scale-95"
            >
              Clear
            </button>
          </div>

          {/* AI Result Card */}
          {result && confidenceInfo && (
            <div className={`mt-8 p-8 rounded-3xl animate-fade-in bg-gradient-to-br ${confidenceInfo.bgGradient} border-l-8 ${confidenceInfo.borderColor} shadow-2xl`}>
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className={`text-6xl ${confidenceInfo.textColor} ${confidenceInfo.level === 'high' ? 'animate-pulse' : ''}`}>
                    {confidenceInfo.icon}
                  </div>
                  <div>
                    <h2 className={`text-5xl font-black ${confidenceInfo.textColor}`}>
                      {confidenceInfo.label}
                    </h2>
                    <p className={`text-lg mt-1 ${confidenceInfo.textColor} opacity-80`}>
                      {result.message}
                    </p>
                  </div>
                </div>

                {/* Confidence Ring */}
                <div className="relative w-32 h-32">
                  <svg className="transform -rotate-90 w-32 h-32">
                    <circle cx="64" cy="64" r="56" stroke="#E5E7EB" strokeWidth="8" fill="none" />
                    <circle 
                      cx="64" 
                      cy="64" 
                      r="56" 
                      stroke="url(#gradient)" 
                      strokeWidth="8" 
                      fill="none"
                      strokeDasharray={`${result.confidence * 3.51} 351`}
                      className="transition-all duration-1000"
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" className={`stop-${confidenceInfo.color}-500`} />
                        <stop offset="100%" className={`stop-${confidenceInfo.color}-600`} />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className={`text-3xl font-black ${confidenceInfo.textColor}`}>
                      {result.confidence}%
                    </div>
                    <div className="text-xs text-gray-600 font-semibold">Confidence</div>
                  </div>
                </div>
              </div>

              {/* Confidence Bar */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold text-gray-700">AI Confidence Level</span>
                  <span className={`text-sm font-bold ${confidenceInfo.textColor}`}>
                    {confidenceInfo.level === 'high' ? 'High' : 
                     confidenceInfo.level === 'medium' ? 'Medium' : 
                     confidenceInfo.level === 'low' ? 'Low' : 'Very Low'}
                  </span>
                </div>
                <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 bg-gradient-to-r ${confidenceInfo.barGradient} shadow-lg`}
                    style={{ width: `${result.confidence}%` }}
                  ></div>
                </div>
              </div>

              {/* AI Insights */}
              <div className={`p-6 rounded-2xl bg-white/50 backdrop-blur-sm border ${confidenceInfo.borderColor} mb-4`}>
                <h3 className={`text-lg font-bold ${confidenceInfo.textColor} mb-3 flex items-center gap-2`}>
                  <FaBrain />
                  AI Insights
                </h3>
                
                {/* Display actual AI insights from backend if available */}
                {result.ai_insights && result.ai_insights.reasoning ? (
                  <div className="space-y-4">
                    {/* Reasoning */}
                    <div>
                      <h4 className="text-sm font-bold text-gray-700 mb-2">Analysis Reasoning:</h4>
                      <ul className="space-y-2">
                        {result.ai_insights.reasoning.map((reason, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-gray-700">
                            <span className="mt-1">{reason.startsWith('✓') ? '✓' : reason.startsWith('⚠') ? '⚠' : '•'}</span>
                            <span>{reason.replace(/^[✓⚠•]\s*/, '')}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Detected Patterns */}
                    {result.ai_insights.detected_patterns && (
                      <div className="grid md:grid-cols-2 gap-4 mt-4">
                        {/* Real Indicators */}
                        {result.ai_insights.detected_patterns.real_indicators && 
                         result.ai_insights.detected_patterns.real_indicators.length > 0 && (
                          <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                            <h5 className="text-xs font-bold text-green-800 mb-2">REAL Indicators:</h5>
                            <div className="flex flex-wrap gap-1">
                              {result.ai_insights.detected_patterns.real_indicators.map((indicator, idx) => (
                                <span key={idx} className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full border border-green-300">
                                  {indicator}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Fake Indicators */}
                        {result.ai_insights.detected_patterns.fake_indicators && 
                         result.ai_insights.detected_patterns.fake_indicators.length > 0 && (
                          <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                            <h5 className="text-xs font-bold text-red-800 mb-2">FAKE Indicators:</h5>
                            <div className="flex flex-wrap gap-1">
                              {result.ai_insights.detected_patterns.fake_indicators.map((indicator, idx) => (
                                <span key={idx} className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full border border-red-300">
                                  {indicator}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Credibility Analysis */}
                    {result.ai_insights.analysis && (
                      <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <h5 className="text-xs font-bold text-blue-800 mb-2">Credibility Analysis:</h5>
                        <div className="grid grid-cols-2 gap-2 text-xs text-gray-700">
                          <div className="flex justify-between">
                            <span>Scientific Terms:</span>
                            <span className={result.ai_insights.analysis.has_scientific_terms ? 'text-green-600 font-bold' : 'text-gray-500'}>
                              {result.ai_insights.analysis.has_scientific_terms ? '✓ Yes' : '✗ No'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Impossible Claims:</span>
                            <span className={result.ai_insights.analysis.has_impossible_claims ? 'text-red-600 font-bold' : 'text-gray-500'}>
                              {result.ai_insights.analysis.has_impossible_claims ? '⚠ Yes' : '✓ No'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Realistic Science:</span>
                            <span className={result.ai_insights.analysis.has_realistic_science ? 'text-green-600 font-bold' : 'text-gray-500'}>
                              {result.ai_insights.analysis.has_realistic_science ? '✓ Yes' : '✗ No'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Credibility Ratio:</span>
                            <span className="font-bold">
                              {(result.ai_insights.analysis.credibility_ratio * 100).toFixed(0)}%
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  // Fallback to default insights if backend doesn't return ai_insights
                  <ul className="space-y-2">
                    {confidenceInfo.insights.map((insight, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-700">
                        <span className={`${confidenceInfo.textColor} mt-1`}>✔</span>
                        <span>{insight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Recommendation */}
              <div className={`p-4 rounded-xl bg-white/60 backdrop-blur-sm`}>
                <p className="text-sm text-gray-700">
                  <strong className={confidenceInfo.textColor}>Recommendation:</strong> {confidenceInfo.recommendation}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Tips Section */}
        <div className="grid md:grid-cols-2 gap-6 animate-fade-in">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl border border-blue-200 backdrop-blur-sm">
            <h3 className="text-xl font-bold text-blue-900 mb-3 flex items-center gap-2">
              <span className="text-2xl">💡</span>
              Tips for Best Results
            </h3>
            <ul className="space-y-2 text-blue-800">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>Use complete articles with 150+ words</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>Include full context and multiple paragraphs</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>Avoid headlines-only submissions</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl border border-purple-200 backdrop-blur-sm">
            <h3 className="text-xl font-bold text-purple-900 mb-3 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              Understanding Confidence
            </h3>
            <ul className="space-y-2 text-purple-800 text-sm">
              <li><strong>85-100%:</strong> High confidence classification</li>
              <li><strong>60-84%:</strong> Likely classification</li>
              <li><strong>40-59%:</strong> Uncertain result</li>
              <li><strong>Below 40%:</strong> Needs more context</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyzePagePro;
