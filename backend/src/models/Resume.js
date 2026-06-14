const mongoose = require('mongoose');

const jobMatchSchema = new mongoose.Schema({
  jobTitle: {
    type: String,
    trim: true
  },
  jobDescription: {
    type: String,
    required: true
  },
  matchPercentage: {
    type: Number,
    required: true
  },
  missingSkills: [{
    type: String
  }],
  suggestedKeywords: [{
    type: String
  }],
  tailoringRecommendations: [{
    type: String
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    fileName: {
      type: String,
      required: true
    },
    fileUrl: {
      type: String,
      required: true
    },
    extractedText: {
      type: String,
      required: true
    },
    overallScore: {
      type: Number,
      default: 0
    },
    atsScore: {
      type: Number,
      default: 0
    },
    skillsScore: {
      type: Number,
      default: 0
    },
    grammarScore: {
      type: Number,
      default: 0
    },
    experienceScore: {
      type: Number,
      default: 0
    },
    feedback: {
      strengths: [{ type: String }],
      weaknesses: [{ type: String }],
      missingKeywords: [{ type: String }],
      suggestions: [{ type: String }],
      recommendedRoles: [{ type: String }],
      educationEvaluation: { type: String, default: '' },
      keywordOptimization: { type: String, default: '' },
      atsTips: [{ type: String }]
    },
    jobMatches: [jobMatchSchema],
    version: {
      type: Number,
      default: 1
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Resume', resumeSchema);
