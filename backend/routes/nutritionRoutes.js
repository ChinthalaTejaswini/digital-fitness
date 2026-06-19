const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  searchNutrition,
  getAllFoods,
  addFood
} = require('../controllers/nutritionController');

router.get('/search', auth, searchNutrition);
router.get('/', auth, getAllFoods);
router.post('/', auth, addFood);

module.exports = router;
