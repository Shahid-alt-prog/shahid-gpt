import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Keyword → meme config mapping
const MEME_TRIGGERS = [
  {
    keywords: ['biryani', 'biriyani'],
    emoji: '🍛',
    text: 'BIRYANI DETECTED',
    sub: 'System fully operational',
    color: 'from-yellow-500 to-orange-500',
    gif: 'https://media.giphy.com/media/3o7btPCcdNniyf0ArS/giphy.gif',
  },
  {
    keywords: ['roast', 'roasting', 'drag', 'destroy'],
    emoji: '🔥',
    text: 'ROAST MODE ACTIVATED',
    sub: 'Emotional damage incoming...',
    color: 'from-red-500 to-orange-600',
    gif: 'https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif',
  },
  {
    keywords: ['single', 'lonely', 'no girlfriend', 'no boyfriend', 'heartbreak', 'breakup'],
    emoji: '💔',
    text: 'SINGLE STATUS: CONFIRMED',
    sub: 'Ammi is worried. Very worried.',
    color: 'from-emerald-600 to-teal-700',
    gif: 'https://media.giphy.com/media/d2lcHJTG5Tscg/giphy.gif',
  },
  {
    keywords: ['salary', 'job', 'paisa', 'money', 'income', 'broke'],
    emoji: '💸',
    text: 'SALARY TRAUMA DETECTED',
    sub: 'Middle class struggles loading...',
    color: 'from-green-500 to-emerald-700',
    gif: 'https://media.giphy.com/media/xT0xeJpnrWC4XWblEk/giphy.gif',
  },
  {
    keywords: ['traffic', 'bengaluru', 'bangalore', 'bbmp', 'road'],
    emoji: '🚦',
    text: 'BENGALURU TRAFFIC RAGE',
    sub: 'Expected arrival: next janma',
    color: 'from-yellow-400 to-red-500',
    gif: 'https://media.giphy.com/media/3oEjI6SIIHBdRxXI40/giphy.gif',
  },
  {
    keywords: ['cricket', 'virat', 'india won', 'india lost', 'match'],
    emoji: '🏏',
    text: 'CRICKET FEVER: CRITICAL',
    sub: 'Dil maang raha hai... victory!',
    color: 'from-blue-500 to-indigo-600',
    gif: 'https://media.giphy.com/media/26BRuo6sLetdllPAQ/giphy.gif',
  },
  {
    keywords: ['wifi', 'internet', 'slow', 'network', 'buffering'],
    emoji: '📡',
    text: 'WIFI DOWN = LIFE DOWN',
    sub: 'Existential crisis initiated',
    color: 'from-cyan-500 to-blue-600',
    gif: 'https://media.giphy.com/media/l0HlBO7eyXzSZkJri/giphy.gif',
  },
  {
    keywords: ['eid', 'ramadan', 'namaaz', 'namaz', 'mosque', 'masjid', 'friday'],
    emoji: '🌙',
    text: 'MASHALLAH MODE',
    sub: 'Blessed and stressed simultaneously',
    color: 'from-emerald-500 to-teal-600',
    gif: 'https://media.giphy.com/media/5GoVLqeAOo6PK/giphy.gif',
  },
  {
    keywords: ['government job', 'upsc', 'kpsc', 'bank po', 'sarkari'],
    emoji: '📋',
    text: 'SARKARI JOB DREAM DETECTED',
    sub: 'Ammi has already told 3 aunties',
    color: 'from-purple-500 to-violet-700',
    gif: 'https://media.giphy.com/media/3o7aD2saalBwwftBIY/giphy.gif',
  },
  {
    keywords: ['startup', 'entrepreneur', 'founder', 'idea'],
    emoji: '🚀',
    text: 'STARTUP DELUSION ACTIVATED',
    sub: 'Valuation: ₹0. Confidence: ₹10 crore.',
    color: 'from-orange-500 to-emerald-600',
    gif: 'https://media.giphy.com/media/xT9IgG50Lg7rusb5PD/giphy.gif',
  },
];

export function detectMeme(text) {
  const lower = text.toLowerCase();
  for (const meme of MEME_TRIGGERS) {
    if (meme.keywords.some(k => lower.includes(k))) return meme;
  }
  return null;
}

export default function MemePopup({ meme, onDismiss }) {
  useEffect(() => {
    if (!meme) return;
    const t = setTimeout(onDismiss, 3500);
    return () => clearTimeout(t);
  }, [meme]);

  return (
    <AnimatePresence>
      {meme && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onDismiss}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/70 backdrop-blur-sm cursor-pointer"
        >
          <motion.div
            initial={{ scale: 0.5, rotate: -6, y: 60 }}
            animate={{ scale: 1, rotate: 0, y: 0 }}
            exit={{ scale: 0.4, rotate: 8, y: -60, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="relative max-w-sm w-full mx-4 rounded-3xl overflow-hidden shadow-2xl"
          >
            {/* Gradient header */}
            <div className={`bg-gradient-to-br ${meme.color} p-6 text-center`}>
              <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.6, repeat: 2 }}
                className="text-6xl mb-3"
              >
                {meme.emoji}
              </motion.div>
              <h2 className="font-orbitron text-xl font-black text-white tracking-wider drop-shadow-lg">
                {meme.text}
              </h2>
              <p className="text-white/80 text-sm mt-1 font-space">{meme.sub}</p>
            </div>

            {/* GIF */}
            <div className="bg-black flex items-center justify-center h-44 overflow-hidden">
              <img
                src={meme.gif}
                alt="reaction"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Tap to dismiss */}
            <div className="bg-black/80 text-center py-2">
              <p className="text-xs font-mono text-white/40">tap anywhere to dismiss</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
