const express = require('express');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/profile', auth, (req, res) => {
  res.json(req.user);
});

router.put('/profile', auth, async (req, res) => {
  const { name, company, website } = req.body;
  const user = req.user;
  user.name = name || user.name;
  user.company = company || user.company;
  user.website = website || user.website;
  await user.save();
  res.json(user);
});

module.exports = router;
