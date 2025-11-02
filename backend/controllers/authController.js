import User from '../models/User.js';
import storage from '../storage/inMemoryStorage.js';
import generateToken from '../utils/generateToken.js';

// @desc    Register a new user
// @route   POST /api/auth/signup
// @access  Public
export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please provide all fields' });
    }

    if (!User.isValidEmail(email)) {
      return res.status(400).json({ message: 'Please provide a valid email' });
    }

    if (!User.isValidPassword(password)) {
      return res
        .status(400)
        .json({ message: 'Password must be at least 6 characters' });
    }

    // Check if user exists
    if (storage.emailExists(email)) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await User.hashPassword(password);

    // Create user
    const userData = User.createUserObject({
      name,
      email,
      password: hashedPassword,
    });

    const user = storage.createUser(userData);

    // Return user without password
    const userResponse = User.getUserWithoutPassword(user);

    res.status(201).json({
      ...userResponse,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide all fields' });
    }

    // Check for user
    const user = storage.findUserByEmail(email);

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await User.comparePassword(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Return user without password
    const userResponse = User.getUserWithoutPassword(user);

    res.json({
      ...userResponse,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/profile
// @access  Private
export const getProfile = async (req, res) => {
  try {
    const user = storage.findUserById(req.user._id);

    if (user) {
      const userResponse = User.getUserWithoutPassword(user);
      res.json(userResponse);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
export const updateProfile = async (req, res) => {
  try {
    const user = storage.findUserById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const updateData = {};

    if (req.body.name) {
      updateData.name = req.body.name;
    }

    if (req.body.email) {
      // Check if email is already taken by another user
      const existingUser = storage.findUserByEmail(req.body.email);
      if (existingUser && existingUser._id !== user._id) {
        return res.status(400).json({ message: 'Email already in use' });
      }
      updateData.email = req.body.email.toLowerCase();
    }

    if (req.body.password) {
      if (!User.isValidPassword(req.body.password)) {
        return res
          .status(400)
          .json({ message: 'Password must be at least 6 characters' });
      }
      updateData.password = await User.hashPassword(req.body.password);
    }

    const updatedUser = storage.updateUser(user._id, updateData);

    if (updatedUser) {
      const userResponse = User.getUserWithoutPassword(updatedUser);
      res.json({
        ...userResponse,
        token: generateToken(updatedUser._id),
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
