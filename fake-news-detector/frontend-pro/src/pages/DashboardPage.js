import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FaNewspaper, FaExclamationTriangle, FaCheckCircle, FaChartLine, FaSignOutAlt } from 'react-icons/fa';
import api from '../utils/api';
import useAuthStore from '../store/authStore';

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [stats, setStats] = useState({
    total_predictions: 0,
    fake_count: 0,
    real_count: 0,
    accuracy_rate: 99.5
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/dashboard/stats');
      setStats(response.data);
    } catch (error) {
      toast.error('Failed to load stats');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const statCards = [
    {
      title: 'Total Predictions',
      value: stats.total_predictions,
      icon: <FaNewspaper className="text-3xl" />,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Fake News Detected',
      value: stats.fake_count,
      icon: <FaExclamationTriangle className="text-3xl" />,
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
      textColor: 'text-red-600'
    },
    {
      title: 'Real News Verified',
      value: stats.real_count,
      icon: <FaCheckCircle className="text-3xl" />,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      title: 'Model Accuracy',
      value: `${stats.accuracy_rate}%`,
      icon: <FaChartLine className="text-3xl" />,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🔍</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Fake News Detector
              </span>
            </div>
            <div className="flex items-center gap-6">
              <Link to="/dashboard" className="text-gray-700 hover:text-blue-600 font-medium">
                Dashboard
              </Link>
              <Link to="/analyze" className="text-gray-700 hover:text-blue-600 font-medium">
                Analyze
              </Link>
              <Link to="/history" className="text-gray-700 hover:text-blue-600 font-medium">
                History
              </Link>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-700">{user?.username}</p>
                  <p className="text-xs text-gray-500">{user?.plan || 'Free'}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 text-gray-600 hover:text-red-600 transition-colors"
                  title="Logout"
                >
                  <FaSignOutAlt className="text-xl" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Welcome back, {user?.full_name || user?.username}! 👋
          </h1>
          <p className="text-gray-600">Here's your fake news detection overview</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 transform transition-all hover:scale-105 hover:shadow-xl"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${card.bgColor} p-3 rounded-lg ${card.textColor}`}>
                  {card.icon}
                </div>
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">{card.title}</h3>
              <p className={`text-3xl font-bold bg-gradient-to-r ${card.color} bg-clip-text text-transparent`}>
                {loading ? '...' : card.value}
              </p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Analyze New Article */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center">
              <div className="text-5xl mb-4">📰</div>
              <h2 className="text-2xl font-bold mb-2">Analyze New Article</h2>
              <p className="text-gray-600 mb-6">
                Check if a news article is fake or real with our AI-powered detector
              </p>
              <Link
                to="/analyze"
                className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all transform hover:scale-105"
              >
                Start Analyzing
              </Link>
            </div>
          </div>

          {/* View History */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center">
              <div className="text-5xl mb-4">📊</div>
              <h2 className="text-2xl font-bold mb-2">Prediction History</h2>
              <p className="text-gray-600 mb-6">
                View all your previous predictions and export reports
              </p>
              <Link
                to="/history"
                className="inline-block border-2 border-blue-500 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all"
              >
                View History
              </Link>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">🎯 99.5% Accuracy</h2>
              <p className="text-blue-100">
                Our AI model has been trained on thousands of articles to provide accurate predictions
              </p>
            </div>
            <div className="text-6xl opacity-20">🔍</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
