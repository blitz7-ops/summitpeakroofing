import React from 'react';
import { motion } from 'framer-motion';
import { Star, CheckCircle2 } from 'lucide-react';

export default function GoogleReviews() {
  const ratingsDistribution = [
    { stars: 5, percentage: 92, count: 301 },
    { stars: 4, percentage: 7, count: 23 },
    { stars: 3, percentage: 1, count: 3 },
    { stars: 2, percentage: 0, count: 0 },
    { stars: 1, percentage: 0, count: 0 }
  ];

  return (
    <section className="py-16 bg-slate-50 border-y border-slate-100 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-100 rounded-3xl p-8 md:p-12 shadow-premium flex flex-col md:flex-row gap-12 items-center">
          
          {/* Left Summary Box */}
          <div className="text-center md:text-left md:border-r md:border-slate-100 md:pr-12 shrink-0 space-y-3">
            {/* Google Brand Header */}
            <div className="flex items-center justify-center md:justify-start gap-1.5 font-display text-xl font-bold tracking-tight">
              <span className="text-blue-500">G</span>
              <span className="text-red-500">o</span>
              <span className="text-yellow-500">o</span>
              <span className="text-blue-500">g</span>
              <span className="text-green-500">l</span>
              <span className="text-red-500">e</span>
              <span className="text-slate-400 font-normal ml-1">Customer Reviews</span>
            </div>
            
            {/* Big Rating Score */}
            <div className="font-display text-6xl md:text-7xl font-extrabold text-brand-primary tracking-tight">
              4.9
            </div>

            {/* Stars Row */}
            <div className="flex items-center justify-center md:justify-start gap-1">
              {[...Array(5)].map((_, idx) => (
                <Star key={idx} size={22} fill="#F59E0B" stroke="none" />
              ))}
            </div>

            {/* Total reviews */}
            <p className="text-sm font-semibold text-slate-500">
              Based on <span className="text-brand-primary">327 Verified Reviews</span>
            </p>

            {/* Guarantee Check */}
            <div className="inline-flex items-center gap-1 text-[11px] text-emerald-600 font-semibold bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-md">
              <CheckCircle2 size={12} />
              <span>100% Honest Local Business</span>
            </div>
          </div>

          {/* Right Distribution Bars */}
          <div className="flex-1 w-full space-y-4">
            <h3 className="font-display font-bold text-base text-brand-primary text-left mb-6">
              Review Breakdown
            </h3>
            
            {ratingsDistribution.map((row) => (
              <div key={row.stars} className="flex items-center gap-4 text-xs font-semibold text-slate-500">
                {/* Star Label */}
                <span className="w-10 text-left flex items-center gap-1">
                  <span>{row.stars}</span>
                  <Star size={11} fill="currentColor" stroke="none" className="text-amber-500" />
                </span>

                {/* Progress Track */}
                <div className="flex-1 h-3 rounded-full bg-slate-100 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${row.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full bg-amber-500 rounded-full"
                  />
                </div>

                {/* Percentage / Count */}
                <span className="w-12 text-right text-slate-400">
                  {row.percentage}%
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
