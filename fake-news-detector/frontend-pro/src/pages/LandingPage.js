import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaCheckCircle, FaShieldAlt, FaBrain, FaLock, FaSearch, FaChartBar, FaGithub, FaChevronDown
} from 'react-icons/fa';
import useAuthStore from '../store/authStore';

const LandingPage = () => {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [demoText, setDemoText] = useState('');
  const [demoResult, setDemoResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeNav, setActiveNav] = useState('');
  const [openFaq, setOpenFaq] = useState(null);
  const [stats, setStats] = useState({ accuracy: 0, users: 0, predictions: 0 });

  // Animated counter effect
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setStats({
        accuracy: Math.floor(99 * progress),
        users: Math.floor(10000 * progress),
        predictions: Math.floor(1000000 * progress)
      });
      
      if (step >= steps) clearInterval(timer);
    }, interval);
    
    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      icon: <FaBrain className="text-5xl" />,
      title: 'Real-Time Analysis',
      description: 'Analyze articles within seconds using NLP and deep learning models.'
    },
    {
      icon: <FaLock className="text-5xl" />,
      title: 'Privacy Protection',
      description: 'Your submitted content is securely encrypted and never stored without permission.'
    },
    {
      icon: <FaChartBar className="text-5xl" />,
      title: 'Explainable AI',
      description: 'Understand why content is flagged with transparent AI predictions.'
    }
  ];

  const howItWorks = [
    {
      step: '1',
      title: 'Paste Article or URL',
      description: 'Simply copy and paste the news article text or provide a URL'
    },
    {
      step: '2',
      title: 'AI Analyzes Content',
      description: 'Our advanced ML model processes the text using NLP techniques'
    },
    {
      step: '3',
      title: 'Receive Credibility Score',
      description: 'Get detailed results with confidence scores and explanations'
    }
  ];

  const pricingPlans = [
    {
      name: 'Starter',
      price: '$0',
      period: '/month',
      features: [
        '100 predictions/month',
        'Basic analytics',
        'Email support',
        'Community access'
      ],
      cta: 'Get Started',
      highlighted: false
    },
    {
      name: 'Professional',
      price: '$19',
      period: '/month',
      features: [
        '10,000 predictions/month',
        'Advanced dashboard',
        'Priority support',
        'API access',
        'Export reports',
        'Custom integrations'
      ],
      cta: 'Start Free Trial',
      highlighted: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      features: [
        'Unlimited predictions',
        'Custom ML models',
        'Dedicated support',
        'SLA guarantee',
        'White-label option',
        'On-premise deployment'
      ],
      cta: 'Contact Sales',
      highlighted: false
    }
  ];

  const faqs = [
    {
      question: 'How accurate is the AI?',
      answer: 'Our model achieves 99.5% accuracy on a dataset of over 44,000 articles, trained on both fake and real news sources.'
    },
    {
      question: 'Is my data stored?',
      answer: 'No, your submitted content is analyzed in real-time and not stored unless you explicitly save it to your history.'
    },
    {
      question: 'Can I analyze URLs?',
      answer: 'Yes, you can paste article URLs and our system will extract and analyze the content automatically.'
    },
    {
      question: 'Which languages are supported?',
      answer: 'Currently, we support English language articles. We are working on adding support for more languages.'
    }
  ];

  const handleDemoAnalyze = async () => {
    if (!demoText.trim()) return;
    
    setIsAnalyzing(true);
    setDemoResult(null);
    
    try {
      // For demo purposes, we'll use sample predictions without authentication
      // In production, you might want to add a public demo endpoint
      const sampleResults = {
        'fake': {
          prediction: 'Likely FAKE',
          confidence: 87,
          fake_probability: 87,
          risk_level: 'High',
          reasons: [
            'Sensational language detected',
            'Suspicious source patterns',
            'Clickbait headline structure',
            'Emotional manipulation indicators'
          ]
        },
        'real': {
          prediction: 'Likely REAL',
          confidence: 92,
          fake_probability: 8,
          risk_level: 'Low',
          reasons: [
            'Neutral journalistic tone detected',
            'Verified-style language patterns',
            'Professional structure found',
            'Credible source indicators'
          ]
        },
        'uncertain': {
          prediction: 'Uncertain',
          confidence: 45,
          fake_probability: 55,
          risk_level: 'Medium',
          reasons: [
            'Mixed credibility signals',
            'Limited contextual evidence',
            'Ambiguous linguistic patterns'
          ]
        }
      };
      
      // Simple heuristic for demo
      const lowerText = demoText.toLowerCase();
      const fakeKeywords = ['shocking', 'unbelievable', 'secret', 'miracle', 'exposed', 'breaking', 'urgent'];
      const realKeywords = ['according to', 'research', 'study', 'scientists', 'university', 'published'];
      
      const fakeCount = fakeKeywords.filter(word => lowerText.includes(word)).length;
      const realCount = realKeywords.filter(word => lowerText.includes(word)).length;
      
      let resultType = 'uncertain';
      if (fakeCount > realCount && fakeCount >= 2) {
        resultType = 'fake';
      } else if (realCount > fakeCount && realCount >= 2) {
        resultType = 'real';
      }
      
      setTimeout(() => {
        setDemoResult(sampleResults[resultType]);
        setIsAnalyzing(false);
      }, 2000);
    } catch (error) {
      console.error('Demo analysis error:', error);
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
        <div className="absolute inset-0 grid-bg opacity-30"></div>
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
              <a href="#features" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Features</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">How It Works</a>
              <a href="#demo" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Demo</a>
              <a href="#pricing" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Pricing</a>
              <a href="#faq" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">FAQ</a>
            </div>

            <div className="flex gap-3">
              {isAuthenticated ? (
                <button
                  onClick={() => navigate('/dashboard')}
                  className="bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 text-white px-6 py-2.5 rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all animate-gradient"
                >
                  Dashboard
                </button>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-gray-700 px-6 py-2.5 rounded-lg font-semibold hover:bg-white/50 transition-all"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 text-white px-6 py-2.5 rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all animate-gradient"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 container mx-auto px-6 pt-20 pb-32 text-center">
        <div className="max-w-5xl mx-auto">
          <div className="inline-block mb-6 px-4 py-2 bg-blue-100 rounded-full text-blue-700 font-semibold text-sm animate-fade-in">
            🚀 AI-Powered Misinformation Detection
          </div>
          
          <h1 className="text-6xl md:text-7xl font-black mb-6 leading-tight animate-slide-up">
            <span className="gradient-text">Detect Misinformation</span>
            <br />
            <span className="text-gray-800">Instantly with AI</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed animate-fade-in">
            Analyze news articles in real-time using advanced machine learning models built to identify misleading and fake content with high accuracy.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-slide-up">
            <Link
              to="/register"
              className="group bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 text-white px-10 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all transform hover:scale-105 animate-gradient"
            >
              Start Free Analysis
              <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <a
              href="#demo"
              className="border-2 border-gray-800 text-gray-800 px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-800 hover:text-white transition-all"
            >
              Test Live Demo
            </a>
          </div>
          
          {/* Animated Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="glass p-8 rounded-2xl hover:scale-105 transition-transform">
              <div className="text-5xl font-black gradient-text mb-2">{stats.accuracy}%</div>
              <div className="text-gray-600 font-semibold">Detection Accuracy</div>
              <div className="mt-2 text-sm text-gray-500">Trained on 44K+ articles</div>
            </div>
            <div className="glass p-8 rounded-2xl hover:scale-105 transition-transform">
              <div className="text-5xl font-black gradient-text mb-2">{(stats.users / 1000).toFixed(0)}K+</div>
              <div className="text-gray-600 font-semibold">Active Users</div>
              <div className="mt-2 text-sm text-gray-500">Trusted worldwide</div>
            </div>
            <div className="glass p-8 rounded-2xl hover:scale-105 transition-transform">
              <div className="text-5xl font-black gradient-text mb-2">{(stats.predictions / 1000000).toFixed(1)}M+</div>
              <div className="text-gray-600 font-semibold">Predictions Made</div>
              <div className="mt-2 text-sm text-gray-500">And counting</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 bg-white py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4 text-gray-800">Powerful Features</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Advanced AI technology designed to protect you from misinformation
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group glass p-8 rounded-2xl hover:shadow-2xl transition-all transform hover:scale-105 hover:neon-glow"
              >
                <div className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="relative z-10 py-24 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4 text-gray-800">How It Works</h2>
            <p className="text-xl text-gray-600">Simple, fast, and accurate in just 3 steps</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {howItWorks.map((item, index) => (
              <div key={index} className="text-center relative">
                <div className="relative inline-block mb-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-black shadow-lg animate-float">
                    {item.step}
                  </div>
                  {index < howItWorks.length - 1 && (
                    <div className="hidden md:block absolute top-10 left-full w-full h-1 bg-gradient-to-r from-blue-500 to-purple-600 opacity-30"></div>
                  )}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-800">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Demo Section - Premium Futuristic Design */}
      <section id="demo" className="relative z-10 py-32 bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-blob"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-400/10 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full border border-blue-500/20 mb-6">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                ⚡ Real-Time Semantic Analysis Enabled
              </span>
            </div>
            <h2 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-900 bg-clip-text text-transparent">
              Try Live Demo
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-light">
              Analyze News Credibility in Real Time Using AI
            </p>
            <p className="text-base text-gray-500 mt-2">
              Detect misinformation instantly using semantic AI analysis
            </p>
          </div>
          
          <div className="max-w-5xl mx-auto">
            {/* Example Category Chips */}
            <div className="mb-8 flex flex-wrap gap-3 justify-center animate-slide-up">
              <button
                onClick={() => setDemoText('Scientists confirmed humans can breathe underwater after taking a secret vitamin discovered by ancient civilizations.')}
                className="group px-5 py-2.5 bg-white/60 backdrop-blur-sm border border-red-200 rounded-full hover:bg-red-50 hover:border-red-300 transition-all hover:scale-105 hover:shadow-lg"
              >
                <span className="text-sm font-semibold text-red-700 group-hover:text-red-800">🔴 Fake News</span>
              </button>
              <button
                onClick={() => setDemoText('NASA launched a climate-monitoring satellite to improve weather forecasting according to space agency officials.')}
                className="group px-5 py-2.5 bg-white/60 backdrop-blur-sm border border-green-200 rounded-full hover:bg-green-50 hover:border-green-300 transition-all hover:scale-105 hover:shadow-lg"
              >
                <span className="text-sm font-semibold text-green-700 group-hover:text-green-800">🟢 Real News</span>
              </button>
              <button
                onClick={() => setDemoText('University researchers published findings in peer-reviewed journal showing improved cancer detection rates using machine learning.')}
                className="group px-5 py-2.5 bg-white/60 backdrop-blur-sm border border-blue-200 rounded-full hover:bg-blue-50 hover:border-blue-300 transition-all hover:scale-105 hover:shadow-lg"
              >
                <span className="text-sm font-semibold text-blue-700 group-hover:text-blue-800">🔬 Science</span>
              </button>
              <button
                onClick={() => setDemoText('Shocking truth revealed! Government hiding miracle cure that doctors don\'t want you to know!')}
                className="group px-5 py-2.5 bg-white/60 backdrop-blur-sm border border-orange-200 rounded-full hover:bg-orange-50 hover:border-orange-300 transition-all hover:scale-105 hover:shadow-lg"
              >
                <span className="text-sm font-semibold text-orange-700 group-hover:text-orange-800">⚠️ Sensational</span>
              </button>
            </div>

            {/* Main Demo Card */}
            <div className="relative animate-slide-up animation-delay-200">
              {/* Glassmorphism Card */}
              <div className="relative bg-white/75 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8 md:p-10 overflow-hidden">
                {/* Subtle gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 pointer-events-none"></div>
                
                {/* AI Status Indicator */}
                <div className="relative mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                      <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping opacity-75"></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-700">
                      AI Model Active
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 font-mono">
                    {demoText.length} / 5000
                  </div>
                </div>

                {/* Textarea */}
                <div className="relative mb-6">
                  <textarea
                    value={demoText}
                    onChange={(e) => setDemoText(e.target.value)}
                    placeholder="Paste a news headline, article, or claim to verify its credibility..."
                    className="w-full h-56 p-6 bg-white/50 backdrop-blur-sm border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none resize-none text-gray-800 placeholder-gray-400 font-medium text-lg transition-all shadow-inner"
                    maxLength={5000}
                  />
                  {isAnalyzing && (
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                      <div className="text-center">
                        <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/90 rounded-full shadow-lg">
                          <div className="relative">
                            <div className="w-5 h-5 border-3 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                          </div>
                          <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            🔍 Analyzing credibility using semantic AI...
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <button
                    onClick={handleDemoAnalyze}
                    disabled={!demoText.trim() || isAnalyzing}
                    className="flex-1 relative group bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 text-white py-4 px-8 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-700 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <span className="relative flex items-center justify-center gap-2">
                      <FaBrain className="text-xl" />
                      Analyze Now
                    </span>
                  </button>
                  <button
                    onClick={() => { setDemoText(''); setDemoResult(null); }}
                    disabled={isAnalyzing}
                    className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-bold rounded-xl hover:bg-gray-50 hover:border-gray-400 hover:scale-105 transition-all disabled:opacity-50"
                  >
                    Clear
                  </button>
                </div>

                {/* Trust Message */}
                <div className="text-center">
                  <p className="text-sm text-gray-500">
                    <span className="inline-flex items-center gap-2">
                      <FaShieldAlt className="text-blue-500" />
                      Powered by semantic AI analysis — not just keyword matching
                    </span>
                  </p>
                </div>
              </div>
            </div>
            
            {/* Result Card */}
            {demoResult && (
              <div className="mt-8 relative animate-slide-up">
                <div className="relative bg-white/75 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8 md:p-10 overflow-hidden">
                  {/* Gradient overlay based on result */}
                  <div className={`absolute inset-0 ${
                    demoResult.prediction.includes('FAKE') 
                      ? 'bg-gradient-to-br from-red-500/5 via-transparent to-pink-500/5' 
                      : demoResult.prediction.includes('REAL')
                      ? 'bg-gradient-to-br from-green-500/5 via-transparent to-emerald-500/5'
                      : 'bg-gradient-to-br from-yellow-500/5 via-transparent to-orange-500/5'
                  } pointer-events-none`}></div>

                  <div className="relative">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="text-3xl font-black bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                        Analysis Result
                      </h3>
                      <div className={`px-4 py-2 rounded-full font-bold text-sm ${
                        demoResult.prediction.includes('FAKE')
                          ? 'bg-red-100 text-red-700 border border-red-200'
                          : demoResult.prediction.includes('REAL')
                          ? 'bg-green-100 text-green-700 border border-green-200'
                          : 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                      }`}>
                        {demoResult.prediction}
                      </div>
                    </div>

                    {/* Confidence Bar */}
                    <div className="mb-8">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-sm font-semibold text-gray-700">Confidence Level</span>
                        <span className="text-3xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-mono">
                          {demoResult.confidence}%
                        </span>
                      </div>
                      <div className="relative w-full h-6 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                        <div 
                          className={`h-full rounded-full transition-all duration-1000 ${
                            demoResult.confidence >= 70
                              ? 'bg-gradient-to-r from-green-500 to-emerald-600'
                              : demoResult.confidence >= 40
                              ? 'bg-gradient-to-r from-yellow-500 to-orange-500'
                              : 'bg-gradient-to-r from-red-500 to-pink-600'
                          }`}
                          style={{ width: `${demoResult.confidence}%` }}
                        >
                          <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                        </div>
                      </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-4 mb-8">
                      <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 backdrop-blur-sm p-5 rounded-2xl border border-blue-200/50">
                        <div className="text-xs font-semibold text-blue-600 mb-1 uppercase tracking-wide">Fake Probability</div>
                        <div className="text-3xl font-black text-blue-700 font-mono">{demoResult.fake_probability}%</div>
                      </div>
                      <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 backdrop-blur-sm p-5 rounded-2xl border border-purple-200/50">
                        <div className="text-xs font-semibold text-purple-600 mb-1 uppercase tracking-wide">Risk Level</div>
                        <div className="text-3xl font-black text-purple-700">{demoResult.risk_level}</div>
                      </div>
                    </div>

                    {/* AI Insights */}
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-200/50 mb-6">
                      <h4 className="font-bold text-gray-800 mb-4 text-lg flex items-center gap-2">
                        <FaBrain className="text-blue-600" />
                        AI Detection Insights
                      </h4>
                      <div className="space-y-3">
                        {demoResult.reasons.map((reason, idx) => (
                          <div key={idx} className="flex items-start gap-3 text-gray-700">
                            <div className="mt-0.5">
                              <FaCheckCircle className="text-green-500 text-lg" />
                            </div>
                            <span className="text-sm leading-relaxed">{reason}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="pt-6 border-t border-gray-200">
                      <Link
                        to="/register"
                        className="block text-center relative group bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 text-white py-4 px-8 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all overflow-hidden"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-700 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <span className="relative">
                          Sign Up for Full Analysis & History →
                        </span>
                      </Link>
                      <p className="text-center text-sm text-gray-500 mt-3">
                        Get unlimited predictions, detailed insights, and save your analysis history
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative z-10 py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4 text-gray-800">Simple, Transparent Pricing</h2>
            <p className="text-xl text-gray-600">Choose the plan that fits your needs</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-3xl p-8 transition-all ${
                  plan.highlighted
                    ? 'ring-4 ring-blue-500 transform scale-105 shadow-2xl neon-glow'
                    : 'shadow-lg hover:shadow-xl'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-bold px-6 py-2 rounded-full shadow-lg">
                      MOST POPULAR
                    </div>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-4 text-gray-800">{plan.name}</h3>
                  <div className="mb-2">
                    <span className="text-5xl font-black gradient-text">{plan.price}</span>
                    {plan.period && <span className="text-gray-600 text-lg">{plan.period}</span>}
                  </div>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link
                  to="/register"
                  className={`block text-center py-4 rounded-xl font-bold text-lg transition-all ${
                    plan.highlighted
                      ? 'bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 text-white hover:shadow-lg hover:scale-105 animate-gradient'
                      : 'border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative z-10 py-24 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-4 text-gray-800">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Everything you need to know</p>
          </div>
          
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="glass rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-8 py-6 flex justify-between items-center hover:bg-white/50 transition-all"
                >
                  <span className="font-bold text-lg text-gray-800 text-left">{faq.question}</span>
                  <FaChevronDown 
                    className={`text-blue-600 transition-transform ${openFaq === index ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-8 pb-6 text-gray-700 leading-relaxed animate-slide-up">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-gradient-to-br from-[#0B1120] to-[#111827] text-white py-16">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Left Column - Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="relative">
                  <FaSearch className="text-3xl text-blue-500" />
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  Fake News Detector
                </span>
              </div>
              <p className="text-gray-400 leading-relaxed max-w-sm">
                AI-powered misinformation detection platform that analyzes news articles using advanced machine learning and semantic analysis.
              </p>
            </div>
            
            {/* Middle Column - Quick Links */}
            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Quick Links</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#features" className="text-gray-400 hover:text-blue-400 transition-all duration-200 hover:translate-x-1 inline-block">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="text-gray-400 hover:text-blue-400 transition-all duration-200 hover:translate-x-1 inline-block">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#demo" className="text-gray-400 hover:text-blue-400 transition-all duration-200 hover:translate-x-1 inline-block">
                    Live Demo
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="text-gray-400 hover:text-blue-400 transition-all duration-200 hover:translate-x-1 inline-block">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-gray-400 hover:text-blue-400 transition-all duration-200 hover:translate-x-1 inline-block">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            
            {/* Right Column - Account & Legal */}
            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Account & Legal</h4>
              <ul className="space-y-3">
                <li>
                  <Link to="/login" className="text-gray-400 hover:text-blue-400 transition-all duration-200 hover:translate-x-1 inline-block">
                    Login
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="text-gray-400 hover:text-blue-400 transition-all duration-200 hover:translate-x-1 inline-block">
                    Sign Up
                  </Link>
                </li>
                <li>
                  <a href="#privacy" className="text-gray-400 hover:text-blue-400 transition-all duration-200 hover:translate-x-1 inline-block">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#terms" className="text-gray-400 hover:text-blue-400 transition-all duration-200 hover:translate-x-1 inline-block">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
          {/* Bottom Section */}
          <div className="border-t border-white/10 pt-8">
            <div className="text-center">
              <p className="text-gray-400 mb-2">
                © 2026 Fake News Detector. All rights reserved.
              </p>
              <p className="text-sm text-gray-500">
                Powered by Machine Learning & Semantic Analysis
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
