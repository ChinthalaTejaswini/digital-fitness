# 🎯 Getting Started - Step by Step

Welcome! This guide will have you up and running in **5 minutes**.

## Prerequisites Check

Before you start, make sure you have:
- ✅ Node.js installed (Download: https://nodejs.org/)
- ✅ MongoDB installed OR MongoDB Atlas account (https://www.mongodb.com/cloud/atlas)
- ✅ A code editor (VS Code recommended: https://code.visualstudio.com/)

## Part 1: Backend Setup (2 minutes)

### Step 1.1: Open Terminal/PowerShell
Navigate to your project folder in terminal:
```bash
cd Digital-fitness\backend
```

### Step 1.2: Install Dependencies
```bash
npm install
```
*This installs all required backend packages*

### Step 1.3: Start Backend Server
```bash
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB connected
```

✅ **Backend is running on http://localhost:5000**

## Part 2: Frontend Setup (2 minutes)

### Step 2.1: Open New Terminal
Keep backend running, open a **new terminal/PowerShell**:
```bash
cd Digital-fitness\frontend
```

### Step 2.2: Install Dependencies
```bash
npm install
```

### Step 2.3: Start Frontend Application
```bash
npm start
```

Browser will automatically open to http://localhost:3000

✅ **Frontend is running on http://localhost:3000**

## Part 3: Create Your First Account (1 minute)

### Step 3.1: Registration
1. Click **"Sign up here"** link
2. Fill in the registration form:
   ```
   Name: Your Name
   Email: test@example.com
   Password: password123
   Confirm: password123
   Age: 25
   Gender: Male/Female/Other
   Height: 180 (cm)
   Weight: 80 (kg)
   Fitness Level: Beginner
   Goal: Weight Loss
   ```
3. Click **"Create Account"**

✅ **You're logged in!**

## Part 4: Explore Features

### Dashboard Tab
- View your daily statistics
- See calories consumed/burned
- Check progress bar

### Calorie Logger Tab
1. Click **"Add Meal"**
2. Enter meal details:
   - Name: Breakfast Sandwich
   - Calories: 450
   - Meal Type: Breakfast
3. Click **"Add Meal"**
4. Click **"Add Activity"**
5. Enter activity details:
   - Name: Morning Run
   - Calories: 300
   - Duration: 30 minutes
   - Intensity: High
6. Click **"Add Activity"**

### Nutrition Search Tab
1. Type **"Apple"** in search box
2. Click **"Search"**
3. View nutrition details for foods
4. Explore different foods

### Workouts Tab
1. Select **Workout Type**: Cardio
2. Select **Difficulty**: Beginner
3. Set **Duration**: 30 minutes
4. Select **Goal**: Weight Loss
5. Click **"Generate Workout"**
6. View workout details and exercises

### Progress Tab
1. View weight tracking chart
2. Select time period:
   - Last 7 Days
   - Last 30 Days
   - Last 90 Days

## Troubleshooting

### "Cannot connect to server"
**Solution**: 
- Make sure backend is running on terminal 1
- Check port 5000 is not blocked
- Restart backend: `npm run dev`

### "Module not found"
**Solution**:
```bash
rm -r node_modules
npm install
```

### "Port already in use"
**Solution** (for backend):
Edit `backend/.env` and change PORT to 5001

### "MongoDB connection error"
**Solution**:
- Start MongoDB: `mongod`
- OR use MongoDB Atlas connection string in `.env`

### Cannot login after registering
**Solution**:
- Clear browser cookies
- Clear localStorage: Press F12, Console, `localStorage.clear()`
- Try registering again

## Common Commands

### Backend
```bash
# Start development server
npm run dev

# Start production server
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

# Install new package
npm install <package-name>
```

## API Testing

### Test with Postman/Thunder Client

#### 1. Register
```
POST http://localhost:5000/api/auth/register
Headers: Content-Type: application/json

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

#### 2. Login
```
POST http://localhost:5000/api/auth/login
Headers: Content-Type: application/json

Body (JSON):
{
  "email": "john@test.com",
  "password": "test123"
}

Response will have:
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {...}
}
```

#### 3. Get Profile (Protected)
```
GET http://localhost:5000/api/auth/profile
Headers: 
  Authorization: Bearer <your_token>
```

## File Descriptions

### Backend Files
- `server.js` - Main server file, runs on port 5000
- `models/` - Database schemas (User, CalorieLog, Workout, Nutrition)
- `controllers/` - Business logic for each feature
- `routes/` - API endpoints
- `middleware/auth.js` - JWT authentication

### Frontend Files
- `App.js` - Main component
- `pages/` - Login, Register, Dashboard pages
- `components/` - Navbar, CalorieLogger, etc.
- `styles/` - CSS files with beautiful design
- `api/api.js` - API client configuration

## Features Overview

### ✅ Authentication
- Register with fitness profile
- Secure login
- Profile management

### ✅ Dashboard
- Daily statistics
- Calorie goals
- Progress visualization

### ✅ Calorie Logger
- Log meals
- Log activities
- Track totals
- Calculate net calories

### ✅ Nutrition Search
- Search food database
- View nutrition info
- Multiple food results

### ✅ Workout Generator
- Generate workouts
- Multiple types
- Different difficulties
- Exercise details

### ✅ Progress Tracking
- Weight charts
- Historical data
- Trend analysis

## Colors & Design

- **Purple-Blue**: Primary actions
- **Purple**: Gradients and hover
- **Red**: Activities/calories
- **Teal**: Secondary actions
- **Yellow**: Highlights

## Next Steps

### To Learn More
- Read `README.md` for overview
- Check `FEATURES.md` for API reference
- See `DEPLOYMENT.md` for production setup

### To Customize
- Edit colors in CSS files
- Modify forms
- Add new features
- Change layout

### To Deploy
- Follow `DEPLOYMENT.md`
- Choose: Heroku, Vercel, AWS, or Docker
- Setup domain and SSL

## Tips & Tricks

### Speed Up Development
- Keep both terminals open (backend and frontend)
- Use browser DevTools (F12) for debugging
- Check console for error messages

### Test Features Faster
- Create multiple test accounts
- Log different types of meals/activities
- Generate various workout types
- Test on mobile by opening DevTools

### Database Management
- MongoDB Compass for visual database management
- MongoDb Atlas Dashboard for cloud database
- Check `backend/.env` for connection string

### Frontend Debugging
- Open DevTools (F12)
- Check Console for JavaScript errors
- Check Network for API calls
- Check localStorage for user data

## Support & Resources

### Documentation
- Main README: `README.md`
- Quick Start: `QUICKSTART.md`
- Features: `FEATURES.md`
- API Reference: `FEATURES.md`
- Deployment: `DEPLOYMENT.md`

### Official Docs
- React: https://react.dev
- Express: https://expressjs.com
- MongoDB: https://docs.mongodb.com
- Chart.js: https://www.chartjs.org

### Error Codes
- 200: Success
- 201: Created
- 400: Bad request
- 401: Unauthorized
- 404: Not found
- 500: Server error

## Video Tutorials

You can create video tutorials for:
1. Initial setup and installation
2. Creating first account
3. Using all features
4. Customizing the app
5. Deploying to production

## Mobile Testing

Test on mobile:
1. Open DevTools (F12)
2. Click device toggle icon
3. Select mobile device
4. Test responsiveness

Or on real device:
1. Note your computer IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. Open `http://YOUR_IP:3000` on mobile
3. Must be on same network

## That's It! 🎉

You now have:
- ✅ Running backend API
- ✅ Running frontend app
- ✅ Test account created
- ✅ All features accessible
- ✅ Complete documentation

**Explore, customize, and deploy!**

---

## Quick Reference Card

```
TERMINAL 1 (Backend):
cd Digital-fitness\backend
npm install
npm run dev
→ http://localhost:5000

TERMINAL 2 (Frontend):
cd Digital-fitness\frontend
npm install
npm start
→ http://localhost:3000

REGISTER:
Click "Sign up" and fill the form

FEATURES:
- Dashboard: View stats
- Logger: Add meals/activities
- Search: Find foods
- Workouts: Generate exercises
- Progress: View charts
```

**Happy Coding! 💪**
