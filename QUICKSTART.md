# Quick Start Guide - Digital Fitness Planner

## 🚀 Start the Application in 5 Minutes

### Prerequisites
- Node.js installed (Download from https://nodejs.org/)
- MongoDB installed or MongoDB Atlas account
- Code editor (VS Code recommended)

## Step 1: Backend Setup (Terminal 1)

```bash
# Navigate to backend directory
cd Digital-fitness\backend

# Install dependencies
npm install

# Create .env file (already created with defaults)
# Edit .env if using MongoDB Atlas

# Start backend server
npm run dev
```

✅ Backend running on http://localhost:5000

## Step 2: Frontend Setup (Terminal 2)

```bash
# Navigate to frontend directory
cd Digital-fitness\frontend

# Install dependencies
npm install

# Start frontend development server
npm start
```

✅ Frontend running on http://localhost:3000

## Step 3: Test the Application

### Create Test Account
1. Open http://localhost:3000 in your browser
2. Click "Sign up here"
3. Fill in the registration form:
   - Name: John Doe
   - Email: john@example.com
   - Password: testpass123
   - Age: 25
   - Gender: Male
   - Height: 180 cm
   - Weight: 80 kg
   - Fitness Level: Beginner
   - Goal: Weight Loss
4. Click "Create Account"

### Explore Features

#### 📊 Dashboard
- View your daily statistics
- See calorie goals
- Monitor progress

#### 🍽️ Calorie Logger
- Click "Add Meal" to log foods
- Click "Add Activity" to log exercises
- Track total calories consumed/burned

#### 🥗 Nutrition Search
- Search for any food (e.g., "Apple", "Chicken")
- View nutritional information
- Use results for meal logging

#### 💪 Workout Generator
- Select workout type (Cardio, Strength, etc.)
- Choose difficulty level
- Set duration
- Click "Generate Workout"

#### 📈 Progress
- View weight tracking chart
- Select time period (7/30/90 days)
- Monitor weight trends

## Project Files Structure

```
Digital-fitness/
├── backend/
│   ├── server.js ..................... Main server file
│   ├── package.json .................. Dependencies
│   ├── .env .......................... Environment variables
│   ├── models/ ....................... Database schemas
│   ├── controllers/ .................. Business logic
│   ├── routes/ ....................... API endpoints
│   └── middleware/ ................... Auth & validation
└── frontend/
    ├── package.json .................. Dependencies
    ├── public/index.html ............. HTML template
    └── src/
        ├── App.js .................... Main component
        ├── index.js .................. Entry point
        ├── api/api.js ................ API client
        ├── contexts/ ................. State management
        ├── pages/ .................... Page components
        ├── components/ ............... Reusable components
        └── styles/ ................... CSS files
```

## Common Commands

### Backend
```bash
# Development mode (auto-reload)
npm run dev

# Production mode
npm start

# Install new package
npm install <package-name>
```

### Frontend
```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Install new package
npm install <package-name>
```

## Troubleshooting

### "Cannot connect to MongoDB"
- Start MongoDB: `mongod`
- Or use MongoDB Atlas connection string in `.env`

### "Port 5000/3000 already in use"
- Change port in `.env` (backend)
- Use different port for frontend: `PORT=3001 npm start`

### "Module not found errors"
- Delete `node_modules` folder and `.package-lock.json`
- Run `npm install` again

### "API calls failing"
- Ensure backend is running
- Check API endpoint in frontend `src/api/api.js`
- Verify token in browser localStorage

## API Testing with Postman

### 1. Create Account
```
POST http://localhost:5000/api/auth/register
Body (JSON):
{
  "fullName": "John Doe",
  "email": "john@test.com",
  "password": "test123",
  "confirmPassword": "test123",
  "age": 25,
  "gender": "Male",
  "height": 180,
  "weight": 80,
  "fitnessLevel": "Beginner",
  "goal": "Weight Loss"
}
```

### 2. Login
```
POST http://localhost:5000/api/auth/login
Body (JSON):
{
  "email": "john@test.com",
  "password": "test123"
}

Copy the returned token for other requests
```

### 3. Get Profile
```
GET http://localhost:5000/api/auth/profile
Headers:
Authorization: Bearer <your_token>
```

## Features Checklist

- ✅ User Registration with Profile
- ✅ Secure Login/Logout
- ✅ Dashboard with Statistics
- ✅ Calorie Tracking
- ✅ Activity Logging
- ✅ Nutrition Search
- ✅ Workout Generator
- ✅ Weight Progress Charts
- ✅ Professional UI Design
- ✅ Responsive Layout
- ✅ Beautiful Gradients & Colors
- ✅ Smooth Animations

## Next Steps

### Enhance Features
1. Add meal planning
2. Implement social sharing
3. Add recipe suggestions
4. Create community forums
5. Mobile app development

### Deployment
1. Deploy backend to Heroku/AWS
2. Deploy frontend to Vercel/Netlify
3. Setup custom domain
4. Configure production database

### Additional Integrations
- Fitbit API integration
- Apple Health integration
- Google Fit integration
- Stripe payments for premium

## Support Resources

### Documentation
- Backend API: `/backend/SETUP.md`
- Frontend Setup: `/frontend/SETUP.md`
- Main README: `/README.md`

### Official Docs
- React: https://react.dev
- Express: https://expressjs.com
- MongoDB: https://docs.mongodb.com
- Chart.js: https://www.chartjs.org

## Contact & Support

For issues or questions:
1. Check the setup guides
2. Review console error messages
3. Verify .env configuration
4. Check API connectivity

---

**You're all set! Happy tracking! 💪🎉**
