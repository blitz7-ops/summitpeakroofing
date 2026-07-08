import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Phone, ShieldCheck } from 'lucide-react';

export default function ExitIntentPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    // Check if user already saw it in this session
    const shown = sessionStorage.getItem('exitIntentShown');
    if (shown) {
      setHasShown(true);
    }

    const handleMouseLeave = (e) => {
      if (hasShown) return;
      
      // Trigger when mouse moves out of top viewport (standard exit gesture)
      if (e.clientY < 20) {
        setIsOpen(true);
        setHasShown(true);
        sessionStorage.setItem('exitIntentShown', 'true');
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShown]);

  const handleClaim = () => {
    setIsOpen(false);
    const target = document.getElementById('inspection');
    if (target) {
      // Find the message text box in lead capture and pre-fill it with voucher code
      const textarea = document.getElementsByName('message')[0];
      if (textarea) {
        textarea.value = "Please apply my $500 Roof Replacement voucher. Code: SUMMIT500";
      }
      
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          {/* Dialog Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md bg-white border border-slate-100 p-8 rounded-3xl shadow-2xl z-10 text-center overflow-hidden"
          >
            {/* Ambient visual gradient */}
            <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl"></div>
            
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-brand-primary p-1.5 rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors"
              aria-label="Close dialog"
            >
              <X size={16} />
            </button>

            {/* Icon */}
            <div className="mx-auto h-14 w-14 rounded-2xl bg-amber-50 border border-amber-100 text-brand-accent flex items-center justify-center mb-6">
              <Sparkles size={24} className="animate-pulse" />
            </div>

            {/* Text details */}
            <span className="text-[10px] uppercase font-bold tracking-widest text-brand-secondary px-2.5 py-1 rounded-full bg-blue-50 border border-blue-100 inline-block mb-3">
              Wait! Special Offer
            </span>
            
            <h3 className="font-display font-black text-2xl text-brand-primary tracking-tight leading-tight mb-2">
              Save $500 On Your <br />
              New Roof Replacement
            </h3>
            
            <p className="text-xs text-slate-500 leading-relaxed font-normal mb-6">
              Don't leave without securing your savings. Lock in this voucher code with your free inspection request today. Offer valid for Austin homeowners.
            </p>

            {/* Voucher Box */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 border-dashed mb-6 select-all font-mono font-bold text-lg text-brand-primary tracking-wider flex justify-between items-center px-6">
              <span className="text-slate-400 font-sans text-xs uppercase tracking-widest font-bold">Code</span>
              <span>SUMMIT500</span>
            </div>

            {/* CTAs */}
            <div className="space-y-3">
              <button
                onClick={handleClaim}
                className="w-full py-4 bg-brand-accent hover:bg-amber-400 text-brand-primary font-extrabold text-sm rounded-xl transition-all active:scale-95 shadow-md shadow-amber-500/10"
              >
                Claim My $500 Voucher
              </button>
              
              <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 font-semibold">
                <ShieldCheck size={12} className="text-emerald-500" />
                <span>Expires: Saturday, 7:00 PM</span>
              </div>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
