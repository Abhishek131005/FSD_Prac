# MERN Stack Application Template

A full-stack web application built with MongoDB, Express.js, React, and Node.js (MERN stack) featuring authentication, user management, and responsive design.

## 🚀 Features

- **Frontend**
  - React 18 + Vite for fast development
  - Tailwind CSS for responsive UI design
  - Redux Toolkit for state management
  - React Router for navigation
  - Custom hooks (useEffect, useContext)
  - Protected routes for authenticated pages

- **Backend**
  - RESTful API with Express.js
  - MongoDB database with Mongoose ODM
  - JWT-based authentication
  - Password hashing with bcrypt
  - User role management
  - CORS enabled for cross-origin requests

- **Pages**
  - Home Page
  - About Page
  - Contact Page
  - Login Page
  - Sign Up Page
  - Profile Page (Protected - requires authentication)

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn package manager

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
cd d:\FSD_Practical
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (already created, but verify the settings)
# Update MONGODB_URI if using MongoDB Atlas or different connection string
# Update JWT_SECRET with a secure random string

# Start the backend server
npm run dev
```

The backend server will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
# Navigate to frontend directory (from root)
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend application will run on `http://localhost:3000`

## 🔧 Environment Variables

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

## 📡 API Endpoints

### Authentication Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/signup` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/profile` | Get user profile | Yes |
| PUT | `/api/auth/profile` | Update user profile | Yes |

## 🧪 Testing with Postman

A Postman collection is included in the `postman` folder.

1. Import the collection: `postman/MERN_App_Collection.json`
2. Set the `base_url` variable to `http://localhost:5000`
3. After login/signup, copy the token and set it in the `auth_token` variable
4. Test all endpoints

### Example API Requests

**Sign Up:**
```json
POST http://localhost:5000/api/auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Login:**
```json
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Get Profile:**
```json
GET http://localhost:5000/api/auth/profile
Authorization: Bearer YOUR_JWT_TOKEN
```

## 🎨 Project Structure

```
FSD_Practical/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database connection
│   ├── controllers/
│   │   └── authController.js     # Authentication logic
│   ├── middleware/
│   │   └── auth.js               # JWT authentication middleware
│   ├── models/
│   │   └── User.js               # User model
│   ├── routes/
│   │   └── authRoutes.js         # API routes
│   ├── utils/
│   │   └── generateToken.js      # JWT token generation
│   ├── .env                      # Environment variables
│   ├── package.json
│   └── server.js                 # Entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx        # Navigation component
│   │   │   ├── Footer.jsx        # Footer component
│   │   │   └── PrivateRoute.jsx  # Protected route wrapper
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── SignUp.jsx
│   │   │   └── Profile.jsx
│   │   ├── services/
│   │   │   ├── api.js            # Axios configuration
│   │   │   └── authService.js    # Authentication API calls
│   │   ├── store/
│   │   │   ├── store.js          # Redux store
│   │   │   └── slices/
│   │   │       └── authSlice.js  # Auth state management
│   │   ├── App.jsx               # Main app component
│   │   ├── main.jsx              # Entry point
│   │   └── index.css             # Global styles
│   ├── .env                      # Environment variables
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
└── postman/
    └── MERN_App_Collection.json  # Postman API collection
```

## 🔐 Authentication Flow

1. User signs up with name, email, and password
2. Password is hashed using bcrypt before storing
3. JWT token is generated and returned
4. Token is stored in localStorage on the frontend
5. Protected routes check for valid token
6. Token is sent with every authenticated request via Authorization header

## 🎯 Usage Guide

1. **Start MongoDB** (if using local installation)
   ```bash
   mongod
   ```

2. **Run Backend**
   ```bash
   cd backend
   npm run dev
   ```

3. **Run Frontend**
   ```bash
   cd frontend
   npm run dev
   ```

4. **Access the Application**
   - Open browser and navigate to `http://localhost:3000`
   - Create an account using the Sign Up page
   - Login with your credentials
   - Access your profile page (only available after authentication)

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

All pages are designed with Tailwind CSS using mobile-first approach.

## 🔨 Technologies Used

### Frontend
- React 18
- Vite
- Tailwind CSS
- Redux Toolkit
- React Router DOM
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- CORS

## 🚧 Future Enhancements

This is a template project. You can extend it with:
- Email verification
- Password reset functionality
- Social media authentication
- Admin dashboard
- User roles and permissions
- File upload functionality
- Real-time features with Socket.io
- And more based on your problem statement!

## 📝 License

This project is created for educational purposes.

## 👨‍💻 Author

Created as a full-stack MERN template for practical assignments.

---

**Note:** Remember to change the `JWT_SECRET` in production and use environment variables for sensitive data!
