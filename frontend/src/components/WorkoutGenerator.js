import React, { useState } from 'react';
import { workoutAPI } from '../api/api';
import '../styles/components.css';
import { FiZap, FiTrash2, FiLoader } from 'react-icons/fi';

const WorkoutGenerator = () => {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    type: 'Cardio',
    difficulty: 'Beginner',
    duration: 30,
    goal: 'Weight Loss'
  });
  const [showWorkouts, setShowWorkouts] = useState(false);

  const handleGenerateWorkout = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await workoutAPI.generateWorkout(formData);
      setWorkouts([response.data.workout, ...workouts]);
      setShowWorkouts(true);
    } catch (error) {
      console.error('Error generating workout:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteWorkout = async (id) => {
    try {
      await workoutAPI.deleteWorkout(id);
      setWorkouts(workouts.filter(w => w._id !== id));
    } catch (error) {
      console.error('Error deleting workout:', error);
    }
  };

  return (
    <div className="workout-generator">
      <h2>Workout Generator</h2>

      <div className="generator-container">
        <form onSubmit={handleGenerateWorkout} className="workout-form">
          <div className="form-group">
            <label>Workout Type</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            >
              <option>Cardio</option>
              <option>Strength</option>
              <option>Flexibility</option>
              <option>HIIT</option>
              <option>Sports</option>
            </select>
          </div>

          <div className="form-group">
            <label>Difficulty Level</label>
            <select
              value={formData.difficulty}
              onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>

          <div className="form-group">
            <label>Duration (minutes)</label>
            <input
              type="number"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: Number(e.target.value) })}
              min="5"
              max="180"
            />
          </div>

          <div className="form-group">
            <label>Fitness Goal</label>
            <select
              value={formData.goal}
              onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
            >
              <option>Weight Loss</option>
              <option>Muscle Gain</option>
              <option>Maintenance</option>
              <option>Endurance</option>
            </select>
          </div>

          <button type="submit" className="generate-btn" disabled={loading}>
            {loading ? <><FiLoader className="spinner" /> Generating...</> : <><FiZap /> Generate Workout</>}
          </button>
        </form>

        <div className="workouts-list">
          <h3>Your Workouts</h3>
          {workouts.length === 0 ? (
            <p className="empty-state">Generate a workout to get started!</p>
          ) : (
            workouts.map((workout) => (
              <div key={workout._id} className="workout-card">
                <div className="workout-header">
                  <h4>{workout.name}</h4>
                  <button
                    className="delete-btn"
                    onClick={() => handleDeleteWorkout(workout._id)}
                    title="Delete workout"
                  >
                    <FiTrash2 />
                  </button>
                </div>

                <div className="workout-details">
                  <p><strong>Duration:</strong> {workout.duration} minutes</p>
                  <p><strong>Type:</strong> {workout.type}</p>
                  <p><strong>Difficulty:</strong> {workout.difficulty}</p>
                  <p><strong>Calories Burned:</strong> ~{workout.caloriesBurned} kcal</p>
                </div>

                <div className="exercises">
                  <h5>Exercises:</h5>
                  <ul>
                    {workout.exercises.map((exercise, idx) => (
                      <li key={idx}>
                        <strong>{exercise.name}</strong>: {exercise.sets} sets × {exercise.reps} reps
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default WorkoutGenerator;
