import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone, ShieldAlert, Clock, Info } from 'lucide-react';

export default function EmergencyCTA() {
  const [timeLeft, setTimeLeft] = useState(7200); // 2 hours in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          return 7200; // Reset countdown for demo purposes
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-brand-primary via-slate-900 to-rose-950 text-white relative overflow-hidden">
      {/* Decorative storm clouds overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-rose-500/10 via-transparent to-transparent"></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-md relative">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-500/10 border border-rose-500/20 text-rose-400">
                <ShieldAlert size={12} className="animate-bounce" />
                <span>Urgent Storm Alert</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-none text-white">
                Storm Damage or Leaking Roof?
              </h2>

              <p className="text-sm sm:text-base text-slate-300 max-w-xl font-normal leading-relaxed">
                Central Texas winds and hail can compromise shingles in minutes. Don't wait for mold to set in. Our rapid-dispatch teams are standing by in Austin for emergency roof inspection, leak tarping, and direct insurance mitigation.
              </p>

              {/* Urgency indicators */}
              <div className="flex flex-wrap items-center gap-6 pt-2">
                <div className="flex items-center gap-2 text-sm text-amber-400 font-semibold">
                  <Clock size={16} />
                  <span>Next dispatch slot leaves in:</span>
                  <span className="bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded font-display text-base tracking-wider text-amber-300">
                    {formatTime(timeLeft)}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-300 font-semibold">
                  <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping"></span>
                  <span>2 emergency spots remaining today</span>
                </div>
              </div>
            </div>

            {/* Right CTAs */}
            <div className="lg:col-span-5 flex flex-col justify-center items-stretch space-y-4">
              {/* Emergency Call Button */}
              <a
                href="tel:5125550148"
                className="w-full text-center py-5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-lg rounded-2xl flex items-center justify-center gap-3 shadow-xl shadow-rose-600/20 hover:scale-[1.02] active:scale-[0.98] transition-all pulse-glow duration-300 border border-rose-500/40"
              >
                <Phone size={22} className="animate-pulse" />
                <span>Call Emergency Line Now</span>
              </a>

              {/* Sub CTA to book inspection online */}
              <a
                href="#inspection"
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.getElementById('inspection');
                  if (target) {
                    window.scrollTo({
                      top: target.getBoundingClientRect().top + window.scrollY - 80,
                      behavior: 'smooth'
                    });
                  }
                }}
                className="w-full text-center py-4 bg-white/10 hover:bg-white/15 text-white border border-white/15 font-semibold text-sm rounded-xl transition-all duration-300 hover-lift"
              >
                Book Inspection Online
              </a>

              {/* Insurance Trust Statement */}
              <div className="flex items-start gap-2 text-[11px] text-slate-400 font-medium px-1">
                <Info size={12} className="text-slate-500 shrink-0 mt-0.5" />
                <span>We coordinate directly with all major insurance companies (State Farm, Allstate, USAA, Liberty Mutual) to request full claim replacements.</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
