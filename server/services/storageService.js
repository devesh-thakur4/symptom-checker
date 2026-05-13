const supabase = require('../config/supabase');

// In-memory fallback storage
const memoryStore = [];
let useMemory = !supabase; // Start with memory if supabase not configured

/**
 * Save a symptom check record.
 */
async function saveCheck(symptoms, age, gender, analysis) {
  const record = {
    id: crypto.randomUUID(),
    symptoms,
    age,
    gender,
    analysis,
    created_at: new Date().toISOString(),
  };

  if (supabase && !useMemory) {
    try {
      const { data, error } = await supabase
        .from('symptom_checks')
        .insert([record])
        .select()
        .single();

      if (error) {
        console.warn('⚠️  Supabase error, falling back to in-memory storage:', error.message);
        useMemory = true;
        memoryStore.unshift(record);
        return record;
      }
      return data;
    } catch (err) {
      console.warn('⚠️  Supabase connection failed, using in-memory:', err.message);
      useMemory = true;
      memoryStore.unshift(record);
      return record;
    }
  }

  // In-memory fallback
  memoryStore.unshift(record);
  return record;
}

/**
 * Get all symptom checks, newest first.
 */
async function getAllChecks() {
  if (supabase && !useMemory) {
    try {
      const { data, error } = await supabase
        .from('symptom_checks')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.warn('⚠️  Supabase error, returning in-memory data:', error.message);
        useMemory = true;
        return memoryStore;
      }
      return data;
    } catch (err) {
      console.warn('⚠️  Supabase connection failed:', err.message);
      useMemory = true;
      return memoryStore;
    }
  }

  return memoryStore;
}

/**
 * Get a single symptom check by ID.
 */
async function getCheckById(id) {
  if (supabase && !useMemory) {
    try {
      const { data, error } = await supabase
        .from('symptom_checks')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        console.warn('⚠️  Supabase error:', error.message);
        return memoryStore.find((item) => item.id === id) || null;
      }
      return data;
    } catch (err) {
      return memoryStore.find((item) => item.id === id) || null;
    }
  }

  return memoryStore.find((item) => item.id === id) || null;
}

module.exports = { saveCheck, getAllChecks, getCheckById };
