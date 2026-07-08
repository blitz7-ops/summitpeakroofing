import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const duration = 1200; // 1.2s total loading time
    const intervalTime = 15;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsDone(true);
            if (onComplete) onComplete();
          }, 300);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-brand-primary"
        >
          {/* Logo Wireframe Animation */}
          <div className="relative mb-6 h-20 w-20">
            <motion.svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#2563EB"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-full w-full"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, ease: "easeInOut" }}
            >
              {/* Roof Ridge */}
              <path d="M2 17L12 4l10 13" />
              {/* Chimney */}
              <path d="M17 5v5" />
              {/* Foundation base line */}
              <path d="M4 17h16" />
              {/* Support pillar center */}
              <path d="M12 4v13" fill="none" strokeDasharray="3,3" />
            </motion.svg>
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.15 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <div className="h-10 w-10 rounded-full bg-brand-secondary blur-lg"></div>
            </motion.div>
          </div>

          {/* Typography */}
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-display text-xl font-bold tracking-wider text-white"
          >
            SUMMIT PEAK
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.6, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-1 text-xs uppercase tracking-widest text-slate-300"
          >
            Roofing Excellence
          </motion.p>

          {/* Progress Bar Container */}
          <div className="mt-8 w-48 overflow-hidden rounded-full bg-slate-800 p-[2px]">
            <motion.div
              className="h-1.5 rounded-full bg-gradient-to-r from-brand-secondary to-brand-accent"
              style={{ width: `${progress}%` }}
            />
          </div>

          <motion.span
            className="mt-2 font-display text-sm font-semibold text-slate-400"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            {Math.round(progress)}%
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
