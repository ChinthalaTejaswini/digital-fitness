const mongoose = require('mongoose');

const nutritionSchema = new mongoose.Schema({
  foodName: {
    type: String,
    required: true
  },
  servingSize: String,
  calories: Number,
  protein: Number,
  carbs: Number,
  fat: Number,
  fiber: Number,
  sugar: Number,
  sodium: Number,
  imageUrl: String,
  source: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Nutrition', nutritionSchema);
