import { motion } from 'framer-motion';
import { useCompanyStore } from '../stores/companyStore';
import BackButton from '../components/Layout/BackButton';
import CharacterSprite from '../components/Character/CharacterSprite';
import DiscordPanel from '../components/Dashboard/DiscordPanel';

export default function AuditPage() {
  const { projects, auditReports } = useCompanyStore();
  const pendingIssues = auditReports.filter(r => r.status === 'pending');

  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin bg-night-sky">
      <div className="relative z-10 p-4 space-y-4">
        <div className="flex items-center gap-3">
          <BackButton />
          <span className="text-[16px] mc-text text-[#ef4444]">🛡️ 監査部</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-4">
            <div className="mc-panel-dark">
              <div className="text-[14px] mc-text text-[#ef4444] mb-3">🛡️ プロジェクト監査状況</div>
              <div className="space-y-2">
                {projects.map((project) => (
                  <div key={project.id} className="mc-slot p-3 flex-col items-start" style={{ width: '100%', height: 'auto' }}>
                    <div className="flex items-center justify-between w-full mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[16px]">{project.emoji}</span>
                        <span className="text-[13px] text-white">{project.name}</span>
                      </div>
                      <span className="text-[13px]">{project.status === 'active' ? '✅' : '⏸️'}</span>
                    </div>
                    <div className="flex items-center gap-3 w-full text-[12px] text-white/50">
                      <span>進行率</span>
                      <div className="flex-1 mc-progress-bar">
                        <div className="mc-progress-fill" style={{ width: project.status === 'active' ? '78%' : '30%' }} />
                      </div>
                      <span>最終チェック: 3時間前</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mc-panel-dark">
              <div className="text-[14px] mc-text text-[#ffd700] mb-3">⚠️ 要対応事項</div>
              {pendingIssues.length === 0 ? (
                <div className="text-[13px] text-white/30 text-center py-4">対応事項なし</div>
              ) : (
                <div className="space-y-2">
                  {pendingIssues.map((issue) => (
                    <div key={issue.id} className="mc-slot p-3 flex-col items-start" style={{ width: '100%', height: 'auto' }}>
                      <div className="flex items-start justify-between w-full mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[12px] text-[#00d4ff]">[{issue.project_id}]</span>
                            <span className="text-[13px] text-white">{issue.title}</span>
                          </div>
                          <div className="text-[12px] text-white/50 mt-1">{issue.content}</div>
                        </div>
                        <span className="text-[16px]">🔴</span>
                      </div>
                      <button className="mc-btn mc-btn-gold text-[12px] py-1 px-3">
                        📤 社長室に報告
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="mc-panel-dark flex flex-col items-center py-6">
              <motion.div
                animate={{ x: [-10, 10, -10] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              >
                <CharacterSprite type="audit" size={2} />
              </motion.div>
              <div className="text-[13px] text-[#ef4444] mt-2 mc-text">監査エージェント</div>
              <div className="text-[12px] text-white/40 mt-1">パトロール中...</div>
            </div>
            <DiscordPanel channelName="#audit" />
          </div>
        </div>

        <div className="block-brick h-4 opacity-40" />
      </div>
    </div>
  );
}
