import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Moon, Sun, Coffee, Smartphone, Utensils, Tv, BedDouble, Heart, AlertTriangle } from 'lucide-react';
import { BorderBeam } from '@/components/ui/border-beam';
import { BlurFade } from '@/components/ui/blur-fade';

const ROUTINE = [
  { time: '12:00 PM', icon: Sun,         color: 'text-amber-400',  bg: 'hsl(40 95% 58%)',  label: 'Wake Up',           desc: '"Wake up" is generous. More like open one eye, check Instagram, close both eyes again for 40 minutes.' },
  { time: '12:45 PM', icon: Coffee,      color: 'text-amber-400',  bg: 'hsl(40 95% 58%)',  label: 'First Chai',        desc: "Cannot function as a human. Chai #1 is consumed standing in kitchen, staring at wall. This counts as meditation." },
  { time: '01:15 PM', icon: Smartphone,  color: 'text-cyan-400',   bg: 'hsl(186 100% 52%)', label: 'Scroll Session',   desc: 'TikTok, Instagram, YouTube shorts. 2 hours pass. Learned nothing. Felt everything.' },
  { time: '03:30 PM', icon: Utensils,    color: 'text-emerald-400',bg: 'hsl(152 70% 52%)',  label: 'Lunch (Brunch)',   desc: "Ammi's food. Ate entire pot. No regrets. This is the most productive thing that will happen today." },
  { time: '04:00 PM', icon: BedDouble,   color: 'text-violet-400', bg: 'hsl(265 80% 65%)',  label: '"Quick" Nap',      desc: 'Set alarm for 30 minutes. Woke up at 7 PM feeling like a different person. That person is also lazy.' },
  { time: '07:15 PM', icon: Coffee,      color: 'text-amber-400',  bg: 'hsl(40 95% 58%)',  label: 'Second Chai',       desc: 'Chai #3. Yes, we skipped #2. It happened during the nap, instinctively.' },
  { time: '08:00 PM', icon: Heart,       color: 'text-emerald-400',bg: 'hsl(152 70% 52%)',  label: 'Family Duty',      desc: "Sat in room while family watched TV loudly. Occasionally said 'haan' to something ammi said. No idea what." },
  { time: '09:30 PM', icon: Tv,          color: 'text-cyan-400',   bg: 'hsl(186 100% 52%)', label: 'Netflix Session',  desc: 'Started one show. Watched 6 episodes. Checked phone every 4 minutes. Technically multitasking.' },
  { time: '01:00 AM', icon: AlertTriangle,color: 'text-red-400',   bg: 'hsl(0 84% 60%)',    label: '3 AM Thoughts',    desc: "What am I doing with my life? Should I start a business? Why did I say that weird thing in 2019? Can't sleep now." },
  { time: '04:00 AM', icon: Moon,        color: 'text-violet-400', bg: 'hsl(265 80% 65%)',  label: 'Finally Sleep',    desc: 'Sleep achieved. Tomorrow will be different. Tomorrow will be productive. (It will not.)' },
];

function RoutineItem({ item, index, isVisible }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={isVisible ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="flex gap-4 group"
    >
      {/* Time column */}
      <div className="flex flex-col items-center gap-0 flex-shrink-0 w-20">
        <span className="text-[10px] font-mono text-slate-600 uppercase tracking-wider">{item.time}</span>
        <div className="w-px flex-1 mt-1" style={{ background: `linear-gradient(to bottom, ${item.bg}40, transparent)` }} />
      </div>

      {/* Icon */}
      <div className="flex-shrink-0 mt-0.5">
        <motion.div
          whileHover={{ scale: 1.2, rotate: 10 }}
          className="w-9 h-9 rounded-2xl flex items-center justify-center"
          style={{ background: `${item.bg}18`, border: `1.5px solid ${item.bg}30`, boxShadow: `0 0 12px ${item.bg}20` }}
        >
          <item.icon className={`w-4 h-4 ${item.color}`} style={{ filter: `drop-shadow(0 0 4px ${item.bg})` }} />
        </motion.div>
      </div>

      {/* Content */}
      <div className="flex-1 pb-6">
        <div className="robot-panel p-4 group-hover:border-cyan-500/25 transition-colors">
          <BorderBeam size={80} duration={8} delay={index * 0.5} colorFrom={`${item.bg}55`} colorTo={`${item.bg}22`} />
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-sm font-bold text-white">{item.label}</span>
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: item.bg, boxShadow: `0 0 6px ${item.bg}` }} />
          </div>
          <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function DailyRoutine() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section ref={sectionRef} id="routine" className="px-6 py-24 relative">
      <div className="absolute top-0 left-0 right-0 h-px section-divider" />
      <div className="mx-auto max-w-3xl">
        <BlurFade delay={0} inView>
          <div className="mb-12 flex items-end justify-between gap-6">
            <div>
              <p className="section-label">24-Hour Report</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                My Typical <span className="gradient-text">Day</span>
              </h2>
              <p className="mt-2 text-sm text-slate-500">Reconstructed from memory, chai stains, and mild shame.</p>
            </div>
            {/* Antenna badge */}
            <div className="hidden sm:flex flex-col items-center gap-1.5 flex-shrink-0">
              <div className="w-1.5 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-start justify-center pt-1">
                <div className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_4px_hsl(152_70%_52%/0.9)]" />
              </div>
              <div className="neon-pill" style={{ borderColor: 'hsl(152 70% 52% / 0.3)', color: 'hsl(152 70% 60%)' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_5px_hsl(152_70%_52%/0.8)]" />
                Daily
              </div>
            </div>
          </div>
        </BlurFade>

        <div className="space-y-0">
          {ROUTINE.map((item, i) => (
            <RoutineItem key={i} item={item} index={i} isVisible={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
