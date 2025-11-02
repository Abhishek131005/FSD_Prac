import bcrypt from 'bcryptjs';

// User utility functions for in-memory storage
class User {
  // Hash password
  static async hashPassword(password) {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
  }

  // Compare password
  static async comparePassword(enteredPassword, hashedPassword) {
    return await bcrypt.compare(enteredPassword, hashedPassword);
  }

  // Create user object
  static createUserObject(userData) {
    return {
      name: userData.name,
      email: userData.email.toLowerCase(),
      password: userData.password,
      role: userData.role || 'user',
    };
  }

  // Get user without password
  static getUserWithoutPassword(user) {
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  // Validate email format
  static isValidEmail(email) {
    const emailRegex = /^\S+@\S+\.\S+$/;
    return emailRegex.test(email);
  }

  // Validate password strength
  static isValidPassword(password) {
    return password && password.length >= 6;
  }
}

export default User;
