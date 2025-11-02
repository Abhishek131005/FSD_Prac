# 🚀 Quick Start Guide

## ⚡ SUPER SIMPLE VERSION - NO DATABASE NEEDED!

This app now uses **in-memory storage** instead of MongoDB!

### Prerequisites Check
- ✅ Node.js installed
- ✅ That's it! No database required!

## ~~Step 1: Start MongoDB~~ SKIP THIS! ❌

**You don't need MongoDB anymore!** The app uses in-memory storage.

## Step 1: Start Backend Server

```powershell
# Open a terminal
cd d:\FSD_Practical\backend
npm run dev
```

You should see:
```
Server running in development mode on port 5000
Using in-memory storage - data will be reset on restart
```

## Step 2: Start Frontend Application

```powershell
# Open another new terminal
cd d:\FSD_Practical\frontend
npm run dev
```

You should see:
```
  VITE v5.0.8  ready in XXX ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

## Step 3: Access the Application

Open your browser and navigate to: **http://localhost:3000**

## 🎯 Testing the Application

### ⚠️ Important: Data Storage Note
- **All data is stored in server memory**
- **Data will be lost when you restart the backend**
- Perfect for development and testing!
- Create test accounts as needed

### 1. Sign Up
1. Click "Sign Up" button
2. Fill in:
   - Full Name: John Doe
   - Email: john@example.com
   - Password: password123
   - Confirm Password: password123
3. Click "Sign up"
4. You'll be automatically logged in and redirected to Profile page

### 2. Explore Pages
- **Home**: Landing page with features
- **About**: Information about the application
- **Contact**: Contact form
- **Profile**: User profile (only accessible after login)

### 3. Test Authentication
- Logout and try to access Profile page directly
- You should be redirected to Login page
- Login with your credentials
- Access granted to Profile page

## 🧪 Testing APIs with Postman

1. Open Postman
2. Import collection: `d:\FSD_Practical\postman\MERN_App_Collection.json`
3. Set environment variable `base_url` to `http://localhost:5000`
4. Test endpoints:
   - Sign Up
   - Login (copy the token from response)
   - Set `auth_token` variable with the token
   - Get Profile
   - Update Profile

## 📝 Default Ports

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000
- **Database**: None! Using in-memory storage ✨

## ⚠️ Troubleshooting

### Backend won't start
- Check if port 5000 is available
- Verify `.env` file exists in backend folder
- Run `npm install` in backend folder

### Frontend won't start
- Make sure backend is running first
- Check if port 3000 is available
- Clear node_modules and reinstall: `rm -rf node_modules; npm install`

### ~~Can't connect to MongoDB~~ NOT NEEDED! ✅
**No database required!** This app uses in-memory storage.

### CORS errors
- Backend CORS is already configured
- Make sure backend is running on port 5000
- Check frontend `.env` has correct API URL

## 🎨 Customization Tips

### Change Color Scheme
Edit `frontend\tailwind.config.js` to customize colors

### Add New Pages
1. Create component in `frontend\src\pages`
2. Add route in `frontend\src\App.jsx`
3. Add navigation link in `frontend\src\components\Navbar.jsx`

### Add New API Endpoints
1. Create controller in `backend\controllers`
2. Create route in `backend\routes`
3. Register route in `backend\server.js`

## 📚 Next Steps

Now that your template is running, you can:
1. Modify pages based on your problem statement
2. Add new features and functionality
3. Create additional models and APIs
4. Enhance the UI/UX design
5. Add more complex state management
6. Implement real-time features

---

**Happy Coding! 🚀**
