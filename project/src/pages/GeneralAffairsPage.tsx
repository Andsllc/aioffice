import { useCompanyStore } from '../stores/companyStore';
import BackButton from '../components/Layout/BackButton';
import CharacterSprite from '../components/Character/CharacterSprite';
import DiscordPanel from '../components/Dashboard/DiscordPanel';

export default function GeneralAffairsPage() {
  const kpi = useCompanyStore((s) => s.kpiSummary);

  const monthlyRevenue = kpi.monthly_revenue?.value || 0;
  const stripeRevenue = kpi.stripe_revenue?.value || 0;
  const noteRevenue = kpi.note_revenue?.value || 0;

  const monthlyData = [120000, 250000, 180000, 320000, 450000];
  const maxVal = Math.max(...monthlyData);

  const tools = [
    { name: 'Supabase', cost: '$0', date: '2026-02-28' },
    { name: 'n8n', cost: '$20', date: '2026-02-28' },
    { name: 'Stripe', cost: '従量課金', date: '毎日' },
    { name: 'Vercel', cost: '$0', date: '2026-02-28' },
  ];

  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin bg-night-sky">
      <div className="relative z-10 p-4 space-y-4">
        <div className="flex items-center gap-3">
          <BackButton />
          <span className="text-[16px] mc-text text-[#00ff88]">📊 総務部</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-4">
            <div className="mc-panel-dark">
              <div className="text-[14px] mc-text text-[#00ff88] mb-3">💰 売上サマリー</div>
              <div className="mc-slot p-3 mb-3" style={{ width: '100%', height: 'auto' }}>
                <div className="text-center">
                  <div className="text-[12px] text-white/50">今月総売上</div>
                  <div className="text-[20px] text-[#ffd700] mc-text mt-1">¥{monthlyRevenue.toLocaleString()}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="mc-slot p-2 flex-col" style={{ width: '100%', height: 'auto' }}>
                  <div className="text-[12px] text-white/50">Stripe</div>
                  <div className="text-[14px] text-[#00ff88]">¥{stripeRevenue.toLocaleString()}</div>
                </div>
                <div className="mc-slot p-2 flex-col" style={{ width: '100%', height: 'auto' }}>
                  <div className="text-[12px] text-white/50">Note</div>
                  <div className="text-[14px] text-[#00ff88]">¥{noteRevenue.toLocaleString()}</div>
                </div>
              </div>

              <div>
                <div className="text-[13px] text-white/50 mb-2">月次推移</div>
                <div className="flex items-end gap-2 h-24">
                  {monthlyData.map((val, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full"
                        style={{
                          height: `${(val / maxVal) * 80}px`,
                          background: 'linear-gradient(180deg, #00ff88, #006633)',
                          border: '1px solid #00aa55',
                        }}
                      />
                      <span className="text-[10px] text-white/40">{i + 1}月</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mc-panel-dark">
              <div className="text-[14px] mc-text text-white/70 mb-3">🔧 ツール管理</div>
              <div className="space-y-1">
                <div className="flex text-[12px] text-white/40 pb-1" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <span className="flex-1">サービス</span>
                  <span className="w-20 text-right">料金</span>
                  <span className="w-24 text-right">更新日</span>
                </div>
                {tools.map((tool) => (
                  <div key={tool.name} className="flex text-[12px] py-1" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <span className="flex-1 text-white/80">{tool.name}</span>
                    <span className="w-20 text-right text-white/60">{tool.cost}</span>
                    <span className="w-24 text-right text-white/40">{tool.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="mc-panel-dark flex flex-col items-center py-6">
              <CharacterSprite type="general" size={2} />
              <div className="text-[13px] text-[#00ff88] mt-2 mc-text">総務エージェント</div>
              <div className="text-[12px] text-white/40 mt-1">売上・ツール管理</div>
            </div>
            <DiscordPanel channelName="#general-affairs" />
          </div>
        </div>

        <div className="block-wood h-4 opacity-40" />
      </div>
    </div>
  );
}
