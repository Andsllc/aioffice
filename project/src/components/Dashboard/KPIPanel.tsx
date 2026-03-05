import { useCompanyStore } from '../../stores/companyStore';

export default function KPIPanel() {
  const kpi = useCompanyStore((s) => s.kpiSummary);

  const items = [
    { key: 'monthly_revenue', emoji: '💰', format: (v: number) => `¥${v.toLocaleString()}` },
    { key: 'active_projects', emoji: '📊' },
    { key: 'appointments_today', emoji: '📞' },
    { key: 'emails_sent', emoji: '📧' },
    { key: 'open_rate', emoji: '📬' },
    { key: 'calls_made', emoji: '☎️' },
    { key: 'monthly_apo', emoji: '🎯' },
    { key: 'pending_approvals', emoji: '⚠️' },
  ];

  return (
    <div className="mc-panel-dark">
      <div className="text-[14px] mc-text text-[#00d4ff] mb-3">会社KPI</div>
      <div className="grid grid-cols-2 gap-2">
        {items.map(({ key, emoji, format }) => {
          const item = kpi[key];
          if (!item) return null;
          return (
            <div key={key} className="mc-slot p-2 flex-col gap-1" style={{ width: '100%', height: 'auto' }}>
              <div className="text-[18px]">{emoji}</div>
              <div className="text-[13px] text-white/80">
                {format ? format(item.value) : `${item.value}${item.unit}`}
              </div>
              <div className="text-[10px] text-white/40">{item.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
