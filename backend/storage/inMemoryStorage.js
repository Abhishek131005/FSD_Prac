// In-memory storage for users (replaces MongoDB)
// Note: This data will be lost when server restarts
// For production, consider using a real database

class InMemoryStorage {
  constructor() {
    this.users = [];
    this.currentId = 1;
  }

  // Create a new user
  createUser(userData) {
    const user = {
      _id: this.currentId++,
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.push(user);
    return user;
  }

  // Find user by email
  findUserByEmail(email) {
    return this.users.find(user => user.email.toLowerCase() === email.toLowerCase());
  }

  // Find user by ID
  findUserById(id) {
    return this.users.find(user => user._id === parseInt(id));
  }

  // Update user
  updateUser(id, updateData) {
    const userIndex = this.users.findIndex(user => user._id === parseInt(id));
    if (userIndex === -1) return null;
    
    this.users[userIndex] = {
      ...this.users[userIndex],
      ...updateData,
      updatedAt: new Date(),
    };
    return this.users[userIndex];
  }

  // Delete user
  deleteUser(id) {
    const userIndex = this.users.findIndex(user => user._id === parseInt(id));
    if (userIndex === -1) return false;
    
    this.users.splice(userIndex, 1);
    return true;
  }

  // Get all users
  getAllUsers() {
    return this.users;
  }

  // Check if email exists
  emailExists(email) {
    return this.users.some(user => user.email.toLowerCase() === email.toLowerCase());
  }
}

// Create a singleton instance
const storage = new InMemoryStorage();

export default storage;
