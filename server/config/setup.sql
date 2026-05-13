-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard → SQL Editor)

CREATE TABLE IF NOT EXISTS symptom_checks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  symptoms TEXT NOT NULL,
  age INTEGER NOT NULL,
  gender TEXT NOT NULL,
  analysis JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (allows public read/write for this demo)
ALTER TABLE symptom_checks ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts
CREATE POLICY "Allow anonymous inserts" ON symptom_checks
  FOR INSERT TO anon WITH CHECK (true);

-- Allow anonymous selects
CREATE POLICY "Allow anonymous selects" ON symptom_checks
  FOR SELECT TO anon USING (true);
