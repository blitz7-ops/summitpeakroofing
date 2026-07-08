import React from 'react';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter, ShieldAlert } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScroll = (id) => {
    const target = document.getElementById(id);
    if (target) {
      const offset = 80;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-brand-dark text-slate-400 text-sm border-t border-slate-900">
      {/* Upper Footer: Branding & Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 text-left">
        
        {/* Brand block */}
        <div className="lg:col-span-4 space-y-6">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 flex items-center justify-center rounded-xl bg-brand-secondary text-white">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                <path d="m2 22 1-1h3l9-9 3 3-9 9H3l-1-1Z" />
                <path d="M14 6L8 12" />
                <path d="M20 3.5a2.1 2.1 0 0 0-3 3l.5.5-1.5 1.5-.5-.5a2.1 2.1 0 0 0-3 3l4 4a2.1 2.1 0 0 0 3-3l-.5-.5 1.5-1.5.5.5a2.1 2.1 0 0 0 3-3l-4-4Z" />
              </svg>
            </div>
            <div>
              <span className="block font-display font-black text-white text-base tracking-tight leading-none">
                SUMMIT PEAK
              </span>
              <span className="block text-[8px] uppercase tracking-widest text-slate-500 font-bold mt-0.5">
                Roofing Company
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed font-normal">
            Summit Peak Roofing is Austin's premium roofing contractor. Providing storm repairs, installations, and claim assistance built to protect families for generations.
          </p>

          {/* Socials */}
          <div className="flex items-center gap-3">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="h-8 w-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-brand-secondary hover:text-white flex items-center justify-center transition-colors">
              <Facebook size={14} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="h-8 w-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-brand-secondary hover:text-white flex items-center justify-center transition-colors">
              <Instagram size={14} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="h-8 w-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-brand-secondary hover:text-white flex items-center justify-center transition-colors">
              <Twitter size={14} />
            </a>
          </div>
        </div>

        {/* Services Links */}
        <div className="lg:col-span-3 space-y-4">
          <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider">Services</h3>
          <ul className="space-y-2.5 text-xs font-medium">
            <li>
              <a href="#services" onClick={(e) => { e.preventDefault(); handleScroll('services'); }} className="hover:text-white transition-colors">
                Residential Asphalt Roofs
              </a>
            </li>
            <li>
              <a href="#services" onClick={(e) => { e.preventDefault(); handleScroll('services'); }} className="hover:text-white transition-colors">
                Standing Seam Metal Roofs
              </a>
            </li>
            <li>
              <a href="#services" onClick={(e) => { e.preventDefault(); handleScroll('services'); }} className="hover:text-white transition-colors">
                Commercial Flat TPO Systems
              </a>
            </li>
            <li>
              <a href="#services" onClick={(e) => { e.preventDefault(); handleScroll('services'); }} className="hover:text-white transition-colors">
                Emergency Leak Repairs
              </a>
            </li>
            <li>
              <a href="#services" onClick={(e) => { e.preventDefault(); handleScroll('services'); }} className="hover:text-white transition-colors">
                Storm Damage Inspections
              </a>
            </li>
          </ul>
        </div>

        {/* Quick Navigation links */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider">Quick Links</h3>
          <ul className="space-y-2.5 text-xs font-medium">
            <li>
              <a href="#why-us" onClick={(e) => { e.preventDefault(); handleScroll('why-us'); }} className="hover:text-white transition-colors">
                Why Choose Us
              </a>
            </li>
            <li>
              <a href="#before-after" onClick={(e) => { e.preventDefault(); handleScroll('before-after'); }} className="hover:text-white transition-colors">
                Before & After Gallery
              </a>
            </li>
            <li>
              <a href="#estimator" onClick={(e) => { e.preventDefault(); handleScroll('estimator'); }} className="hover:text-white transition-colors">
                Interactive Cost Calculator
              </a>
            </li>
            <li>
              <a href="#faq" onClick={(e) => { e.preventDefault(); handleScroll('faq'); }} className="hover:text-white transition-colors">
                FAQ Help Center
              </a>
            </li>
          </ul>
        </div>

        {/* Local Office Details */}
        <div className="lg:col-span-3 space-y-4 text-xs font-medium">
          <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider">Local Office</h3>
          
          <div className="space-y-3.5">
            <div className="flex items-start gap-2">
              <MapPin size={14} className="text-brand-secondary shrink-0 mt-0.5" />
              <span>
                1201 San Jacinto Blvd<br />
                Austin, TX 78701
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <Phone size={14} className="text-brand-secondary shrink-0" />
              <a href="tel:5125550148" className="hover:text-white transition-colors">
                (512) 555-0148
              </a>
            </div>

            <div className="flex items-center gap-2">
              <Mail size={14} className="text-brand-secondary shrink-0" />
              <a href="mailto:info@summitpeakroofing.com" className="hover:text-white transition-colors">
                info@summitpeakroofing.com
              </a>
            </div>

            <div className="flex items-start gap-2 text-slate-400">
              <Clock size={14} className="text-brand-secondary shrink-0 mt-0.5" />
              <span>
                Monday - Saturday<br />
                7:00 AM - 7:00 PM
              </span>
            </div>
            
            <div className="flex items-center gap-1.5 font-bold text-rose-400">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-ping"></span>
              <span>24/7 Emergency Line Active</span>
            </div>
          </div>
        </div>

      </div>

      {/* Sub Footer: Copyright & Legal */}
      <div className="border-t border-slate-900 bg-brand-dark/50 py-8 text-xs font-semibold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-500">
          <div>
            © {currentYear} Summit Peak Roofing. All rights reserved. Austin, TX.
          </div>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-slate-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
