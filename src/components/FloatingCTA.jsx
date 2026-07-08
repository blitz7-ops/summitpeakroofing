import React, { useEffect, useState } from 'react';
import { Phone, Calendar, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const scrollToForm = (e) => {
    e.preventDefault();
    const target = document.getElementById('inspection');
    if (target) {
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Mobile Sticky bottom navigation bar (hidden on tablets/desktops) */}
      <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden p-3 bg-white/80 backdrop-blur-md border-t border-slate-100 flex gap-3 shadow-lg">
        <a
          href="tel:5125550148"
          className="flex-1 py-3 px-4 bg-brand-primary text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 shadow active:scale-[0.98] transition-transform"
        >
          <Phone size={14} className="animate-pulse text-brand-accent" />
          <span>Call Us</span>
        </a>
        <a
          href="#inspection"
          onClick={scrollToForm}
          className="flex-1 py-3 px-4 bg-brand-accent text-brand-primary font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 shadow active:scale-[0.98] transition-transform"
        >
          <Calendar size={14} />
          <span>Free Estimate</span>
        </a>
      </div>

      {/* Back To Top Floating Circular button */}
      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ opacity: 0, y: 15, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed right-4 bottom-20 lg:bottom-6 z-40 h-11 w-11 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-transform"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
