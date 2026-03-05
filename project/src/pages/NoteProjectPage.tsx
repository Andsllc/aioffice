import { useCompanyStore } from '../stores/companyStore';
import BackButton from '../components/Layout/BackButton';
import CharacterSprite from '../components/Character/CharacterSprite';
import DiscordPanel from '../components/Dashboard/DiscordPanel';

export default function NoteProjectPage() {
  const agentStatus = useCompanyStore((s) => s.agentStatus);
  const noteAgents = agentStatus.filter(a => a.project_id === 'note');

  const articles = [
    { title: 'AIで副業を始める方法', status: '企画中', views: 0 },
    { title: 'ChatGPT活用術10選', status: '下書き', views: 0 },
    { title: 'ノーコードで稼ぐ', status: '構想段階', views: 0 },
  ];

  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin bg-night-sky">
      <div className="relative z-10 p-4 space-y-4">
        <div className="flex items-center gap-3">
          <BackButton />
          <span className="text-[16px] mc-text text-[#00ff88]">📝 Note企画</span>
        </div>

        <div className="mc-panel-dark inline-flex items-center gap-2 py-2 px-3">
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <span className="text-[13px] text-yellow-400">PLANNING</span>
          <span className="text-[12px] text-white/40">企画フェーズ</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-4">
            <div className="mc-panel-dark">
              <div className="text-[14px] mc-text text-[#00ff88] mb-3">📝 記事リスト</div>
              <div className="space-y-2">
                {articles.map((article, i) => (
                  <div key={i} className="mc-slot p-3 flex items-center justify-between" style={{ width: '100%', height: 'auto' }}>
                    <div>
                      <div className="text-[13px] text-white">{article.title}</div>
                      <div className="text-[10px] text-white/30 mt-1">PV: {article.views}</div>
                    </div>
                    <span className="text-[12px] text-yellow-400">{article.status}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mc-panel-dark">
              <div className="text-[14px] mc-text text-white/70 mb-3">💰 収益目標</div>
              <div className="grid grid-cols-2 gap-2">
                <div className="mc-slot p-2 flex-col" style={{ width: '100%', height: 'auto' }}>
                  <div className="text-[12px] text-white/50">今月目標</div>
                  <div className="text-[14px] text-[#ffd700]">¥50,000</div>
                </div>
                <div className="mc-slot p-2 flex-col" style={{ width: '100%', height: 'auto' }}>
                  <div className="text-[12px] text-white/50">達成率</div>
                  <div className="text-[14px] text-white/60">0%</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="mc-panel-dark">
              <div className="text-[13px] text-white/50 mb-3">チームメンバー</div>
              <div className="space-y-3">
                {noteAgents.map((a) => (
                  <div key={a.agent_id} className="flex items-center gap-2">
                    <CharacterSprite type={a.character_type} size={0.7} />
                    <div>
                      <div className="text-[12px] text-white/80">{a.agent_name}</div>
                      <div className="text-[10px] text-white/40">{a.current_task}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <DiscordPanel channelName="#note" />
          </div>
        </div>
      </div>
    </div>
  );
}
