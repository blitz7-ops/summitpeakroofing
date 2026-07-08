import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftRight, CheckCircle2 } from 'lucide-react';

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    
    if (isDragging) {
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchend', handleMouseUp);
    }
    
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <section id="before-after" className="py-20 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-secondary px-3 py-1 rounded-full bg-blue-50 border border-blue-100 inline-block mb-4">
            See the Transformation
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-primary tracking-tight">
            Summit Peak Craftsmanship In Action
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-500">
            Drag the handle to compare a severely weathered, storm-damaged roof with our finished architectural asphalt shingle system.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Slider Element */}
          <div className="lg:col-span-8 flex justify-center">
            <div
              ref={containerRef}
              className="relative w-full max-w-2xl h-[300px] sm:h-[400px] md:h-[450px] rounded-3xl overflow-hidden shadow-2xl select-none cursor-ew-resize border border-slate-100"
              onMouseDown={() => setIsDragging(true)}
              onTouchStart={() => setIsDragging(true)}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
            >
              {/* After Image (Background) - Pristine, clean, and sunny */}
              <img
                src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80"
                alt="After Installation"
                className="absolute inset-0 w-full h-full object-cover"
                draggable="false"
              />
              <div className="absolute bottom-4 right-4 bg-emerald-500/90 text-white font-display font-bold uppercase tracking-wider text-xs px-3.5 py-1.5 rounded-lg shadow-md z-20 flex items-center gap-1">
                <CheckCircle2 size={14} />
                <span>After Installation</span>
              </div>

              {/* Before Image (Clipping Overlay) - Weathered, dirty, and stained shingles */}
              <img
                src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80"
                alt="Before Damage"
                className="absolute inset-0 w-full h-full object-cover z-10"
                style={{ 
                  clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
                  filter: 'grayscale(0.3) brightness(0.65) sepia(0.35) contrast(1.15) saturate(0.8)' 
                }}
                draggable="false"
              />
              <div 
                className="absolute bottom-4 left-4 bg-brand-primary/95 text-white font-display font-bold uppercase tracking-wider text-xs px-3.5 py-1.5 rounded-lg shadow-md z-20"
                style={{ opacity: sliderPosition > 15 ? 1 : 0, transition: 'opacity 0.2s' }}
              >
                Weathered & Damaged Roof
              </div>

              {/* Sliding Line & Handle */}
              <div
                className="absolute inset-y-0 z-30 flex items-center justify-center pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="w-[2px] h-full bg-white relative flex items-center justify-center">
                  <div className="h-10 w-10 rounded-full bg-brand-secondary text-white border-2 border-white shadow-xl flex items-center justify-center absolute pointer-events-auto cursor-ew-resize">
                    <ArrowLeftRight size={16} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Transformation Bullets */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <h3 className="font-display font-extrabold text-2xl text-brand-primary tracking-tight">
              A Complete Architectural Upgrade
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Our residential roof replacements are built using a multi-layer system to prevent leaks, resist 130mph wind forces, and optimize attic ventilation for lower summer utility bills.
            </p>

            <div className="space-y-4 pt-4 border-t border-slate-100">
              <div className="flex gap-3">
                <div className="h-6 w-6 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500 font-bold shrink-0">
                  ✓
                </div>
                <div>
                  <span className="block font-bold text-sm text-brand-primary">Storm Impact Shielding</span>
                  <span className="block text-xs text-slate-500">Synthetic high-tensile underlayments replace cheap felt paper.</span>
                </div>
              </div>
              
              <div className="flex gap-3">
                <div className="h-6 w-6 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500 font-bold shrink-0">
                  ✓
                </div>
                <div>
                  <span className="block font-bold text-sm text-brand-primary">Ridge Vent Ventilation</span>
                  <span className="block text-xs text-slate-500">Expels attic moisture and heat, saving HVAC wear.</span>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="h-6 w-6 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500 font-bold shrink-0">
                  ✓
                </div>
                <div>
                  <span className="block font-bold text-sm text-brand-primary">Drip Edge & Leak Barriers</span>
                  <span className="block text-xs text-slate-500">Securing roof valleys and eaves from Austin storm surges.</span>
                </div>
              </div>
            </div>
            
            <div className="pt-2">
              <a
                href="#inspection"
                className="inline-flex items-center gap-2 font-bold text-sm bg-brand-primary hover:bg-brand-secondary text-white px-6 py-3 rounded-xl transition-all duration-300 shadow-md shadow-slate-900/10"
              >
                <span>Request Inspection</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
