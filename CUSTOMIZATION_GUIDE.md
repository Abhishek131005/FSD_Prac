# 💡 Adapting Template for Different Problem Statements

This guide helps you quickly customize this MERN template for any problem statement you receive.

## 🎯 Common Problem Statement Types & Adaptations

### 1. E-Commerce Application

**What to Add:**
```javascript
// Backend - Add Product Model
models/Product.js
├─► name, description, price, image, category, stock

// Backend - Add Order Model
models/Order.js
├─► user, products, totalPrice, status, shippingAddress

// Backend - Add Routes
routes/productRoutes.js
routes/orderRoutes.js

// Frontend - Add Pages
pages/Products.jsx      // Product listing
pages/ProductDetail.jsx // Single product view
pages/Cart.jsx          // Shopping cart
pages/Checkout.jsx      // Order checkout
pages/Orders.jsx        // User orders (protected)
```

**What to Modify:**
- Home Page: Add featured products
- Profile Page: Add order history
- Add cart icon to Navbar

### 2. Blog/Content Management System

**What to Add:**
```javascript
// Backend - Add Post Model
models/Post.js
├─► title, content, author, category, tags, image

// Backend - Add Comment Model
models/Comment.js
├─► post, user, text, createdAt

// Backend - Add Routes
routes/postRoutes.js
routes/commentRoutes.js

// Frontend - Add Pages
pages/Blog.jsx          // All posts
pages/PostDetail.jsx    // Single post
pages/CreatePost.jsx    // Create post (protected)
pages/EditPost.jsx      // Edit post (protected)
pages/MyPosts.jsx       // User's posts (protected)
```

**What to Modify:**
- Home Page: Display latest blog posts
- Profile Page: Show user's posts and comments

### 3. Task/Project Management System

**What to Add:**
```javascript
// Backend - Add Task Model
models/Task.js
├─► title, description, status, priority, dueDate, assignedTo

// Backend - Add Project Model
models/Project.js
├─► name, description, members, tasks, deadline

// Backend - Add Routes
routes/taskRoutes.js
routes/projectRoutes.js

// Frontend - Add Pages
pages/Dashboard.jsx     // Task overview
pages/Projects.jsx      // All projects
pages/ProjectDetail.jsx // Single project view
pages/TaskBoard.jsx     // Kanban board
pages/CreateTask.jsx    // New task (protected)
```

**What to Modify:**
- Home Page: Show task statistics
- Profile Page: Assigned tasks and projects

### 4. Social Media Platform

**What to Add:**
```javascript
// Backend - Add Post Model
models/Post.js
├─► user, content, image, likes, comments

// Backend - Add Follow Model
models/Follow.js
├─► follower, following

// Backend - Add Routes
routes/postRoutes.js
routes/followRoutes.js
routes/likeRoutes.js

// Frontend - Add Pages
pages/Feed.jsx          // Social feed
pages/CreatePost.jsx    // Create post (protected)
pages/UserProfile.jsx   // Other user profiles
pages/Followers.jsx     // Followers list (protected)
pages/Following.jsx     // Following list (protected)
```

**What to Modify:**
- Home Page: Public feed
- Profile Page: User's posts, followers, following

### 5. Learning Management System

**What to Add:**
```javascript
// Backend - Add Course Model
models/Course.js
├─► title, description, instructor, lessons, enrolled

// Backend - Add Lesson Model
models/Lesson.js
├─► course, title, content, video, order

// Backend - Add Enrollment Model
models/Enrollment.js
├─► user, course, progress, completedLessons

// Frontend - Add Pages
pages/Courses.jsx       // All courses
pages/CourseDetail.jsx  // Single course
pages/Lesson.jsx        // Lesson viewer (protected)
pages/MyCourses.jsx     // Enrolled courses (protected)
pages/CreateCourse.jsx  // For instructors (protected)
```

**What to Modify:**
- Home Page: Featured courses
- Profile Page: Learning progress, certificates

### 6. Restaurant/Food Ordering System

