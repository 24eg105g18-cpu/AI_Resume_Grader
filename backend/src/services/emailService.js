const nodemailer = require('nodemailer');

const sendReportEmail = async (userEmail, userName, resumeName, analysisData) => {
  // Check if email configuration exists
  if (!process.env.EMAIL_HOST || !process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.warn('Email credentials not configured. Skipping email report.');
    return false;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT) || 587,
      secure: parseInt(process.env.EMAIL_PORT) === 465,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const strengthsHTML = analysisData.feedback.strengths.map(s => `<li>${s}</li>`).join('');
    const weaknessesHTML = analysisData.feedback.weaknesses.map(w => `<li>${w}</li>`).join('');
    const suggestionsHTML = analysisData.feedback.suggestions.map(s => `<li>${s}</li>`).join('');

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
        <h2 style="color: #4F46E5; text-align: center;">AI Resume Analysis Report</h2>
        <p>Hello ${userName},</p>
        <p>Your resume <strong>${resumeName}</strong> has been successfully analyzed by our AI Resume Grader. Below is a summary of your scores and feedback:</p>
        
        <div style="background-color: #F3F4F6; padding: 15px; border-radius: 8px; margin: 20px 0; text-align: center;">
          <div style="font-size: 36px; font-weight: bold; color: #4F46E5;">${analysisData.overallScore}%</div>
          <div style="font-size: 14px; color: #6B7280; text-transform: uppercase; letter-spacing: 1px;">Overall ATS Score</div>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <thead>
            <tr style="background-color: #E5E7EB; text-align: left;">
              <th style="padding: 10px; border-bottom: 1px solid #D1D5DB;">Section</th>
              <th style="padding: 10px; border-bottom: 1px solid #D1D5DB; text-align: right;">Score</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #E5E7EB;">ATS System Score</td>
              <td style="padding: 10px; border-bottom: 1px solid #E5E7EB; text-align: right; font-weight: bold;">${analysisData.atsScore}/100</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #E5E7EB;">Skills & Match</td>
              <td style="padding: 10px; border-bottom: 1px solid #E5E7EB; text-align: right; font-weight: bold;">${analysisData.skillsScore}/100</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #E5E7EB;">Grammar & Readability</td>
              <td style="padding: 10px; border-bottom: 1px solid #E5E7EB; text-align: right; font-weight: bold;">${analysisData.grammarScore}/100</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #E5E7EB;">Experience Relevance</td>
              <td style="padding: 10px; border-bottom: 1px solid #E5E7EB; text-align: right; font-weight: bold;">${analysisData.experienceScore}/100</td>
            </tr>
          </tbody>
        </table>

        <h3 style="color: #10B981;">Key Strengths</h3>
        <ul>${strengthsHTML || '<li>No specific strengths recorded</li>'}</ul>

        <h3 style="color: #EF4444;">Areas of Improvement (Weaknesses)</h3>
        <ul>${weaknessesHTML || '<li>No specific weaknesses recorded</li>'}</ul>

        <h3 style="color: #3B82F6;">Suggested Improvements</h3>
        <ul>${suggestionsHTML || '<li>No specific suggestions recorded</li>'}</ul>

        <hr style="border: 0; border-top: 1px solid #E5E7EB; margin: 30px 0;" />
        <p style="font-size: 12px; color: #9CA3AF; text-align: center;">This is an automated email from AI Resume Grader. Please do not reply to this email.</p>
      </div>
    `;

    const info = await transporter.sendMail({
      from: `"${process.env.EMAIL_FROM_NAME || 'AI Resume Grader'}" <${process.env.EMAIL_FROM}>`,
      to: userEmail,
      subject: `AI Resume Analysis Report - ${resumeName} (${analysisData.overallScore}%)`,
      html: htmlContent
    });

    console.log(`Report email sent to ${userEmail}: ${info.messageId}`);
    return true;
  } catch (error) {
    console.error('Error sending report email:', error);
    return false;
  }
};

module.exports = {
  sendReportEmail
};
