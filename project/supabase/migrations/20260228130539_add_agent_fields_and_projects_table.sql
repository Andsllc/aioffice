/*
  # Add agent fields and projects table

  1. Modified Tables
    - `agent_status`
      - Add `agent_name` (text, default '')
      - Add `role` (text, default 'work')
      - Add `department_id` (text, default '')

  2. New Tables
    - `projects`
      - `id` (uuid, primary key)
      - `project_id` (text, unique) - application-level ID
      - `name` (text)
      - `emoji` (text, default '')
      - `color` (text, default '#ffffff')
      - `progress` (integer, default 0)
      - `status` (text, default 'planning')
      - `updated_at` (timestamptz, default now())

  3. Security
    - Enable RLS on `projects` table
    - Add read policy for authenticated users on `projects`
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'agent_status' AND column_name = 'agent_name'
  ) THEN
    ALTER TABLE agent_status ADD COLUMN agent_name text NOT NULL DEFAULT '';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'agent_status' AND column_name = 'role'
  ) THEN
    ALTER TABLE agent_status ADD COLUMN role text NOT NULL DEFAULT 'work';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'agent_status' AND column_name = 'department_id'
  ) THEN
    ALTER TABLE agent_status ADD COLUMN department_id text NOT NULL DEFAULT '';
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id text UNIQUE NOT NULL,
  name text NOT NULL,
  emoji text NOT NULL DEFAULT '',
  color text NOT NULL DEFAULT '#ffffff',
  progress integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'planning' CHECK (status = ANY (ARRAY['active', 'planning', 'paused'])),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can read projects"
  ON projects
  FOR SELECT
  TO authenticated
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can insert projects"
  ON projects
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update projects"
  ON projects
  FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);
