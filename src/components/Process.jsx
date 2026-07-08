import React from 'react';
import { motion } from 'framer-motion';
import { Search, ClipboardList, CalendarRange, Hammer, Trash2, ShieldCheck } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      step: '01',
      title: 'Free Inspection',
      description: 'We conduct a thorough 17-point digital inspection checking for wind creasing, hail impacts, and flashing compromises.',
      icon: Search,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      step: '02',
      title: 'Detailed Estimate',
      description: 'Get an line-itemized, photographic scope-of-work detailing exact material options and fixed project pricing.',
      icon: ClipboardList,
      color: 'from-cyan-500 to-teal-500'
    },
    {
      step: '03',
      title: 'Schedule Project',
      description: 'Select your shingle/metal colors and lock down a build date. We assist with HOA clearances and permit filings.',
      icon: CalendarRange,
      color: 'from-teal-500 to-emerald-500'
    },
    {
      step: '04',
      title: 'Expert Installation',
      description: 'Our certified crews remove your old shingles, repair base decking, and install your premium new roofing system.',
      icon: Hammer,
      color: 'from-emerald-500 to-amber-500'
    },
    {
      step: '05',
      title: 'Final Cleanup',
      description: 'We run magnetic sweeps to clear every nail from your lawn and driveway, leaving your home spotless.',
      icon: Trash2,
      color: 'from-amber-500 to-orange-500'
    },
    {
      step: '06',
      title: 'Final Inspection',
      description: 'Our lead inspector verifies all flashing and vents, followed by your final walkthrough to activate the lifetime warranty.',
      icon: ShieldCheck,
      color: 'from-orange-500 to-rose-500'
    }
  ];

  return (
    <section id="process" className="py-20 md:py-32 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-secondary px-3 py-1 rounded-full bg-blue-50 border border-blue-100 inline-block mb-4">
            The Summit Peak Standard
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-primary tracking-tight">
            How We Protect Your Home, Step-By-Step
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-500">
            We believe in complete transparency. Here is our seamless project workflow designed to keep you updated from start to finish.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Horizontal Connection Line for large screens */}
          <div className="hidden lg:block absolute top-1/2 left-[10%] right-[10%] h-[2px] bg-slate-200 -translate-y-[80px] -z-10">
            {/* Animated glowing path overlay */}
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className="h-full bg-gradient-to-r from-blue-500 via-emerald-500 to-orange-500"
            />
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 md:gap-12 lg:gap-6">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  className="flex flex-col items-center text-center group"
                >
                  {/* Step Bubble */}
                  <div className="relative mb-6">
                    {/* Ring background */}
                    <div className="absolute inset-0 rounded-full bg-slate-200 scale-110 group-hover:scale-125 transition-all duration-300"></div>
                    {/* Core Bubble */}
                    <div className={`h-16 w-16 rounded-full bg-gradient-to-tr ${step.color} text-white flex items-center justify-center shadow-lg relative z-10 group-hover:scale-105 transition-transform`}>
                      <Icon size={24} />
                    </div>
                    {/* Step Number Tag */}
                    <span className="absolute -top-2 -right-2 bg-brand-primary text-white text-[9px] font-bold h-6 w-6 rounded-full flex items-center justify-center border-2 border-white shadow-sm z-20">
                      {step.step}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-display font-bold text-lg text-brand-primary tracking-tight mb-2 group-hover:text-brand-secondary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-[200px] mx-auto font-normal">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
