# Digital Fitness Planner & Nutrition Coach

A comprehensive MERN stack application for tracking daily calories, activities, nutrition, and fitness goals with a professional dashboard and beautiful UI.

## Features

✨ **Authentication & User Management**
- Secure user registration and login
- JWT token-based authentication
- User profile management
- Personalized fitness goals

📊 **Dashboard**
- Real-time calorie tracking
- Daily calorie goal monitoring
- Progress visualization
- User statistics overview

🍽️ **Calorie Logger**
- Log meals and snacks by type
- Track calories consumed
- Log physical activities
- Calculate net calories

🥗 **Nutrition Database**
- Search for foods by name
- View detailed nutritional information
- Integration with Spoonacular API
- Local nutrition database

💪 **Workout Generator**
- Generate custom workouts
- Multiple workout types (Cardio, Strength, Flexibility, HIIT)
- Different difficulty levels
- Detailed exercise instructions

📈 **Progress Tracking**
- Historical weight charts
- Calorie trend analysis
- Customizable time ranges
- Interactive data visualization

## Tech Stack

### Backend
- **Node.js & Express.js** - REST API server
- **MongoDB & Mongoose** - Database and ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Axios** - HTTP client for APIs

### Frontend
- **React.js** - UI framework
- **React Router** - Routing
- **Chart.js** - Data visualization
- **React Icons** - Icon library
- **CSS3** - Styling with gradients and animations

## Project Structure

```
Digital-fitness/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── CalorieLog.js
│   │   ├── Workout.js
│   │   └── Nutrition.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── calorieController.js
│   │   ├── nutritionController.js
│   │   └── workoutController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── calorieRoutes.js
│   │   ├── nutritionRoutes.js
│   │   └── workoutRoutes.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── api/
    │   │   └── api.js
    │   ├── contexts/
    │   │   └── AuthContext.js
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   └── Dashboard.js
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── CalorieLogger.js
    │   │   ├── NutritionSearch.js
    │   │   ├── WorkoutGenerator.js
    │   │   └── WeightChart.js
    │   ├── styles/
    │   │   ├── auth.css
    │   │   ├── dashboard.css
    │   │   ├── navbar.css
    │   │   ├── components.css
    │   │   └── index.css
    │   ├── App.js
    │   └── index.js
    └── package.json
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/digital-fitness
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
SPOONACULAR_API_KEY=your_spoonacular_api_key_here
```

4. Start the backend server:
```bash
npm run dev
```

Server will run on http://localhost:5000

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

Frontend will run on http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)

### Calorie Logs
- `POST /api/calorie-logs` - Create calorie log (protected)
- `GET /api/calorie-logs` - Get all logs (protected)
- `GET /api/calorie-logs/today` - Get today's log (protected)
- `PUT /api/calorie-logs/:id` - Update log (protected)
- `DELETE /api/calorie-logs/:id` - Delete log (protected)

### Nutrition
- `GET /api/nutrition/search?query=...` - Search foods (protected)
- `GET /api/nutrition` - Get all foods (protected)
- `POST /api/nutrition` - Add food (protected)

### Workouts
- `POST /api/workouts/generate` - Generate workout (protected)
- `GET /api/workouts` - Get user workouts (protected)
- `GET /api/workouts/:id` - Get workout details (protected)
- `DELETE /api/workouts/:id` - Delete workout (protected)

## Usage

1. **Register/Login**: Create an account with your fitness details
2. **Dashboard**: View your daily statistics and progress
3. **Log Calories**: Add meals and activities to track daily intake/burn
4. **Search Nutrition**: Find nutritional information for foods
5. **Generate Workouts**: Create customized workouts based on your preferences
6. **Track Progress**: Monitor your weight and calorie trends over time

## Color Scheme

- **Primary**: #667eea (Purple-Blue) - Primary actions and accents
- **Secondary**: #764ba2 (Purple) - Gradients and hover states
- **Accent Red**: #FF6B6B - Calories burned, activity highlights
- **Accent Teal**: #4ECDC4 - Secondary actions
- **Accent Yellow**: #FFD93D - Tertiary highlights
- **Background**: #f5f7fa - Main background
- **White**: #FFFFFF - Cards and overlays
- **Text**: #333333 - Primary text

## Future Enhancements

- [ ] Mobile app (React Native)
- [ ] Social sharing features
- [ ] Meal planning
- [ ] Recipe suggestions
- [ ] Premium subscriptions
- [ ] AI-powered workout recommendations
- [ ] Integration with fitness trackers (Fitbit, Apple Watch)
- [ ] Email notifications
- [ ] User community/forums

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is licensed under the MIT License.

## Support

For support, email support@digitalfitness.com or open an issue on GitHub.

---

**Made with 💪 for fitness enthusiasts everywhere!**
