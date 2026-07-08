import React, { useState } from 'react';
import { Calculator, ShieldAlert, ArrowRight, Sparkles } from 'lucide-react';

export default function CostEstimator() {
  const [roofSize, setRoofSize] = useState(2200);
  const [roofType, setRoofType] = useState('asphalt');
  const [roofAge, setRoofAge] = useState('aging');
  
  const roofTypes = [
    { id: 'asphalt', name: 'Architectural Asphalt Shingles', basePricePerSqFt: 5.80, desc: 'Cost-effective, highly wind resistant (up to 130mph).' },
    { id: 'metal', name: 'Premium Standing Seam Metal', basePricePerSqFt: 9.80, desc: 'Extreme durability, energy efficient, lifetime expectancy.' },
    { id: 'slate_tile', name: 'Luxury Clay Tile / Slate', basePricePerSqFt: 13.50, desc: 'Luxury aesthetic, fireproof, heavy structural load.' }
  ];

  const currentType = roofTypes.find(t => t.id === roofType);

  // Calculate prices
  const getEstimate = () => {
    let base = roofSize * currentType.basePricePerSqFt;
    
    // Age adjustments
    let multiplier = 1.0;
    if (roofAge === 'critical') multiplier = 1.15; // needs structural decking repairs
    if (roofAge === 'aging') multiplier = 1.05; // standard teardown prep

    const total = base * multiplier;
    const min = Math.round(total * 0.92);
    const max = Math.round(total * 1.08);

    return {
      min: min.toLocaleString(),
      max: max.toLocaleString()
    };
  };

  const estimate = getEstimate();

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
    <section id="estimator" className="py-20 md:py-32 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-secondary px-3 py-1 rounded-full bg-blue-50 border border-blue-100 inline-block mb-4">
            Interactive Calculator
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-primary tracking-tight">
            Estimate Your Austin Roof Cost In Seconds
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-500">
            Get an instant local budgetary estimate. For an official warranty-backed price, schedule a free on-site physical measurement.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-stretch">
          
          {/* Controls Box */}
          <div className="lg:col-span-7 bg-white border border-slate-100 p-8 rounded-3xl shadow-premium flex flex-col justify-between space-y-8">
            <div className="space-y-6 text-left">
              
              {/* 1. Roof Size Slider */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold text-brand-primary uppercase tracking-wider">
                    1. Estimated Roof Size (Sq. Ft.)
                  </label>
                  <span className="font-display font-extrabold text-lg text-brand-secondary">
                    {roofSize.toLocaleString()} sqft
                  </span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="5000"
                  step="50"
                  value={roofSize}
                  onChange={(e) => setRoofSize(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-secondary"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-semibold uppercase">
                  <span>1,000 sqft</span>
                  <span>3,000 sqft</span>
                  <span>5,000 sqft</span>
                </div>
              </div>

              {/* 2. Material Options */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-brand-primary uppercase tracking-wider block">
                  2. Choose Roof Material
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {roofTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setRoofType(type.id)}
                      className={`p-4 rounded-xl border text-left transition-all duration-300 flex flex-col justify-between min-h-[90px] ${
                        roofType === type.id
                          ? 'border-brand-secondary bg-blue-500/5 text-brand-primary shadow-sm'
                          : 'border-slate-100 hover:border-slate-200 text-slate-600'
                      }`}
                    >
                      <span className="block font-bold text-xs uppercase tracking-tight">{type.name}</span>
                      <span className="block text-[10px] text-slate-400 mt-2 font-medium">Est. ${type.basePricePerSqFt.toFixed(2)}/sqft</span>
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-slate-400 italic">
                  {currentType.desc}
                </p>
              </div>

              {/* 3. Age Options */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-brand-primary uppercase tracking-wider block">
                  3. Current Roof Age / Condition
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={() => setRoofAge('new')}
                    className={`p-3.5 rounded-xl border text-center text-xs font-bold transition-all duration-300 ${
                      roofAge === 'new'
                        ? 'border-brand-secondary bg-blue-500/5 text-brand-primary'
                        : 'border-slate-100 hover:border-slate-200 text-slate-500'
                    }`}
                  >
                    0 - 10 Years (Relatively New)
                  </button>
                  <button
                    onClick={() => setRoofAge('aging')}
                    className={`p-3.5 rounded-xl border text-center text-xs font-bold transition-all duration-300 ${
                      roofAge === 'aging'
                        ? 'border-brand-secondary bg-blue-500/5 text-brand-primary'
                        : 'border-slate-100 hover:border-slate-200 text-slate-500'
                    }`}
                  >
                    11 - 20 Years (Aging)
                  </button>
                  <button
                    onClick={() => setRoofAge('critical')}
                    className={`p-3.5 rounded-xl border text-center text-xs font-bold transition-all duration-300 ${
                      roofAge === 'critical'
                        ? 'border-brand-secondary bg-blue-500/5 text-brand-primary'
                        : 'border-slate-100 hover:border-slate-200 text-slate-500'
                    }`}
                  >
                    20+ Years / Active Leaks
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Results Box */}
          <div className="lg:col-span-5 bg-brand-primary text-white p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden shadow-xl">
            {/* Visual gradient flares */}
            <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-blue-500/20 blur-3xl"></div>
            
            <div className="relative z-10 space-y-6 text-left flex-1 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-brand-accent bg-amber-400/10 border border-amber-400/20 px-2.5 py-1 rounded-full mb-6">
                  <Sparkles size={11} className="animate-pulse" />
                  <span>Calculated Local Estimate</span>
                </div>
                
                <h3 className="font-display font-extrabold text-2xl tracking-tight mb-2">Estimated Budget</h3>
                <p className="text-slate-300 text-xs leading-relaxed">
                  Budget range based on active Austin zoning, typical teardown debris handling, and current regional material costs.
                </p>
              </div>

              {/* Big Price Range Display */}
              <div className="py-6 border-y border-white/10 my-4 text-center">
                <span className="block text-4xl sm:text-5xl font-display font-black text-brand-accent tracking-tight">
                  ${estimate.min} - ${estimate.max}
                </span>
                <span className="block text-[10px] uppercase tracking-wider text-slate-400 mt-2 font-semibold">
                  Estimated Total Price (Materials & Workmanship)
                </span>
              </div>

              {/* Action */}
              <div className="space-y-4 w-full">
                <button
                  onClick={handleScrollToForm}
                  className="w-full text-center py-4 bg-brand-accent hover:bg-amber-400 text-brand-primary font-extrabold text-sm rounded-xl flex items-center justify-center gap-1.5 transition-all active:scale-95"
                >
                  <span>Lock In This Estimate & Book Inspection</span>
                  <ArrowRight size={14} />
                </button>

                {/* Disclaimer */}
                <div className="flex items-start gap-1.5 text-[10px] text-slate-400 leading-normal">
                  <ShieldAlert size={12} className="shrink-0 text-slate-500 mt-0.5" />
                  <span>Disclaimer: This is a mathematical approximation. Structural decking damage, steep slopes, custom flashing details, and HOA constraints will require an in-person measurement. We never share your details.</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
