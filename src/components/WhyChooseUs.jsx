import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Zap, FileText, Banknote, Heart } from 'lucide-react';

export default function WhyChooseUs() {
  const cards = [
    {
      title: 'Licensed & Insured',
      description: 'Fully bonded, licensed in Texas, and backed by a $2M general liability policy for your complete protection.',
      icon: ShieldCheck,
      color: 'text-blue-600 bg-blue-50 border-blue-100',
      glow: 'group-hover:border-blue-500 group-hover:shadow-blue-500/10'
    },
    {
      title: 'Lifetime Warranty',
      description: 'Exclusive Lifetime Workmanship warranties coupled with premium GAF/Owens Corning product coverage.',
      icon: Award,
      color: 'text-amber-500 bg-amber-50 border-amber-100',
      glow: 'group-hover:border-amber-500 group-hover:shadow-amber-500/10'
    },
    {
      title: 'Fast 24-Hr Response',
      description: 'Rapid dispatch for emergency leak repairs. We get tarps on roofs within hours of your storm call.',
      icon: Zap,
      color: 'text-rose-500 bg-rose-50 border-rose-100',
      glow: 'group-hover:border-rose-500 group-hover:shadow-rose-500/10'
    },
    {
      title: 'Insurance Claim Experts',
      description: 'We document everything, meet your adjuster, and ensure your replacement gets fully covered.',
      icon: FileText,
      color: 'text-indigo-500 bg-indigo-50 border-indigo-100',
      glow: 'group-hover:border-indigo-500 group-hover:shadow-indigo-500/10'
    },
    {
      title: '0% Financing Available',
      description: 'Flexible options including $0 down, low-interest, and deferred payments to suit your budget.',
      icon: Banknote,
      color: 'text-emerald-500 bg-emerald-50 border-emerald-100',
      glow: 'group-hover:border-emerald-500 group-hover:shadow-emerald-500/10'
    },
    {
      title: '18+ Years Family Owned',
      description: 'Proudly family owned, operating in Austin since 2008 with an unblemished record of local trust.',
      icon: Heart,
      color: 'text-purple-500 bg-purple-50 border-purple-100',
      glow: 'group-hover:border-purple-500 group-hover:shadow-purple-500/10'
    }
  ];

  return (
    <section id="why-us" className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative ambient spots */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-slate-50 blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-blue-50/30 blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-widest text-brand-secondary px-3 py-1 rounded-full bg-blue-50 border border-blue-100 inline-block mb-4"
          >
            Austin's Elite Roofing Standard
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-primary tracking-tight"
          >
            Why Central Texas Homeowners Choose Summit Peak
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-slate-500 leading-relaxed"
          >
            We set the standard for quality materials, responsive service, and complete transparency. Rest assured knowing your biggest investment is in professional hands.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className={`group bg-white p-8 rounded-2xl border border-slate-100 hover:border-slate-200 transition-all duration-300 shadow-premium hover:shadow-premium-hover relative overflow-hidden`}
              >
                {/* Accent glow line */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-brand-secondary/20 to-transparent group-hover:via-brand-secondary/60 transition-all duration-500"></div>

                {/* Card Icon */}
                <div className={`h-12 w-12 rounded-xl flex items-center justify-center border font-semibold ${card.color} group-hover:scale-110 transition-transform duration-300 mb-6`}>
                  <Icon size={22} />
                </div>

                {/* Card Text */}
                <h3 className="font-display font-bold text-xl text-brand-primary tracking-tight mb-3">
                  {card.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed font-normal">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
