export interface Department {
  id: string;
  name: string;
  label: string;
  color: string;
  emoji: string;
  floorType: 'gold' | 'wood' | 'stone' | 'brick' | 'grass';
}

export interface Project {
  id: string;
  name: string;
  label: string;
  status: 'active' | 'planning' | 'paused';
  color: string;
  emoji: string;
  description: string;
}

export interface AgentStatus {
  agent_id: string;
  agent_name: string;
  department_id: string | null;
  project_id: string | null;
  status: 'working' | 'idle' | 'alert';
  current_task: string;
  tasks_today: number;
  character_type: CharacterType;
}

export interface ActivityLog {
  id?: string;
  agent_id: string;
  agent_name: string;
  department_id: string | null;
  project_id: string | null;
  message: string;
  level: 'success' | 'info' | 'warning' | 'error';
  created_at: string;
}

export interface KPIValue {
  key: string;
  value: number;
  label: string;
  unit: string;
}

export interface Instruction {
  id: string;
  target_type: 'department' | 'project';
  target_id: string;
  content: string;
  status: 'pending' | 'acknowledged' | 'completed';
  created_at: string;
}

export interface AuditReport {
  id: string;
  project_id: string;
  report_type: 'approval_needed' | 'info' | 'warning';
  title: string;
  content: string;
  status: 'pending' | 'approved' | 'rejected';
  priority: 'high' | 'medium' | 'low';
  created_at: string;
}

export type CharacterType = 'president' | 'general' | 'planning' | 'audit' | 'apo' | 'design' | 'worker';
