import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { BedDouble, Coffee, Utensils, Heart, Smile, Phone, Clock, ShoppingBag } from 'lucide-react';
import { BlurFade } from '@/components/ui/blur-fade';
import { Marquee } from '@/components/ui/marquee';
import { BorderBeam } from '@/components/ui/border-beam';

const SKILLS = [
  { icon: BedDouble,    label: 'Napping Anywhere, Anytime',         level: 100, color: 'text-violet-400', glow: 'hsl(265 80% 65%)' },
  { icon: Coffee,       label: 'Brewing & Consuming Chai',           level: 99,  color: 'text-amber-400',  glow: 'hsl(40 95% 58%)'  },
  { icon: Utensils,     label: 'Eating Biryani Competitively',       level: 100, color: 'text-emerald-400',glow: 'hsl(152 70% 52%)' },
  { icon: Smile,        label: 'Generating Creative Excuses',        level: 98,  color: 'text-cyan-400',   glow: 'hsl(186 100% 52%)'},
  { icon: Heart,        label: 'Overthinking Simple Situations',     level: 100, color: 'text-emerald-400',glow: 'hsl(152 70% 52%)' },
  { icon: Phone,        label: 'Avoiding Calls While Looking Busy',  level: 95,  color: 'text-red-400',    glow: 'hsl(0 84% 60%)'   },
  { icon: Clock,        label: 'Procrastinating Strategically',      level: 97,  color: 'text-slate-300',  glow: 'hsl(215 20% 70%)' },
  { icon: ShoppingBag,  label: 'Convincing Ammi I Need New Things',  level: 72,  color: 'text-orange-400', glow: 'hsl(25 95% 58%)'  },
];

function SkillCard({ skill, i }) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 25 });

  return (
    <motion.div ref={cardRef}
      onMouseMove={(e) => { const r = cardRef.current?.getBoundingClientRect(); if (!r) return; mouseX.set((e.clientX - r.left) / r.width - 0.5); mouseY.set((e.clientY - r.top) / r.height - 0.5); }}
      onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      whileHover={{ scale: 1.03, y: -4 }}
      className="robot-panel flex items-center gap-4 px-5 py-4 min-w-[310px] cursor-default">
      <BorderBeam size={100} duration={8} delay={i * 1.5} colorFrom={`${skill.glow}66`} colorTo={`${skill.glow}22`} />
      <div style={{ transform: 'translateZ(10px)' }} className="flex items-center gap-4 w-full">
        <motion.div whileHover={{ scale: 1.15, rotate: 10 }} transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          className="p-2.5 rounded-2xl flex-shrink-0"
          style={{ background: `${skill.glow}15`, border: `1.5px solid ${skill.glow}30`, boxShadow: `0 0 12px ${skill.glow}20` }}>
          <skill.icon className={`w-5 h-5 ${skill.color}`} style={{ filter: `drop-shadow(0 0 5px ${skill.glow})` }} />
        </motion.div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-300 whitespace-nowrap font-medium">{skill.label}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="progress-pill flex-1">
              <div 
                className="h-full rounded-full animate-fill-progress"
                style={{ 
                  width: `${skill.level}%`,
                  background: skill.glow, 
                  boxShadow: `0 0 10px ${skill.glow}60`
                }} 
              />
            </div>
            <span className={`text-xs font-mono font-bold w-8 text-right ${skill.color}`}>{skill.level}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function FunnySkills() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const springY = useSpring(parallaxY, { stiffness: 100, damping: 30 });

  const firstHalf  = SKILLS.slice(0, 4);
  const secondHalf = SKILLS.slice(4);

  return (
    <section ref={sectionRef} id="skills" className="px-6 py-24 overflow-hidden relative">
      <div className="absolute top-0 left-0 right-0 h-px section-divider" />
      <motion.div style={{ y: springY }} className="mx-auto max-w-6xl">
        <BlurFade delay={0} inView>
          <div className="mb-12">
            <p className="section-label">Skill Matrix</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              Real <span className="gradient-text">Life Skills</span>
            </h2>
            <p className="mt-3 text-sm text-slate-500 max-w-lg">
              Scientifically measured. Professionally useless. Deeply impressive to nobody except me.
            </p>
          </div>
        </BlurFade>

        <div className="relative flex flex-col gap-4">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[hsl(226_35%_5%)] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[hsl(226_35%_5%)] to-transparent z-10 pointer-events-none" />
          <Marquee pauseOnHover className="[--duration:28s]">
            {firstHalf.map((skill, i) => <SkillCard key={i} skill={skill} i={i} />)}
          </Marquee>
          <Marquee reverse pauseOnHover className="[--duration:32s]">
            {secondHalf.map((skill, i) => <SkillCard key={i} skill={skill} i={i + 4} />)}
          </Marquee>
        </div>
      </motion.div>
    </section>
  );
}
