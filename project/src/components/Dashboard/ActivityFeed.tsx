import { useCompanyStore } from '../../stores/companyStore';

const LEVEL_COLORS: Record<string, string> = {
  success: '#00ff88',
  info: '#00d4ff',
  warning: '#ffd700',
  error: '#ef4444',
};

const LEVEL_ICONS: Record<string, string> = {
  success: '🟢',
  info: '🔵',
  warning: '🟡',
  error: '🔴',
};

export default function ActivityFeed() {
  const logs = useCompanyStore((s) => s.activityLog);

  return (
    <div className="mc-panel-dark h-full flex flex-col" style={{ padding: '12px' }}>
      <div className="text-[14px] mc-text text-white/80 mb-2">ログフィード</div>
      <div className="flex-1 overflow-y-auto scrollbar-thin space-y-1">
        {logs.map((log, i) => (
          <div key={`${log.agent_id}-${i}`} className="flex items-start gap-2 py-1" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <span className="text-[13px] shrink-0">{LEVEL_ICONS[log.level]}</span>
            <div className="flex-1 min-w-0">
              <span className="text-[12px] mr-2" style={{ color: LEVEL_COLORS[log.level] }}>
                {log.agent_name}:
              </span>
              <span className="text-[12px] text-white/70">{log.message}</span>
            </div>
          </div>
        ))}
        {logs.length === 0 && (
          <div className="text-[13px] text-white/30 text-center py-4">ログなし</div>
        )}
      </div>
    </div>
  );
}
