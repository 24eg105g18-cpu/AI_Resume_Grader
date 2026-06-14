const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');

/**
 * Extracts raw text from a PDF file.
 * @param {string} filePath - Absolute path to the PDF file.
 * @returns {Promise<string>} Extracted text.
 */
const extractPDFText = async (filePath) => {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(dataBuffer);
    return data.text;
  } catch (error) {
    console.error('Error extracting PDF text:', error);
    throw new Error(`Failed to extract text from PDF: ${error.message}`);
  }
};

/**
 * Extracts raw text from a DOCX file.
 * @param {string} filePath - Absolute path to the DOCX file.
 * @returns {Promise<string>} Extracted text.
 */
const extractDOCXText = async (filePath) => {
  try {
    const result = await mammoth.extractRawText({ path: filePath });
    return result.value; // The raw text
  } catch (error) {
    console.error('Error extracting DOCX text:', error);
    throw new Error(`Failed to extract text from DOCX: ${error.message}`);
  }
};

/**
 * Main function to extract text from a file based on its extension.
 * @param {string} filePath - Absolute path to the file.
 * @returns {Promise<string>} Extracted text.
 */
const extractText = async (filePath) => {
  const ext = path.extname(filePath).toLowerCase();
  
  if (ext === '.pdf') {
    return await extractPDFText(filePath);
  } else if (ext === '.docx' || ext === '.doc') {
    return await extractDOCXText(filePath);
  } else {
    throw new Error('Unsupported file extension. Only PDF, DOC, and DOCX are supported.');
  }
};

module.exports = {
  extractText,
  extractPDFText,
  extractDOCXText
};
