import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import { BorderBeam } from '@/components/ui/border-beam';

export default function FloatingChatButton({ onClick }) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 2 }}
      whileHover={{ scale: 1.12, y: -3 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 left-6 z-40 w-14 h-14 rounded-full flex items-center justify-center
        bg-gradient-to-br from-cyan-500 to-violet-500
        shadow-[0_0_20px_rgba(6,182,212,0.3),0_0_40px_rgba(139,92,246,0.15)]
        hover:shadow-[0_0_30px_rgba(6,182,212,0.5),0_0_60px_rgba(139,92,246,0.25)]
        transition-shadow duration-300 relative overflow-hidden"
    >
      <BorderBeam size={60} duration={4} colorFrom="rgba(6,182,212,0.4)" colorTo="rgba(139,92,246,0.4)" />
      <MessageSquare className="w-6 h-6 text-white relative z-10" />
      <motion.span
        animate={{ scale: [1, 1.8, 1.8], opacity: [0.5, 0, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
        className="absolute inset-0 rounded-full border-2 border-cyan-400/40"
      />
      <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 animate-pulse z-10" />
    </motion.button>
  );
}
