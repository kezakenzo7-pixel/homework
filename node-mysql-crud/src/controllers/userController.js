const userService = require('../services/userService');

exports.createUser = async (req, res) => {
  try {
    const result = await userService.createUser(req.body);
    res.json({ message: "User created", result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUsers = async (req, res) => {
  const users = await userService.getUsers();
  res.json(users);
};

exports.getUser = async (req, res) => {
  const user = await userService.getUserById(req.params.id);
  res.json(user);
};

exports.updateUser = async (req, res) => {
  const result = await userService.updateUser(req.params.id, req.body);
  res.json({ message: "User updated", result });
};

exports.deleteUser = async (req, res) => {
  const result = await userService.deleteUser(req.params.id);
  res.json({ message: "User deleted", result });
};