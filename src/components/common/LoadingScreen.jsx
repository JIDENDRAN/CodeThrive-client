import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const LoadingScreen = ({ isLoading, onComplete }) => {
  useEffect(() => {
    if (!isLoading) return;

    const timer = setTimeout(() => {
      if (onComplete) onComplete();
    }, 1500);

    return () => clearTimeout(timer);
  }, [isLoading, onComplete]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="codethrive-loader"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            opacity: 0.98,
            transition: { duration: 0.65, ease: [0.77, 0, 0.175, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden select-none bg-[#1E1B4B]"
          style={{
            background:
              'linear-gradient(135deg, #0F172A 0%, #1E1B4B 48%, #0369A1 100%)',
          }}
        >
          {/* Subtle Architectural Grid Overlay */}
          <div
            className="absolute inset-0 opacity-[0.12] pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(56, 189, 248, 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(129, 140, 248, 0.25) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          {/* Soft Ambient Glows */}
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[320px] bg-sky-400/25 blur-[130px] pointer-events-none"
          />
          <motion.div
            animate={{ scale: [1.08, 0.96, 1.08], opacity: [0.25, 0.42, 0.25] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-1/4 right-1/3 w-[400px] h-[280px] bg-purple-500/25 blur-[130px] pointer-events-none"
          />

          {/* Center Content */}
          <div className="relative z-10 flex flex-col items-center justify-center px-6 w-full max-w-md">
            {/* Clean Floating Brand Symbol */}
            <motion.div
              initial={{ opacity: 0, scale: 0.75, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
              transition={{
                opacity: { duration: 0.45, ease: 'easeOut' },
                scale: { type: 'spring', stiffness: 260, damping: 20 },
                y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="relative mb-6 flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-sky-400/30 blur-2xl pointer-events-none" />
              <img
                src="/brand-symbol-transparent.png"
                alt="CodeThrive Infotech"
                className="relative w-20 h-20 sm:w-24 sm:h-24 object-contain drop-shadow-[0_12px_30px_rgba(56,189,248,0.45)]"
                onError={(e) => {
                  e.target.src = '/logo.png';
                }}
              />
            </motion.div>

            {/* Brand Title + Expanding Accent Line */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-center space-y-2 w-full"
            >
              <h1
                className="font-editorial text-2xl sm:text-4xl font-black tracking-tight"
                style={{ color: '#FFFFFF' }}
              >
                CODETHRIVE{' '}
                <span
                  className="text-transparent bg-clip-text"
                  style={{
                    backgroundImage:
                      'linear-gradient(90deg, #38BDF8 0%, #A5B4FC 50%, #F5CF60 100%)',
                  }}
                >
                  INFOTECH
                </span>
              </h1>

              {/* Expanding Center Hairline */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto h-[2px] w-48 sm:w-64"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, #38BDF8 35%, #F5CF60 65%, transparent 100%)',
                }}
              />

              <motion.p
                initial={{ opacity: 0, letterSpacing: '0.15em' }}
                animate={{ opacity: 1, letterSpacing: '0.28em' }}
                transition={{ duration: 0.7, delay: 0.22, ease: 'easeOut' }}
                className="text-[10px] sm:text-xs font-extrabold uppercase pt-0.5"
                style={{ color: 'rgba(224, 242, 254, 0.85)' }}
              >
                Progress. Cultivate. Innovate.
              </motion.p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
