const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  generateWorkout,
  getWorkouts,
  getWorkoutById,
  deleteWorkout
} = require('../controllers/workoutController');

router.post('/generate', auth, generateWorkout);
router.get('/', auth, getWorkouts);
router.get('/:id', auth, getWorkoutById);
router.delete('/:id', auth, deleteWorkout);

module.exports = router;
