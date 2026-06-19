import React, { useState } from 'react';
import { calorieAPI } from '../api/api';
import '../styles/components.css';
import { FiPlus, FiX } from 'react-icons/fi';

const CalorieLogger = ({ userProfile, todayLog, onUpdate }) => {
  const [showMealForm, setShowMealForm] = useState(false);
  const [showActivityForm, setShowActivityForm] = useState(false);
  const [mealData, setMealData] = useState({
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
    mealType: 'Snack'
  });
  const [activityData, setActivityData] = useState({
    name: '',
    calories: '',
    duration: '',
    intensity: 'Moderate'
  });

  const handleAddMeal = async (e) => {
    e.preventDefault();
    try {
      const updatedLog = {
        meals: [...(todayLog?.meals || []), mealData],
        activities: todayLog?.activities || []
      };
      await calorieAPI.updateLog(todayLog?._id, updatedLog);
      setMealData({ name: '', calories: '', protein: '', carbs: '', fat: '', mealType: 'Snack' });
      setShowMealForm(false);
      onUpdate();
    } catch (error) {
      console.error('Error adding meal:', error);
    }
  };

  const handleAddActivity = async (e) => {
    e.preventDefault();
    try {
      const updatedLog = {
        meals: todayLog?.meals || [],
        activities: [...(todayLog?.activities || []), activityData]
      };
      await calorieAPI.updateLog(todayLog?._id, updatedLog);
      setActivityData({ name: '', calories: '', duration: '', intensity: 'Moderate' });
      setShowActivityForm(false);
      onUpdate();
    } catch (error) {
      console.error('Error adding activity:', error);
    }
  };

  return (
    <div className="calorie-logger">
      <h2>Calorie Logger</h2>

      <div className="logger-grid">
        <div className="meals-section">
          <h3>Meals Today</h3>
          <div className="meals-list">
            {todayLog?.meals && todayLog.meals.length > 0 ? (
              todayLog.meals.map((meal, idx) => (
                <div key={idx} className="meal-item">
                  <div className="meal-info">
                    <p className="meal-name">{meal.name}</p>
                    <p className="meal-type">{meal.mealType}</p>
                  </div>
                  <p className="meal-calories">{meal.calories} kcal</p>
                </div>
              ))
            ) : (
              <p className="empty-state">No meals logged yet</p>
            )}
          </div>

          {!showMealForm && (
            <button className="add-btn" onClick={() => setShowMealForm(true)}>
              <FiPlus /> Add Meal
            </button>
          )}

          {showMealForm && (
            <form onSubmit={handleAddMeal} className="form">
              <input
                type="text"
                placeholder="Meal name"
                value={mealData.name}
                onChange={(e) => setMealData({ ...mealData, name: e.target.value })}
                required
              />
              <input
                type="number"
                placeholder="Calories"
                value={mealData.calories}
                onChange={(e) => setMealData({ ...mealData, calories: Number(e.target.value) })}
                required
              />
              <select
                value={mealData.mealType}
                onChange={(e) => setMealData({ ...mealData, mealType: e.target.value })}
              >
                <option>Breakfast</option>
                <option>Lunch</option>
                <option>Dinner</option>
                <option>Snack</option>
              </select>
              <div className="form-actions">
                <button type="submit" className="submit-btn">Add Meal</button>
                <button type="button" className="cancel-btn" onClick={() => setShowMealForm(false)}>
                  <FiX /> Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="activities-section">
          <h3>Activities Today</h3>
          <div className="activities-list">
            {todayLog?.activities && todayLog.activities.length > 0 ? (
              todayLog.activities.map((activity, idx) => (
                <div key={idx} className="activity-item">
                  <div className="activity-info">
                    <p className="activity-name">{activity.name}</p>
                    <p className="activity-duration">{activity.duration} min</p>
                  </div>
                  <p className="activity-calories">-{activity.calories} kcal</p>
                </div>
              ))
            ) : (
              <p className="empty-state">No activities logged yet</p>
            )}
          </div>

          {!showActivityForm && (
            <button className="add-btn" onClick={() => setShowActivityForm(true)}>
              <FiPlus /> Add Activity
            </button>
          )}

          {showActivityForm && (
            <form onSubmit={handleAddActivity} className="form">
              <input
                type="text"
                placeholder="Activity name"
                value={activityData.name}
                onChange={(e) => setActivityData({ ...activityData, name: e.target.value })}
                required
              />
              <input
                type="number"
                placeholder="Calories burned"
                value={activityData.calories}
                onChange={(e) => setActivityData({ ...activityData, calories: Number(e.target.value) })}
                required
              />
              <input
                type="number"
                placeholder="Duration (minutes)"
                value={activityData.duration}
                onChange={(e) => setActivityData({ ...activityData, duration: Number(e.target.value) })}
                required
              />
              <select
                value={activityData.intensity}
                onChange={(e) => setActivityData({ ...activityData, intensity: e.target.value })}
              >
                <option>Low</option>
                <option>Moderate</option>
                <option>High</option>
              </select>
              <div className="form-actions">
                <button type="submit" className="submit-btn">Add Activity</button>
                <button type="button" className="cancel-btn" onClick={() => setShowActivityForm(false)}>
                  <FiX /> Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default CalorieLogger;
