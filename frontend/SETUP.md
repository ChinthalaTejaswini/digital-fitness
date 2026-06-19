# Frontend Setup & Installation Guide

## Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager
- Backend server running on http://localhost:5000

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm start
```

The application will automatically open in your browser at http://localhost:3000

### 3. Build for Production
```bash
npm run build
```

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── api/
│   │   └── api.js (API calls configuration)
│   ├── contexts/
│   │   └── AuthContext.js (Authentication context)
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
│   ├── App.js (Main app component)
│   └── index.js (Entry point)
└── package.json
```

## Features Overview

### 🔐 Authentication Pages
- **Register Page**: Create new user account with fitness profile
- **Login Page**: Secure login with email and password
- JWT token-based authentication stored in localStorage

### 📊 Dashboard
- **Overview Tab**: Daily statistics and progress
- **Calorie Logger Tab**: Log meals and activities
- **Nutrition Search Tab**: Search food database
- **Workout Tab**: Generate custom workouts
- **Progress Tab**: View weight charts over time

### 🎨 UI Components

#### Navbar
- Brand/logo display
- User profile information
- Logout functionality

#### Sidebar Navigation
- Tab navigation for different sections
- Active tab highlighting
- Smooth transitions

#### Cards & Statistics
- Colorful stat cards with gradients
- Progress bars and indicators
- Real-time data updates

### 🎯 Functionality

#### Calorie Logger
- Add/remove meals by type
- Track calories consumed
- Log physical activities
- Calculate net calories

#### Nutrition Search
- Real-time food search
- Display nutritional information
- Integration with food database

#### Workout Generator
- Generate workouts by type
- Adjust difficulty and duration
- View detailed exercise instructions
- Delete saved workouts

#### Progress Charts
- Line chart showing weight trends
- Multiple time period views (7/30/90 days)
- Interactive data visualization

## API Integration

The frontend connects to these API endpoints:

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile

### Calorie Tracking
- `GET /api/calorie-logs/today` - Get today's log
- `GET /api/calorie-logs` - Get logs for date range
- `POST /api/calorie-logs` - Create new log
- `PUT /api/calorie-logs/:id` - Update log

### Nutrition
- `GET /api/nutrition/search?query=...` - Search foods
- `GET /api/nutrition` - Get all foods

### Workouts
- `POST /api/workouts/generate` - Generate workout
- `GET /api/workouts` - Get user's workouts
- `DELETE /api/workouts/:id` - Delete workout

## Styling & Color Scheme

### Primary Colors
- **Purple-Blue (#667eea)**: Main brand color
- **Purple (#764ba2)**: Secondary/hover states
- **White (#FFFFFF)**: Cards and backgrounds

### Accent Colors
- **Red (#FF6B6B)**: Activities and calories burned
- **Teal (#4ECDC4)**: Secondary actions
- **Yellow (#FFD93D)**: Highlights

### Neutral Colors
- **Light Gray (#f5f7fa)**: Background
- **Medium Gray (#999)**: Secondary text
- **Dark Gray (#333)**: Primary text

## Responsive Design

The application is fully responsive:
- **Desktop**: Full layout with sidebar navigation
- **Tablet**: Adjusted grid layouts
- **Mobile**: Single column, hamburger menu

## State Management

### Context API
- `AuthContext`: Manages user authentication and profile
- `useAuth` hook: Access authentication state anywhere

### Local State
- Component-level state for forms and UI interactions
- useState for managing component data

## Key Features Implemented

✅ User Registration with Fitness Profile
✅ Secure Login/Logout
✅ Beautiful Dashboard with Statistics
✅ Daily Calorie Tracking
✅ Meal and Activity Logging
✅ Nutrition Database Search
✅ Custom Workout Generation
✅ Historical Weight Charts
✅ Responsive Design
✅ Professional UI with Gradients
✅ Smooth Animations
✅ Error Handling

## Environment Variables

The frontend uses the backend API at `http://localhost:5000/api`

To change the API endpoint, edit `src/api/api.js`:
```javascript
const API_URL = 'http://localhost:5000/api'; // Change this
```

## Available Scripts

### Development
```bash
npm start
```
Runs the app in development mode. Open [http://localhost:3000](http://localhost:3000)

### Production Build
```bash
npm run build
```
Builds the app for production to the `build` folder

### Testing
```bash
npm test
```
Launches the test runner

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Lazy loading of components
- Memoization of expensive operations
- CSS optimization with gradients
- Image optimization

## Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Deploy the 'build' folder to Netlify
```

### Deploy to GitHub Pages
```bash
npm install --save-dev gh-pages
# Add to package.json:
# "homepage": "https://yourusername.github.io/digital-fitness",
npm run build
npm run deploy
```

## Troubleshooting

### Cannot connect to backend
- Ensure backend is running on http://localhost:5000
- Check CORS settings in backend
- Verify API endpoint in `src/api/api.js`

### Styling not loading
- Clear browser cache (Ctrl+Shift+Delete)
- Restart development server
- Check CSS file paths

### Authentication issues
- Clear localStorage: `localStorage.clear()`
- Check token in browser console
- Verify JWT secret in backend

## Next Steps

1. ✅ Setup frontend and backend
2. ✅ Configure environment variables
3. ✅ Test all features locally
4. ⭕ Deploy to production
5. ⭕ Add more features (meal plans, social, etc.)

## Support

For issues or questions:
1. Check the console for error messages
2. Review backend logs
3. Verify API connectivity
4. Check .env configuration

---

**Happy coding! Build amazing fitness tracking features! 💪**
