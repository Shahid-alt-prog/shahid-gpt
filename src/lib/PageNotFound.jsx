import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function PageNotFound() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#040810]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-sm w-full text-center"
      >
        <div className="text-8xl font-bold font-mono mb-4"
          style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          404
        </div>
        <h1 className="text-2xl font-semibold text-slate-100 mb-3 font-space">Page Not Found</h1>
        <p className="text-slate-500 text-sm font-mono mb-8 leading-relaxed">
          <span className="text-cyan-400/80">{location.pathname}</span> doesn't exist.<br />
          Even I couldn't overthink my way to this one.
        </p>
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-cyan-300 border border-cyan-500/25 bg-cyan-500/10 hover:bg-cyan-500/15 hover:border-cyan-500/40 transition-all duration-200"
        >
          ← Go Home
        </button>
      </motion.div>
    </div>
  );
}
