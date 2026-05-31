import { motion } from 'framer-motion';
import { MessageSquare, Sparkles, AlertCircle, HelpCircle } from 'lucide-react';

const SUGGESTION_ICONS = [MessageSquare, Sparkles, AlertCircle, HelpCircle];

export default function FollowUpPrompts({ prompts, onSelect, disabled }) {
  if (!prompts || prompts.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-wrap gap-2 mt-4"
    >
      {prompts.slice(0, 4).map((prompt, i) => {
        const Icon = SUGGESTION_ICONS[i % SUGGESTION_ICONS.length];
        return (
          <motion.button
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -3, backgroundColor: 'rgba(255, 255, 255, 0.03)' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(prompt)}
            disabled={disabled}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-2xl text-left transition-all duration-300 
              bg-[#1e1f20] border border-white/[0.04] hover:border-white/[0.08]
              text-slate-200 hover:text-white
              disabled:opacity-50 disabled:cursor-not-allowed group cursor-pointer
              max-w-full sm:max-w-[calc(50%-0.25rem)]"
          >
            <div className="w-7 h-7 rounded-full bg-[#131314] flex items-center justify-center border border-white/[0.02] flex-shrink-0">
              <Icon className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300 transition-colors" />
            </div>
            <span className="text-xs font-space leading-snug text-slate-300 group-hover:text-slate-100 font-medium break-words min-w-0">
              {prompt}
            </span>
          </motion.button>
        );
      })}
    </motion.div>
  );
}
