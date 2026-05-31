import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { MessageSquare, Zap, FileText, Brain } from 'lucide-react';
import { AnimatedGradientText } from '@/components/ui/animated-gradient-text';
import { NumberTicker } from '@/components/ui/number-ticker';
import { TypingAnimation } from '@/components/ui/typing-animation';
import { ShimmerButton } from '@/components/ui/shimmer-button';
import { BlurFade } from '@/components/ui/blur-fade';
import AnimojiAvatar from '@/components/AnimojiAvatar';

const TITLES = [
  "Professional Napper (15+ Years XP)",
  "Certified Overthinker at 3 AM",
  "Ammi's Biggest Disappointment",
  "Chief Excuse Generation Officer",
  "PhD in Doing Absolutely Nothing",
  "Serial Chai Consumer",
  "Emotional Damage Collector",
  "Senior Procrastinator (Self-Promoted)",
  "Rishta Avoidance Specialist",
  "Full-Time Worrier, Part-Time Human",
];

export default function HeroSection({ onStartChat, onRoastMe, onBiodata }) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [showCurtain, setShowCurtain] = useState(true);
  const [imgLoaded, setImgLoaded] = useState(false);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const springContentY = useSpring(contentY, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const t = setTimeout(() => setShowCurtain(false), 1600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setTitleIndex(prev => (prev + 1) % TITLES.length), 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {showCurtain && (
        <div className="fixed inset-0 z-[100] pointer-events-none flex">
          <motion.div initial={{ x: 0 }} animate={{ x: '-100%' }} transition={{ duration: 1, delay: 0.3, ease: [0.76, 0, 0.24, 1] }} className="w-1/2 h-full bg-[#040810]" />
          <motion.div initial={{ x: 0 }} animate={{ x: '100%' }} transition={{ duration: 1, delay: 0.3, ease: [0.76, 0, 0.24, 1] }} className="w-1/2 h-full bg-[#040810]" />
          <motion.div
            initial={{ opacity: 0, scaleY: 0 }} animate={{ opacity: [0, 1, 1, 0], scaleY: [0, 1, 1, 0] }}
            transition={{ duration: 1.4, times: [0, 0.2, 0.7, 1] }}
            className="absolute left-1/2 top-0 w-px h-full -translate-x-1/2"
            style={{ background: 'linear-gradient(to bottom, transparent, #06b6d4, transparent)' }}
          />
        </div>
      )}

      <section ref={sectionRef} id="hero" className="relative min-h-screen overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

        <motion.div style={{ y: springContentY, opacity }}
          className="relative z-10 mx-auto max-w-6xl px-6 pt-32 pb-20 min-h-screen flex flex-col lg:flex-row lg:items-center lg:gap-16 justify-center">

          {/* Left — text */}
          <div className="flex-1">
            <BlurFade delay={1.6} duration={0.5}>
              <div className="flex justify-start mb-8">
                <AnimatedGradientText className="text-xs tracking-widest uppercase !mx-0">
                  <span className="mr-2 w-1.5 h-1.5 rounded-full bg-green-400 inline-block animate-pulse shadow-[0_0_6px_hsl(152_70%_52%/0.9)]" />
                  99% OVERTHINKING ACCURACY DETECTED
                </AnimatedGradientText>
              </div>
            </BlurFade>

            <div className="flex items-center justify-between lg:block gap-4 mb-4">
              <motion.h1
                initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 1.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-0 lg:mb-4 flex-1"
              >
                <span className="text-white drop-shadow-[0_0_40px_hsl(0_0%_100%/0.15)]">Shahid</span>
                <span className="block text-transparent bg-clip-text animate-gradient-shift"
                  style={{ backgroundImage: 'linear-gradient(135deg,hsl(186 100% 60%),hsl(210 90% 68%),hsl(265 80% 72%),hsl(186 100% 60%))', backgroundSize: '300% 300%', filter: 'drop-shadow(0 0 28px hsl(186 100%50%/0.5))' }}>
                  GPT
                </span>
              </motion.h1>

              {/* Mobile Animoji - displayed beside title on mobile/tablet, hidden on desktop */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{ delay: 2.0, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="lg:hidden flex-shrink-0 flex items-center justify-center mr-2 sm:mr-6"
              >
                <AnimojiAvatar size="sm" />
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}
              className="h-8 mb-6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse flex-shrink-0 shadow-[0_0_6px_hsl(186_100%_50%/0.9)]" />
              <TypingAnimation key={titleIndex} text={TITLES[titleIndex]} duration={40}
                className="text-lg md:text-xl font-mono text-cyan-300/90 tracking-wide text-glow-cyan" />
            </motion.div>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.5, duration: 0.7 }}
              className="text-base md:text-lg text-slate-400 leading-relaxed max-w-xl mb-10">
              An elite connoisseur of doing absolutely nothing, overthinking everyday interactions, and brewing the most biochemically perfect cups of chai known to humanity.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.8, duration: 0.6 }}
              className="flex flex-wrap items-center gap-4 mb-16">
              <ShimmerButton onClick={onStartChat} shimmerColor="rgba(6,182,212,0.45)" shimmerDuration="3s" borderRadius="10px"
                background="rgba(6,182,212,0.12)"
                className="px-7 py-3.5 text-sm font-semibold border border-cyan-500/25 text-cyan-300 hover:text-white transition-colors shadow-[0_0_20px_hsl(186_100%_50%/0.1)]">
                <MessageSquare className="mr-2 h-4 w-4 inline" /> Start Chat
              </ShimmerButton>
              {[
                { label: 'Roast Me', icon: Zap, action: onRoastMe, color: 'text-amber-400', glow: 'hover:shadow-[0_0_20px_hsl(40_95%_58%/0.25)]', border: 'hover:border-amber-500/30' },
                { label: 'Biodata', icon: FileText, action: onBiodata, color: 'text-violet-400', glow: 'hover:shadow-[0_0_20px_hsl(265_80%_65%/0.25)]', border: 'hover:border-violet-500/30' },
                { label: 'Advise Me', icon: Brain, action: onStartChat, color: 'text-emerald-400', glow: 'hover:shadow-[0_0_20px_hsl(152_70%_52%/0.25)]', border: 'hover:border-emerald-500/30' },
              ].map((btn, i) => (
                <motion.button key={btn.label} onClick={btn.action}
                  initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3 + i * 0.1 }}
                  whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}
                  className={`flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-sm text-sm text-slate-400 hover:text-white transition-all duration-300 ${btn.glow} ${btn.border}`}>
                  <btn.icon className={`w-4 h-4 ${btn.color}`} /> {btn.label}
                </motion.button>
              ))}
            </motion.div>

            {/* Stats — real life stats */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.3 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl">
              {[
                { value: 16, suffix: 'h', label: 'Sleep / Day', color: 'text-violet-400' },
                { value: 12, suffix: 'x', label: 'Chais / Day', color: 'text-amber-400' },
                { value: 99, suffix: '%', label: 'Overthinking', color: 'text-emerald-400' },
                { value: 0, suffix: '', label: 'Productive Minutes', color: 'text-red-400' },
              ].map((stat, i) => (
                <motion.div key={stat.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 3.4 + i * 0.1 }} className="text-left group">
                  <div className="flex items-baseline gap-0.5">
                    <NumberTicker value={stat.value} className="text-3xl font-bold text-white tracking-tight" />
                    <span className={`text-xl font-bold ${stat.color}`}>{stat.suffix}</span>
                  </div>
                  <div className={`h-px mt-1.5 mb-1 opacity-50 group-hover:opacity-100 transition-all duration-500 w-8 group-hover:w-full ${stat.color}`} style={{ background: 'currentColor' }} />
                  <p className="text-[11px] text-slate-500 tracking-widest uppercase">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right — Animoji */}
          <motion.div initial={{ opacity: 0, x: 60, filter: 'blur(12px)' }} animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            transition={{ delay: 2.0, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex flex-col items-center gap-0 flex-shrink-0 mt-16 lg:mt-0">
            <AnimojiAvatar />
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
          <span className="text-[10px] font-mono text-cyan-500/40 uppercase tracking-[0.25em]">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-5 h-9 rounded-full border border-cyan-500/20 flex justify-center pt-1.5 shadow-[0_0_12px_hsl(186_100%_50%/0.12)]">
            <div className="w-1 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_hsl(186_100%_50%/0.9)]" />
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
