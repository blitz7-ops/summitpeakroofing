import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Jenkins',
      location: 'West Lake Hills, Austin',
      rating: 5,
      date: 'May 14, 2026',
      project: 'Full Roof Replacement',
      comment: 'Summit Peak did an incredible job replacing our storm-damaged roof. They met directly with our insurance adjuster and documented everything. The crew finished in just two days and cleared every single nail from our yard. Highly recommend!',
      avatar: 'SJ'
    },
    {
      name: 'Robert Martinez',
      location: 'Round Rock, TX',
      rating: 5,
      date: 'April 28, 2026',
      project: 'Metal Standing Seam Installation',
      comment: 'Absolutely stellar service from start to finish. We upgraded to standing seam metal, and the craftsmanship is outstanding. Our energy bills have already dropped. Very professional crew, clean, and punctual.',
      avatar: 'RM'
    },
    {
      name: 'Emily Davis',
      location: 'Lakeway, Austin',
      rating: 5,
      date: 'June 02, 2026',
      project: 'Emergency Leak Repair',
      comment: 'After a severe hail storm, we noticed a leak in our master bedroom. Summit Peak sent a technician out within 3 hours to tarp the roof. They repaired the compromised valley the next day. Genuine lifesavers!',
      avatar: 'ED'
    },
    {
      name: 'David Vance',
      location: 'Tarrytown, Austin',
      rating: 5,
      date: 'March 11, 2026',
      project: 'Tile Roof Maintenance',
      comment: 'Honest and professional. Another agency told us we needed a full replacement. Summit Peak inspected it and said the tiles were fine, we just needed flashing repairs and valley clearing. They saved us thousands.',
      avatar: 'DV'
    },
    {
      name: 'Marcus Thompson',
      location: 'Downtown Austin (Commercial)',
      rating: 5,
      date: 'February 19, 2026',
      project: 'Commercial Flat Roof TPO',
      comment: 'We contracted Summit Peak for our commercial building downtown. Outstanding project management. They worked around our business hours, handled safety protocols flawlessly, and the new TPO roof looks pristine.',
      avatar: 'MT'
    },
    {
      name: 'Karen Wilson',
      location: 'Pflugerville, TX',
      rating: 5,
      date: 'May 20, 2026',
      project: 'Asphalt Shingle Replacement',
      comment: 'From the initial inspection with their drone to the final cleanup, it was a smooth process. They explained the differences in material options and helped us choose the best architectural shingles for our home.',
      avatar: 'KW'
    },
    {
      name: 'Jason Garcia',
      location: 'Georgetown, TX',
      rating: 5,
      date: 'June 18, 2026',
      project: 'Hail Damage Roof Replacement',
      comment: 'Dealing with insurance claim paperwork is a nightmare, but Summit Peak took care of almost everything. They fought to ensure all decking repairs were covered too. The team was fast, respectful, and left zero mess.',
      avatar: 'JG'
    },
    {
      name: 'Amanda Ross',
      location: 'South Congress, Austin',
      rating: 5,
      date: 'January 30, 2026',
      project: 'Gutter & Roof Tune-up',
      comment: 'Highly efficient work and transparent quotes. No pressure tactics or hidden fees. They did a tune-up on our shingles and installed leaf guards on the gutters. Very professional company, will definitely use them again.',
      avatar: 'AR'
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="reviews" className="py-20 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-secondary px-3 py-1 rounded-full bg-blue-50 border border-blue-100 inline-block mb-4">
            Customer Testimonials
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-primary tracking-tight">
            Loved By Over 320+ Austin Homeowners
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-500">
            Read real feedback from neighbors who trust Summit Peak Roofing to protect their families and property.
          </p>
        </div>

        {/* Carousel Showcase */}
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden min-h-[340px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="w-full bg-slate-50 border border-slate-100 p-8 md:p-12 rounded-3xl relative flex flex-col md:flex-row gap-8 items-center md:items-start"
              >
                {/* Avatar / Initials */}
                <div className="h-16 w-16 md:h-20 md:w-20 rounded-2xl bg-gradient-to-tr from-brand-secondary to-brand-accent text-white flex items-center justify-center font-display font-extrabold text-xl md:text-2xl shadow-lg shrink-0">
                  {testimonials[activeIndex].avatar}
                </div>

                {/* Content */}
                <div className="flex-1 space-y-4 text-left">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display font-bold text-lg text-brand-primary tracking-tight flex items-center gap-1.5">
                        <span>{testimonials[activeIndex].name}</span>
                        <span className="text-emerald-500 flex items-center gap-0.5 text-xs font-semibold uppercase bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                          <CheckCircle size={10} fill="currentColor" className="text-white" />
                          <span>Verified</span>
                        </span>
                      </h3>
                      <p className="text-xs text-slate-400 font-medium mt-0.5">
                        {testimonials[activeIndex].location}
                      </p>
                    </div>
                    {/* Stars */}
                    <div className="flex items-center gap-0.5">
                      {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                        <Star key={i} size={14} fill="#F59E0B" stroke="none" />
                      ))}
                    </div>
                  </div>

                  {/* Project details */}
                  <span className="inline-block text-xs font-bold text-brand-secondary bg-blue-50 border border-blue-100 rounded px-2.5 py-1">
                    Project: {testimonials[activeIndex].project}
                  </span>

                  {/* Feedback */}
                  <blockquote className="text-slate-600 text-sm sm:text-base leading-relaxed italic font-normal">
                    "{testimonials[activeIndex].comment}"
                  </blockquote>

                  {/* Date */}
                  <p className="text-xs text-slate-400 font-medium pt-2 border-t border-slate-200/60">
                    Reviewed on: {testimonials[activeIndex].date}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Arrows */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="h-12 w-12 rounded-full bg-white hover:bg-slate-50 border border-slate-100 text-slate-700 flex items-center justify-center hover-lift shadow-sm"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <span className="text-xs text-slate-400 font-semibold tracking-widest font-display">
              {activeIndex + 1} / {testimonials.length}
            </span>
            <button
              onClick={handleNext}
              className="h-12 w-12 rounded-full bg-white hover:bg-slate-50 border border-slate-100 text-slate-700 flex items-center justify-center hover-lift shadow-sm"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
