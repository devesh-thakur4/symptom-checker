const axios = require('axios');
require('dotenv').config();

const OLLAMA_API_URL = process.env.OLLAMA_API_URL || 'https://ollama.com/v1';
const OLLAMA_API_KEY = process.env.OLLAMA_API_KEY;
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'llama3.2';

/**
 * Build the system and user messages for the chat API.
 */
function buildMessages(symptoms, age, gender) {
  const systemPrompt = `You are a medical assistant for educational purposes only.
You analyze symptoms and return structured JSON responses.
This is not a diagnosis. Keep advice general and educational.
Always return valid JSON only, no markdown, no code fences.
The severity must be one of: "Low", "Medium", or "High".`;

  const userPrompt = `Analyze the following patient information:

Symptoms: ${symptoms}
Age: ${age}
Gender: ${gender}

Respond with this exact JSON structure:
{"possibleConditions":["Condition 1","Condition 2"],"severity":"Low","recommendedDoctor":"General Physician","precautions":["Precaution 1","Precaution 2"],"urgentCareAdvice":"When to seek urgent care."}`;

  return [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: userPrompt },
  ];
}

/**
 * Call the Ollama Cloud API (OpenAI-compatible) and return structured analysis.
 */
async function analyzeSymptoms(symptoms, age, gender) {
  const messages = buildMessages(symptoms, age, gender);
  const url = `${OLLAMA_API_URL.replace(/\/+$/, '')}/chat/completions`;

  const headers = {
    'Content-Type': 'application/json',
  };
  if (OLLAMA_API_KEY && OLLAMA_API_KEY !== 'your_ollama_api_key') {
    headers['Authorization'] = `Bearer ${OLLAMA_API_KEY}`;
  }

  console.log(`🤖 Calling Ollama Cloud: ${url} (model: ${OLLAMA_MODEL})`);

  try {
    const response = await axios.post(
      url,
      {
        model: OLLAMA_MODEL,
        messages,
        stream: false,
      },
      {
        headers,
        timeout: 120000,
      }
    );

    // OpenAI-compatible response format
    const rawText = response.data.choices?.[0]?.message?.content || '';
    console.log('📥 AI response received, parsing...');

    // Parse JSON from the response
    let analysis;
    try {
      analysis = JSON.parse(rawText);
    } catch {
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        analysis = JSON.parse(jsonMatch[0]);
      } else {
        console.error('Raw AI response:', rawText.slice(0, 500));
        throw new Error('AI response was not valid JSON');
      }
    }

    // Validate and normalize
    return {
      possibleConditions: analysis.possibleConditions || ['Unable to determine'],
      severity: ['Low', 'Medium', 'High'].includes(analysis.severity)
        ? analysis.severity
        : 'Low',
      recommendedDoctor: analysis.recommendedDoctor || 'General Physician',
      precautions: analysis.precautions || ['Consult a healthcare professional'],
      urgentCareAdvice:
        analysis.urgentCareAdvice ||
        'Seek medical attention if symptoms persist or worsen.',
    };
  } catch (error) {
    console.error('❌ Ollama API Error:', error.message);
    if (error.response) {
      console.error('   Status:', error.response.status);
      console.error('   Body:', JSON.stringify(error.response.data).slice(0, 300));
    }
    if (error.response?.status === 401) {
      throw new Error('Invalid Ollama API key. Regenerate at https://ollama.com/settings/keys');
    }
    if (error.response?.status === 404) {
      throw new Error('Model not found. Check OLLAMA_MODEL in .env or try "llama3.2"');
    }
    if (error.code === 'ECONNREFUSED' || error.code === 'ENOTFOUND') {
      throw new Error('Cannot connect to Ollama Cloud. Check your internet and OLLAMA_API_URL.');
    }
    throw new Error(`AI analysis failed: ${error.message}`);
  }
}

module.exports = { analyzeSymptoms };
