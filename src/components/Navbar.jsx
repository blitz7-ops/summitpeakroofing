import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Award, Shield, Menu, X, ArrowRight, Star } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Before & After', href: '#before-after' },
    { name: 'Process', href: '#process' },
    { name: 'Cost Estimator', href: '#estimator' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQs', href: '#faq' }
  ];

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of dynamic navbar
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
    <header className="fixed inset-x-0 top-0 z-50 flex flex-col transition-all duration-300">
      {/* 1. Floating Top Bar */}
      <div className={`bg-brand-primary text-slate-200 text-xs py-2 px-4 md:px-8 flex justify-between items-center transition-all duration-300 ${
        isScrolled ? 'h-0 py-0 opacity-0 overflow-hidden' : 'h-9 opacity-100'
      }`}>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 font-medium">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Emergency Repairs 24/7
          </span>
          <span className="hidden sm:inline text-slate-400">|</span>
          <a href="tel:5125550148" className="hidden sm:flex items-center gap-1 hover:text-brand-accent transition-colors">
            <Phone size={12} className="text-brand-accent" />
            (512) 555-0148
          </a>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 font-semibold text-white">
            <Star size={12} fill="#F59E0B" stroke="none" />
            <span>4.9 ★</span>
            <span className="text-slate-400 font-normal hidden xs:inline">(327 Reviews)</span>
          </div>
          <a
            href="#inspection"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('inspection');
            }}
            className="text-brand-accent hover:text-white transition-colors font-medium flex items-center gap-0.5"
          >
            Free Roof Inspection <ArrowRight size={10} className="inline ml-0.5" />
          </a>
        </div>
      </div>

      {/* 2. Sticky Navigation */}
      <nav className={`w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-brand-primary/90 backdrop-blur-md shadow-lg border-b border-white/5 py-3' 
          : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="relative h-10 w-10 flex items-center justify-center rounded-xl bg-brand-secondary text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
                <path d="m2 22 1-1h3l9-9 3 3-9 9H3l-1-1Z" />
                <path d="M14 6L8 12" />
                <path d="M20 3.5a2.1 2.1 0 0 0-3 3l.5.5-1.5 1.5-.5-.5a2.1 2.1 0 0 0-3 3l4 4a2.1 2.1 0 0 0 3-3l-.5-.5 1.5-1.5.5.5a2.1 2.1 0 0 0 3-3l-4-4Z" />
              </svg>
            </div>
            <div>
              <span className={`block font-display font-extrabold tracking-tight text-lg leading-none ${isScrolled ? 'text-white' : 'text-white'}`}>
                SUMMIT PEAK
              </span>
              <span className="block text-[9px] uppercase tracking-widest text-slate-400 font-semibold mt-0.5">
                Roofing Company
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href.substring(1));
                }}
                className={`relative font-medium text-sm transition-colors duration-300 py-1.5 ${
                  isScrolled ? 'text-slate-300 hover:text-white' : 'text-slate-200 hover:text-white'
                } group`}
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-accent transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* CTAs */}
          <div className="hidden sm:flex items-center gap-4">
            <a
              href="tel:5125550148"
              className={`flex items-center gap-1.5 font-semibold text-sm transition-colors ${
                isScrolled ? 'text-white hover:text-brand-accent' : 'text-white hover:text-brand-accent'
              }`}
            >
              <Phone size={14} className="text-brand-accent animate-pulse" />
              (512) 555-0148
            </a>
            <a
              href="#inspection"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('inspection');
              }}
              className="accent-btn bg-brand-accent hover:bg-amber-400 text-brand-primary font-bold text-sm px-5 py-2.5 rounded-xl hover-lift flex items-center gap-1"
            >
              <span>Get Free Estimate</span>
              <ArrowRight size={14} />
            </a>
          </div>

          {/* Hamburger Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden text-white hover:text-slate-300 p-1.5 rounded-lg border border-slate-700/30 bg-slate-900/40 backdrop-blur-md"
            aria-label="Toggle Menu"
          >
            <Menu size={20} />
          </button>
        </div>
      </nav>

      {/* 3. Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 lg:hidden bg-brand-primary/95 backdrop-blur-lg flex flex-col"
          >
            {/* Header in Drawer */}
            <div className="flex items-center justify-between px-4 py-5 border-b border-slate-800/60">
              <div className="flex items-center gap-2">
                <div className="h-9 w-9 flex items-center justify-center rounded-xl bg-brand-secondary text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                    <path d="m2 22 1-1h3l9-9 3 3-9 9H3l-1-1Z" />
                    <path d="M14 6L8 12" />
                    <path d="M20 3.5a2.1 2.1 0 0 0-3 3l.5.5-1.5 1.5-.5-.5a2.1 2.1 0 0 0-3 3l4 4a2.1 2.1 0 0 0 3-3l-.5-.5 1.5-1.5.5.5a2.1 2.1 0 0 0 3-3l-4-4Z" />
                  </svg>
                </div>
                <span className="font-display font-bold text-white text-base tracking-tight">
                  SUMMIT PEAK ROOFING
                </span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-white hover:text-slate-300 p-1.5 rounded-lg border border-slate-800 bg-slate-900/60"
              >
                <X size={20} />
              </button>
            </div>

            {/* Links */}
            <div className="flex-1 flex flex-col justify-center px-6 space-y-6">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href.substring(1));
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="font-display font-bold text-2xl text-slate-200 hover:text-brand-accent transition-colors py-2 block border-b border-slate-800/40"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>

            {/* Sticky call actions in drawer footer */}
            <div className="p-6 bg-slate-950/40 border-t border-slate-800/60 space-y-4">
              <a
                href="tel:5125550148"
                className="w-full flex items-center justify-center gap-2 py-3.5 border border-slate-800 rounded-xl font-bold text-white hover:bg-slate-900 transition-colors"
              >
                <Phone size={16} className="text-brand-accent animate-pulse" />
                <span>Call (512) 555-0148</span>
              </a>
              <a
                href="#inspection"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('inspection');
                }}
                className="w-full bg-brand-accent text-brand-primary font-bold text-center block py-4 rounded-xl shadow-lg shadow-amber-500/20"
              >
                Request Free Estimate
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
