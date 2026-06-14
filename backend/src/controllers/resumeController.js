const path = require('path');
const fs = require('fs');
const Resume = require('../models/Resume');
const extractorService = require('../services/extractorService');
const aiService = require('../services/aiService');
const emailService = require('../services/emailService');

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
 * @desc    Upload, extract text, and analyze resume
 * @route   POST /api/resumes/upload
 * @access  Private
 */
const uploadAndAnalyzeResume = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload a resume file' });
    }

    const filePath = req.file.path;
    const fileUrl = `/uploads/${req.file.filename}`; // Static route URL path

    // Extract text
    let extractedText;
    try {
      extractedText = await extractorService.extractText(filePath);
    } catch (extractError) {
      deleteLocalFile(filePath); // Cleanup uploaded file on extraction failure
      return res.status(400).json({ success: false, message: extractError.message });
    }

    if (!extractedText || extractedText.trim().length === 0) {
      deleteLocalFile(filePath);
      return res.status(400).json({ success: false, message: 'Could not extract text or file is empty.' });
    }

    // Call AI service for grading
    let analysisResult;
    try {
      analysisResult = await aiService.analyzeResume(extractedText);
    } catch (aiError) {
      deleteLocalFile(filePath); // Cleanup file on AI analysis failure
      return res.status(502).json({ success: false, message: `AI Analysis failed: ${aiError.message}` });
    }

    // Save resume to DB
    const resume = await Resume.create({
      userId: req.user.id,
      fileName: req.file.originalname,
      fileUrl: fileUrl,
      extractedText: extractedText,
      overallScore: analysisResult.overallScore || 0,
      atsScore: analysisResult.atsScore || 0,
      skillsScore: analysisResult.skillsScore || 0,
      grammarScore: analysisResult.grammarScore || 0,
      experienceScore: analysisResult.experienceScore || 0,
      feedback: {
        strengths: analysisResult.strengths || [],
        weaknesses: analysisResult.weaknesses || [],
        missingKeywords: analysisResult.missingKeywords || [],
        suggestions: analysisResult.suggestions || [],
        recommendedRoles: analysisResult.recommendedRoles || [],
        educationEvaluation: analysisResult.educationEvaluation || '',
        keywordOptimization: analysisResult.keywordOptimization || '',
        atsTips: analysisResult.atsTips || []
      }
    });

    // Optionally email report
    await emailService.sendReportEmail(req.user.email, req.user.name, req.file.originalname, resume);

    res.status(201).json({
      success: true,
      data: resume
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all resumes of logged in user
 * @route   GET /api/resumes
 * @access  Private
 */
const getUserResumes = async (req, res, next) => {
  try {
    const resumes = await Resume.find({ userId: req.user.id }).sort({ createdAt: -1 });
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
 * @desc    Get detailed analysis of a single resume
 * @route   GET /api/resumes/:id
 * @access  Private
 */
const getResumeById = async (req, res, next) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume analysis not found' });
    }

    // Check ownership (or check if admin)
    if (resume.userId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to view this analysis' });
    }

    res.status(200).json({
      success: true,
      data: resume
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a resume and local file
 * @route   DELETE /api/resumes/:id
 * @access  Private
 */
const deleteResume = async (req, res, next) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume analysis not found' });
    }

    // Check ownership (or check if admin)
    if (resume.userId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this analysis' });
    }

    // Attempt to delete local file from disk
    const relativePath = resume.fileUrl;
    const filePath = path.join(__dirname, '../..', relativePath);
    deleteLocalFile(filePath);

    // Delete record from DB
    await resume.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Resume analysis deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Compare resume skills and text with a job description
 * @route   POST /api/resumes/:id/match
 * @access  Private
 */
const matchResumeWithJob = async (req, res, next) => {
  try {
    const { jobTitle, jobDescription } = req.body;

    if (!jobDescription) {
      return res.status(400).json({ success: false, message: 'Please provide a job description' });
    }

    const resume = await Resume.findById(req.params.id);
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume analysis not found' });
    }

    // Check ownership
    if (resume.userId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to perform job match' });
    }

    // Call AI for comparison
    const comparisonResult = await aiService.matchJobDescription(
      resume.extractedText,
      jobDescription
    );

    const jobMatchRecord = {
      jobTitle: jobTitle || 'Target Position',
      jobDescription,
      matchPercentage: comparisonResult.matchPercentage || 0,
      missingSkills: comparisonResult.missingSkills || [],
      suggestedKeywords: comparisonResult.suggestedKeywords || [],
      tailoringRecommendations: comparisonResult.tailoringRecommendations || []
    };

    // Add match to resume matches history
    resume.jobMatches.push(jobMatchRecord);
    await resume.save();

    res.status(200).json({
      success: true,
      data: resume.jobMatches[resume.jobMatches.length - 1]
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Generate a tailored cover letter
 * @route   POST /api/resumes/:id/cover-letter
 * @access  Private
 */
const generateCoverLetter = async (req, res, next) => {
  try {
    const { jobDescription } = req.body;
    if (!jobDescription) {
      return res.status(400).json({ success: false, message: 'Please provide a job description' });
    }

    const resume = await Resume.findById(req.params.id);
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume analysis not found' });
    }

    if (resume.userId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const result = await aiService.generateCoverLetter(resume.extractedText, jobDescription);
    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Generate interview questions and answer preparation tips
 * @route   POST /api/resumes/:id/interview-prep
 * @access  Private
 */
const generateInterviewPrep = async (req, res, next) => {
  try {
    const { jobDescription } = req.body; // optional

    const resume = await Resume.findById(req.params.id);
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume analysis not found' });
    }

    if (resume.userId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const result = await aiService.generateInterviewQuestions(resume.extractedText, jobDescription);
    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  uploadAndAnalyzeResume,
  getUserResumes,
  getResumeById,
  deleteResume,
  matchResumeWithJob,
  generateCoverLetter,
  generateInterviewPrep
};
