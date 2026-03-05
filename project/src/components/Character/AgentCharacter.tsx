import { motion } from 'framer-motion';
import type { AgentStatus } from '../../types';
import CharacterSprite from './CharacterSprite';
import SpeechBubble from './SpeechBubble';

interface Props {
  agent: AgentStatus;
  showTask?: boolean;
  size?: number;
}

export default function AgentCharacter({ agent, showTask = true, size = 1 }: Props) {
  const isWorking = agent.status === 'working';

  return (
    <motion.div
      className="relative inline-block"
      animate={isWorking ? { y: [0, -2, 0] } : undefined}
      transition={isWorking ? { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } : undefined}
    >
      {showTask && (
        <SpeechBubble text={agent.current_task} visible={isWorking} />
      )}
      <CharacterSprite type={agent.character_type} size={size} />
      {agent.status === 'working' && (
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
      )}
    </motion.div>
  );
}
