import { useCompanyStore } from '../stores/companyStore';
import BackButton from '../components/Layout/BackButton';
import CharacterSprite from '../components/Character/CharacterSprite';
import DiscordPanel from '../components/Dashboard/DiscordPanel';

export default function TikTokProjectPage() {
  const agentStatus = useCompanyStore((s) => s.agentStatus);
  const tiktokAgents = agentStatus.filter(a => a.project_id === 'tiktok');

  const schedule = [
    { title: 'AI革命 Vol.1', status: '完成', time: '14:00投稿予定' },
    { title: 'ノーコード入門', status: '編集中', time: '明日投稿' },
    { title: 'フリーランス必見', status: '撮影待ち', time: '未定' },
  ];

  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin bg-night-sky">
      <div className="relative z-10 p-4 space-y-4">
        <div className="flex items-center gap-3">
          <BackButton />
          <span className="text-[16px] mc-text text-[#ff6b6b]">🎵 TikTok企画</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-4">
            <div className="mc-panel-dark">
              <div className="text-[14px] mc-text text-[#ff6b6b] mb-3">🎬 動画スケジュール</div>
              <div className="space-y-2">
                {schedule.map((item, i) => (
                  <div key={i} className="mc-slot p-3 flex items-center justify-between" style={{ width: '100%', height: 'auto' }}>
                    <div>
                      <div className="text-[13px] text-white">{item.title}</div>
                      <div className="text-[10px] text-white/40 mt-1">{item.time}</div>
                    </div>
                    <span className={`text-[12px] ${item.status === '完成' ? 'text-green-400' : item.status === '編集中' ? 'text-yellow-400' : 'text-white/40'}`}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mc-panel-dark">
              <div className="text-[14px] mc-text text-white/70 mb-3">📊 パフォーマンス</div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: '総再生数', value: '12.4K' },
                  { label: 'いいね', value: '890' },
                  { label: 'フォロワー増', value: '+124' },
                ].map((stat) => (
                  <div key={stat.label} className="mc-slot p-2 flex-col" style={{ width: '100%', height: 'auto' }}>
                    <div className="text-[14px] text-[#ff6b6b]">{stat.value}</div>
                    <div className="text-[10px] text-white/40">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="mc-panel-dark">
              <div className="text-[13px] text-white/50 mb-3">チームメンバー</div>
              <div className="space-y-3">
                {tiktokAgents.map((a) => (
                  <div key={a.agent_id} className="flex items-center gap-2">
                    <CharacterSprite type={a.character_type} size={0.7} />
                    <div>
                      <div className="text-[12px] text-white/80">{a.agent_name}</div>
                      <div className="text-[10px] text-white/40 truncate max-w-[120px]">{a.current_task}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <DiscordPanel channelName="#tiktok" />
          </div>
        </div>
      </div>
    </div>
  );
}
