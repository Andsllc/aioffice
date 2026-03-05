import { create } from 'zustand';
import type { Department, Project, AgentStatus, ActivityLog, KPIValue, Instruction, AuditReport } from '../types';
import { MOCK_DEPARTMENTS, MOCK_PROJECTS, MOCK_AGENTS, MOCK_ACTIVITY_LOG, MOCK_KPI, MOCK_AUDIT_REPORTS } from '../data/mockData';

interface CompanyStore {
  departments: Department[];
  projects: Project[];
  agentStatus: AgentStatus[];
  activityLog: ActivityLog[];
  kpiSummary: Record<string, KPIValue>;
  instructions: Instruction[];
  auditReports: AuditReport[];
  selectedAgentId: string | null;
  connectionStatus: 'connected' | 'disconnected' | 'connecting';

  loadMockData: () => void;
  setSelectedAgent: (id: string | null) => void;
  setConnectionStatus: (s: 'connected' | 'disconnected' | 'connecting') => void;
  updateAgent: (agent: AgentStatus) => void;
  addActivityLog: (log: ActivityLog) => void;
  updateKPI: (kpi: KPIValue) => void;
  updateInstructions: (payload: { eventType: string; new: Instruction }) => void;
  updateAuditReports: (payload: { eventType: string; new: AuditReport }) => void;
  addInstruction: (instruction: Instruction) => void;
  approveReport: (id: string) => void;
  rejectReport: (id: string) => void;
}

export const useCompanyStore = create<CompanyStore>((set) => ({
  departments: [],
  projects: [],
  agentStatus: [],
  activityLog: [],
  kpiSummary: {},
  instructions: [],
  auditReports: [],
  selectedAgentId: null,
  connectionStatus: 'disconnected',

  loadMockData: () => set({
    departments: MOCK_DEPARTMENTS,
    projects: MOCK_PROJECTS,
    agentStatus: MOCK_AGENTS,
    activityLog: MOCK_ACTIVITY_LOG,
    kpiSummary: MOCK_KPI,
    auditReports: MOCK_AUDIT_REPORTS,
    connectionStatus: 'connected',
  }),

  setSelectedAgent: (id) => set({ selectedAgentId: id }),
  setConnectionStatus: (connectionStatus) => set({ connectionStatus }),

  updateAgent: (agent) => set((state) => ({
    agentStatus: state.agentStatus.map(a =>
      a.agent_id === agent.agent_id ? agent : a
    ),
  })),

  addActivityLog: (log) => set((state) => ({
    activityLog: [log, ...state.activityLog].slice(0, 100),
  })),

  updateKPI: (kpi) => set((state) => ({
    kpiSummary: { ...state.kpiSummary, [kpi.key]: kpi },
  })),

  updateInstructions: (payload) => set((state) => ({
    instructions: payload.eventType === 'INSERT'
      ? [payload.new, ...state.instructions]
      : state.instructions.map(i => i.id === payload.new.id ? payload.new : i),
  })),

  updateAuditReports: (payload) => set((state) => ({
    auditReports: payload.eventType === 'INSERT'
      ? [payload.new, ...state.auditReports]
      : state.auditReports.map(r => r.id === payload.new.id ? payload.new : r),
  })),

  addInstruction: (instruction) => set((state) => ({
    instructions: [instruction, ...state.instructions],
  })),

  approveReport: (id) => set((state) => ({
    auditReports: state.auditReports.map(r =>
      r.id === id ? { ...r, status: 'approved' as const } : r
    ),
  })),

  rejectReport: (id) => set((state) => ({
    auditReports: state.auditReports.map(r =>
      r.id === id ? { ...r, status: 'rejected' as const } : r
    ),
  })),
}));
