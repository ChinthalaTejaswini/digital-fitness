const mongoose = require('mongoose');

const calorieLogSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  meals: [{
    name: String,
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number,
    time: String,
    mealType: {
      type: String,
      enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack'],
      default: 'Snack'
    }
  }],
  activities: [{
    name: String,
    calories: Number,
    duration: Number, // in minutes
    time: String,
    intensity: {
      type: String,
      enum: ['Low', 'Moderate', 'High'],
      default: 'Moderate'
    }
  }],
  weight: Number,
  notes: String,
  totalCaloriesConsumed: {
    type: Number,
    default: 0
  },
  totalCaloriesBurned: {
    type: Number,
    default: 0
  },
  netCalories: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('CalorieLog', calorieLogSchema);
