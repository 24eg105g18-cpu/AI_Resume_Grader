const express = require('express');
const {
  uploadAndAnalyzeResume,
  getUserResumes,
  getResumeById,
  deleteResume,
  matchResumeWithJob,
  generateCoverLetter,
  generateInterviewPrep
} = require('../controllers/resumeController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

// All routes are protected
router.use(protect);

router.post('/upload', upload.single('resume'), uploadAndAnalyzeResume);
router.get('/', getUserResumes);
router.get('/:id', getResumeById);
router.delete('/:id', deleteResume);

// AI Career tools and Job Match
router.post('/:id/match', matchResumeWithJob);
router.post('/:id/cover-letter', generateCoverLetter);
router.post('/:id/interview-prep', generateInterviewPrep);

module.exports = router;
