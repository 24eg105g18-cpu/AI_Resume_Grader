const User = require('../models/User');
const Resume = require('../models/Resume');
const path = require('path');
const fs = require('fs');

/**
 * Helper to delete a file from the server
 */
const deleteLocalFile = (filePath) => {
  const absolutePath = path.resolve(filePath);
  if (fs.existsSync(absolutePath)) {
    fs.unlink(absolutePath, (err) => {
      if (err) console.error(`Failed to delete local file ${filePath}:`, err);
    });
  }
};

/**
 * @desc    Get all users
 * @route   GET /api/admin/users
 * @access  Private/Admin
 */
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a user and all their associated resumes and files
 * @route   DELETE /api/admin/users/:id
 * @access  Private/Admin
 */
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Prevent admin from deleting themselves
    if (user._id.toString() === req.user.id) {
      return res.status(400).json({ success: false, message: 'Admins cannot delete their own account' });
    }

    // Find and delete all user's resumes and files
    const resumes = await Resume.find({ userId: user._id });
    for (const resume of resumes) {
      const relativePath = resume.fileUrl;
      const filePath = path.join(__dirname, '../..', relativePath);
      deleteLocalFile(filePath);
      await resume.deleteOne();
    }

    // Delete user
    await user.deleteOne();

    res.status(200).json({
      success: true,
      message: 'User and all associated resumes/files deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all resumes across all users
 * @route   GET /api/admin/resumes
 * @access  Private/Admin
 */
const getAllResumes = async (req, res, next) => {
  try {
    const resumes = await Resume.find()
      .populate('userId', 'name email role')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: resumes.length,
      data: resumes
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete any resume by admin
 * @route   DELETE /api/admin/resumes/:id
 * @access  Private/Admin
 */
const deleteResumeByAdmin = async (req, res, next) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume analysis not found' });
    }

    // Delete file
    const relativePath = resume.fileUrl;
    const filePath = path.join(__dirname, '../..', relativePath);
    deleteLocalFile(filePath);

    // Delete db record
    await resume.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Resume deleted by administrator'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsers,
  deleteUser,
  getAllResumes,
  deleteResumeByAdmin
};