**What to Add:**
```javascript
// Backend - Add MenuItem Model
models/MenuItem.js
├─► name, description, price, category, image, available

// Backend - Add Order Model
models/Order.js
├─► user, items, total, status, deliveryAddress

// Backend - Add Routes
routes/menuRoutes.js
routes/orderRoutes.js

// Frontend - Add Pages
pages/Menu.jsx          // Food menu
pages/Cart.jsx          // Shopping cart
pages/Checkout.jsx      // Order placement
pages/OrderTracking.jsx // Track order (protected)
pages/OrderHistory.jsx  // Past orders (protected)
```

**What to Modify:**
- Home Page: Featured dishes, special offers
- Profile Page: Order history, favorite items

## 🛠️ Quick Modification Guide

### Step 1: Identify Required Models

Based on your problem statement, list all data entities:
```
Example: E-Commerce
├─► User (already exists!)
├─► Product (need to add)
├─► Cart (need to add)
└─► Order (need to add)
```

### Step 2: Create Backend Models

**Template for New Model:**
```javascript
// backend/models/YourModel.js
import mongoose from 'mongoose';

const yourSchema = new mongoose.Schema(
  {
    field1: {
      type: String,
      required: true,
    },
    field2: {
      type: Number,
      default: 0,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const YourModel = mongoose.model('YourModel', yourSchema);
export default YourModel;
```

### Step 3: Create Controllers

**Template for New Controller:**
```javascript
// backend/controllers/yourController.js
import YourModel from '../models/YourModel.js';

// Get all items
export const getItems = async (req, res) => {
  try {
    const items = await YourModel.find();
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single item
export const getItemById = async (req, res) => {
  try {
    const item = await YourModel.findById(req.params.id);
    if (item) {
      res.json(item);
    } else {
      res.status(404).json({ message: 'Item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create item
export const createItem = async (req, res) => {
  try {
    const item = new YourModel({
      ...req.body,
      user: req.user._id, // From auth middleware
    });
    const createdItem = await item.save();
    res.status(201).json(createdItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update item
export const updateItem = async (req, res) => {
  try {
    const item = await YourModel.findById(req.params.id);
    if (item) {
      Object.assign(item, req.body);
      const updatedItem = await item.save();
      res.json(updatedItem);
    } else {
      res.status(404).json({ message: 'Item not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete item
export const deleteItem = async (req, res) => {
  try {
    const item = await YourModel.findById(req.params.id);
    if (item) {
      await item.deleteOne();
      res.json({ message: 'Item removed' });
    } else {
      res.status(404).json({ message: 'Item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
```

### Step 4: Create Routes

**Template for New Routes:**
```javascript
// backend/routes/yourRoutes.js
import express from 'express';
import {
  getItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
} from '../controllers/yourController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(getItems)
  .post(protect, createItem);

router.route('/:id')
  .get(getItemById)
  .put(protect, updateItem)
  .delete(protect, deleteItem);

export default router;
```

**Register Route in server.js:**
```javascript
import yourRoutes from './routes/yourRoutes.js';

app.use('/api/your-resource', yourRoutes);
```

### Step 5: Create Frontend Redux Slice

**Template for New Slice:**
```javascript
// frontend/src/store/slices/yourSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  currentItem: null,
  loading: false,
  error: null,
};

const yourSlice = createSlice({
  name: 'yourFeature',
  initialState,
  reducers: {
    setItems: (state, action) => {
      state.items = action.payload;
      state.loading = false;
    },
    setCurrentItem: (state, action) => {
      state.currentItem = action.payload;
      state.loading = false;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const { setItems, setCurrentItem, setLoading, setError } = yourSlice.actions;
export default yourSlice.reducer;
```

**Add to store:**
```javascript
// frontend/src/store/store.js
import yourReducer from './slices/yourSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    yourFeature: yourReducer, // Add this
  },
});
```

### Step 6: Create Frontend Service

**Template for New Service:**
```javascript
// frontend/src/services/yourService.js
import api from './api';

export const getItems = async () => {
  const response = await api.get('/api/your-resource');
  return response.data;
};

export const getItemById = async (id) => {
  const response = await api.get(`/api/your-resource/${id}`);
  return response.data;
};

export const createItem = async (itemData) => {
  const response = await api.post('/api/your-resource', itemData);
  return response.data;
};

export const updateItem = async (id, itemData) => {
  const response = await api.put(`/api/your-resource/${id}`, itemData);
  return response.data;
};

export const deleteItem = async (id) => {
  const response = await api.delete(`/api/your-resource/${id}`);
  return response.data;
};
```

