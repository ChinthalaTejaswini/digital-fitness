const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const connectDatabase = async () => {
  const mongoUri = process.env.MONGODB_URI;
  const mongooseOptions = {
    useNewUrlParser: true,
    useUnifiedTopology: true
  };

  try {
    if (!mongoUri) {
      throw new Error('MONGODB_URI is not defined');
    }
    await mongoose.connect(mongoUri, mongooseOptions);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    console.warn('Falling back to in-memory MongoDB. Data will be lost when the server restarts.');

    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mongod = await MongoMemoryServer.create();
    const memoryUri = mongod.getUri();
    await mongoose.connect(memoryUri, mongooseOptions);
    console.log('Connected to in-memory MongoDB');
  }
};

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/calorie-logs', require('./routes/calorieRoutes'));
app.use('/api/nutrition', require('./routes/nutritionRoutes'));
app.use('/api/workouts', require('./routes/workoutRoutes'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running' });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
