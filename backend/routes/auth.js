const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

const createToken = (user) => {
  return jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

router.post('/register', async (req, res) => {
  const { name, email, password, role, company, website } = req.body;
  try {
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'Email already registered' });
    }
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed, role, company, website });
    res.json({ token: createToken(user), user: { id: user._id, name: user.name, email: user.email, role: user.role, company: user.company, website: user.website } });
  } catch (error) {
    res.status(500).json({ message: 'Registration failed', error: error.message });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    res.json({ token: createToken(user), user: { id: user._id, name: user.name, email: user.email, role: user.role, company: user.company, website: user.website } });
  } catch (error) {
    res.status(500).json({ message: 'Login failed', error: error.message });
  }
});

router.get('/me', auth, async (req, res) => {
  res.json(req.user);
});

router.put('/me', auth, async (req, res) => {
  const { name, company, website } = req.body;
  try {
    const user = await User.findById(req.user._id);
    user.name = name || user.name;
    user.company = company || user.company;
    user.website = website || user.website;
    await user.save();
    res.json({ id: user._id, name: user.name, email: user.email, role: user.role, company: user.company, website: user.website });
  } catch (error) {
    res.status(500).json({ message: 'Unable to update profile' });
  }
});

module.exports = router;
