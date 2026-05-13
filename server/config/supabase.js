const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey || supabaseUrl === 'your_supabase_url') {
  console.warn(
    '⚠️  Supabase is not configured. History features will use in-memory storage.\n' +
    '   Set SUPABASE_URL and SUPABASE_ANON_KEY in your .env file to enable persistence.'
  );
}

const supabase =
  supabaseUrl && supabaseKey && supabaseUrl !== 'your_supabase_url'
    ? createClient(supabaseUrl, supabaseKey)
    : null;

module.exports = supabase;
