const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const pdf = require('pdf-parse');
const fs = require('fs');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5002;

// Middleware
app.use(cors());
app.use(express.json());

// Configure Multer for memory storage
const upload = multer({ storage: multer.memoryStorage() });

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/api/analyze', upload.single('resume'), async (req, res) => {
  try {
    const { jobDescription } = req.body;
    const resumeFile = req.file;

    if (!resumeFile) {
      return res.status(400).json({ error: 'Resume file is required.' });
    }

    if (!jobDescription) {
      return res.status(400).json({ error: 'Job description is required.' });
    }

    // Extract text from PDF
    let resumeText = '';
    try {
      const data = await pdf(resumeFile.buffer);
      resumeText = data.text;
    } catch (parseError) {
      console.error("Error parsing PDF:", parseError);
      return res.status(500).json({ error: 'Failed to parse resume PDF.' });
    }

    // Helper for retry logic
    const generateWithRetry = async (model, prompt, retries = 3) => {
      for (let i = 0; i < retries; i++) {
        try {
          const result = await model.generateContent(prompt);
          return await result.response;
        } catch (error) {
          if (error.status === 429 && i < retries - 1) {
            console.log(`Rate limit hit. Retrying in 20 seconds... (Attempt ${i + 1}/${retries})`);
            await new Promise(resolve => setTimeout(resolve, 20000));
            continue;
          }
          throw error;
        }
      }
    };

    // Prepare prompt for Gemini
    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });
    const prompt = `
      You are an expert Career Assistant. Analyze the following resume against the job description.
      
      Job Description:
      ${jobDescription}

      Resume Content:
      ${resumeText}

      Provide the output in the following JSON format ONLY (no markdown blocks):
      {
        "matchScore": <number between 0 and 10>,
        "gapAnalysis": [
          "list of missing skills or requirements",
          "another missing item"
        ],
        "actionableTip": "One specific, actionable tip to improve the application for this specific role."
      }
    `;

    const response = await generateWithRetry(model, prompt);
    const text = response.text();

    // Clean up response if it contains markdown code blocks
    const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();

    try {
      const jsonResponse = JSON.parse(cleanText);
      res.json(jsonResponse);
    } catch (e) {
      console.error("Error parsing Gemini response:", e);
      console.log("Raw response:", text);
      res.status(500).json({ error: 'Failed to parse AI response', raw: text });
    }

  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
