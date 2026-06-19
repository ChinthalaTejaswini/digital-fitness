import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Navbar from '../components/Navbar';
import CalorieLogger from '../components/CalorieLogger';
import WorkoutGenerator from '../components/WorkoutGenerator';
import NutritionSearch from '../components/NutritionSearch';
import WeightChart from '../components/WeightChart';
import { calorieAPI, authAPI } from '../api/api';
import '../styles/dashboard.css';
import { FiCalendar, FiTrendingUp, FiActivity, FiTarget } from 'react-icons/fi';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [userProfile, setUserProfile] = useState(null);
  const [todayLog, setTodayLog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchData();
  }, [user, navigate]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [profileRes, todayRes] = await Promise.all([
        authAPI.getProfile(),
        calorieAPI.getTodayLog()
      ]);
      setUserProfile(profileRes.data);
      setTodayLog(todayRes.data);
    } catch (err) {
      setError('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading your dashboard...</div>;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const calorieRemaining = userProfile ? userProfile.dailyCalorieGoal - (todayLog?.totalCaloriesConsumed || 0) : 0;
  const caloriePercentage = userProfile ? Math.min((todayLog?.totalCaloriesConsumed || 0) / userProfile.dailyCalorieGoal * 100, 100) : 0;

  return (
    <div className="dashboard">
      <Navbar user={userProfile} onLogout={handleLogout} />

      <div className="dashboard-container">
        <div className="sidebar">
          <nav className="sidebar-nav">
            <button
              className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <FiActivity /> Dashboard
            </button>
            <button
              className={`nav-item ${activeTab === 'calorie' ? 'active' : ''}`}
              onClick={() => setActiveTab('calorie')}
            >
              <FiCalendar /> Calorie Logger
            </button>
            <button
              className={`nav-item ${activeTab === 'nutrition' ? 'active' : ''}`}
              onClick={() => setActiveTab('nutrition')}
            >
              <FiTarget /> Nutrition Search
            </button>
            <button
              className={`nav-item ${activeTab === 'workout' ? 'active' : ''}`}
              onClick={() => setActiveTab('workout')}
            >
              <FiTrendingUp /> Workouts
            </button>
            <button
              className={`nav-item ${activeTab === 'progress' ? 'active' : ''}`}
              onClick={() => setActiveTab('progress')}
            >
              <FiTrendingUp /> Progress
            </button>
          </nav>
        </div>

        <div className="main-content">
          {error && <div className="error-alert">{error}</div>}

          {activeTab === 'overview' && (
            <div className="overview-section">
              <h1>Welcome, {userProfile?.fullName}! 🎉</h1>

              <div className="stats-grid">
                <div className="stat-card primary">
                  <div className="stat-content">
                    <h3>Daily Calorie Goal</h3>
                    <p className="stat-value">{userProfile?.dailyCalorieGoal} kcal</p>
                  </div>
                </div>

                <div className="stat-card secondary">
                  <div className="stat-content">
                    <h3>Calories Consumed</h3>
                    <p className="stat-value">{todayLog?.totalCaloriesConsumed || 0} kcal</p>
                  </div>
                </div>

                <div className="stat-card tertiary">
                  <div className="stat-content">
                    <h3>Calories Burned</h3>
                    <p className="stat-value">{todayLog?.totalCaloriesBurned || 0} kcal</p>
                  </div>
                </div>

                <div className="stat-card quaternary">
                  <div className="stat-content">
                    <h3>Remaining</h3>
                    <p className="stat-value">{Math.max(calorieRemaining, 0)} kcal</p>
                  </div>
                </div>
              </div>

              <div className="calorie-progress">
                <h3>Today's Calorie Progress</h3>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${caloriePercentage}%` }}
                  ></div>
                </div>
                <p className="progress-text">{Math.round(caloriePercentage)}% of daily goal</p>
              </div>

              <div className="quick-info">
                <div className="info-card">
                  <h4>Profile Info</h4>
                  <p>Age: {userProfile?.age} years</p>
                  <p>Weight: {userProfile?.weight} kg</p>
                  <p>Height: {userProfile?.height} cm</p>
                  <p>Goal: {userProfile?.goal}</p>
                </div>

                <div className="info-card">
                  <h4>BMI & Status</h4>
                  <p>Fitness Level: {userProfile?.fitnessLevel}</p>
                  <p>Gender: {userProfile?.gender}</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'calorie' && <CalorieLogger userProfile={userProfile} todayLog={todayLog} onUpdate={fetchData} />}

          {activeTab === 'nutrition' && <NutritionSearch />}

          {activeTab === 'workout' && <WorkoutGenerator />}

          {activeTab === 'progress' && <WeightChart userId={userProfile?._id} />}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
