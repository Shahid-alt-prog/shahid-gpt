import { motion } from 'framer-motion';
import { Heart, Coffee, BedDouble } from 'lucide-react';
import { BlurFade } from '@/components/ui/blur-fade';

export default function Footer() {
  return (
    <footer className="relative py-16 overflow-hidden">
      {/* Premium top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 via-violet-500/20 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <BlurFade delay={0} inView>
        <div className="max-w-4xl mx-auto text-center px-6">
          <p className="font-mono text-sm text-slate-400 mb-3 flex items-center justify-center gap-2">
            Built with{' '}
            <motion.span animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 1.5, repeat: Infinity }} className="inline-block">
              <Heart className="w-3.5 h-3.5 inline text-red-400 drop-shadow-[0_0_6px_hsl(0_84%_60%/0.6)]" />
            </motion.span>
            {', '}
            <Coffee className="w-3.5 h-3.5 inline text-amber-400 drop-shadow-[0_0_6px_hsl(40_95%_58%/0.6)]" />
            {', and '}
            <BedDouble className="w-3.5 h-3.5 inline text-cyan-400 drop-shadow-[0_0_6px_hsl(186_100%_50%/0.6)]" />
          </p>
          <p className="text-xs text-slate-600 mb-6">
            No real effort was put into this. Only a lot of chai and heavy sighing.
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-mono text-slate-600 mb-6">
            <span className="text-slate-500">© 2026 ShahidGPT Inc.</span>
            <span className="text-slate-700">•</span>
            <span>Valuation: ₹3.50 and a half-eaten samosa</span>
            <span className="text-slate-700">•</span>
            <span>Users: You + ammi (she checks everything)</span>
          </div>
          <div className="w-32 h-px mx-auto bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent mb-4" />
          <p className="text-[10px] text-slate-700 font-mono max-w-xl mx-auto leading-relaxed">
            DISCLAIMER: This is a parody. All stats, achievements, and claims of productivity are 100% fictional.
            Any resemblance to actual competence is purely coincidental.
            If you're one of my relatives reading this — please don't mention my marriage age in the family WhatsApp group.
          </p>
        </div>
      </BlurFade>
    </footer>
  );
}
