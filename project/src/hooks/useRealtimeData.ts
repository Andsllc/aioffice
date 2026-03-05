import { useEffect } from 'react';
import { supabase, isSupabaseEnabled } from '../lib/supabase';
import { useCompanyStore } from '../stores/companyStore';

export function useRealtimeData() {
  const store = useCompanyStore();

  useEffect(() => {
    store.loadMockData();

    if (!isSupabaseEnabled || !supabase) return;

    store.setConnectionStatus('connecting');

    const agentChannel = supabase
      .channel('agent-updates')
      .on('postgres_changes',
        { event: '*', schema: 'public', table: 'agent_status' },
        (payload) => {
          if (payload.new) store.updateAgent(payload.new as never);
        }
      )
      .subscribe(() => store.setConnectionStatus('connected'));

    const logChannel = supabase
      .channel('log-updates')
      .on('postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'activity_log' },
        (payload) => {
          if (payload.new) store.addActivityLog(payload.new as never);
        }
      )
      .subscribe();

    const kpiChannel = supabase
      .channel('kpi-updates')
      .on('postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'kpi_summary' },
        (payload) => {
          if (payload.new) store.updateKPI(payload.new as never);
        }
      )
      .subscribe();

    const instructionChannel = supabase
      .channel('instruction-updates')
      .on('postgres_changes',
        { event: '*', schema: 'public', table: 'instructions' },
        (payload) => {
          store.updateInstructions({ eventType: payload.eventType, new: payload.new as never });
        }
      )
      .subscribe();

    const auditChannel = supabase
      .channel('audit-updates')
      .on('postgres_changes',
        { event: '*', schema: 'public', table: 'audit_reports' },
        (payload) => {
          store.updateAuditReports({ eventType: payload.eventType, new: payload.new as never });
        }
      )
      .subscribe();

    return () => {
      agentChannel.unsubscribe();
      logChannel.unsubscribe();
      kpiChannel.unsubscribe();
      instructionChannel.unsubscribe();
      auditChannel.unsubscribe();
    };
  }, []);
}
