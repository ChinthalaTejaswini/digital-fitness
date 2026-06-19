# Backend Setup & Installation Guide

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (local instance or MongoDB Atlas)
- npm or yarn package manager

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
Create a `.env` file in the backend directory:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/digital-fitness
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
SPOONACULAR_API_KEY=your_spoonacular_api_key_here
```

**Important**: Update these values for production:
- Generate a strong JWT_SECRET
- Use MongoDB Atlas connection string for production
- Get your Spoonacular API key from: https://spoonacular.com/food-api

### 3. Start MongoDB
If running MongoDB locally:
```bash
mongod
```

### 4. Run the Server

**Development Mode (with auto-reload):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

The server will start on http://localhost:5000

## API Documentation

### Authentication Endpoints

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "securepass123",
  "confirmPassword": "securepass123",
  "age": 25,
  "gender": "Male",
  "height": 180,
  "weight": 80,
  "fitnessLevel": "Beginner",
  "goal": "Weight Loss"
}
```

#### Login User
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepass123"
}
```

Response:
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "...",
    "fullName": "John Doe",
    "email": "john@example.com",
    "goal": "Weight Loss",
    "dailyCalorieGoal": 1500
  }
}
```

#### Get User Profile (Protected)
```
GET /api/auth/profile
Authorization: Bearer {token}
```

#### Update User Profile (Protected)
```
PUT /api/auth/profile
Authorization: Bearer {token}
Content-Type: application/json

{
  "fullName": "John Doe Updated",
  "weight": 78,
  "goal": "Muscle Gain"
}
```

### Calorie Log Endpoints

#### Create Calorie Log
```
POST /api/calorie-logs
Authorization: Bearer {token}
Content-Type: application/json

{
  "meals": [
    {
      "name": "Breakfast Sandwich",
      "calories": 450,
      "protein": 20,
      "carbs": 50,
      "fat": 15,
      "mealType": "Breakfast"
    }
  ],
  "activities": [
    {
      "name": "Morning Run",
      "calories": 300,
      "duration": 30,
      "intensity": "High"
    }
  ],
  "weight": 80
}
```

#### Get Calorie Logs
```
GET /api/calorie-logs?startDate=2024-01-01&endDate=2024-01-31
Authorization: Bearer {token}
```

#### Get Today's Log
```
GET /api/calorie-logs/today
Authorization: Bearer {token}
```

### Nutrition Endpoints

#### Search Foods
```
GET /api/nutrition/search?query=apple
Authorization: Bearer {token}
```

### Workout Endpoints

#### Generate Workout
```
POST /api/workouts/generate
Authorization: Bearer {token}
Content-Type: application/json

{
  "type": "Cardio",
  "difficulty": "Beginner",
  "duration": 30,
  "goal": "Weight Loss"
}
```

#### Get User Workouts
```
GET /api/workouts
Authorization: Bearer {token}
```

## Database Models

### User Model
```javascript
{
  fullName: String,
  email: String (unique),
  password: String (hashed),
  age: Number,
  gender: String,
  height: Number (cm),
  weight: Number (kg),
  fitnessLevel: String,
  goal: String,
  dailyCalorieGoal: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Calorie Log Model
```javascript
{
  userId: ObjectId (ref: User),
  date: Date,
  meals: [{
    name: String,
    calories: Number,
    mealType: String,
    ...
  }],
  activities: [{
    name: String,
    calories: Number,
    duration: Number,
    ...
  }],
  totalCaloriesConsumed: Number,
  totalCaloriesBurned: Number,
  netCalories: Number
}
```

## Error Handling

The API returns appropriate HTTP status codes:
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 500: Server Error

## Security Features

✅ Password hashing with bcryptjs
✅ JWT token authentication
✅ Authorization middleware
✅ Input validation
✅ CORS enabled

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- Verify database user credentials for MongoDB Atlas

### Port Already in Use
```bash
# Kill process on port 5000 (Linux/Mac)
lsof -ti:5000 | xargs kill -9

# For Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### JWT Token Issues
- Ensure token is included in Authorization header
- Format: `Authorization: Bearer <token>`
- Check token expiration

## Performance Tips

1. Use MongoDB indexes for frequently queried fields
2. Implement pagination for large datasets
3. Add caching for nutrition database
4. Use connection pooling for database

## Next Steps

1. Set up frontend in `/frontend` directory
2. Configure environment variables
3. Test API endpoints using Postman or Thunder Client
4. Deploy to cloud service (Heroku, AWS, DigitalOcean)
