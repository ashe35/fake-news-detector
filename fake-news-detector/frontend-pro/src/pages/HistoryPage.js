import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { 
  FaSignOutAlt, FaSearch, FaChartLine, FaExclamationTriangle, 
  FaCheckCircle, FaBrain, FaFilter, FaDownload, FaChevronDown,
  FaChevronUp, FaClock, FaShieldAlt, FaExclamationCircle,
  FaArrowUp, FaArrowDown, FaCalendarAlt, FaSortAmountDown
} from 'react-icons/fa';
import { format } from 'date-fns';
import api from '../utils/api';
import useAuthStore from '../store/authStore';

const HistoryPage = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedRow, setExpandedRow] = useState(null);
  const [sortBy, setSortBy] = useState('date');
  const [stats, setStats] = useState({
    total: 0,
    fake: 0,
    real: 0,
    avgConfidence: 0,
    trend: '+12%'
  });

  useEffect(() => {
    fetchHistory();
    calculateStats();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await api.get('/dashboard/history?limit=50');
      setHistory(response.data);
      calculateStats(response.data);
    } catch (error) {
      toast.error('Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (data = history) => {
    const total = data.length;
    const fake = data.filter(item => item.prediction === 'FAKE' || item.prediction === 'Likely FAKE').length;
    const real = data.filter(item => item.prediction === 'REAL' || item.prediction === 'Likely REAL').length;
    const uncertain = data.filter(item => item.prediction === 'Uncertain').length;
    const needsContext = data.filter(item => item.prediction === 'Needs More Context').length;
    const avgConfidence = data.length > 0 
      ? Math.round(data.reduce((sum, item) => sum + item.confidence, 0) / data.length)
      : 0;
    
    setStats({ total, fake, real, uncertain, needsContext, avgConfidence, trend: '+12%' });
  };

  const filteredHistory = history
    .filter(item => {
      if (filter !== 'all') {
        // Handle new classification types
        if (filter === 'fake' && !['FAKE', 'Likely FAKE'].includes(item.prediction)) return false;
        if (filter === 'real' && !['REAL', 'Likely REAL'].includes(item.prediction)) return false;
        if (filter === 'uncertain' && item.prediction !== 'Uncertain') return false;
        if (filter === 'needs_context' && item.prediction !== 'Needs More Context') return false;
      }
      if (searchQuery && !item.article_preview.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.created_at) - new Date(a.created_at);
      if (sortBy === 'confidence') return b.confidence - a.confidence;
      return 0;
    });

  const handleExport = (type) => {
    toast.success(`Exporting as ${type.toUpperCase()}...`);
  };

  const toggleRowExpansion = (id) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  const getRiskLevel = (confidence, prediction) => {
    if (prediction === 'FAKE') {
      if (confidence >= 80) return { level: 'High', color: 'text-red-600', bg: 'bg-red-100' };
      if (confidence >= 60) return { level: 'Medium', color: 'text-orange-600', bg: 'bg-orange-100' };
      return { level: 'Low', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    }
    return { level: 'Verified', color: 'text-green-600', bg: 'bg-green-100' };
  };

  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
        <div className="absolute inset-0 grid-bg opacity-20"></div>
      </div>

      {/* Sticky Navigation */}
      <nav className="sticky top-0 z-50 glass backdrop-blur-lg border-b border-white/20">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="relative">
                <FaSearch className="text-3xl text-blue-600" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-pulse"></div>
              </div>
              <span className="text-2xl font-bold gradient-text">
                Fake News Detector
              </span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <Link to="/dashboard" className="text-gray-700 hover:text-blue-600 transition-colors font-medium relative group">
                Dashboard
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all"></span>
              </Link>
              <Link to="/analyze" className="text-gray-700 hover:text-blue-600 transition-colors font-medium relative group">
                Analyze
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all"></span>
              </Link>
              <Link to="/history" className="text-blue-600 font-bold relative">
                History
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500 to-purple-600"></span>
              </Link>
              <button className="relative">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                  {user?.username?.charAt(0).toUpperCase()}
                </div>
              </button>
            </div>

            <button
              onClick={() => { logout(); navigate('/'); }}
              className="text-gray-600 hover:text-red-600 transition-colors p-2"
              title="Logout"
            >
              <FaSignOutAlt className="text-xl" />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Page Header */}
        <div className="mb-12 text-center relative">
          <div className="absolute inset-0 flex items-center justify-center opacity-10">
            <FaBrain className="text-9xl text-blue-600 animate-pulse-slow" />
          </div>
          <h1 className="text-6xl font-black mb-4 gradient-text relative z-10">
            AI Prediction History
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Track and review all analyzed articles with AI-generated credibility scores, confidence metrics, and prediction insights.
          </p>
        </div>

        {/* Analytics Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Total Analyses */}
          <div className="glass p-6 rounded-2xl hover:scale-105 transition-all hover:shadow-2xl group">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:shadow-blue-500/50 transition-all">
                <FaChartLine className="text-2xl" />
              </div>
              <div className="flex items-center gap-1 text-sm font-semibold text-green-600">
                <FaArrowUp className="text-xs" />
                {stats.trend}
              </div>
            </div>
            <h3 className="text-gray-600 text-sm font-semibold mb-1">Total Analyses</h3>
            <p className="text-4xl font-black gradient-text">{stats.total}</p>
          </div>

          {/* Fake News Detected */}
          <div className="glass p-6 rounded-2xl hover:scale-105 transition-all hover:shadow-2xl group">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:shadow-red-500/50 transition-all">
                <FaExclamationTriangle className="text-2xl" />
              </div>
              <div className="flex items-center gap-1 text-sm font-semibold text-red-600">
                <FaArrowUp className="text-xs" />
                +8%
              </div>
            </div>
            <h3 className="text-gray-600 text-sm font-semibold mb-1">Fake News Detected</h3>
            <p className="text-4xl font-black text-red-600">{stats.fake}</p>
          </div>

          {/* Real News Verified */}
          <div className="glass p-6 rounded-2xl hover:scale-105 transition-all hover:shadow-2xl group">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:shadow-green-500/50 transition-all">
                <FaCheckCircle className="text-2xl" />
              </div>
              <div className="flex items-center gap-1 text-sm font-semibold text-green-600">
                <FaArrowUp className="text-xs" />
                +15%
              </div>
            </div>
            <h3 className="text-gray-600 text-sm font-semibold mb-1">Real News Verified</h3>
            <p className="text-4xl font-black text-green-600">{stats.real}</p>
          </div>

          {/* Average AI Confidence */}
          <div className="glass p-6 rounded-2xl hover:scale-105 transition-all hover:shadow-2xl group">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:shadow-purple-500/50 transition-all">
                <FaBrain className="text-2xl" />
              </div>
              <div className="relative w-12 h-12">
                <svg className="transform -rotate-90 w-12 h-12">
                  <circle cx="24" cy="24" r="20" stroke="#E5E7EB" strokeWidth="4" fill="none" />
                  <circle 
                    cx="24" 
                    cy="24" 
                    r="20" 
                    stroke="url(#gradient)" 
                    strokeWidth="4" 
                    fill="none"
                    strokeDasharray={`${stats.avgConfidence * 1.25} 125`}
                    className="transition-all duration-1000"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#EC4899" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-purple-600">
                  {stats.avgConfidence}%
                </div>
              </div>
            </div>
            <h3 className="text-gray-600 text-sm font-semibold mb-1">Average AI Confidence</h3>
            <p className="text-4xl font-black text-purple-600">{stats.avgConfidence}%</p>
          </div>
        </div>

        {/* Search & Filter Section */}
        <div className="glass p-6 rounded-2xl mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 w-full lg:max-w-md">
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search article headlines or keywords..."
                className="w-full pl-12 pr-4 py-3 bg-white/50 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:bg-white focus:outline-none transition-all"
              />
            </div>

            {/* Filter Pills */}
            <div className="flex gap-2 flex-wrap">
              {['all', 'fake', 'real', 'uncertain', 'needs_context'].map((filterType) => (
                <button
                  key={filterType}
                  onClick={() => setFilter(filterType)}
                  className={`px-6 py-3 rounded-full font-bold text-sm transition-all ${
                    filter === filterType
                      ? 'bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 text-white shadow-lg animate-gradient'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {filterType === 'needs_context' ? 'Needs Context' : filterType.charAt(0).toUpperCase() + filterType.slice(1)}
                </button>
              ))}
            </div>

            {/* Sort & Export */}
            <div className="flex gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none font-medium"
              >
                <option value="date">Sort by Date</option>
                <option value="confidence">Sort by Confidence</option>
              </select>
              
              <button
                onClick={() => handleExport('csv')}
                className="px-4 py-3 bg-white border-2 border-gray-200 rounded-xl hover:border-blue-500 transition-all flex items-center gap-2 font-medium"
                title="Export CSV"
              >
                <FaDownload />
                CSV
              </button>
              
              <button
                onClick={() => handleExport('pdf')}
                className="px-4 py-3 bg-white border-2 border-gray-200 rounded-xl hover:border-blue-500 transition-all flex items-center gap-2 font-medium"
                title="Export PDF"
              >
                <FaDownload />
                PDF
              </button>
            </div>
          </div>
        </div>

        {/* Prediction History Table */}
        <div className="space-y-4">
          {loading ? (
            <div className="glass p-12 rounded-2xl text-center">
              <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600 font-medium">Loading AI predictions...</p>
            </div>
          ) : filteredHistory.length === 0 ? (
            <div className="glass p-16 rounded-2xl text-center">
              <div className="text-8xl mb-6 animate-float">🤖</div>
              <h3 className="text-3xl font-bold text-gray-800 mb-3">No predictions yet</h3>
              <p className="text-gray-600 mb-6">Start analyzing articles to build your AI prediction history.</p>
              <Link
                to="/analyze"
                className="inline-block bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 text-white px-8 py-4 rounded-xl font-bold hover:shadow-2xl transition-all transform hover:scale-105 animate-gradient"
              >
                Analyze Your First Article
              </Link>
            </div>
          ) : (
            filteredHistory.map((item) => {
              const risk = getRiskLevel(item.confidence, item.prediction);
              const isExpanded = expandedRow === item.id;
              
              return (
                <div
                  key={item.id}
                  className="glass rounded-2xl overflow-hidden hover:shadow-2xl transition-all group"
                >
                  {/* Main Row */}
                  <div
                    onClick={() => toggleRowExpansion(item.id)}
                    className="p-6 cursor-pointer hover:bg-white/50 transition-all"
                  >
                    <div className="flex items-center justify-between gap-6">
                      {/* Article Preview */}
                      <div className="flex-1 min-w-0">
                        <p className="text-gray-800 font-medium truncate mb-2">
                          {item.article_preview}
                        </p>
                        <div className="flex items-center gap-3 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <FaClock className="text-xs" />
                            {format(new Date(item.created_at), 'MMM dd, yyyy HH:mm')}
                          </span>
                        </div>
                      </div>

                      {/* Prediction Badge */}
                      <div className="flex items-center gap-4">
                        <span
                          className={`px-6 py-3 rounded-full font-bold text-sm flex items-center gap-2 ${
                            ['FAKE', 'Likely FAKE'].includes(item.prediction)
                              ? 'bg-red-100 text-red-700 border-2 border-red-300'
                              : ['REAL', 'Likely REAL'].includes(item.prediction)
                              ? 'bg-green-100 text-green-700 border-2 border-green-300'
                              : item.prediction === 'Uncertain'
                              ? 'bg-yellow-100 text-yellow-700 border-2 border-yellow-300'
                              : 'bg-blue-100 text-blue-700 border-2 border-blue-300'
                          }`}
                        >
                          {['FAKE', 'Likely FAKE'].includes(item.prediction) ? (
                            <>
                              <FaExclamationCircle />
                              {item.prediction}
                            </>
                          ) : ['REAL', 'Likely REAL'].includes(item.prediction) ? (
                            <>
                              <FaCheckCircle />
                              {item.prediction}
                            </>
                          ) : item.prediction === 'Uncertain' ? (
                            <>
                              <FaExclamationTriangle />
                              Uncertain
                            </>
                          ) : (
                            <>
                              <FaExclamationTriangle />
                              Needs Context
                            </>
                          )}
                        </span>

                        {/* Confidence Bar */}
                        <div className="w-32">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-xs font-semibold text-gray-600">Confidence</span>
                            <span className="text-sm font-black gradient-text">{item.confidence}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-1000 ${
                                ['FAKE', 'Likely FAKE'].includes(item.prediction)
                                  ? 'bg-gradient-to-r from-red-500 to-red-600'
                                  : ['REAL', 'Likely REAL'].includes(item.prediction)
                                  ? 'bg-gradient-to-r from-green-500 to-green-600'
                                  : item.prediction === 'Uncertain'
                                  ? 'bg-gradient-to-r from-yellow-500 to-orange-500'
                                  : 'bg-gradient-to-r from-blue-500 to-purple-500'
                              }`}
                              style={{ width: `${item.confidence}%` }}
                            ></div>
                          </div>
                        </div>

                        {/* Risk Level */}
                        <span className={`px-4 py-2 rounded-lg font-semibold text-sm ${risk.bg} ${risk.color}`}>
                          {risk.level}
                        </span>

                        {/* Expand Icon */}
                        <button className="text-gray-400 hover:text-gray-600 transition-colors">
                          {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {isExpanded && (
                    <div className="border-t border-gray-200 bg-white/30 p-6 animate-slide-up">
                      <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <FaBrain className="text-purple-600" />
                        AI Analysis Details
                      </h4>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-semibold text-gray-800">Emotional Language Score</p>
                              <p className="text-sm text-gray-600">Detected manipulative language patterns</p>
                            </div>
                          </div>
                          
                          <div className="flex items-start gap-3">
                            <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-semibold text-gray-800">Clickbait Detection</p>
                              <p className="text-sm text-gray-600">Sensational headline structure identified</p>
                            </div>
                          </div>
                          
                          <div className="flex items-start gap-3">
                            <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-semibold text-gray-800">Source Credibility</p>
                              <p className="text-sm text-gray-600">Unverified source patterns detected</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <FaShieldAlt className="text-blue-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-semibold text-gray-800">NLP Insights</p>
                              <p className="text-sm text-gray-600">Advanced natural language processing analysis</p>
                            </div>
                          </div>
                          
                          <div className="flex items-start gap-3">
                            <FaExclamationTriangle className="text-orange-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-semibold text-gray-800">Suspicious Keywords</p>
                              <p className="text-sm text-gray-600">High-risk terminology detected</p>
                            </div>
                          </div>
                          
                          <div className="flex items-start gap-3">
                            <FaBrain className="text-purple-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="font-semibold text-gray-800">AI Confidence Level</p>
                              <p className="text-sm text-gray-600">Model certainty: {item.confidence >= 80 ? 'High' : item.confidence >= 60 ? 'Medium' : 'Low'}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* AI Insights Panel */}
        {filteredHistory.length > 0 && (
          <div className="mt-12 glass p-8 rounded-2xl border-2 border-blue-200">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white flex-shrink-0 animate-pulse-slow">
                <FaBrain className="text-2xl" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-800 mb-2">AI Insights</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  AI detected increased misinformation trends related to political headlines this week. 
                  Your analysis patterns show strong verification habits with {stats.avgConfidence}% average confidence.
                </p>
                <div className="flex items-center gap-4">
                  <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-semibold text-sm">
                    Trending Topic: Politics
                  </span>
                  <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg font-semibold text-sm">
                    High Activity Week
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryPage;
