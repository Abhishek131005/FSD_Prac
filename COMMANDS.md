# 📋 Common Commands Reference

## Backend Commands

### Development
```powershell
cd d:\FSD_Practical\backend
npm run dev          # Start development server with nodemon (auto-reload)
npm start            # Start production server
```

### Package Management
```powershell
npm install          # Install all dependencies
npm install <package>  # Install new package
npm uninstall <package>  # Remove package
```

## Frontend Commands

### Development
```powershell
cd d:\FSD_Practical\frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

### Package Management
```powershell
npm install          # Install all dependencies
npm install <package>  # Install new package
npm uninstall <package>  # Remove package
```

## MongoDB Commands

### Local MongoDB
```powershell
mongod               # Start MongoDB server
mongo               # Open MongoDB shell
```

### MongoDB Shell Commands
```javascript
show dbs            // Show all databases
use mern_app        // Switch to mern_app database
show collections    // Show all collections
db.users.find()     // Find all users
db.users.deleteMany({})  // Delete all users
db.users.findOne({email: "john@example.com"})  // Find specific user
```

## Git Commands (Optional)

### Initialize Git
```powershell
cd d:\FSD_Practical
git init
git add .
git commit -m "Initial commit - MERN template"
```

### Common Git Operations
```powershell
git status          # Check status
git add .           # Stage all changes
git commit -m "message"  # Commit changes
git log             # View commit history
```

## Useful Development Commands

### Check Node Version
```powershell
node --version
npm --version
```

### Clear npm Cache
```powershell
npm cache clean --force
```

### Kill Process on Port (if port is in use)
```powershell
# Find process on port 5000
netstat -ano | findstr :5000

# Kill process by PID
taskkill /PID <PID> /F

# Find process on port 3000
netstat -ano | findstr :3000
```

### View Logs
```powershell
# Backend logs are shown in terminal where you ran npm run dev
# Frontend logs are shown in terminal and browser console (F12)
```

## Testing with cURL

### Sign Up
```powershell
curl -X POST http://localhost:5000/api/auth/signup `
  -H "Content-Type: application/json" `
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

### Login
```powershell
curl -X POST http://localhost:5000/api/auth/login `
  -H "Content-Type: application/json" `
  -d '{"email":"john@example.com","password":"password123"}'
```

### Get Profile (replace TOKEN with actual JWT)
```powershell
curl -X GET http://localhost:5000/api/auth/profile `
  -H "Authorization: Bearer TOKEN"
```

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mern_app
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000
```

## Deployment Commands

### Build Frontend for Production
```powershell
cd d:\FSD_Practical\frontend
npm run build
# Output will be in 'dist' folder
```

### Set Backend to Production
```powershell
# Update backend\.env
NODE_ENV=production

# Run backend
cd d:\FSD_Practical\backend
npm start
```

## Troubleshooting Commands

### Reset Everything
```powershell
# Backend
cd d:\FSD_Practical\backend
rm -r node_modules
rm package-lock.json
npm install

# Frontend
cd d:\FSD_Practical\frontend
rm -r node_modules
rm package-lock.json
npm install
```

### Check if Ports are Available
```powershell
netstat -ano | findstr :5000   # Check backend port
netstat -ano | findstr :3000   # Check frontend port
netstat -ano | findstr :27017  # Check MongoDB port
```

### View Running Processes
```powershell
tasklist | findstr node        # Find Node.js processes
tasklist | findstr mongod      # Find MongoDB process
```

## Quick Restart

```powershell
# Terminal 1: Backend
cd d:\FSD_Practical\backend; npm run dev

# Terminal 2: Frontend  
cd d:\FSD_Practical\frontend; npm run dev

# Terminal 3: MongoDB (if local)
mongod
```

## Package Updates

### Check for Outdated Packages
```powershell
npm outdated
```

### Update Packages
```powershell
npm update          # Update all packages
npm update <package>  # Update specific package
```

---

**💡 Tip**: Keep these terminals open during development:
1. Backend server (npm run dev)
2. Frontend server (npm run dev)
3. MongoDB (if local)
4. Additional terminal for commands
