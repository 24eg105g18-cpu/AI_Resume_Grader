const express = require('express');
const {
  getAllUsers,
  deleteUser,
  getAllResumes,
  deleteResumeByAdmin
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

// Apply protect & admin to all routes in this router
router.use(protect);
router.use(admin);

router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);
router.get('/resumes', getAllResumes);
router.delete('/resumes/:id', deleteResumeByAdmin);

module.exports = router;
