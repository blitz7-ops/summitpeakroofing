import React from 'react';
import { motion } from 'framer-motion';

export default function TrustLogos() {
  // Stylized monochrome vector SVGs representing premium roofing manufacturers
  const brands = [
    {
      name: 'Owens Corning',
      svg: (
        <svg viewBox="0 0 200 50" fill="currentColor" className="h-7 md:h-8">
          <text x="10" y="32" fontFamily="sans-serif" fontWeight="900" fontSize="20" letterSpacing="1">OWENS CORNING</text>
          <path d="M10 38h175M10 12h175" stroke="currentColor" strokeWidth="2" />
        </svg>
      )
    },
    {
      name: 'GAF',
      svg: (
        <svg viewBox="0 0 120 50" fill="currentColor" className="h-7 md:h-9">
          <polygon points="10,40 30,10 90,10 110,40" stroke="currentColor" strokeWidth="3" fill="none" />
          <text x="35" y="34" fontFamily="sans-serif" fontWeight="900" fontSize="24" letterSpacing="2">GAF</text>
        </svg>
      )
    },
    {
      name: 'CertainTeed',
      svg: (
        <svg viewBox="0 0 180 50" fill="currentColor" className="h-7 md:h-8">
          <rect x="10" y="10" width="160" height="30" rx="3" stroke="currentColor" strokeWidth="2.5" fill="none" />
          <text x="22" y="31" fontFamily="sans-serif" fontWeight="800" fontSize="15" letterSpacing="1.5">CertainTeed</text>
        </svg>
      )
    },
    {
      name: 'IKO',
      svg: (
        <svg viewBox="0 0 100 50" fill="currentColor" className="h-7 md:h-8">
          <polygon points="10,38 50,12 90,38" fill="none" stroke="currentColor" strokeWidth="3" />
          <text x="38" y="36" fontFamily="sans-serif" fontWeight="900" fontSize="18">IKO</text>
        </svg>
      )
    },
    {
      name: 'Atlas Roofing',
      svg: (
        <svg viewBox="0 0 160 50" fill="currentColor" className="h-7 md:h-8">
          <circle cx="25" cy="25" r="14" stroke="currentColor" strokeWidth="2.5" fill="none" />
          <text x="50" y="32" fontFamily="sans-serif" fontWeight="800" fontSize="18" letterSpacing="2">ATLAS</text>
        </svg>
      )
    }
  ];

  return (
    <section className="bg-slate-50 py-10 border-y border-slate-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400 mb-8">
          Certified Installer of North America's Leading Roofing Brands
        </p>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 items-center justify-items-center opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {brands.map((brand, index) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="text-slate-500 hover:text-brand-secondary transition-colors duration-300 cursor-pointer"
              title={`${brand.name} Certified`}
            >
              {brand.svg}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
