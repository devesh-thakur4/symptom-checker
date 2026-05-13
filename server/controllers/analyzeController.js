const { analyzeSymptoms } = require('../services/ollamaService');
const { saveCheck, getAllChecks, getCheckById } = require('../services/storageService');

/**
 * POST /api/analyze
 * Accept symptom data, call Ollama API, save result, return analysis.
 */
async function analyze(req, res) {
  try {
    const { symptoms, age, gender } = req.body;

    // Validation
    if (!symptoms || !symptoms.trim()) {
      return res.status(400).json({ error: 'Symptoms are required.' });
    }
    if (!age || isNaN(age) || age < 0 || age > 150) {
      return res.status(400).json({ error: 'Please provide a valid age (0-150).' });
    }
    if (!gender) {
      return res.status(400).json({ error: 'Gender is required.' });
    }

    console.log(`📋 Analyzing symptoms for ${gender}, age ${age}: ${symptoms}`);

    // Call Ollama for AI analysis
    const analysis = await analyzeSymptoms(symptoms.trim(), parseInt(age), gender);

    // Save to database
    const record = await saveCheck(symptoms.trim(), parseInt(age), gender, analysis);

    console.log('✅ Analysis complete:', record.id);

    return res.status(200).json({
      success: true,
      data: record,
    });
  } catch (error) {
    console.error('❌ Analysis Error:', error.message);
    return res.status(500).json({
      error: error.message || 'An error occurred during analysis.',
    });
  }
}

/**
 * GET /api/history
 * Return all previous symptom checks.
 */
async function getHistory(req, res) {
  try {
    const checks = await getAllChecks();
    return res.status(200).json({
      success: true,
      data: checks,
    });
  } catch (error) {
    console.error('❌ History Error:', error.message);
    return res.status(500).json({ error: error.message });
  }
}

/**
 * GET /api/history/:id
 * Return a single symptom check.
 */
async function getHistoryById(req, res) {
  try {
    const { id } = req.params;
    const check = await getCheckById(id);

    if (!check) {
      return res.status(404).json({ error: 'Record not found.' });
    }

    return res.status(200).json({
      success: true,
      data: check,
    });
  } catch (error) {
    console.error('❌ History Detail Error:', error.message);
    return res.status(500).json({ error: error.message });
  }
}

module.exports = { analyze, getHistory, getHistoryById };
