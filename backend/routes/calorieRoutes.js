const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  createCalorieLog,
  getCalorieLogs,
  getTodayCalorieLog,
  updateCalorieLog,
  deleteCalorieLog
} = require('../controllers/calorieController');

router.post('/', auth, createCalorieLog);
router.get('/', auth, getCalorieLogs);
router.get('/today', auth, getTodayCalorieLog);
router.put('/:id', auth, updateCalorieLog);
router.delete('/:id', auth, deleteCalorieLog);

module.exports = router;
