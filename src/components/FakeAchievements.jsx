import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { BedDouble, Coffee, Utensils, Heart, Star, Smile, Phone, ShoppingBag, Clock, Globe, Zap, Moon } from 'lucide-react';
import { BorderBeam } from '@/components/ui/border-beam';
import { BlurFade } from '@/components/ui/blur-fade';

const ACHIEVEMENTS = [
  { icon: BedDouble, title: 'Professional Sleeper',         desc: 'Slept for 16 hours on a Sunday. Called it "recovery". Woke up tired. Reset record next Sunday.',          rarity: 'MYTHIC'    },
  { icon: Utensils,  title: 'Biryani Eliminator',           desc: 'Ate an entire deg of biryani alone. Did not share. Do not regret. Would do again immediately.',           rarity: 'LEGENDARY' },
  { icon: Coffee,    title: 'Chai Dependency Achieved',     desc: 'Consumed 12 chais in one day. Body is now 60% chai. Blood type: Karak Positive.',                         rarity: 'MYTHIC'    },
  { icon: Phone,     title: 'Screen Time Champion',         desc: 'Achieved 11 hours of phone screen time. In one day. While "resting eyes."',                               rarity: 'LEGENDARY' },
  { icon: Smile,     title: 'Master Excuse Architect',      desc: 'Invented 47 unique excuses for missing a single family gathering. 3 were medically creative.',            rarity: 'EPIC'      },
  { icon: Globe,     title: 'Rishta Survivor — 2 Years',    desc: 'Successfully avoided serious rishta conversations for 730 consecutive days. Strategy: "not ready yet."',  rarity: 'LEGENDARY' },
  { icon: Star,      title: 'Overthinking Olympian',        desc: 'Spent 4 hours analyzing a "k." text. Concluded 14 possible meanings. All were wrong.',                    rarity: 'EPIC'      },
  { icon: Clock,     title: 'Procrastinator Supreme',       desc: 'Postponed one task for 3 months. It resolved itself. Called it "strategic patience."',                    rarity: 'LEGENDARY' },
  { icon: Zap,       title: 'WhatsApp Forwarding Expert',   desc: "Forwarded 200 good morning messages without reading a single one. Ammi's group is thriving.",             rarity: 'RARE'      },
  { icon: Heart,     title: 'Emotional Damage Collector',   desc: "Watched romantic movie alone eating chips. Cried at dog scene. Told nobody. Ever.",                       rarity: 'EPIC'      },
  { icon: ShoppingBag, title: 'Shopping List Fantasy',      desc: 'Made a detailed budget spreadsheet. Bought chips and a mango instead. Spreadsheet never reopened.',       rarity: 'COMMON'    },
  { icon: Moon,      title: '4 AM Club (Involuntary)',      desc: 'Has not slept before 2 AM in 3 years. This is not a flex. This is a cry for help.',                       rarity: 'MYTHIC'    },
];

const RARITY = {
  COMMON:    { border: 'border-slate-500/25',  text: 'text-slate-400',  dot: 'bg-slate-400',  glow: 'hsl(215 15% 58%)', from: 'rgba(148,163,184,0.3)', to: 'rgba(148,163,184,0.15)' },
  RARE:      { border: 'border-cyan-500/30',   text: 'text-cyan-400',   dot: 'bg-cyan-400',   glow: 'hsl(186 100% 52%)', from: 'rgba(6,182,212,0.4)',   to: 'rgba(6,182,212,0.2)'   },
  EPIC:      { border: 'border-violet-500/30', text: 'text-violet-400', dot: 'bg-violet-400', glow: 'hsl(265 80% 65%)',  from: 'rgba(139,92,246,0.4)',  to: 'rgba(139,92,246,0.2)'  },
  LEGENDARY: { border: 'border-amber-500/30',  text: 'text-amber-400',  dot: 'bg-amber-400',  glow: 'hsl(40 95% 58%)',   from: 'rgba(245,158,11,0.4)',  to: 'rgba(245,158,11,0.2)'  },
  MYTHIC:    { border: 'border-emerald-500/30',text: 'text-emerald-400',dot: 'bg-emerald-400',glow: 'hsl(152 70% 52%)',  from: 'rgba(16,185,129,0.4)',  to: 'rgba(16,185,129,0.2)'  },
};

function AchievementCard({ achievement, i }) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 25 });
  const z = useSpring(0, { stiffness: 300, damping: 25 });
  const r = RARITY[achievement.rarity];

  return (
    <BlurFade delay={i * 0.05} inView>
      <motion.div ref={cardRef}
        onMouseMove={(e) => { const rect = cardRef.current?.getBoundingClientRect(); if (!rect) return; mouseX.set((e.clientX - rect.left) / rect.width - 0.5); mouseY.set((e.clientY - rect.top) / rect.height - 0.5); z.set(15); }}
        onMouseLeave={() => { mouseX.set(0); mouseY.set(0); z.set(0); }}
        style={{ rotateX, rotateY, z, transformStyle: 'preserve-3d' }}
        className={`robot-panel h-full group cursor-default ${r.border}`}>
        <BorderBeam size={120} duration={10} delay={i * 0.8} colorFrom={r.from} colorTo={r.to} />
        <div className="scan-line" />
        <div style={{ transform: 'translateZ(15px)' }} className="p-5 flex items-start gap-3 relative z-10">
          <motion.div whileHover={{ scale: 1.15, rotate: 10 }} transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            className="p-2.5 rounded-2xl flex-shrink-0"
            style={{ background: `${r.glow}18`, border: `1.5px solid ${r.glow}30` }}>
            <achievement.icon className={`w-5 h-5 ${r.text}`} style={{ filter: `drop-shadow(0 0 6px ${r.glow})` }} />
          </motion.div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-bold text-white mb-1">{achievement.title}</h3>
            <p className="text-xs text-slate-500 leading-relaxed">{achievement.desc}</p>
            <div className="mt-2.5 inline-flex items-center gap-1.5 text-[10px] font-mono px-2.5 py-0.5 rounded-full"
              style={{ background: `${r.glow}10`, border: `1px solid ${r.glow}30`, color: r.glow }}>
              <div className={`w-1.5 h-1.5 rounded-full ${r.dot}`} style={{ boxShadow: `0 0 6px ${r.glow}` }} />
              {achievement.rarity}
            </div>
          </div>
        </div>
      </motion.div>
    </BlurFade>
  );
}

export default function FakeAchievements() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const springY = useSpring(parallaxY, { stiffness: 100, damping: 30 });

  return (
    <section ref={sectionRef} id="achievements" className="px-6 py-24 relative">
      <div className="absolute top-0 left-0 right-0 h-px section-divider" />
      <motion.div style={{ y: springY }} className="mx-auto max-w-6xl">
        <BlurFade delay={0} inView>
          <div className="mb-12">
            <p className="section-label" style={{ color: 'hsl(40 95% 62%)', textShadow: '0 0 12px hsl(40 95% 58% / 0.6)' }}>Achievement Archive</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              Life <span className="gradient-text-gold">Achievements</span>
            </h2>
            <p className="mt-3 text-sm text-slate-500 max-w-lg">
              None of these were planned. All of them were accidental. Every single one is real.
            </p>
          </div>
        </BlurFade>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACHIEVEMENTS.map((a, i) => <AchievementCard key={i} achievement={a} i={i} />)}
        </div>
      </motion.div>
    </section>
  );
}
