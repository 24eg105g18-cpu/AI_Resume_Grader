const { OpenAI } = require('openai');

let openai;
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });
}

/**
 * Call Gemini API using native fetch
 */
const callGemini = async (prompt, systemInstruction = '') => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Gemini API key is not configured.');
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

  const requestBody = {
    contents: [
      {
        parts: [
          {
            text: systemInstruction ? `${systemInstruction}\n\n${prompt}` : prompt
          }
        ]
      }
    ],
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.2
    }
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(requestBody)
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(`Gemini API error: ${response.statusText}. ${JSON.stringify(errorData)}`);
  }

  const responseData = await response.json();
  const textResponse = responseData.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!textResponse) {
    throw new Error('No content returned from Gemini API');
  }

  return JSON.parse(textResponse.trim());
};

/**
 * Call OpenAI API
 */
const callOpenAI = async (prompt, systemInstruction = '') => {
  if (!openai) {
    throw new Error('OpenAI client is not configured. Check your API key.');
  }

  const messages = [];
  if (systemInstruction) {
    messages.push({ role: 'system', content: systemInstruction });
  }
  messages.push({ role: 'user', content: prompt });

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini', // cost-effective and highly capable
    messages: messages,
    response_format: { type: 'json_object' },
    temperature: 0.2
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error('No content returned from OpenAI API');
  }

  return JSON.parse(content.trim());
};

/**
 * Analyzes resume text and generates scores, strengths, weaknesses, and optimization suggestions.
 * @param {string} resumeText - Raw text extracted from resume.
 * @returns {Promise<object>} Grader results matching required schema.
 */
const analyzeResume = async (resumeText) => {
  const provider = (process.env.AI_PROVIDER || 'openai').toLowerCase();
  
  const systemInstruction = `You are an expert ATS (Applicant Tracking System) optimizer and professional resume grader. 
Analyze the provided resume text and return a detailed evaluation strictly formatted as a JSON object.
Do not wrap your output in markdown code blocks. Return ONLY valid JSON.

JSON Structure:
{
  "overallScore": 85,
  "atsScore": 88,
  "skillsScore": 82,
  "grammarScore": 90,
  "experienceScore": 84,
  "strengths": ["Strengths list item 1", "Strengths list item 2"],
  "weaknesses": ["Weakness item 1"],
  "missingKeywords": ["keyword1", "keyword2"],
  "suggestions": ["improvement suggestion 1"],
  "recommendedRoles": ["Software Engineer", "Frontend Developer"],
  "educationEvaluation": "Detailed evaluation of education section...",
  "keywordOptimization": "Detailed evaluation of keyword utilization...",
  "atsTips": ["ATS tip 1", "ATS tip 2"]
}`;

  const prompt = `Here is the resume text to analyze:\n\n${resumeText}`;

  if (provider === 'gemini') {
    return await callGemini(prompt, systemInstruction);
  } else {
    return await callOpenAI(prompt, systemInstruction);
  }
};

/**
 * Compares resume text with a job description.
 * @param {string} resumeText - Raw text extracted from resume.
 * @param {string} jobDescription - Target job description text.
 * @returns {Promise<object>} Match analysis results.
 */
const matchJobDescription = async (resumeText, jobDescription) => {
  const provider = (process.env.AI_PROVIDER || 'openai').toLowerCase();

  const systemInstruction = `You are an expert HR recruiter and ATS analysis tool. 
Compare the user's resume text against the target job description. 
Determine the match percentage, missing skills, suggested keywords to add, and specific tailoring recommendations.
Return ONLY a valid JSON object.

JSON Structure:
{
  "matchPercentage": 75,
  "missingSkills": ["Skill A", "Skill B"],
  "suggestedKeywords": ["Keyword X", "Keyword Y"],
  "tailoringRecommendations": ["Tailoring step 1", "Tailoring step 2"]
}`;

  const prompt = `--- RESUME TEXT ---\n${resumeText}\n\n--- JOB DESCRIPTION ---\n${jobDescription}`;

  if (provider === 'gemini') {
    return await callGemini(prompt, systemInstruction);
  } else {
    return await callOpenAI(prompt, systemInstruction);
  }
};

/**
 * AI Cover Letter Generator
 */
const generateCoverLetter = async (resumeText, jobDescription) => {
  const provider = (process.env.AI_PROVIDER || 'openai').toLowerCase();

  const systemInstruction = `You are a professional cover letter writer. 
Generate a polished, persuasive, and tailored cover letter based on the candidate's resume and the job description.
Return a JSON object containing the generated cover letter.

JSON Structure:
{
  "coverLetter": "Dear Hiring Manager...\\n\\n[Body of Cover Letter]...\\n\\nSincerely,\\n[Candidate Name]"
}`;

  const prompt = `--- RESUME TEXT ---\n${resumeText}\n\n--- JOB DESCRIPTION ---\n${jobDescription}`;

  if (provider === 'gemini') {
    return await callGemini(prompt, systemInstruction);
  } else {
    return await callOpenAI(prompt, systemInstruction);
  }
};

/**
 * AI Interview Question Generator
 */
const generateInterviewQuestions = async (resumeText, jobDescription) => {
  const provider = (process.env.AI_PROVIDER || 'openai').toLowerCase();

  const systemInstruction = `You are an expert technical and behavioral interviewer.
Generate 5 tailored interview questions based on the candidate's resume and the job description, along with suggested ideal response strategies.
Return a JSON object containing the questions.

JSON Structure:
{
  "questions": [
    {
      "question": "Question text here...",
      "type": "Technical / Behavioral / Situational",
      "rationale": "Why this question is being asked...",
      "idealAnswerTips": "What to highlight in the response..."
    }
  ]
}`;

  const prompt = `--- RESUME TEXT ---\n${resumeText}\n\n--- JOB DESCRIPTION ---\n${jobDescription || 'Not provided'}`;

  if (provider === 'gemini') {
    return await callGemini(prompt, systemInstruction);
  } else {
    return await callOpenAI(prompt, systemInstruction);
  }
};

module.exports = {
  analyzeResume,
  matchJobDescription,
  generateCoverLetter,
  generateInterviewQuestions
};
