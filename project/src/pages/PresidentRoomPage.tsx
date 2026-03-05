import { useCompanyStore } from '../stores/companyStore';
import BackButton from '../components/Layout/BackButton';
import CharacterSprite from '../components/Character/CharacterSprite';
import DiscordPanel from '../components/Dashboard/DiscordPanel';

export default function PresidentRoomPage() {
  const { auditReports, approveReport, rejectReport, instructions } = useCompanyStore();
  const pendingReports = auditReports.filter(r => r.status === 'pending');

  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin bg-night-sky">
      <div className="relative z-10 p-4 space-y-4">
        <div className="flex items-center gap-3">
          <BackButton />
          <span className="text-[16px] mc-text text-[#ffd700]">👑 社長室</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-4">
            <div className="mc-panel-dark">
              <div className="text-[14px] mc-text text-[#ffd700] mb-3">📋 承認待ち案件</div>
              {pendingReports.length === 0 ? (
                <div className="text-[13px] text-white/30 text-center py-4">承認待ちの案件はありません</div>
              ) : (
                <div className="space-y-2">
                  {pendingReports.map((report) => (
                    <div key={report.id} className="mc-slot p-3 flex-col items-start" style={{ width: '100%', height: 'auto' }}>
                      <div className="flex items-start justify-between w-full mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[12px] text-[#00d4ff]">[{report.project_id}]</span>
                            <span className="text-[13px] text-white">{report.title}</span>
                          </div>
                          <div className="text-[12px] text-white/50 mt-1">{report.content}</div>
                        </div>
                        <span className="text-[16px]">{report.priority === 'high' ? '🔴' : '🟡'}</span>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => approveReport(report.id)} className="mc-btn mc-btn-primary text-[12px] py-1 px-3">
                          承認
                        </button>
                        <button onClick={() => rejectReport(report.id)} className="mc-btn mc-btn-danger text-[12px] py-1 px-3">
                          却下
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mc-panel-dark">
              <div className="text-[14px] mc-text text-white/70 mb-3">📜 最近の決定</div>
              <div className="space-y-1">
                {auditReports.filter(r => r.status !== 'pending').map((r) => (
                  <div key={r.id} className="flex items-center gap-2 py-1" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <span className="text-[13px]">{r.status === 'approved' ? '✅' : '❌'}</span>
                    <span className="text-[12px] text-white/60">{r.title}</span>
                  </div>
                ))}
                {instructions.slice(0, 5).map((inst) => (
                  <div key={inst.id} className="flex items-center gap-2 py-1" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <span className="text-[13px]">📤</span>
                    <span className="text-[12px] text-white/60 truncate">{inst.content}</span>
                  </div>
                ))}
                {auditReports.filter(r => r.status !== 'pending').length === 0 && instructions.length === 0 && (
                  <div className="text-[13px] text-white/30 text-center py-2">まだ決定はありません</div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="mc-panel-dark flex flex-col items-center py-6">
              <CharacterSprite type="president" size={2} />
              <div className="text-[13px] text-[#ffd700] mt-2 mc-text">社長</div>
              <div className="text-[12px] text-white/40 mt-1">意思決定・承認</div>
            </div>
            <DiscordPanel channelName="#president-room" />
          </div>
        </div>

        <div className="floor-gold h-4 opacity-40" />
      </div>
    </div>
  );
}
