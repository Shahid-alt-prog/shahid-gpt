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
          finishTimeout = setTimeout(() => setIsLoadingScreen(false), 700);
          return 100;
        }

        // Slower, natural increments (1% to 4% per tick)
        const step = Math.floor(Math.random() * 4) + 1;
        const current = prev + step > 100 ? 100 : prev + step;

        if (current < 20) {
          setLoadingMsg('Connecting to NASA and Google servers...');
        } else if (current < 45) {
          setLoadingMsg('Downloading brain cells from Google databases...');
        } else if (current < 70) {
          setLoadingMsg('Brewing Karak Chai for background processing...');
        } else if (current < 90) {
          setLoadingMsg('Evading rishta inquiries from aunties...');
        } else {
          setLoadingMsg('Finalizing emotional damage levels...');
        }

        return current;
      });
    }, 140);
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
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[999999] flex flex-col items-center justify-center bg-[#040810] px-6 select-none"
          >
            {/* Soft backdrop glow spots */}
            <div className="absolute top-1/4 left-1/4 w-[60%] h-[60%] rounded-full bg-cyan-500/10 blur-[150px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-[60%] h-[60%] rounded-full bg-violet-500/10 blur-[150px] pointer-events-none" />

            {/* Glowing Panel */}
            <div className="robot-panel max-w-sm w-full p-8 flex flex-col items-center text-center relative border border-white/[0.08] shadow-[0_24px_80px_rgba(0,0,0,0.8)]">
              {/* Premium Dual-Ring Buffering Logo */}
              <div className="relative w-16 h-16 mb-6">
                {/* Outer spinning ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                  className="w-full h-full rounded-full border-4 border-cyan-500/10 border-t-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                />
                {/* Inner opposite spinning ring */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
                  className="absolute inset-2 rounded-full border-4 border-violet-500/10 border-t-violet-400 shadow-[0_0_15px_rgba(139,92,246,0.3)]"
                />
                {/* Center buffer icon (pulsating) */}
                <motion.div 
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                  className="absolute inset-0 flex items-center justify-center text-xl"
                >
                  ⏳
                </motion.div>
              </div>

              {/* Percentage */}
              <h2 className="text-4xl font-bold font-mono tracking-tight text-white mb-1">
                {loadPercent}%
              </h2>
              
              {/* Loading subtext */}
              <p className="text-xs uppercase tracking-[0.25em] text-cyan-400 font-mono mb-6 animate-pulse">
                Loading...
              </p>

              {/* Progress track */}
              <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/[0.04] mb-5">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-violet-500 to-emerald-500 shadow-[0_0_10px_rgba(6,182,212,0.6)] transition-all duration-70 ease-out" 
                  style={{ width: `${loadPercent}%` }}
                />
              </div>

              {/* Sarcastic Connecting Message */}
              <p className="text-xs font-mono text-slate-400 min-h-[36px] flex items-center justify-center px-2 leading-relaxed">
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
