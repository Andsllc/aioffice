import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  text: string;
  visible: boolean;
}

export default function SpeechBubble({ text, visible }: Props) {
  return (
    <AnimatePresence>
      {visible && text && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4 }}
          transition={{ duration: 0.15 }}
          className="absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-full z-30"
        >
          <div
            className="px-2 py-1 text-[12px] text-white max-w-[160px] truncate"
            style={{
              backgroundColor: 'rgba(0,0,0,0.85)',
              border: '2px solid #555',
            }}
          >
            {text}
          </div>
          <div
            className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0"
            style={{
              borderLeft: '4px solid transparent',
              borderRight: '4px solid transparent',
              borderTop: '4px solid #555',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
