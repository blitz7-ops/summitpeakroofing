import React from 'react';
import { motion } from 'framer-motion';
import { Home, Building2, Wrench, ShieldAlert, Sparkles, Hammer, ArrowUpRight } from 'lucide-react';

export default function Services() {
  const servicesList = [
    {
      title: 'Residential Roofing',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
      description: 'Premium asphalt shingle, tile, and slate installations tailored to preserve Austin homes.',
      icon: Home,
      features: ['Architectural Shingles', 'Clay Tile & Slate', 'Warranty Certification'],
      badge: 'Residential'
    },
    {
      title: 'Commercial Roofing',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
      description: 'Flat roof, TPO, PVC, and liquid-applied coatings engineered for durability and leak prevention.',
      icon: Building2,
      features: ['TPO & PVC Single-Ply', 'Roof Coatings', 'Preventative Maintenance'],
      badge: 'Commercial'
    },
    {
      title: 'Metal Roofing Systems',
      image: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=600&q=80',
      description: 'Ultra-durable standing seam and stone-coated steel roofs providing lifetime protection.',
      icon: Sparkles,
      features: ['Standing Seam Metal', 'Stone-Coated Steel', 'Extreme Weather Ratings'],
      badge: 'Premium Specialty'
    },
    {
      title: 'Roof Replacements',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
      description: 'Full-scale structural teardowns and replacements using certified Owens Corning systems.',
      icon: Hammer,
      features: ['Structural Re-decking', 'Underlayment Defense', 'Full Clean-Up Guarantee'],
      badge: 'Replacements'
    },
    {
      title: 'Roof Repair & Maintenance',
      image: 'https://images.unsplash.com/photo-1608806667067-66ebd8b169e8?auto=format&fit=crop&w=600&q=80',
      description: 'Precise leak diagnosis, shingle replacements, flashing repairs, and valley resealing.',
      icon: Wrench,
      features: ['Leak Detection Spec', 'Flashing & Valley Fixes', 'Gutter Re-alignment'],
      badge: 'Repairs & Care'
    },
    {
      title: 'Storm Damage & Insurance',
      image: 'https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?auto=format&fit=crop&w=600&q=80',
      description: 'Full adjuster coordination and drone-mapped reporting for hail and wind damage claims.',
      icon: ShieldAlert,
      features: ['Free Adjuster Meetings', 'Drone Damage Analysis', 'Insurance Claim File Help'],
      badge: 'Claims Support'
    }
  ];

  const handleScrollToForm = (e) => {
    e.preventDefault();
    const element = document.getElementById('inspection');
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
    <section id="services" className="py-20 md:py-32 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6">
          <div className="max-w-xl text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-secondary px-3 py-1 rounded-full bg-blue-50 border border-blue-100 inline-block mb-4">
              Comprehensive Service Suite
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-primary tracking-tight">
              Roofing Solutions Engineered For Texas Weather
            </h2>
          </div>
          <div className="text-left md:text-right">
            <p className="text-slate-500 max-w-sm mb-4 text-sm md:text-base">
              From commercial structures to residential homes, we deliver high-performance materials and expert craft.
            </p>
            <a
              href="#inspection"
              onClick={handleScrollToForm}
              className="inline-flex items-center gap-1.5 font-bold text-sm text-brand-secondary hover:text-blue-700 transition-colors group"
            >
              <span>View custom service options</span>
              <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.6 }}
                className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-premium hover:shadow-premium-hover hover-lift flex flex-col group"
              >
                {/* Image & Badge Container */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                  
                  {/* Floating badge */}
                  <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-brand-primary text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-full shadow-sm">
                    {service.badge}
                  </span>

                  {/* Icon Panel overlay */}
                  <div className="absolute bottom-4 right-4 h-10 w-10 rounded-xl bg-brand-secondary text-white flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform">
                    <Icon size={18} />
                  </div>
                </div>

                {/* Content Box */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-xl text-brand-primary tracking-tight mb-3">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed font-normal mb-6">
                      {service.description}
                    </p>

                    {/* Features list */}
                    <div className="space-y-2 border-t border-slate-100 pt-5 mb-6">
                      {service.features.map((feat) => (
                        <div key={feat} className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-accent"></span>
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action CTA Button */}
                  <a
                    href="#inspection"
                    onClick={handleScrollToForm}
                    className="w-full text-center py-3 bg-slate-50 group-hover:bg-brand-secondary group-hover:text-white text-slate-700 font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-300 flex items-center justify-center gap-1.5 border border-slate-100 group-hover:border-brand-secondary"
                  >
                    <span>Request Estimate</span>
                    <ArrowUpRight size={14} className="group-hover:rotate-45 transition-transform" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
