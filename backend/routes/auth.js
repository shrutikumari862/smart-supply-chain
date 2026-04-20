const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const { users } = require('../data');

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);
  
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  // Simulating a token/session by just returning user object without password
  const { password: _, ...safeUser } = user;
  res.json({ user: safeUser, token: process.env.JWT_SECRET });
});

router.post('/signup', async (req, res) => {
  const { username, password, role, name } = req.body;
  
  if (users.find(u => u.username === username)) {
    return res.status(400).json({ message: 'Username already exists' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    id: 'u' + Date.now(),
    username,
    password: hashedPassword,
    role: role || 'customer',
    name: name || username
  };

  users.push(newUser);

  const { password: _, ...safeUser } = newUser;
  res.status(201).json({ user: safeUser, token: process.env.JWT_SECRET });
});

module.exports = router;
