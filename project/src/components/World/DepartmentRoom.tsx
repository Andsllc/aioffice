import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import type { Department, AgentStatus } from '../../types';
import CharacterSprite from '../Character/CharacterSprite';
import RoomSign from './RoomSign';

interface Props {
  department: Department;
  agents: AgentStatus[];
}

const FLOOR_CLASSES: Record<string, string> = {
  gold: 'floor-gold',
  wood: 'block-wood',
  stone: 'block-stone',
  brick: 'block-brick',
  grass: 'block-grass',
};

const ROUTES: Record<string, string> = {
  president: '/dept/president',
  general: '/dept/general-affairs',
  planning: '/dept/planning',
  audit: '/dept/audit',
};

export default function DepartmentRoom({ department, agents }: Props) {
  const navigate = useNavigate();

  return (
    <motion.button
      onClick={() => navigate(ROUTES[department.id] || '/')}
      className="relative cursor-pointer overflow-hidden flex flex-col"
      style={{ border: '3px solid #555', minHeight: '160px' }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className={`absolute inset-0 ${FLOOR_CLASSES[department.floorType]}`} />

      <div className="torch-light" style={{ top: '-20px', left: '-20px' }} />
      <div className="torch-light" style={{ bottom: '-20px', right: '-20px' }} />

      <div className="relative z-10 flex flex-col h-full p-2">
        <div className="flex items-start justify-between gap-1">
          <RoomSign emoji={department.emoji} name={department.name} color={department.color} />
          {agents.some(a => a.status === 'working') && (
            <div className="flex items-center gap-1 shrink-0">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-[10px] text-green-400">LIVE</span>
            </div>
          )}
        </div>

        <div className="flex-1 flex items-end justify-center gap-3 pb-5">
          {agents.slice(0, 3).map((agent) => (
            <motion.div
              key={agent.agent_id}
              animate={agent.status === 'working' ? { y: [0, -3, 0] } : undefined}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <CharacterSprite type={agent.character_type} size={0.8} />
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <span className="text-[10px] text-white/60 leading-none">{department.label}</span>
        </div>
      </div>
    </motion.button>
  );
}
