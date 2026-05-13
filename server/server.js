const express = require('express');
const cors = require('cors');
require('dotenv').config();

const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', apiRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'AI Symptom Checker API is running',
    version: '1.0.0',
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🏥 AI Symptom Checker API`);
  console.log(`   Server running on http://localhost:${PORT}`);
  console.log(`   Ollama URL: ${process.env.OLLAMA_API_URL || 'http://localhost:11434'}`);
  console.log(`   Model: ${process.env.OLLAMA_MODEL || 'llama3.2'}\n`);
});
