import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import type { Project, AgentStatus } from '../../types';
import CharacterSprite from '../Character/CharacterSprite';

interface Props {
  project: Project;
  agents: AgentStatus[];
}

const ROUTES: Record<string, string> = {
  'apo-command': '/project/apo-command',
  tiktok: '/project/tiktok',
  note: '/project/note',
};

export default function ProjectRoom({ project, agents }: Props) {
  const navigate = useNavigate();

  const statusColor = project.status === 'active' ? '#00ff88' : project.status === 'planning' ? '#ffd700' : '#888';

  return (
    <motion.button
      onClick={() => navigate(ROUTES[project.id] || '/')}
      className="relative cursor-pointer overflow-hidden floor-cobblestone flex flex-col"
      style={{ border: '3px solid #555', minHeight: '120px' }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="torch-light" style={{ top: '-20px', right: '-20px' }} />

      <div className="relative z-10 flex flex-col h-full p-2">
        <div className="flex items-start justify-between gap-1">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-[18px] shrink-0">{project.emoji}</span>
            <div className="text-left min-w-0">
              <div className="text-[11px] mc-text truncate" style={{ color: project.color }}>{project.name}</div>
              <div className="text-[9px] text-white/50 truncate">{project.label}</div>
            </div>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: statusColor }} />
            <span className="text-[9px]" style={{ color: statusColor }}>
              {project.status === 'active' ? 'ACTIVE' : project.status === 'planning' ? 'PLAN' : 'PAUSED'}
            </span>
          </div>
        </div>

        <div className="flex-1 flex items-end justify-center gap-2 pb-1">
          {agents.slice(0, 4).map((agent) => (
            <motion.div
              key={agent.agent_id}
              animate={agent.status === 'working' ? { y: [0, -2, 0] } : undefined}
              transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
            >
              <CharacterSprite type={agent.character_type} size={0.6} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.button>
  );
}
