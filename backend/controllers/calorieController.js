const CalorieLog = require('../models/CalorieLog');

// Create Calorie Log Entry
const createCalorieLog = async (req, res) => {
  try {
    const { date, meals, activities, weight, notes } = req.body;

    // Calculate totals
    let totalCaloriesConsumed = 0;
    let totalCaloriesBurned = 0;

    if (meals) {
      meals.forEach(meal => {
        totalCaloriesConsumed += meal.calories || 0;
      });
    }

    if (activities) {
      activities.forEach(activity => {
        totalCaloriesBurned += activity.calories || 0;
      });
    }

    const calorieLog = new CalorieLog({
      userId: req.userId,
      date: date || new Date(),
      meals,
      activities,
      weight,
      notes,
      totalCaloriesConsumed,
      totalCaloriesBurned,
      netCalories: totalCaloriesConsumed - totalCaloriesBurned
    });

    await calorieLog.save();
    res.status(201).json({
      message: 'Calorie log created successfully',
      calorieLog
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get Calorie Logs for a Date Range
const getCalorieLogs = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    let query = { userId: req.userId };

    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    } else if (startDate) {
      query.date = { $gte: new Date(startDate) };
    }

    const logs = await CalorieLog.find(query).sort({ date: -1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get Today's Calorie Log
const getTodayCalorieLog = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const log = await CalorieLog.findOne({
      userId: req.userId,
      date: { $gte: today, $lt: tomorrow }
    });

    if (!log) {
      return res.json({
        userId: req.userId,
        date: today,
        meals: [],
        activities: [],
        totalCaloriesConsumed: 0,
        totalCaloriesBurned: 0,
        netCalories: 0
      });
    }

    res.json(log);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update Calorie Log
const updateCalorieLog = async (req, res) => {
  try {
    const { id } = req.params;
    const { meals, activities, weight, notes } = req.body;

    let calorieLog = await CalorieLog.findById(id);
    if (!calorieLog) {
      return res.status(404).json({ message: 'Calorie log not found' });
    }

    if (meals) {
      calorieLog.meals = meals;
      let totalCaloriesConsumed = 0;
      meals.forEach(meal => {
        totalCaloriesConsumed += meal.calories || 0;
      });
      calorieLog.totalCaloriesConsumed = totalCaloriesConsumed;
    }

    if (activities) {
      calorieLog.activities = activities;
      let totalCaloriesBurned = 0;
      activities.forEach(activity => {
        totalCaloriesBurned += activity.calories || 0;
      });
      calorieLog.totalCaloriesBurned = totalCaloriesBurned;
    }

    if (weight) calorieLog.weight = weight;
    if (notes) calorieLog.notes = notes;

    calorieLog.netCalories = calorieLog.totalCaloriesConsumed - calorieLog.totalCaloriesBurned;

    await calorieLog.save();
    res.json({
      message: 'Calorie log updated successfully',
      calorieLog
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete Calorie Log
const deleteCalorieLog = async (req, res) => {
  try {
    const { id } = req.params;

    await CalorieLog.findByIdAndDelete(id);
    res.json({ message: 'Calorie log deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createCalorieLog,
  getCalorieLogs,
  getTodayCalorieLog,
  updateCalorieLog,
  deleteCalorieLog
};