### Step 7: Create Frontend Pages

**Template for List Page:**
```javascript
// frontend/src/pages/YourList.jsx
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setItems, setLoading, setError } from '../store/slices/yourSlice';
import { getItems } from '../services/yourService';

const YourList = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.yourFeature);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        dispatch(setLoading(true));
        const data = await getItems();
        dispatch(setItems(data));
      } catch (err) {
        dispatch(setError(err.response?.data?.message || 'Error fetching items'));
      }
    };
    fetchItems();
  }, [dispatch]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Your Items</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div key={item._id} className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-2">{item.name}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default YourList;
```

### Step 8: Add Routes

**Add to App.jsx:**
```javascript
import YourList from './pages/YourList';
import YourDetail from './pages/YourDetail';

<Routes>
  {/* Existing routes */}
  <Route path="/your-items" element={<YourList />} />
  <Route path="/your-items/:id" element={<YourDetail />} />
</Routes>
```

**Add to Navbar:**
```javascript
<Link to="/your-items" className="...">
  Your Items
</Link>
```

## 🎨 UI Customization Tips

### Change Primary Color
```javascript
// frontend/tailwind.config.js
theme: {
  extend: {
    colors: {
      primary: {
        // Change these values
        500: '#your-color',
        600: '#your-color',
        700: '#your-color',
      },
    },
  },
},
```

### Add Custom Fonts
```javascript
// frontend/tailwind.config.js
theme: {
  extend: {
    fontFamily: {
      sans: ['Your Font', 'sans-serif'],
    },
  },
},
```

### Custom Components
Create reusable components in `frontend/src/components/`:
- Button.jsx
- Card.jsx
- Modal.jsx
- Table.jsx

## 📋 Checklist for New Features

When adding a new feature:

**Backend:**
- [ ] Create model in `models/`
- [ ] Create controller in `controllers/`
- [ ] Create routes in `routes/`
- [ ] Add routes to `server.js`
- [ ] Test with Postman

**Frontend:**
- [ ] Create Redux slice in `store/slices/`
- [ ] Add reducer to store
- [ ] Create service in `services/`
- [ ] Create pages in `pages/`
- [ ] Add routes to `App.jsx`
- [ ] Add navigation to `Navbar.jsx`
- [ ] Test in browser

## 🚀 Quick Tips

1. **Keep Auth System**: Don't modify the existing auth - it's universal
2. **Use Templates**: Copy existing files and modify them
3. **Follow Patterns**: Keep the same structure for consistency
4. **Test Incrementally**: Test each new feature before moving on
5. **Use Postman**: Test backend before connecting frontend
6. **Redux for Shared State**: Use Redux for data used across components
7. **Local State for Forms**: Use useState for form inputs
8. **Protected Routes**: Wrap new protected pages with `PrivateRoute`

## 💡 Common Modifications

### Add Image Upload
```bash
npm install multer  # Backend
npm install react-dropzone  # Frontend (optional)
```

### Add Search Functionality
```javascript
// Backend - Add to controller
export const searchItems = async (req, res) => {
  const keyword = req.query.keyword;
  const items = await YourModel.find({
    $or: [
      { name: { $regex: keyword, $options: 'i' } },
      { description: { $regex: keyword, $options: 'i' } },
    ],
  });
  res.json(items);
};
```

### Add Pagination
```javascript
// Backend
const page = Number(req.query.page) || 1;
const pageSize = 10;
const count = await YourModel.countDocuments();
const items = await YourModel.find()
  .limit(pageSize)
  .skip(pageSize * (page - 1));

res.json({ items, page, pages: Math.ceil(count / pageSize) });
```

### Add Sorting
```javascript
// Backend
const sortBy = req.query.sortBy || 'createdAt';
const order = req.query.order === 'asc' ? 1 : -1;
const items = await YourModel.find().sort({ [sortBy]: order });
```

---

**Remember**: This template is your foundation. Build upon it, don't rebuild it! 🏗️
