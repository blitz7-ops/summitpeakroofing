import React from 'react';
import { MapPin, ShieldCheck, Phone, CheckCircle2 } from 'lucide-react';

export default function ServiceAreaMap() {
  const cities = [
    'Austin',
    'Round Rock',
    'Pflugerville',
    'Georgetown',
    'Cedar Park',
    'Lakeway',
    'Leander',
    'Bee Cave',
    'West Lake Hills',
    'Kyle & Buda'
  ];

  return (
    <section className="py-20 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text / Coverage list */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 border border-blue-100 text-brand-secondary">
              <MapPin size={14} className="text-brand-secondary" />
              <span>Service Radius</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-primary tracking-tight leading-none">
              Serving Austin & <br />
              All Surrounding Areas
            </h2>

            <p className="text-sm sm:text-base text-slate-500 leading-relaxed font-normal">
              Based in the heart of Austin, Summit Peak Roofing operates a fleet of service vehicles covering a <strong>50-mile radius</strong> across Central Texas. Wherever you are, we ensure prompt arrival and localized storm repairs.
            </p>

            {/* Checklist */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {cities.map((city) => (
                <div key={city} className="flex items-center gap-2 text-xs font-bold text-slate-700">
                  <CheckCircle2 size={14} className="text-brand-secondary shrink-0" />
                  <span>{city}</span>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-slate-100 flex flex-col xs:flex-row gap-4 items-stretch xs:items-center">
              <a
                href="tel:5125550148"
                className="px-6 py-3.5 bg-brand-primary hover:bg-brand-secondary text-white font-bold text-sm rounded-xl text-center flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md shadow-slate-900/10"
              >
                <Phone size={14} className="animate-pulse" />
                <span>Call (512) 555-0148</span>
              </a>
              <div className="text-left xs:pl-2">
                <span className="block text-[9px] uppercase tracking-wider text-slate-400 font-bold">Need rapid dispatch?</span>
                <span className="block text-xs font-semibold text-slate-600">Typically on-site in 2 hours.</span>
              </div>
            </div>
          </div>

          {/* Right Map Embed / Graphic Visual */}
          <div className="lg:col-span-7 h-[350px] md:h-[450px] rounded-3xl overflow-hidden shadow-premium border border-slate-100 relative group">
            {/* Grayscale Styled Google Map Iframe for Austin, TX */}
            <iframe
              title="Summit Peak Roofing Austin Service Area"
              src="https://maps.google.com/maps?q=Austin,TX&t=&z=11&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(1) contrast(1.1) opacity(0.85)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            
            {/* Map Area Radius overlay badge */}
            <div className="absolute top-4 left-4 bg-brand-primary/95 backdrop-blur-md text-white border border-white/10 px-4 py-2.5 rounded-2xl shadow-lg text-left">
              <span className="block text-[9px] uppercase font-bold tracking-widest text-slate-400">Coverage Radius</span>
              <span className="block text-sm font-extrabold text-brand-accent">Within 50 Miles of Austin</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
