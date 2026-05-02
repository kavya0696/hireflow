const express = require('express');
const path = require('path');
const Application = require('../models/Application');
const Job = require('../models/Job');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const sendEmail = require('../utils/email');

const router = express.Router();

router.post('/', auth, upload.single('resume'), async (req, res) => {
  if (req.user.role !== 'candidate') {
    return res.status(403).json({ message: 'Only candidates can apply' });
  }

  const { jobId, coverLetter } = req.body;
  const job = await Job.findById(jobId).populate('postedBy', 'email name');
  if (!job) {
    return res.status(404).json({ message: 'Job not found' });
  }

  if (!req.file) {
    return res.status(400).json({ message: 'Resume upload required' });
  }

  const resumeUrl = `/uploads/resumes/${req.file.filename}`;
  const application = await Application.create({
    job: job._id,
    candidate: req.user._id,
    coverLetter,
    resumeUrl,
  });

  await sendEmail({
    to: req.user.email,
    subject: 'Application Received',
    text: `Your application for ${job.title} has been submitted successfully.`,
  });

  if (job.postedBy.email) {
    await sendEmail({
      to: job.postedBy.email,
      subject: 'New Job Application',
      text: `${req.user.name} applied for ${job.title}. Review the application in the employer dashboard.`,
    });
  }

  res.status(201).json(application);
});

router.get('/me', auth, async (req, res) => {
  const applications = await Application.find({ candidate: req.user._id }).populate('job');
  res.json(applications);
});

router.get('/job/:jobId', auth, async (req, res) => {
  if (req.user.role !== 'employer') {
    return res.status(403).json({ message: 'Only employers can view applications' });
  }
  const applications = await Application.find({ job: req.params.jobId }).populate('candidate', 'name email');
  res.json(applications);
});

module.exports = router;
