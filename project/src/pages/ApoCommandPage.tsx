import { useState } from 'react';
import { motion } from 'framer-motion';
import { useCompanyStore } from '../stores/companyStore';
import BackButton from '../components/Layout/BackButton';
import CharacterSprite from '../components/Character/CharacterSprite';
import SpeechBubble from '../components/Character/SpeechBubble';
import DiscordPanel from '../components/Dashboard/DiscordPanel';
import type { AgentStatus } from '../types';

function AgentRoomCard({ agent, isSelected, onSelect }: { agent: AgentStatus; isSelected: boolean; onSelect: () => void }) {
  return (
    <motion.button
      onClick={onSelect}
      className="relative cursor-pointer overflow-hidden floor-cobblestone"
      style={{
        border: `3px solid ${isSelected ? '#00d4ff' : '#555'}`,
        minHeight: '140px',
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="torch-light" style={{ top: '-20px', left: '-20px' }} />

      <div className="absolute top-1.5 left-2 z-10">
        <span className="text-[12px] mc-text text-[#00d4ff]">{agent.agent_name}</span>
      </div>

      <div className="absolute top-1.5 right-2 z-10 flex items-center gap-1">
        <div className={`w-2 h-2 rounded-full ${agent.status === 'working' ? 'bg-green-400 animate-pulse' : 'bg-gray-500'}`} />
        <span className={`text-[10px] ${agent.status === 'working' ? 'text-green-400' : 'text-gray-500'}`}>
          {agent.status === 'working' ? 'WORK' : 'IDLE'}
        </span>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="relative">
          <SpeechBubble text={agent.current_task} visible={agent.status === 'working'} />
          <motion.div
            animate={agent.status === 'working' ? { y: [0, -2, 0] } : undefined}
            transition={{ duration: 1.2, repeat: Infinity }}
          >
            <CharacterSprite type={agent.character_type} size={0.9} />
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 z-10">
        <span className="text-[10px] text-white/40">今日: {agent.tasks_today}件</span>
      </div>
    </motion.button>
  );
}

export default function ApoCommandPage() {
  const { agentStatus, activityLog, kpiSummary } = useCompanyStore();
  const apoAgents = agentStatus.filter(a => a.project_id === 'apo-command');
  const apoLogs = activityLog.filter(l => l.project_id === 'apo-command' || apoAgents.some(a => a.agent_id === l.agent_id));
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);

  const kpiItems = [
    { key: 'appointments_today', emoji: '📞' },
    { key: 'emails_sent', emoji: '📧' },
    { key: 'open_rate', emoji: '📬' },
    { key: 'calls_made', emoji: '☎️' },
    { key: 'monthly_apo', emoji: '🎯' },
  ];

  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin bg-night-sky">
      <div className="relative z-10 p-4 space-y-4">
        <div className="flex items-center gap-3">
          <BackButton />
          <span className="text-[16px] mc-text text-[#00d4ff]">📞 APO-COMMAND</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {apoAgents.map((agent) => (
                <AgentRoomCard
                  key={agent.agent_id}
                  agent={agent}
                  isSelected={selectedAgent === agent.agent_id}
                  onSelect={() => setSelectedAgent(selectedAgent === agent.agent_id ? null : agent.agent_id)}
                />
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="mc-panel-dark">
              <div className="text-[14px] mc-text text-[#00d4ff] mb-3">📊 KPI</div>
              <div className="space-y-2">
                {kpiItems.map(({ key, emoji }) => {
                  const item = kpiSummary[key];
                  if (!item) return null;
                  return (
                    <div key={key} className="flex items-center justify-between py-1" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <div className="flex items-center gap-2">
                        <span className="text-[16px]">{emoji}</span>
                        <span className="text-[12px] text-white/60">{item.label}</span>
                      </div>
                      <span className="text-[13px] text-[#00ff88]">{item.value}{item.unit}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <DiscordPanel channelName="#apo-command" />
          </div>
        </div>

        <div className="mc-panel-dark" style={{ padding: '12px' }}>
          <div className="text-[14px] mc-text text-white/70 mb-2">📜 活動ログ</div>
          <div className="max-h-48 overflow-y-auto scrollbar-thin space-y-1">
            {apoLogs.length === 0 ? (
              <div className="text-[13px] text-white/30 text-center py-2">ログなし</div>
            ) : (
              apoLogs.map((log, i) => (
                <div key={i} className="flex items-start gap-2 py-1" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <span className="text-[13px] shrink-0">
                    {log.level === 'success' ? '🟢' : log.level === 'warning' ? '🟡' : log.level === 'error' ? '🔴' : '🔵'}
                  </span>
                  <span className="text-[12px] text-[#00d4ff] shrink-0">{log.agent_name}:</span>
                  <span className="text-[12px] text-white/60">{log.message}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="floor-cobblestone h-4 opacity-40" />
      </div>
    </div>
  );
}
