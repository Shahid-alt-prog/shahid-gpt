import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { User, File, Volume2 } from 'lucide-react';

export function MiniRobotLogo({ className = "w-6 h-6" }) {
  return (
    <svg viewBox="0 0 32 32" className={className}>
      <defs>
        <radialGradient id="miniHeadGrad" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="hsl(224, 28%, 20%)" />
          <stop offset="100%" stopColor="hsl(226, 30%, 10%)" />
        </radialGradient>
      </defs>
      {/* Ears */}
      <rect x="2" y="11" width="3" height="10" rx="1.5" fill="hsl(224, 28%, 15%)" stroke="hsl(186, 100%, 55%)" strokeWidth="0.75" />
      <rect x="27" y="11" width="3" height="10" rx="1.5" fill="hsl(224, 28%, 15%)" stroke="hsl(186, 100%, 55%)" strokeWidth="0.75" />
      
      {/* Head */}
      <rect x="5" y="5" width="22" height="22" rx="6" fill="url(#miniHeadGrad)" stroke="hsl(186, 100%, 55%)" strokeWidth="1" />
      
      {/* Visor */}
      <rect x="7" y="9" width="18" height="10" rx="3" fill="hsl(226, 30%, 5%)" stroke="hsl(186, 100%, 55%)" strokeWidth="0.5" strokeOpacity="0.5" />
      
      {/* Eyes */}
      <ellipse cx="11" cy="14" rx="2.5" ry="2.5" fill="hsl(186, 100%, 60%)" />
      <ellipse cx="21" cy="14" rx="2.5" ry="2.5" fill="hsl(186, 100%, 60%)" />
      
      {/* Blush */}
      <ellipse cx="8" cy="22" rx="1.5" ry="1.5" fill="hsl(152, 70%, 52%)" opacity="0.24" />
      <ellipse cx="24" cy="22" rx="1.5" ry="1.5" fill="hsl(152, 70%, 52%)" opacity="0.24" />
      
      {/* Mouth */}
      <path d="M 12 21 Q 16 23 20 21" stroke="hsl(186, 100%, 60%)" strokeWidth="1" strokeLinecap="round" fill="none" />
      
      {/* Antenna */}
      <line x1="16" y1="2" x2="16" y2="5" stroke="hsl(186, 100%, 55%)" strokeWidth="1" />
      <circle cx="16" cy="1.5" r="1.2" fill="hsl(186, 100%, 60%)" />
    </svg>
  );
}

export default function ChatMessage({ message, onSpeak }) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-4 ${isUser ? 'flex-row-reverse' : ''} group`}
    >
      {/* Avatar */}
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
        isUser ? 'bg-[#2f2f30]' : 'bg-transparent'
      }`}>
        {isUser ? (
          <User className="w-4 h-4 text-slate-300" />
        ) : (
          <MiniRobotLogo className="w-6 h-6 drop-shadow-[0_0_8px_rgba(6,182,212,0.4)]" />
        )}
      </div>

      {/* Message bubble */}
      <div className={`min-w-0 max-w-[85%] sm:max-w-[75%] ${isUser ? 'text-right' : ''}`}>
        <span className={`text-[10px] font-mono mb-1 block ${
          isUser ? 'text-slate-500' : 'text-slate-400'
        }`}>
          {isUser ? 'You' : 'ShahidGPT'}
        </span>
        <div className={`px-4 py-3 rounded-2xl break-words relative ${
          isUser
            ? 'bg-[#2f2f30] text-slate-100 text-left'
            : 'bg-transparent text-slate-100 text-left'
        }`}>
          {isUser ? (
            <div className="space-y-2">
              {/* Display uploaded file inside user's bubble if present */}
              {message.file && (
                <div className="inline-flex items-center gap-2 p-2 rounded-xl bg-black/30 border border-white/[0.06] text-left max-w-xs">
                  <File className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-200 truncate font-space">{message.file.name}</p>
                    <p className="text-[9px] text-slate-500 font-mono">{(message.file.size / 1024).toFixed(1)} KB</p>
                  </div>
                </div>
              )}
              <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">{message.content}</p>
            </div>
          ) : (
            <>
              <ReactMarkdown
                className="text-sm prose prose-invert prose-sm max-w-none [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"
                components={{
                  p: ({ children }) => <p className="my-1 text-slate-200 leading-relaxed">{children}</p>,
                  strong: ({ children }) => <strong className="text-cyan-400 font-semibold">{children}</strong>,
                  em: ({ children }) => <em className="text-violet-400 font-medium">{children}</em>,
                  li: ({ children }) => <li className="text-slate-200 my-0.5">{children}</li>,
                  ul: ({ children }) => <ul className="my-1 ml-4 list-disc text-slate-200">{children}</ul>,
                  ol: ({ children }) => <ol className="my-1 ml-4 list-decimal text-slate-200">{children}</ol>,
                  code: ({ children }) => (
                    <code className="px-1.5 py-0.5 rounded bg-white/10 text-cyan-300 text-xs font-mono">{children}</code>
                  ),
                  a: ({ href, children }) => (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300 transition-colors">{children}</a>
                  ),
                }}
              >
                {message.content}
              </ReactMarkdown>
              
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSpeak?.();
                }}
                className="opacity-0 group-hover:opacity-100 transition-opacity absolute -right-8 top-1/2 -translate-y-1/2 p-1.5 rounded-full hover:bg-white/5 text-slate-500 hover:text-cyan-400"
                title="Replay Audio"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}
