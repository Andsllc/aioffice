/*
  # APO-COMMAND Database Schema

  1. New Tables
    - `agent_status` - Tracks the current status of each AI agent
      - `id` (uuid, primary key)
      - `agent_id` (text, unique) - Agent identifier (orchestrator, research, etc.)
      - `status` (text) - Current status: working, idle, or alert
      - `current_task` (text) - Description of what the agent is currently doing
      - `tasks_today` (integer) - Number of tasks completed today
      - `success_rate` (integer) - Success rate percentage
      - `updated_at` (timestamptz) - Last update timestamp
    - `activity_log` - Records activity events from all agents
      - `id` (uuid, primary key)
      - `agent_id` (text) - Which agent generated this log
      - `agent_name` (text) - Display name of the agent
      - `message` (text) - Log message
      - `level` (text) - Log level: success, info, warning, or error
      - `created_at` (timestamptz) - When the log was created
    - `kpi_summary` - Aggregated KPI metrics
      - `id` (uuid, primary key)
      - `appointments_today` (integer) - Appointments secured today
      - `emails_sent` (integer) - Emails sent today
      - `open_rate` (numeric) - Email open rate percentage
      - `calls_made` (integer) - Phone calls made today
      - `apo_rate` (numeric) - Appointment conversion rate
      - `monthly_total` (integer) - Monthly appointment total
      - `uptime_hours` (numeric) - Total uptime hours
      - `updated_at` (timestamptz) - Last update timestamp

  2. Security
    - RLS enabled on all tables
    - Policies allow authenticated users to read data
    - Policies allow authenticated users to insert/update their own data

  3. Realtime
    - All tables added to supabase_realtime publication

  4. Notes
    - This is an owner-only dashboard, so policies are set for authenticated access
    - The agent_id field is the key linking agents across tables
*/

CREATE TABLE IF NOT EXISTS agent_status (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  agent_id text UNIQUE NOT NULL,
  status text NOT NULL DEFAULT 'idle' CHECK (status IN ('working', 'idle', 'alert')),
  current_task text DEFAULT '',
  tasks_today integer DEFAULT 0,
  success_rate integer DEFAULT 0,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE agent_status ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can read agent status"
  ON agent_status
  FOR SELECT
  TO authenticated
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can insert agent status"
  ON agent_status
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update agent status"
  ON agent_status
  FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE TABLE IF NOT EXISTS activity_log (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  agent_id text NOT NULL,
  agent_name text DEFAULT '',
  message text NOT NULL,
  level text NOT NULL DEFAULT 'info' CHECK (level IN ('success', 'info', 'warning', 'error')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE activity_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can read activity logs"
  ON activity_log
  FOR SELECT
  TO authenticated
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can insert activity logs"
  ON activity_log
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE TABLE IF NOT EXISTS kpi_summary (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  appointments_today integer DEFAULT 0,
  emails_sent integer DEFAULT 0,
  open_rate numeric(5,2) DEFAULT 0,
  calls_made integer DEFAULT 0,
  apo_rate numeric(5,2) DEFAULT 0,
  monthly_total integer DEFAULT 0,
  uptime_hours numeric(8,2) DEFAULT 0,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE kpi_summary ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can read KPI summary"
  ON kpi_summary
  FOR SELECT
  TO authenticated
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can insert KPI summary"
  ON kpi_summary
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update KPI summary"
  ON kpi_summary
  FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

ALTER PUBLICATION supabase_realtime ADD TABLE agent_status;
ALTER PUBLICATION supabase_realtime ADD TABLE activity_log;
ALTER PUBLICATION supabase_realtime ADD TABLE kpi_summary;
