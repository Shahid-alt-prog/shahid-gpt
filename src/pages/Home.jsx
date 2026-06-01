import { useState, useCallback, useRef, useEffect } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import HeroSection from '@/components/HeroSection';
import DailyRoutine from '@/components/DailyRoutine';
import FakeBiodata from '@/components/FakeBiodata';
import FakeAchievements from '@/components/FakeAchievements';
import FunnySkills from '@/components/FunnySkills';
import FloatingChatButton from '@/components/FloatingChatButton';
import Footer from '@/components/Footer';
import ShahidGPT from '@/components/chat/ShahidGPT';
import VideoBackground from '@/components/VideoBackground';

// PowerPoint Slide-style transition component
function SlideSection({ children, direction = 'left' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const getVariants = () => {
    switch (direction) {
      case 'left':
        return {
          hidden: { opacity: 0, x: -120 },
          visible: { opacity: 1, x: 0 }
        };
      case 'right':
        return {
          hidden: { opacity: 0, x: 120 },
          visible: { opacity: 1, x: 0 }
        };
      case 'up':
        return {
          hidden: { opacity: 0, y: 120 },
          visible: { opacity: 1, y: 0 }
        };
      case 'down':
        return {
          hidden: { opacity: 0, y: -120 },
          visible: { opacity: 1, y: 0 }
        };
      case 'zoom':
        return {
          hidden: { opacity: 0, scale: 0.85, filter: 'blur(10px)' },
          visible: { opacity: 1, scale: 1, filter: 'blur(0px)' }
        };
      default:
        return {
          hidden: { opacity: 0, y: 60 },
          visible: { opacity: 1, y: 0 }
        };
    }
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={getVariants()}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false);
  const [initialMessage, setInitialMessage] = useState('');

  // Loading Screen States
  const [isLoadingScreen, setIsLoadingScreen] = useState(true);
  const [loadPercent, setLoadPercent] = useState(0);
  const [loadingMsg, setLoadingMsg] = useState('Connecting to NASA and Google servers...');

  useEffect(() => {
    let finishTimeout;

    const interval = setInterval(() => {
      setLoadPercent(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          finishTimeout = setTimeout(() => setIsLoadingScreen(false), 450);
          return 100;
        }

        // Snappy, clean increments (2% to 6% per tick)
        const step = Math.floor(Math.random() * 5) + 2;
        const current = prev + step > 100 ? 100 : prev + step;

        if (current < 20) {
          setLoadingMsg('Connecting to NASA and Google servers...');
        } else if (current < 45) {
          setLoadingMsg('Downloading brain cells from Google databases...');
        } else if (current < 70) {
          setLoadingMsg('Brewing Karak Chai...');
        } else if (current < 90) {
          setLoadingMsg('Evading rishta inquiries...');
        } else {
          setLoadingMsg('Finalizing emotional damage...');
        }

        return current;
      });
    }, 45); // Snappier loading time (~1.2 seconds)
    return () => {
      clearInterval(interval);
      clearTimeout(finishTimeout);
    };
  }, []);

  const openChatWith = useCallback((message = '') => {
    // Prime SpeechSynthesis for mobile!
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const dummy = new SpeechSynthesisUtterance(' ');
        dummy.volume = 0.1;
        dummy.rate = 1;
        window.speechSynthesis.speak(dummy);
      } catch (e) {
        console.error("SpeechSynthesis priming failed", e);
      }
    }
    setInitialMessage(message);
    setChatOpen(true);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background">
      {/* Cinematic Load Overlay */}
      <AnimatePresence>
        {isLoadingScreen && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 z-[999999] flex flex-col items-center justify-center select-none overflow-hidden"
            style={{ background: '#090b0f' }}
          >
            {/* Simple Centered Content */}
            <div className="relative flex flex-col items-center w-full max-w-[280px] px-4 text-center">
              
              {/* Core — Nano Banana Robot */}
              <div className="relative w-20 h-20 mb-6 flex items-center justify-center rounded-full"
                style={{ 
                  background: 'radial-gradient(circle, rgba(251,191,36,0.1) 0%, transparent 70%)',
                  border: '1px solid rgba(251,191,36,0.15)'
                }}
              >
                {/* Pulsing ring */}
                <div className="absolute inset-0 rounded-full border border-amber-500/10 animate-ping opacity-30" style={{ animationDuration: '3s' }} />

                <svg width="64" height="64" viewBox="0 0 52 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <filter id="cyanGlow">
                      <feGaussianBlur stdDeviation="1.5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                    <clipPath id="visorClipSimple">
                      <rect x="11" y="20" width="30" height="16" rx="6" />
                    </clipPath>
                  </defs>

                  {/* Antenna stem */}
                  <line x1="26" y1="12" x2="26" y2="5" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" />
                  
                  {/* Antenna glowing tip */}
                  <motion.circle
                    cx="26"
                    cy="4"
                    r="3.5"
                    fill="#22d3ee"
                    filter="url(#cyanGlow)"
                    animate={{ scale: [1, 1.25, 1], opacity: [0.8, 1, 0.8] }}
                    transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                  />

                  {/* Ear pods */}
                  <rect x="2" y="24" width="4.5" height="10" rx="2.25" fill="#070a13" stroke="#22d3ee" strokeWidth="1.2" />
                  <rect x="45.5" y="24" width="4.5" height="10" rx="2.25" fill="#070a13" stroke="#22d3ee" strokeWidth="1.2" />

                  {/* Rounded square head outline */}
                  <rect x="6" y="12" width="40" height="38" rx="14" fill="#070a13" stroke="#22d3ee" strokeWidth="1.5" />

                  {/* Dark Visor panel */}
                  <rect x="11" y="20" width="30" height="16" rx="6" fill="#02040a" stroke="#22d3ee" strokeWidth="1" strokeOpacity="0.4" />

                  {/* Eye content clipped to visor */}
                  <g clipPath="url(#visorClipSimple)">
                    <motion.g
                      animate={{ x: [-2.5, 2.5, -2.5] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      {/* Left Eye (Curved happy arc) */}
                      <path d="M 15.5 28 Q 18.5 24 21.5 28" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" fill="none" filter="url(#cyanGlow)" />
                      
                      {/* Right Eye (Curved happy arc) */}
                      <path d="M 30.5 28 Q 33.5 24 36.5 28" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" fill="none" filter="url(#cyanGlow)" />
                    </motion.g>

                    {/* Glowing Green Cheeks */}
                    <circle cx="14" cy="31.5" r="2.2" fill="#10b981" opacity="0.4" />
                    <circle cx="38" cy="31.5" r="2.2" fill="#10b981" opacity="0.4" />
                  </g>

                  {/* Glowing Smile arc below visor */}
                  <path d="M 17 41 Q 26 47 35 41" stroke="#22d3ee" strokeWidth="1.6" fill="none" strokeLinecap="round" filter="url(#cyanGlow)" />

                  {/* Bottom corner rivets */}
                  <circle cx="13" cy="45.5" r="1" stroke="#22d3ee" strokeWidth="0.8" strokeOpacity="0.5" fill="none" />
                  <circle cx="39" cy="45.5" r="1" stroke="#22d3ee" strokeWidth="0.8" strokeOpacity="0.5" fill="none" />
                </svg>
              </div>

              {/* Title */}
              <h1 className="text-xl font-bold tracking-wider font-space mb-1 text-slate-100">
                ShahidGPT
              </h1>
              
              {/* Progress Text */}
              <div className="text-[10px] font-mono tracking-widest text-slate-500 uppercase mb-3">
                {loadPercent}%
              </div>

              {/* Simple progress bar */}
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mb-4">
                <div 
                  className="h-full bg-gradient-to-r from-amber-500 via-violet-500 to-emerald-500 transition-all duration-150"
                  style={{ width: `${loadPercent}%` }}
                />
              </div>

              {/* Message */}
              <p className="text-[10px] font-mono text-slate-400 h-6 leading-relaxed">
                {loadingMsg}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* Cinematic canvas video background */}
      <VideoBackground />

      {/* Dot-grid texture overlay */}
      <div className="pointer-events-none fixed inset-0 z-[1] opacity-[0.025]"
        style={{ backgroundImage: 'radial-gradient(hsl(186 100% 70%) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      {/* Moving fine grid background - full page */}
      <div className="pointer-events-none fixed inset-0 z-[2] animate-grid-scroll opacity-60"
        style={{ 
          backgroundImage: 'linear-gradient(hsl(186 100% 50%/0.03) 1px,transparent 1px),linear-gradient(90deg,hsl(186 100% 50%/0.03) 1px,transparent 1px)', 
          backgroundSize: '48px 48px' 
        }} 
      />

      {/* Global background image layout */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.22]">
        <motion.div
          animate={{
            x: [0, 20, 0, -20, 0],
            y: [0, 15, 25, 15, 0],
            scale: [1.1, 1.15, 1.2, 1.15, 1.1]
          }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear"
          }}
          className="w-full h-full"
        >
          <img src="/hero-bg.png" alt="" className="w-full h-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-[hsl(226_35%_4%)] via-transparent to-[hsl(226_35%_4%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(226_35%_4%/0.6)] via-transparent to-[hsl(226_35%_4%/0.3)]" />
      </div>

      <div className="relative z-10 space-y-6">
        <SlideSection direction="zoom">
          <HeroSection
            onStartChat={() => openChatWith('')}
            onRoastMe={() => openChatWith('Roast my entire life and daily routine. Be savage but funny.')}
            onBiodata={() => openChatWith('Generate a hilariously sarcastic arranged marriage biodata for a lazy Indian guy.')}
          />
        </SlideSection>
        
        <SlideSection direction="left">
          <DailyRoutine />
        </SlideSection>

        <SlideSection direction="right">
          <FakeBiodata />
        </SlideSection>

        <SlideSection direction="left">
          <FunnySkills />
        </SlideSection>

        <SlideSection direction="right">
          <FakeAchievements />
        </SlideSection>

        <SlideSection direction="up">
          <Footer />
        </SlideSection>
      </div>

      {!chatOpen && <FloatingChatButton onClick={() => openChatWith('')} />}

      <AnimatePresence mode="wait">
        {chatOpen && (
          <ShahidGPT
            isOpen={chatOpen}
            onClose={() => setChatOpen(false)}
            initialMessage={initialMessage}
            onChaosIncrease={() => {}}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
