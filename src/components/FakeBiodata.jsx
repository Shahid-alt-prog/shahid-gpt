import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { Heart, Coffee, BedDouble, Utensils, Smile, Zap } from 'lucide-react';
import { BorderBeam } from '@/components/ui/border-beam';
import { NumberTicker } from '@/components/ui/number-ticker';
import { BlurFade } from '@/components/ui/blur-fade';

const STATS = [
  { label: 'Napping',                value: 100, icon: BedDouble, note: 'Certified world-class',    textColor: 'text-violet-400', barColor: 'from-violet-500 to-violet-400' },
  { label: 'Eating biryani',         value: 99,  icon: Utensils,  note: 'No regrets, ever',         textColor: 'text-amber-400',  barColor: 'from-amber-500 to-amber-400'  },
  { label: 'Making excuses',         value: 98,  icon: Smile,     note: 'Gold medal quality',        textColor: 'text-cyan-400',   barColor: 'from-cyan-500 to-cyan-400'    },
  { label: 'Overthinking',           value: 100, icon: Zap,       note: 'Peaking since birth',       textColor: 'text-emerald-400',barColor: 'from-emerald-500 to-teal-400' },
  { label: 'Avoiding responsibilities', value: 95, icon: Heart,  note: 'Championship level',        textColor: 'text-red-400',    barColor: 'from-red-500 to-red-400'      },
  { label: 'Consuming chai',         value: 99,  icon: Coffee,    note: '12+ cups daily minimum',    textColor: 'text-amber-400',  barColor: 'from-orange-500 to-amber-400' },
];

const BIO_FIELDS = [
  { label: 'Full Name',          value: 'Shahid "Still Single" Ahmed (known as "woh wala larke" by aunties)' },
  { label: 'Age',                value: '25 years old physically, 7 years old emotionally, 80 years old energy-wise' },
  { label: 'Height',             value: "6'0 — only impressive thing about me, verified by nobody" },
  { label: 'Weight',             value: 'Fluctuates with biryani availability. Currently: yes.' },
  { label: 'Qualification',      value: 'Degree: Exists. Knowledge: Questionable. Attendance: 40%.' },
  { label: 'Profession',         value: '"Between opportunities." (Unemployed, but make it inspirational)' },
  { label: 'Monthly Income',     value: '₹0 (but ammi gives me pocket money so technically employed)' },
  { label: 'Hobbies',            value: 'Napping competitively, finishing chais before they go cold, avoiding rishta calls' },
  { label: 'Dietary Habits',     value: 'Chai-tarian. Eats actual food only when ammi threatens consequences.' },
  { label: 'Sleeping Schedule',  value: '4 AM to 12 PM. Non-negotiable. Sacred. Protected by law (my law).' },
  { label: 'Relationship Status', value: 'Available but not really looking. Or looking but not available. TBD.' },
  { label: 'Life Ambition',      value: 'Nap in 5-star hotel. Eat biryani for free. Make ammi say "haan" to AC in my room.' },
];

function Tilt3DCard({ children, className = '' }) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { stiffness: 250, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 250, damping: 25 });
  return (
    <motion.div ref={cardRef}
      onMouseMove={(e) => { const r = cardRef.current?.getBoundingClientRect(); if (!r) return; mouseX.set((e.clientX - r.left) / r.width - 0.5); mouseY.set((e.clientY - r.top) / r.height - 0.5); }}
      onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      className={className}>
      {children}
    </motion.div>
  );
}

function AnimatedProgress({ value, gradient, delay }) {
  return (
    <div className="progress-pill">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
        className={`h-full rounded-full bg-gradient-to-r ${gradient} shadow-[0_0_8px_currentColor]`}
      />
    </div>
  );
}

export default function FakeBiodata() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const springY = useSpring(parallaxY, { stiffness: 100, damping: 30 });

  return (
    <section ref={sectionRef} id="biodata" className="px-6 py-24 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img src="/section-bg.png" alt="" className="w-full h-full object-cover opacity-[0.04] scale-105" />
        <div className="absolute inset-0 bg-gradient-to-b from-[hsl(226_35%_5%)] via-transparent to-[hsl(226_35%_5%)]" />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px section-divider" />

      <motion.div style={{ y: springY }} className="mx-auto max-w-6xl relative z-10">
        <BlurFade delay={0} inView>
          <div className="mb-12">
            <p className="section-label" style={{ color: 'hsl(152 70% 60%)', textShadow: '0 0 12px hsl(152 70% 52% / 0.6)' }}>Identity Packet</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              Arranged Marriage <span className="gradient-text-emerald">Biodata</span>
            </h2>
            <p className="mt-3 text-sm text-slate-500 max-w-lg">
              Certified authentic by zero aunties. Accuracy not guaranteed. Emotional damage: included.
            </p>
          </div>
        </BlurFade>

        <div className="grid gap-6 lg:grid-cols-[.95fr_1.05fr]">
          {/* Personal Data */}
          <BlurFade delay={0.1} inView>
            <Tilt3DCard className="robot-panel h-full">
              <BorderBeam size={200} duration={12} colorFrom="rgba(16,185,129,0.4)" colorTo="rgba(139,92,246,0.4)" />
              <div className="scan-line" />
              <div className="blush-left" />
              <div className="blush-right" />
              <div className="p-6" style={{ transform: 'translateZ(10px)' }}>
                <h3 className="mb-5 text-base text-white font-bold flex items-center gap-2 uppercase tracking-wider">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_hsl(152_70%_52%/0.8)]" />
                  Personal Data
                </h3>
                <div className="space-y-2.5">
                  {BIO_FIELDS.map((field, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.4 }} viewport={{ once: true }}
                      className="grid grid-cols-[7rem_1fr] gap-3 border-b border-emerald-500/[0.07] pb-2.5 last:border-b-0 group">
                      <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider pt-0.5">{field.label}</span>
                      <span className="text-sm text-slate-300 group-hover:text-white transition-colors">{field.value}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Tilt3DCard>
          </BlurFade>

          {/* Life Performance Metrics */}
          <BlurFade delay={0.2} inView>
            <Tilt3DCard className="robot-panel h-full">
              <BorderBeam size={200} duration={12} delay={6} colorFrom="rgba(245,158,11,0.4)" colorTo="rgba(6,182,212,0.4)" />
              <div className="scan-line" />
              <div className="blush-left" />
              <div className="blush-right" />
              <div className="p-6" style={{ transform: 'translateZ(10px)' }}>
                <h3 className="mb-5 text-base text-white font-bold flex items-center gap-2 uppercase tracking-wider">
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_hsl(40_95%_58%/0.8)]" />
                  Life Performance Metrics
                </h3>
                <div className="space-y-5">
                  {STATS.map((stat, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: 15 }} whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06, duration: 0.4 }} viewport={{ once: true }}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                            <stat.icon className={`w-3.5 h-3.5 ${stat.textColor}`} />
                          </div>
                          <span className="text-sm text-slate-300">{stat.label}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-mono text-slate-600 hidden sm:inline">{stat.note}</span>
                          <div className="neon-pill py-0.5 px-2">
                            <NumberTicker value={stat.value} className={`text-xs font-mono font-bold ${stat.textColor}`} />
                            <span className={`text-[10px] ${stat.textColor}`}>%</span>
                          </div>
                        </div>
                      </div>
                      <AnimatedProgress value={stat.value} gradient={stat.barColor} delay={i * 0.1} />
                    </motion.div>
                  ))}
                </div>
              </div>
            </Tilt3DCard>
          </BlurFade>
        </div>
      </motion.div>
    </section>
  );
}
