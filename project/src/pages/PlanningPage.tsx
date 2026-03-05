import { useState } from 'react';
import { useCompanyStore } from '../stores/companyStore';
import BackButton from '../components/Layout/BackButton';
import CharacterSprite from '../components/Character/CharacterSprite';
import DiscordPanel from '../components/Dashboard/DiscordPanel';

const TRENDS = ['AI革命', 'ChatGPT新機能', 'ノーコード開発', 'フリーランス', '副業ブーム'];

const DISCUSSIONS = [
  { agent: '企画AG-A', text: 'TikTokで「AI革命」がトレンド入りしています。この流れに乗った企画を提案します。' },
  { agent: '企画AG-B', text: '同意します。ターゲットは20-30代のフリーランス層が最適です。' },
  { agent: '企画AG-C', text: 'Note記事との連携で、TikTokから記事への導線を作りましょう。' },
];

export default function PlanningPage() {
  const agentStatus = useCompanyStore((s) => s.agentStatus);
  const planningAgents = agentStatus.filter(a => a.department_id === 'planning');
  const [chatInput, setChatInput] = useState('');

  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin bg-night-sky">
      <div className="relative z-10 p-4 space-y-4">
        <div className="flex items-center gap-3">
          <BackButton />
          <span className="text-[16px] mc-text text-[#00d4ff]">💡 企画部</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-4">
            <div className="mc-panel-dark">
              <div className="text-[14px] mc-text text-[#00d4ff] mb-3">💬 議論中の企画</div>
              <div className="space-y-3 mb-3">
                {DISCUSSIONS.map((d, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CharacterSprite type="planning" size={0.5} className="shrink-0 mt-1" />
                    <div>
                      <div className="text-[12px] text-[#00d4ff]">{d.agent}</div>
                      <div className="mc-slot p-2 mt-1 text-[12px] text-white/70" style={{ width: '100%', height: 'auto' }}>
                        {d.text}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  className="mc-input text-[13px] flex-1"
                  placeholder="壁打ちに参加する..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                />
                <button className="mc-btn mc-btn-primary text-[12px]">💬 送信</button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="mc-panel-dark">
              <div className="text-[14px] mc-text text-[#ff6b6b] mb-3">🔥 Xトレンド</div>
              <div className="space-y-1">
                {TRENDS.map((trend, i) => (
                  <div key={i} className="flex items-center gap-2 py-1.5" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <span className="text-[13px] text-[#ffd700]">#{i + 1}</span>
                    <span className="text-[12px] text-white/70">{trend}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mc-panel-dark">
              <div className="text-[13px] text-white/50 mb-2">企画メンバー</div>
              <div className="flex justify-center gap-4">
                {planningAgents.map((a) => (
                  <div key={a.agent_id} className="flex flex-col items-center gap-1">
                    <CharacterSprite type="planning" size={0.8} />
                    <span className="text-[10px] text-white/50">{a.agent_name}</span>
                    <div className={`w-1.5 h-1.5 rounded-full ${a.status === 'working' ? 'bg-green-400' : 'bg-gray-500'}`} />
                  </div>
                ))}
              </div>
            </div>

            <DiscordPanel channelName="#planning" />
          </div>
        </div>

        <div className="block-stone h-4 opacity-40" />
      </div>
    </div>
  );
}
