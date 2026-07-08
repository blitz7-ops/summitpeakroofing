import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, Users, CheckCircle, Phone, ArrowRight, Star } from 'lucide-react';

function AnimatedCounter({ value, duration = 2 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value.replace(/[,+]/g, ''));
    if (start === end) return;

    const totalMiliseconds = duration * 1000;
    const intervalTime = 30;
    const totalSteps = totalMiliseconds / intervalTime;
    const increment = end / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(Math.floor(start));
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [value, duration]);

  // Format count to locale string with appropriate suffixes
  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k+';
    }
    return num + '+';
  };

  return <span>{formatNumber(count)}</span>;
}

export default function Hero() {
  const stats = [
    { label: 'Properties Protected', value: '4800+' },
    { label: 'Storm Repairs Completed', value: '1200+' },
    { label: 'Projects Finished', value: '3500+' },
    { label: 'Satisfied Customers', value: '3200+' }
  ];

  const badges = [
    { text: 'Licensed', icon: Shield },
    { text: 'Bonded', icon: Award },
    { text: 'Insured', icon: CheckCircle }
  ];

  const handleCTA = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-brand-primary pt-24 pb-16 md:py-32">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
          alt="Premium Austin Architecture"
          className="w-full h-full object-cover object-center opacity-40 scale-105 filter blur-[1px]"
          loading="eager"
        />
        {/* Cinematic Linear Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-primary via-brand-primary/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-primary via-brand-primary/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Content */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Live Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap items-center gap-3"
            >
              {badges.map((badge, index) => {
                const IconComponent = badge.icon;
                return (
                  <div
                    key={badge.text}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/10 backdrop-blur-md text-white border border-white/15"
                  >
                    <IconComponent size={12} className="text-brand-accent" />
                    <span>{badge.text}</span>
                  </div>
                );
              })}
              <div className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-500/10 backdrop-blur-md text-blue-300 border border-blue-500/20">
                <Star size={11} fill="currentColor" stroke="none" className="text-brand-accent animate-pulse" />
                <span>327+ Reviews</span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]"
            >
              Austin's Most Trusted <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-brand-accent">
                Roofing Experts
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg sm:text-xl text-slate-300 max-w-xl font-normal leading-relaxed"
            >
              Protect your home with premium roofing solutions backed by 18+ years of experience, a lifetime warranty, and hundreds of satisfied homeowners in Central Texas.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col xs:flex-row items-stretch xs:items-center gap-4 pt-2"
            >
              <a
                href="#inspection"
                onClick={(e) => handleCTA(e, 'inspection')}
                className="accent-btn bg-brand-accent hover:bg-amber-400 text-brand-primary font-bold text-center px-8 py-4 rounded-xl text-base hover-lift pulse-glow flex items-center justify-center gap-2"
              >
                <span>Get Free Inspection</span>
                <ArrowRight size={18} />
              </a>
              <a
                href="tel:5125550148"
                className="glow-btn bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-center px-8 py-4 rounded-xl text-base hover-lift flex items-center justify-center gap-2"
              >
                <Phone size={18} className="text-brand-accent animate-pulse" />
                <span>Call (512) 555-0148</span>
              </a>
            </motion.div>
          </div>

          {/* Hero Floating Visual Card / Lead Generator Hook */}
          <div className="lg:col-span-5 hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="glass-card bg-white/5 border border-white/10 p-8 rounded-3xl relative overflow-hidden"
            >
              {/* Background gradient flare */}
              <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-blue-500/20 blur-3xl"></div>
              <div className="absolute -left-20 -bottom-20 h-40 w-40 rounded-full bg-amber-500/10 blur-3xl"></div>

              <div className="relative z-10 space-y-6 text-white">
                <div className="h-12 w-12 rounded-2xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Shield size={24} />
                </div>
                <h3 className="font-display font-bold text-2xl tracking-tight">The Summit Peak Guarantee</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  We don't just patch holes. We build permanent defense systems for Austin homes. Fully backed by our exclusive lifetime warranty and handled directly by our certified in-house craftsmen.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-3 text-sm text-slate-200">
                    <div className="h-5 w-5 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                      ✓
                    </div>
                    <span>Zero Down Financing Available</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-200">
                    <div className="h-5 w-5 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                      ✓
                    </div>
                    <span>A+ Rated on BBB & Licensed in TX</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-200">
                    <div className="h-5 w-5 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                      ✓
                    </div>
                    <span>Direct Insurance Deductible Assistance</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <span className="block text-2xl font-bold text-brand-accent">18+ Years</span>
                    <span className="text-xs uppercase tracking-wider text-slate-400">Of Local Integrity</span>
                  </div>
                  <a
                    href="#estimator"
                    onClick={(e) => handleCTA(e, 'estimator')}
                    className="text-xs text-blue-400 hover:text-blue-300 font-bold uppercase tracking-wider flex items-center gap-1 group"
                  >
                    <span>Try Cost Estimator</span>
                    <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* 4. Statistics Counters Row */}
        <div className="mt-16 md:mt-24 border-t border-white/10 pt-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + idx * 0.1 }}
                className="text-center md:text-left"
              >
                <span className="block font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  <AnimatedCounter value={stat.value} />
                </span>
                <span className="block text-xs sm:text-sm text-slate-400 mt-1 font-medium">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
