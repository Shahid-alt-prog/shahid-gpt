import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const EXPRESSIONS = [
  { eyes: 'normal',  mouth: 'smile',   label: '😎 Confident' },
  { eyes: 'happy',   mouth: 'big',     label: '🥳 Overjoyed' },
  { eyes: 'squint',  mouth: 'smirk',   label: '🤔 Overthinking' },
  { eyes: 'dollar',  mouth: 'smile',   label: '🤑 Daydreaming of wealth' },
  { eyes: 'dead',    mouth: 'flat',    label: '🥱 Sleep Deprived' },
  { eyes: 'star',    mouth: 'big',     label: '🤩 Blown Away' },
];

function EyeShape({ type, cx, cy }) {
  switch (type) {
    case 'happy':
      return (
        <path
          d={`M ${cx - 14} ${cy} Q ${cx} ${cy - 18} ${cx + 14} ${cy}`}
          stroke="hsl(186 100% 60%)"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
      );
    case 'squint':
      return (
        <>
          <ellipse cx={cx} cy={cy} rx={14} ry={7} fill="hsl(186 100% 55%)" />
          <line x1={cx - 14} y1={cy - 7} x2={cx + 14} y2={cy - 7} stroke="hsl(226 30% 8%)" strokeWidth="4" />
        </>
      );
    case 'dollar':
      return (
        <>
          <ellipse cx={cx} cy={cy} rx={14} ry={14} fill="hsl(40 95% 58%)" />
          <text x={cx} y={cy + 5} textAnchor="middle" fontSize="14" fontWeight="bold" fill="hsl(226 30% 8%)">$</text>
        </>
      );
    case 'dead':
      return (
        <>
          <line x1={cx - 12} y1={cy - 10} x2={cx + 12} y2={cy + 10} stroke="hsl(0 72% 60%)" strokeWidth="4" strokeLinecap="round" />
          <line x1={cx + 12} y1={cy - 10} x2={cx - 12} y2={cy + 10} stroke="hsl(0 72% 60%)" strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case 'star':
      return (
        <text x={cx} y={cy + 8} textAnchor="middle" fontSize="22">⭐</text>
      );
    default:
      return (
        <>
          <ellipse cx={cx} cy={cy} rx={14} ry={14} fill="hsl(226 30% 8%)" stroke="hsl(186 100% 55%)" strokeWidth="2" />
          <ellipse cx={cx} cy={cy} rx={7} ry={7} fill="hsl(186 100% 60%)" />
          <ellipse cx={cx - 3} cy={cy - 3} rx={3} ry={3} fill="white" opacity={0.6} />
        </>
      );
  }
}

function MouthShape({ type }) {
  switch (type) {
    case 'big':
      return <path d="M 86 162 Q 120 195 154 162" stroke="hsl(186 100% 60%)" strokeWidth="5" strokeLinecap="round" fill="none" />;
    case 'smirk':
      return <path d="M 96 168 Q 130 180 148 162" stroke="hsl(186 100% 60%)" strokeWidth="5" strokeLinecap="round" fill="none" />;
    case 'flat':
      return <line x1="90" y1="168" x2="150" y2="168" stroke="hsl(0 72% 60%)" strokeWidth="5" strokeLinecap="round" />;
    default:
      return <path d="M 90 162 Q 120 185 150 162" stroke="hsl(186 100% 60%)" strokeWidth="5" strokeLinecap="round" fill="none" />;
  }
}

export default function AnimojiAvatar({ size = "lg" }) {
  const [exprIdx, setExprIdx]   = useState(0);
  const [blinking, setBlinking] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const expr = EXPRESSIONS[exprIdx];
  const isSm = size === "sm";

  // Auto cycle expressions
  useEffect(() => {
    const id = setInterval(() => {
      setExprIdx(i => (i + 1) % EXPRESSIONS.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  // Random blink
  useEffect(() => {
    let blinkTimeoutId;
    let resetTimeoutId;
    let isMounted = true;

    const scheduleBlink = () => {
      const delay = 2000 + Math.random() * 4000;
      blinkTimeoutId = setTimeout(() => {
        if (!isMounted) return;
        setBlinking(true);
        resetTimeoutId = setTimeout(() => {
          if (!isMounted) return;
          setBlinking(false);
          scheduleBlink();
        }, 180);
      }, delay);
    };

    scheduleBlink();

    return () => {
      isMounted = false;
      clearTimeout(blinkTimeoutId);
      clearTimeout(resetTimeoutId);
    };
  }, []);

  return (
    <div
      className={`relative flex flex-col items-center cursor-default select-none ${isSm ? 'gap-2' : 'gap-5'}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Outer glow ring */}
      <div className="relative">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          className={`absolute rounded-full border border-dashed border-cyan-500/25 ${isSm ? 'inset-[-7px]' : 'inset-[-14px]'}`}
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          className={`absolute rounded-full border border-dashed border-violet-500/15 ${isSm ? 'inset-[-13px]' : 'inset-[-26px]'}`}
        />

        {/* Glow blob */}
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/30 to-violet-500/20 blur-2xl"
        />

        {/* Floating container */}
        <motion.div
          animate={isHovered
            ? { y: [-4, 4, -4], rotate: [0, 2, -2, 0] }
            : { y: [0, -10, 0] }
          }
          transition={isHovered
            ? { duration: 0.6, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 3.5, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <svg
            width={isSm ? "110" : "240"} height={isSm ? "110" : "240"}
            viewBox="0 0 240 240"
            className="drop-shadow-[0_0_30px_hsl(186_100%_50%/0.4)]"
          >
            <defs>
              <radialGradient id="headGrad" cx="40%" cy="35%" r="65%">
                <stop offset="0%"   stopColor="hsl(224 28% 13%)" />
                <stop offset="100%" stopColor="hsl(226 30% 7%)" />
              </radialGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>

            {/* Antenna */}
            <motion.line
              x1="120" y1="28" x2="120" y2="55"
              stroke="hsl(186 100% 55%)" strokeWidth="3" strokeLinecap="round"
              animate={{ scaleY: [1, 1.08, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <motion.circle
              cx="120" cy="22" r="8"
              fill="hsl(186 100% 55%)"
              filter="url(#glow)"
              animate={{ scale: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />

            {/* Head */}
            <rect
              x="36" y="54" width="168" height="148"
              rx="40" ry="40"
              fill="url(#headGrad)"
              stroke="hsl(186 100% 50%)"
              strokeWidth="2"
              strokeOpacity="0.3"
            />

            {/* Screen visor */}
            <rect
              x="50" y="80" width="140" height="72"
              rx="20"
              fill="hsl(226 30% 5%)"
              stroke="hsl(186 100% 50%)"
              strokeWidth="1.5"
              strokeOpacity="0.2"
            />

            {/* Eyes */}
            {blinking ? (
              <>
                <line x1="80" y1="116" x2="108" y2="116" stroke="hsl(186 100% 55%)" strokeWidth="5" strokeLinecap="round" />
                <line x1="132" y1="116" x2="160" y2="116" stroke="hsl(186 100% 55%)" strokeWidth="5" strokeLinecap="round" />
              </>
            ) : (
              <>
                <EyeShape type={expr.eyes} cx={94}  cy={116} />
                <EyeShape type={expr.eyes} cx={146} cy={116} />
              </>
            )}

            {/* Mouth */}
            <AnimatePresence mode="wait">
              <motion.g
                key={expr.mouth}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.35 }}
              >
                <MouthShape type={expr.mouth} />
              </motion.g>
            </AnimatePresence>

            {/* Cheek blush dots */}
            <circle cx="64"  cy="148" r="10" fill="hsl(152 70% 52%)" opacity="0.18" />
            <circle cx="176" cy="148" r="10" fill="hsl(152 70% 52%)" opacity="0.18" />

            {/* Side ear nubs */}
            <rect x="24"  y="104" width="14" height="30" rx="7" fill="hsl(224 28% 11%)" stroke="hsl(186 100% 50%)" strokeWidth="1.5" strokeOpacity="0.3" />
            <rect x="202" y="104" width="14" height="30" rx="7" fill="hsl(224 28% 11%)" stroke="hsl(186 100% 50%)" strokeWidth="1.5" strokeOpacity="0.3" />

            {/* Bottom chin panel screws */}
            <circle cx="72"  cy="186" r="3.5" fill="none" stroke="hsl(186 100% 50%)" strokeWidth="1.5" strokeOpacity="0.3" />
            <circle cx="168" cy="186" r="3.5" fill="none" stroke="hsl(186 100% 50%)" strokeWidth="1.5" strokeOpacity="0.3" />

            {/* Bottom code scanner lines */}
            <motion.rect
              x="50" y="80" width="140" height="4"
              rx="2"
              fill="hsl(186 100% 70%)"
              opacity="0.06"
              animate={{ y: [80, 148, 80] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />
          </svg>
        </motion.div>
      </div>

      {/* Expression label */}
      <AnimatePresence mode="wait">
        <motion.div
          key={expr.label}
          initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
          transition={{ duration: 0.35 }}
          className={`flex items-center gap-2 rounded-full border border-white/[0.07]
            bg-white/[0.03] backdrop-blur-md ${isSm ? 'px-2.5 py-0.5' : 'px-4 py-1.5'}`}
        >
          <span className={`${isSm ? 'text-[9px]' : 'text-xs'} font-mono text-cyan-400/80 tracking-wide`}>{expr.label}</span>
        </motion.div>
      </AnimatePresence>

      {/* Mini info card */}
      {!isSm && (
        <div className="w-56 rounded-xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-md p-4
          shadow-[0_8px_32px_hsl(226_30%_3%/0.5)]">
          <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1">Currently</p>
          <p className="text-sm text-slate-300 font-medium font-space">Calculating nap duration</p>
          <div className="mt-3 flex gap-2">
            {['Sleep', 'Chai', 'Daydream'].map(tag => (
              <span key={tag} className="text-[10px] font-mono px-2 py-0.5 rounded-full
                border border-cyan-500/20 text-cyan-400/70 bg-cyan-500/5">
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Online indicator */}
      {!isSm && (
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse
            shadow-[0_0_6px_hsl(152_70%_52%/0.9)]" />
          <span className="text-[11px] font-mono text-emerald-400/70">online · chaos mode active</span>
        </div>
      )}
    </div>
  );
}
