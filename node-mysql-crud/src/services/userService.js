const db = require('../db/db');

// Create user
exports.createUser = async (user) => {
  const [result] = await db.execute(
    'INSERT INTO users (name, email, age) VALUES (?, ?, ?)',
    [user.name, user.email, user.age]
  );
  return result;
};

// Get all users
exports.getUsers = async () => {
  const [rows] = await db.execute('SELECT * FROM users');
  return rows;
};

// Get single user
exports.getUserById = async (id) => {
  const [rows] = await db.execute('SELECT * FROM users WHERE id = ?', [id]);
  return rows[0];
};

// Update user
exports.updateUser = async (id, user) => {
  const [result] = await db.execute(
    'UPDATE users SET name=?, email=?, age=? WHERE id=?',
    [user.name, user.email, user.age, id]
  );
  return result;
};

// Delete user
exports.deleteUser = async (id) => {
  const [result] = await db.execute(
    'DELETE FROM users WHERE id=?',
    [id]
  );
  return result;
};