const Workout = require('../models/Workout');

// Generate Workout
const generateWorkout = async (req, res) => {
  try {
    const { type, difficulty, duration, goal } = req.body;

    const workoutTemplates = {
      Cardio: {
        Beginner: [
          { name: 'Brisk Walking', sets: 1, reps: 30, duration: 30 },
          { name: 'Light Jogging', sets: 1, reps: 20, duration: 20 }
        ],
        Intermediate: [
          { name: 'Running', sets: 3, reps: 10, duration: 30 },
          { name: 'Jump Rope', sets: 3, reps: 50, duration: 15 }
        ],
        Advanced: [
          { name: 'HIIT Sprint', sets: 8, reps: 30, duration: 15 },
          { name: 'Mountain Climbers', sets: 4, reps: 20, duration: 20 }
        ]
      },
      Strength: {
        Beginner: [
          { name: 'Push-ups', sets: 3, reps: 10, duration: 15 },
          { name: 'Squats', sets: 3, reps: 15, duration: 20 }
        ],
        Intermediate: [
          { name: 'Bench Press', sets: 4, reps: 8, duration: 15 },
          { name: 'Deadlifts', sets: 3, reps: 6, duration: 20 }
        ],
        Advanced: [
          { name: 'Heavy Squats', sets: 5, reps: 5, duration: 20 },
          { name: 'Power Cleans', sets: 4, reps: 5, duration: 25 }
        ]
      },
      Flexibility: {
        Beginner: [
          { name: 'Yoga Stretches', sets: 1, reps: 5, duration: 20 },
          { name: 'Pilates Core', sets: 2, reps: 10, duration: 15 }
        ],
        Intermediate: [
          { name: 'Power Yoga', sets: 3, reps: 1, duration: 40 },
          { name: 'Foam Rolling', sets: 2, reps: 1, duration: 15 }
        ],
        Advanced: [
          { name: 'Advanced Yoga Flow', sets: 1, reps: 1, duration: 60 },
          { name: 'Mobility Drills', sets: 3, reps: 1, duration: 20 }
        ]
      },
      HIIT: {
        Beginner: [
          { name: 'Low Intensity Intervals', sets: 4, reps: 1, duration: 30 },
          { name: 'Rest Periods', sets: 1, reps: 1, duration: 30 }
        ],
        Intermediate: [
          { name: 'Tabata Intervals', sets: 8, reps: 1, duration: 20 },
          { name: 'Active Recovery', sets: 1, reps: 1, duration: 10 }
        ],
        Advanced: [
          { name: 'Advanced HIIT', sets: 10, reps: 1, duration: 30 },
          { name: 'Minimal Rest', sets: 1, reps: 1, duration: 10 }
        ]
      }
    };

    const exercises = workoutTemplates[type]?.[difficulty] || workoutTemplates['Cardio']['Beginner'];

    const caloriesBurned = {
      Beginner: 150 * (duration / 30),
      Intermediate: 300 * (duration / 30),
      Advanced: 500 * (duration / 30)
    };

    const workout = new Workout({
      userId: req.userId,
      name: `${type} Workout - ${difficulty}`,
      description: `A ${difficulty.toLowerCase()} level ${type.toLowerCase()} workout for ${goal || 'fitness'}.`,
      type,
      difficulty,
      duration,
      caloriesBurned: Math.round(caloriesBurned[difficulty]),
      exercises,
      imageUrl: `https://via.placeholder.com/300?text=${type}+Workout`
    });

    await workout.save();
    res.status(201).json({
      message: 'Workout generated successfully',
      workout
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get All Workouts for User
const getWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(workouts);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get Workout by ID
const getWorkoutById = async (req, res) => {
  try {
    const { id } = req.params;
    const workout = await Workout.findById(id);

    if (!workout) {
      return res.status(404).json({ message: 'Workout not found' });
    }

    res.json(workout);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete Workout
const deleteWorkout = async (req, res) => {
  try {
    const { id } = req.params;
    await Workout.findByIdAndDelete(id);
    res.json({ message: 'Workout deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  generateWorkout,
  getWorkouts,
  getWorkoutById,
  deleteWorkout
};
