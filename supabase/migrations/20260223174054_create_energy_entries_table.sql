/*
  # Personal Energy Tracker Schema

  1. New Tables
    - `energy_entries`
      - `id` (uuid, primary key) - Unique identifier for each entry
      - `energy_level` (integer) - Energy level from 1-10
      - `note` (text, optional) - Optional note about what affected energy
      - `mood` (text, optional) - Optional mood descriptor
      - `created_at` (timestamptz) - When the entry was created
      
  2. Security
    - Enable RLS on `energy_entries` table
    - Add policies for public access (for demo purposes)
    - In production, this would be restricted to authenticated users
    
  3. Indexes
    - Add index on created_at for efficient time-based queries
*/

CREATE TABLE IF NOT EXISTS energy_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  energy_level integer NOT NULL CHECK (energy_level >= 1 AND energy_level <= 10),
  note text DEFAULT '',
  mood text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE energy_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access"
  ON energy_entries
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert access"
  ON energy_entries
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public update access"
  ON energy_entries
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete access"
  ON energy_entries
  FOR DELETE
  TO anon
  USING (true);

CREATE INDEX IF NOT EXISTS idx_energy_entries_created_at ON energy_entries(created_at DESC);