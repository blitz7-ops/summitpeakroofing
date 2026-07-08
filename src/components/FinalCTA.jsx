import React from 'react';
import { Phone, ArrowRight, ShieldCheck } from 'lucide-react';

export default function FinalCTA() {
  const handleScrollToForm = () => {
    const target = document.getElementById('inspection');
    if (target) {
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-20 md:py-28 bg-brand-primary text-white relative overflow-hidden text-center">
      {/* Dynamic graphic ambient elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-500/10 blur-3xl -z-10"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-none">
          Ready to Protect <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-brand-accent">
            Your Biggest Investment?
          </span>
        </h2>
        
        <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto font-normal leading-relaxed">
          Don't wait for the next heavy Austin storm. Get your free professional inspection today. Secure your quote with zero obligations.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 max-w-md mx-auto pt-2">
          <button
            onClick={handleScrollToForm}
            className="accent-btn bg-brand-accent hover:bg-amber-400 text-brand-primary font-bold text-center px-8 py-4 rounded-xl text-base hover-lift flex items-center justify-center gap-2 shadow-lg"
          >
            <span>Book Free Inspection</span>
            <ArrowRight size={18} />
          </button>
          
          <a
            href="tel:5125550148"
            className="glow-btn bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-center px-8 py-4 rounded-xl text-base hover-lift flex items-center justify-center gap-2"
          >
            <Phone size={18} className="text-brand-accent animate-pulse" />
            <span>Call (512) 555-0148</span>
          </a>
        </div>

        {/* Small trust badges */}
        <div className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-semibold">
          <div className="flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-brand-accent" />
            <span>Licensed & Insured</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-brand-accent" />
            <span>Lifetime Workmanship Guarantee</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-brand-accent" />
            <span>4.9★ Google Rated</span>
          </div>
        </div>
      </div>
    </section>
  );
}
