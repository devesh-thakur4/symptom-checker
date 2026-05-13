import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '';

const api = axios.create({
  baseURL: API_URL,
  timeout: 130000, // 2 min + buffer for AI processing
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Submit symptoms for AI analysis.
 */
export async function analyzeSymptoms(symptoms, age, gender) {
  const response = await api.post('/api/analyze', { symptoms, age, gender });
  return response.data;
}

/**
 * Fetch all previous symptom checks.
 */
export async function getHistory() {
  const response = await api.get('/api/history');
  return response.data;
}

/**
 * Fetch a single symptom check by ID.
 */
export async function getHistoryById(id) {
  const response = await api.get(`/api/history/${id}`);
  return response.data;
}

export default api;
