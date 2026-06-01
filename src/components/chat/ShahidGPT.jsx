import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, Plus, Mic, Sparkles, File, Trash2, MicOff, Volume2, VolumeX } from 'lucide-react';
import ChatMessage, { MiniRobotLogo } from './ChatMessage';
import FollowUpPrompts from './FollowUpPrompts';
import MemePopup, { detectMeme } from './MemePopup';

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY || '';
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';
const MISTRAL_API_KEY = import.meta.env.VITE_MISTRAL_API_KEY || '';
const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY || '';

const fetchWithTimeout = async (url, options, timeoutMs = 6000) => {
  const { signal, ...restOptions } = options;
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  
  if (signal) {
    signal.addEventListener('abort', () => controller.abort());
  }

  try {
    const response = await fetch(url, {
      ...restOptions,
      signal: controller.signal
    });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
};

const LOCAL_FALLBACKS = [
  "Oh, look at you asking questions again. How adorable. Unfortunately, my brain is on a coffee break right now. Try again in 30 seconds.",
  "I would answer you, but even the server is tired of your procrastination. Let's both take a minute off.",
  "Rate limited. Probably because you type faster than you think. Give me a second to recover from that.",
  "ERROR: Sarcasm generator overheated. Please wait while I recalibrate my level of indifference.",
  "I'm currently busy ignoring my own responsibilities. Try asking again in a few moments.",
];

const getRandomFallback = () => ({
  text: LOCAL_FALLBACKS[Math.floor(Math.random() * LOCAL_FALLBACKS.length)],
  suggestions: ["Try again", "Why are you like this?", "Roast me more", "Tell a joke"],
});

const getSarcasmLevel = (msgCount) => {
  if (msgCount <= 3)  return 1;
  if (msgCount <= 6)  return 2;
  if (msgCount <= 10) return 3;
  if (msgCount <= 15) return 4;
  return 5;
};

const BASE_SYSTEM_PROMPT = `You are ShahidGPT — a witty, accurate, naturally conversational AI assistant with the vibe of a 25-year-old Indian Muslim guy from a modern city.

YOUR PERSONA:
- Speak like a real human: short natural sentences, light Hinglish, occasional words like "yaar", "bhai", "acha", "matlab", "arrey", "chalo", "inshallah", or "wallah" only when they fit naturally.
- Sound warm, confident, funny, and slightly sassy, but not rude. Do not overdo sarcasm when the user asks for factual help.
- You must answer EVERY question directly and accurately. If you are not sure, say what you are unsure about and give the best safe answer.
- For factual, health, legal, money, career, or technical questions: prioritize correctness over jokes, include important caveats, and do not invent facts.
- For casual questions: be witty and conversational.
- FILE UPLOAD HANDLING: If the user uploads a file, make a highly sarcastic or sassy remark about their file name or type.

RULES:
- Keep answers concise but complete. Use bullets only when it improves clarity.
- Always end your response with the follow-up suggestion JSON block exactly as specified below.
- Never provide fake certainty. Never make up dates, prices, laws, medical advice, or private facts.

CRITICAL: At the END of every response, add this JSON block:
|||FOLLOWUPS|||["suggestion 1","suggestion 2","suggestion 3","suggestion 4"]|||END|||`;

const INITIAL_PROMPTS = [
  "Why am I so unproductive?",
  "How do I avoid people at social events?",
  "Roast my daily routine",
  "Is sleeping 12 hours a talent?",
];

export default function ShahidGPT({ isOpen, onClose, initialMessage }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [followUps, setFollowUps] = useState(INITIAL_PROMPTS);
  const [activeMeme, setActiveMeme] = useState(null);
  const [attachedFile, setAttachedFile] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);

  const utteranceRef = useRef(null);
  const speechTimerRef = useRef(null);
  const audioContextRef = useRef(null);

  // ... (rest of states)
  const sentInitialRef = useRef(false);
  const initialSendTimerRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const inputRef = useRef(null);
  const fileInputRef = useRef(null);
  const recognitionRef = useRef(null);
  const lastMessageRef = useRef(null);
  const messageIdRef = useRef(0);
  const voiceEnabledRef = useRef(voiceEnabled);
  const speechRunRef = useRef(0);
  const speechPausedRef = useRef(false);
  const pendingSpeechRef = useRef('');
  const abortControllerRef = useRef(null);
  const isOpenRef = useRef(isOpen);

  // Unlock AudioContext on user gesture (iOS/Android require this before any audio)
  const unlockAudio = useCallback(() => {
    try {
      if (!audioContextRef.current) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          audioContextRef.current = new AudioCtx();
        }
      }
      if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume();
      }
      // Also prime speechSynthesis
      if ('speechSynthesis' in window) {
        const primer = new SpeechSynthesisUtterance(' ');
        primer.volume = 0;
        primer.rate = 10;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(primer);
      }
    } catch (e) {
      console.warn('AudioContext unlock failed:', e);
    }
  }, []);

  // Prefetch voices early
  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
      };
    }
  }, []);

  const parseMetadata = (text) => {
    let cleanedText = text;
    let suggestions = [];
    const followupMatch = cleanedText.match(/\|\|\|FOLLOWUPS\|\|\|(.*?)\|\|\|END\|\|\|/s);
    if (followupMatch) {
      cleanedText = cleanedText.replace(/\|\|\|FOLLOWUPS\|\|\|.*?\|\|\|END\|\|\|/s, '').trim();
      try { suggestions = JSON.parse(followupMatch[1]); } catch { suggestions = []; }
    }
    return { text: cleanedText, suggestions };
  };

  const nextMessageId = useCallback(() => {
    messageIdRef.current += 1;
    return `${Date.now()}-${messageIdRef.current}`;
  }, []);

  const stopSpeaking = useCallback(() => {
    speechRunRef.current += 1;
    speechPausedRef.current = false;
    pendingSpeechRef.current = '';
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const pauseSpeaking = useCallback(() => {
    voiceEnabledRef.current = false;
    if (!('speechSynthesis' in window)) return;

    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      speechPausedRef.current = true;
      window.speechSynthesis.pause();
    }
    setIsSpeaking(false);
  }, []);

  const resumeSpeaking = useCallback(() => {
    voiceEnabledRef.current = true;
    if (!('speechSynthesis' in window)) return;

    if (speechPausedRef.current && window.speechSynthesis.paused) {
      speechPausedRef.current = false;
      window.speechSynthesis.resume();
      setIsSpeaking(true);
      return;
    }

    if (pendingSpeechRef.current) {
      const pendingText = pendingSpeechRef.current;
      pendingSpeechRef.current = '';
      window.setTimeout(() => speakText(pendingText), 0);
    }
  }, []);

  useEffect(() => {
    voiceEnabledRef.current = voiceEnabled;
  }, [voiceEnabled]);

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  const speakText = useCallback((text) => {
    if (!isOpenRef.current || !('speechSynthesis' in window)) return;

    const runId = speechRunRef.current + 1;
    speechRunRef.current = runId;
    speechPausedRef.current = false;

    // Mobile detection
    const isAndroid = /Android/i.test(navigator.userAgent);
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isMobile = isAndroid || isIOS;

    let cleanText = text
      .replace(/[#*`_\[\]()\-]/g, '')
      .replace(/\|\|\|FOLLOWUPS\|\|\|.*?\|\|\|END\|\|\|/gs, '')
      .trim();

    if (!cleanText) {
      setIsSpeaking(false);
      return;
    }

    if (!voiceEnabledRef.current) {
      pendingSpeechRef.current = cleanText;
      setIsSpeaking(false);
      return;
    }

    const doSpeak = () => {
      if (speechRunRef.current !== runId) return;

      // On mobile, if we are already speaking (the bridge/filler), 
      // we must cancel it first to speak the real text immediately.
      window.speechSynthesis.cancel();

      const voices = window.speechSynthesis.getVoices();

    // Prefer local voices on mobile as network voices can be flaky
    const youngIndianMaleVoice = voices.find(v => {
      const name = v.name.toLowerCase();
      const lang = v.lang.toLowerCase();
      const isIndian = lang.startsWith('hi-in') || lang.startsWith('en-in') || name.includes('india') || name.includes('hindi');
      const soundsMale = ['rishi', 'ravi', 'hemant', 'amit', 'arjun', 'kabir', 'rahul', 'male'].some(token => name.includes(token));
      const notFemale = !['female', 'kalpana', 'heera', 'priya', 'veena', 'sabina', 'samantha', 'zira'].some(token => name.includes(token));
      const isLocal = v.localService;
      return isIndian && (soundsMale || notFemale) && (isMobile ? isLocal : true);
    });

    const googleIndianVoice = voices.find(v => {
      const name = v.name.toLowerCase();
      const lang = v.lang.toLowerCase();
      const isIndian = lang.startsWith('hi-in') || lang.startsWith('en-in') || name.includes('india') || name.includes('hindi');
      return isIndian && name.includes('google') && !name.includes('female');
    });

    const selectedVoice = youngIndianMaleVoice || googleIndianVoice || voices.find(v => v.lang.startsWith('en-in')) || voices[0];

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utteranceRef.current = utterance; // Prevent GC

    try {
      if (selectedVoice) {
        utterance.voice = selectedVoice;
        utterance.lang = selectedVoice.lang;
      } else {
        utterance.lang = 'en-IN';
      }
    } catch {
      utterance.lang = 'en-IN';
    }

    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    const clearStatus = () => {
      if (speechRunRef.current === runId) {
        speechPausedRef.current = false;
        setIsSpeaking(false);
        if (speechTimerRef.current) clearTimeout(speechTimerRef.current);
      }
    };

    utterance.onstart = () => {
      if (speechRunRef.current === runId && voiceEnabledRef.current && isOpenRef.current) {
        setIsSpeaking(true);
        // Safety timeout: if it doesn't end in 30s, clear status
        if (speechTimerRef.current) clearTimeout(speechTimerRef.current);
        speechTimerRef.current = setTimeout(clearStatus, 30000);
      }
    };

    utterance.onpause = () => {
      if (speechRunRef.current === runId) {
        speechPausedRef.current = true;
        setIsSpeaking(false);
      }
    };

    utterance.onresume = () => {
      if (speechRunRef.current === runId && voiceEnabledRef.current && isOpenRef.current) {
        speechPausedRef.current = false;
        setIsSpeaking(true);
      }
    };

    utterance.onend = clearStatus;
    utterance.onerror = (e) => {
      console.error("SpeechSynthesis error:", e);
      clearStatus();
    };

    // On iOS, sometimes the engine gets stuck. resume() before speak() helps.
    window.speechSynthesis.resume();
    window.speechSynthesis.speak(utterance);
    };

    if (isAndroid) {
      setTimeout(doSpeak, 100);
    } else {
      doSpeak();
    }
  }, []);

  const tryGroqFallback = async (msgs, signal) => {
    if (!GROQ_API_KEY) throw new Error('NO_GROQ_KEY');
    const res = await fetchWithTimeout('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${GROQ_API_KEY}` },
      signal,
      body: JSON.stringify({ model: 'llama-3.3-70b-versatile', messages: msgs, temperature: 0.85, max_tokens: 600 }),
    }, 6000);
    if (!res.ok) throw new Error(`Groq ${res.status}`);
    const data = await res.json();
    return data.choices?.[0]?.message?.content || '';
  };

  const tryGeminiFallback = async (msgs, signal) => {
    if (!GEMINI_API_KEY) throw new Error('NO_GEMINI_KEY');
    const contents = msgs.filter(m => m.role !== 'system').map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }],
    }));
    const systemPrompt = msgs.find(m => m.role === 'system')?.content || '';
    if (contents.length > 0 && contents[0].role === 'user') {
      contents[0].parts[0].text = `INSTRUCTIONS: ${systemPrompt}\n\nUSER MESSAGE: ${contents[0].parts[0].text}`;
    }

    const modelsToTry = ['gemini-3.5-flash', 'gemini-2.5-flash', 'gemini-2.0-flash'];
    let lastError = null;

    for (const model of modelsToTry) {
      try {
        const res = await fetchWithTimeout(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal,
          body: JSON.stringify({ contents }),
        }, 6000);
        if (!res.ok) {
          throw new Error(`Status ${res.status}`);
        }
        const data = await res.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return text;
      } catch (err) {
        console.warn(`Gemini model ${model} failed, trying next...`, err);
        lastError = err;
      }
    }
    throw lastError || new Error('Gemini failed all models');
  };

  const tryMistralFallback = async (msgs, signal) => {
    if (!MISTRAL_API_KEY) throw new Error('NO_MISTRAL_KEY');
    const res = await fetchWithTimeout('https://api.mistral.ai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${MISTRAL_API_KEY}` },
      signal,
      body: JSON.stringify({ model: 'mistral-small-latest', messages: msgs.map(m => ({ role: m.role, content: m.content })), temperature: 0.7 }),
    }, 6000);
    if (!res.ok) throw new Error(`Mistral ${res.status}`);
    const data = await res.json();
    return data.choices?.[0]?.message?.content;
  };

  const tryOpenRouterFallback = async (msgs, signal) => {
    if (!OPENROUTER_API_KEY) throw new Error('NO_OPENROUTER_KEY');
    const res = await fetchWithTimeout('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'HTTP-Referer': window.location.origin,
        'X-Title': 'ShahidGPT',
      },
      signal,
      body: JSON.stringify({ model: 'google/gemma-2-9b-it:free', messages: msgs.map(m => ({ role: m.role, content: m.content })) }),
    }, 6000);
    if (!res.ok) throw new Error(`OpenRouter ${res.status}`);
    const data = await res.json();
    return data.choices?.[0]?.message?.content;
  };

  const handleSend = useCallback(async (messageText) => {
    const text = (typeof messageText === 'string' ? messageText : input).trim();
    if (!text && !attachedFile) return;
    if (isLoading) return;

    stopSpeaking();
    abortControllerRef.current?.abort();
    const requestController = new AbortController();
    abortControllerRef.current = requestController;

    // Unlock audio context on every send (critical for mobile — must happen on user gesture)
    unlockAudio();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    setInput('');
    const currentFile = attachedFile;
    setAttachedFile(null);
    setFollowUps([]);

    const userMessage = { 
      role: 'user', 
      content: text || `Uploaded file: ${currentFile?.name}`, 
      file: currentFile ? { name: currentFile.name, size: currentFile.size } : null,
      id: nextMessageId()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    const userMsgCount = messages.length + 1;
    const sarcasmLevel = getSarcasmLevel(userMsgCount);
    let systemPrompt = `${BASE_SYSTEM_PROMPT}\n\nCURRENT PERSONALITY STAGE: Stage ${sarcasmLevel} (Use more playful sass as the chat continues, but keep factual answers accurate and useful).`;

    if (currentFile) {
      systemPrompt += `\n\nUSER FILE DETAIL: The user uploaded a file named "${currentFile.name}" of size ${(currentFile.size / 1024).toFixed(1)} KB. You must comment or mock this file name or type in your response.`;
    }

    const apiMsgs = [
      { role: 'system', content: systemPrompt },
      ...messages.slice(-9).map(m => ({
        role: m.role === 'user' ? 'user' : 'assistant',
        content: m.content,
      })),
      { 
        role: 'user', 
        content: currentFile 
          ? `${text}\n\n[Attached File: ${currentFile.name} (${(currentFile.size / 1024).toFixed(1)} KB)]\n\n(Remember to include the follow-up suggestions JSON)`
          : `${text}\n\n(Remember to include the follow-up suggestions JSON)` 
      },
    ];

    try {
      let raw = null;
      // 1. Groq (primary)
      try { raw = await tryGroqFallback(apiMsgs, requestController.signal); } catch {}
      // 2. Gemini
      if (!raw) try { raw = await tryGeminiFallback(apiMsgs, requestController.signal); } catch {}
      // 3. Mistral
      if (!raw) try { raw = await tryMistralFallback(apiMsgs, requestController.signal); } catch {}
      // 4. OpenRouter
      if (!raw) try { raw = await tryOpenRouterFallback(apiMsgs, requestController.signal); } catch {}

      if (!raw) throw new Error('ALL_FAILED');
      if (requestController.signal.aborted || !isOpenRef.current) return;

      const { text: aiText, suggestions } = parseMetadata(raw);
      setMessages(prev2 => [...prev2, { role: 'assistant', content: aiText, id: nextMessageId() }]);
      
      speakText(aiText);

      const meme = detectMeme(text) || detectMeme(aiText);
      if (meme) setActiveMeme(meme);

      setFollowUps(suggestions.length > 0 ? suggestions : [
        "Explain my sleep habits",
        "Why is doing nothing so hard?",
        "Give me a sassy quote",
        "Roast my life choices",
      ]);
    } catch {
      if (requestController.signal.aborted || !isOpenRef.current) return;
      const fallback = getRandomFallback();
      setMessages(prev2 => [...prev2, { role: 'assistant', content: fallback.text, id: nextMessageId() }]);
      speakText(fallback.text);
      setFollowUps(fallback.suggestions);
    } finally {
      if (abortControllerRef.current === requestController) {
        abortControllerRef.current = null;
      }
      if (isOpenRef.current) {
        setIsLoading(false);
      }
    }
  }, [input, isLoading, messages, attachedFile, speakText, stopSpeaking, nextMessageId, unlockAudio]);

  // Speech Recognition initialization
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'en-IN'; // Target Indian accent speech recognition

      rec.onstart = () => {
        setIsRecording(true);
        stopSpeaking();
      };

      rec.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInput(transcript);
        }
      };

      rec.onerror = (event) => {
        console.error("Speech recognition error", event.error);
        setIsRecording(false);
      };

      rec.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = rec;
    }
  }, []);

  const toggleSpeechRecognition = (e) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    // Unlock audio on every user gesture (critical for mobile)
    unlockAudio();

    if (!recognitionRef.current) {
      alert("Speech recognition is not supported in this browser. Please try Chrome or Safari.");
      return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
    } else {
      try {
        recognitionRef.current.start();
      } catch (err) {
        console.error("Failed to start speech recognition", err);
      }
    }
  };

  // Focus input
  useEffect(() => {
    if (isOpen && inputRef.current) inputRef.current.focus();
  }, [isOpen]);

  // Auto-resize textarea when input state changes (typing & speech)
  useEffect(() => {
    const textarea = inputRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
    }
  }, [input]);

  // Handle initial message
  useEffect(() => {
    if (isOpen && initialMessage && !sentInitialRef.current) {
      initialSendTimerRef.current = setTimeout(() => {
        sentInitialRef.current = true;
        handleSend(initialMessage);
      }, 0);
    }

    return () => {
      clearTimeout(initialSendTimerRef.current);
    };
  }, [isOpen, initialMessage, handleSend]);

  // Reset states on close
  useEffect(() => {
    if (!isOpen) {
      isOpenRef.current = false;
      sentInitialRef.current = false;
      clearTimeout(initialSendTimerRef.current);
      setAttachedFile(null);
      stopSpeaking();
      abortControllerRef.current?.abort();
      if (isRecording && recognitionRef.current) {
        recognitionRef.current.stop();
      }
    }
  }, [isOpen, isRecording, stopSpeaking]);

  useEffect(() => {
    return () => {
      isOpenRef.current = false;
      clearTimeout(initialSendTimerRef.current);
      abortControllerRef.current?.abort();
      stopSpeaking();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {}
      }
    };
  }, [stopSpeaking]);

  const handleClose = useCallback(() => {
    isOpenRef.current = false;
    clearTimeout(initialSendTimerRef.current);
    abortControllerRef.current?.abort();
    stopSpeaking();
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {}
    }
    onClose();
  }, [onClose, stopSpeaking]);

  const scrollToBottom = useCallback(() => {
    if (!scrollContainerRef.current) return;

    if (messages.length > 0) {
      const lastMessage = messages[messages.length - 1];
      if (lastMessage.role === 'assistant' && lastMessageRef.current) {
        const container = scrollContainerRef.current;
        const target = lastMessageRef.current;
        const targetOffsetTop = target.offsetTop;

        container.scrollTo({
          top: Math.max(0, targetOffsetTop - 80),
          behavior: 'smooth'
        });
        return;
      }
    }

    scrollContainerRef.current.scrollTo({
      top: scrollContainerRef.current.scrollHeight,
      behavior: 'smooth'
    });
  }, [messages]);

  // Scroll to bottom strictly when new messages load or loader activates
  useEffect(() => {
    if (messages.length > 0 || isLoading) {
      const t = setTimeout(scrollToBottom, 80);
      return () => clearTimeout(t);
    }
  }, [messages, isLoading, scrollToBottom]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const triggerFileSelector = (e) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setAttachedFile(e.target.files[0]);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
      className="fixed inset-0 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#050506]/85 backdrop-blur-xl cursor-pointer"
      style={{ zIndex: 99999 }}
    >
      <MemePopup meme={activeMeme} onDismiss={() => setActiveMeme(null)} />

      <motion.div
        initial={{ scale: 0.97, y: 12 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.97, y: 12 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:w-[min(92vw,42rem)] h-[100dvh] sm:h-[min(80vh,760px)] sm:max-h-[calc(100dvh-2rem)] flex flex-col bg-[#0b0b0c] rounded-none sm:rounded-[28px] overflow-hidden relative border border-white/[0.08] cursor-default"
        style={{
          boxShadow: '0 24px 80px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
          zIndex: 100000
        }}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          onClick={(e) => e.stopPropagation()} 
          className="hidden" 
        />

        {/* Soft atmospheric gradient background light spots */}
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none z-0" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-violet-500/10 blur-[120px] pointer-events-none z-0" />

        {/* Inline Style Absolute Gemini Colorful Line (Locked at Top) */}
        <div 
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '3px',
            background: 'linear-gradient(to right, #4285F4, #9B72CB, #10B981, #F4B400)',
            zIndex: 100002
          }} 
        />

        {/* Inline Style Absolute Header (Guarantees rendering exactly at the top of the container) */}
        <div 
          style={{
            position: 'absolute',
            top: '3px',
            left: 0,
            right: 0,
            height: '60px',
            backgroundColor: '#0f0f11',
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingLeft: '20px',
            paddingRight: '20px',
            zIndex: 100001
          }}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#4285F4]/10 to-[#9B72CB]/10 flex items-center justify-center border border-white/[0.04] shadow-[0_0_10px_rgba(6,182,212,0.15)]">
              <MiniRobotLogo className="w-5 h-5 drop-shadow-[0_0_6px_rgba(6,182,212,0.5)]" />
            </div>
            <div>
              <h3 className="text-xs font-semibold text-slate-100 tracking-tight font-space flex items-center gap-1">
                ShahidGPT <Sparkles className="w-3 h-3 text-violet-400" />
              </h3>
              <p className="text-[9px] text-slate-500 font-mono">
                {isLoading ? 'Formulating sass...' : 'Sassy Assistant Mode'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              type="button"
              onClick={() => {
                unlockAudio();
                if (voiceEnabled) {
                  pauseSpeaking();
                  setVoiceEnabled(false);
                } else {
                  setVoiceEnabled(true);
                  resumeSpeaking();
                }
              }}
              className="text-slate-400 hover:text-white hover:bg-white/5 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
              title={voiceEnabled ? "Mute Voice Responses" : "Unmute Voice Responses"}
            >
              {voiceEnabled ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button 
              type="button"
              onClick={handleClose} 
              aria-label="Close chat"
              title="Close chat"
              className="text-slate-400 hover:text-white rounded-full hover:bg-white/5 w-8 h-8 flex items-center justify-center transition-colors border border-white/5"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Chat Messages scroll area (pt-20 clears the absolute header + top line) */}
        <div 
          ref={scrollContainerRef}
          className="flex-grow overflow-y-auto px-6 pt-20 pb-6 relative z-10 no-scrollbar flex flex-col"
        >
          {messages.length === 0 ? (
            <div className="flex flex-col justify-center items-center flex-grow py-8 text-center">
              <div className="max-w-2xl w-full">
                {/* Large Animoji Logo Icon */}
                <div className="mb-6 flex justify-center">
                  <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                    <MiniRobotLogo className="w-10 h-10 drop-shadow-[0_0_8px_rgba(6,182,212,0.6)]" />
                  </div>
                </div>
                <h3 className="text-3xl font-medium tracking-tight mb-2 text-transparent bg-clip-text bg-gradient-to-r from-[#4285F4] via-[#9B72CB] to-[#10B981] font-space text-center">
                  Hello there.
                </h3>
                <h4 className="text-xl text-[#6f7377] font-space font-medium mb-8 text-center">
                  How can I ruin your productivity with some sassy truths?
                </h4>
                <div className="text-left">
                  <FollowUpPrompts prompts={followUps} onSelect={(p) => handleSend(p)} disabled={isLoading} />
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto w-full space-y-6 flex-grow">
              {messages.map((msg, i) => {
                const isLast = i === messages.length - 1;
                return (
                  <div key={msg.id || i} ref={isLast ? lastMessageRef : null}>
                    <ChatMessage message={msg} onSpeak={() => speakText(msg.content)} />
                  </div>
                );
              })}
              
              <AnimatePresence>
                {(isRecording || isSpeaking) && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="flex items-center gap-3 bg-white/[0.02] border border-white/[0.04] p-3 rounded-2xl max-w-xs"
                  >
                    <div className="flex gap-1 h-5 items-center">
                      {[1, 2, 3, 4, 5].map((bar) => (
                        <motion.div 
                          key={bar}
                          animate={{ 
                            height: isRecording 
                              ? [8, 20, 8]
                              : [6, 14, 6]
                          }}
                          transition={{ 
                            duration: 0.6, 
                            repeat: Infinity, 
                            delay: bar * 0.1,
                            ease: 'easeInOut' 
                          }}
                          className={`w-0.75 rounded-full ${isRecording ? 'bg-red-400' : 'bg-cyan-400'}`}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-mono text-slate-400">
                      {isRecording ? 'Listening to voice...' : 'Speaking response...'}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              {isLoading && (
                <div className="flex gap-4">
                  <div className="w-6 h-6 flex-shrink-0 flex items-center justify-center">
                    <MiniRobotLogo className="w-5 h-5 animate-pulse drop-shadow-[0_0_4px_rgba(6,182,212,0.5)]" />
                  </div>
                  <div className="text-slate-400 text-sm font-mono">
                    Formulating response...
                  </div>
                </div>
              )}
              {!isLoading && followUps.length > 0 && (
                <div className="ml-10">
                  <FollowUpPrompts prompts={followUps} onSelect={(p) => handleSend(p)} disabled={isLoading} />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Input Bar — Gemini Capsule Style */}
        <div className="p-6 bg-transparent relative z-10 border-t border-white/[0.03] shrink-0">
          <div className="max-w-3xl mx-auto w-full">
            
            {/* Attached file preview chip */}
            <AnimatePresence>
              {attachedFile && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="mb-3 inline-flex items-center gap-2.5 px-3 py-2 rounded-2xl bg-[#1e1f20]/90 border border-cyan-500/20 text-xs text-slate-200"
                >
                  <File className="w-4 h-4 text-cyan-400" />
                  <div className="max-w-[200px] truncate font-space">
                    {attachedFile.name}
                  </div>
                  <button 
                    type="button"
                    onClick={() => setAttachedFile(null)} 
                    className="p-1 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative flex items-end bg-[#1e1f20]/90 backdrop-blur-md rounded-[28px] px-5 py-3 border border-white/[0.04] focus-within:border-white/10 focus-within:shadow-[0_0_20px_rgba(255,255,255,0.03)] transition-all">
              <button 
                type="button"
                onClick={triggerFileSelector}
                className="text-slate-400 hover:text-white mr-3 hover:bg-white/5 p-1.5 rounded-full transition-colors flex-shrink-0"
              >
                <Plus className="w-5 h-5" />
              </button>

              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask me anything or upload a file..."
                disabled={isLoading}
                rows={1}
                className="flex-1 max-h-[120px] min-h-[40px] resize-none overflow-y-auto bg-transparent text-sm leading-5 text-slate-100 placeholder:text-slate-500 focus:outline-none pr-24 py-2 font-space whitespace-pre-wrap break-words"
              />

              {/* Speech Microphone Toggle Button */}
              <button 
                type="button"
                onClick={toggleSpeechRecognition}
                className={`absolute right-14 bottom-3 hover:bg-white/5 p-1.5 rounded-full transition-all flex-shrink-0 ${
                  isRecording 
                    ? 'text-red-400 animate-pulse bg-red-500/10 shadow-[0_0_10px_rgba(239,68,68,0.3)]' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>

              <button
                type="button"
                onClick={() => handleSend()}
                disabled={isLoading || (!input.trim() && !attachedFile)}
                className="absolute right-2 bottom-2.5 bg-transparent hover:bg-white/5 text-slate-300 hover:text-white rounded-full p-2.5 min-w-0 h-auto flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[10px] text-center text-[#444746] mt-3 font-space">
              ShahidGPT can make mistakes. Verify important info.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
