const express = require('express');
const Job = require('../models/Job');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res) => {
  const { search } = req.query;
  const query = {};
  if (search) {
    query.$or = [
      { title: new RegExp(search, 'i') },
      { company: new RegExp(search, 'i') },
      { location: new RegExp(search, 'i') }
    ];
  }
  const jobs = await Job.find(query).sort({ createdAt: -1 }).limit(50);
  res.json(jobs);
});

router.get('/featured', async (req, res) => {
  const jobs = await Job.find().sort({ createdAt: -1 }).limit(4);
  res.json(jobs);
});

router.get('/:id', async (req, res) => {
  const job = await Job.findById(req.params.id).populate('postedBy', 'name company email');
  if (!job) {
    return res.status(404).json({ message: 'Job not found' });
  }
  res.json(job);
});

router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'employer') {
    return res.status(403).json({ message: 'Only employers can post jobs' });
  }

  const { title, company, location, type, description, salary } = req.body;
  try {
    const job = await Job.create({ title, company, location, type, description, salary, postedBy: req.user._id });
    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: 'Unable to create job', error: error.message });
  }
});

router.get('/my', auth, async (req, res) => {
  if (req.user.role !== 'employer') {
    return res.status(403).json({ message: 'Only employers can view their jobs' });
  }
  const jobs = await Job.find({ postedBy: req.user._id }).sort({ createdAt: -1 });
  res.json(jobs);
});

module.exports = router;
