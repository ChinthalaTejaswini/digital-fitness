const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Register User
const registerUser = async (req, res) => {
  try {
    const { fullName, email, password, confirmPassword, age, gender, height, weight, fitnessLevel, goal } = req.body;

    // Validation
    if (!fullName || !email || !password || !confirmPassword || !age || !gender || !height || !weight) {
      return res.status(400).json({ message: 'Please fill in all required fields' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match' });
    }

    // Check if user exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Calculate daily calorie goal (simplified Mifflin-St Jeor formula)
    let bmr = 10 * weight + 6.25 * height - 5 * age;
    if (gender === 'Male') bmr += 5;
    else if (gender === 'Female') bmr -= 161;

    let activityMultiplier = 1.55; // moderate
    if (fitnessLevel === 'Beginner') activityMultiplier = 1.375;
    if (fitnessLevel === 'Advanced') activityMultiplier = 1.725;

    let dailyCalorieGoal = Math.round(bmr * activityMultiplier);
    if (goal === 'Weight Loss') dailyCalorieGoal -= 500;
    if (goal === 'Muscle Gain') dailyCalorieGoal += 300;

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    user = new User({
      fullName,
      email,
      password: hashedPassword,
      age,
      gender,
      height,
      weight,
      fitnessLevel,
      goal,
      dailyCalorieGoal
    });

    await user.save();

    // Create JWT token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Login User
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        goal: user.goal,
        dailyCalorieGoal: user.dailyCalorieGoal
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get User Profile
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update User Profile
const updateUserProfile = async (req, res) => {
  try {
    const { fullName, age, gender, height, weight, fitnessLevel, goal, dailyCalorieGoal } = req.body;

    let user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (fullName) user.fullName = fullName;
    if (age) user.age = age;
    if (gender) user.gender = gender;
    if (height) user.height = height;
    if (weight) user.weight = weight;
    if (fitnessLevel) user.fitnessLevel = fitnessLevel;
    if (goal) user.goal = goal;
    if (dailyCalorieGoal) user.dailyCalorieGoal = dailyCalorieGoal;

    user.updatedAt = Date.now();
    await user.save();

    res.json({
      message: 'Profile updated successfully',
      user: user
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile
};
