import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown, MessageSquare } from 'lucide-react';

export default function FAQ() {
  const faqs = [
    {
      q: 'Is a physical roof inspection completely free of cost and obligation?',
      a: 'Yes, 100%. Our expert inspectors will travel to your property, conduct a thorough 17-point digital inspection (evaluating flashing, vents, decks, and shingles), document all findings with high-res photos, and give you an itemized report—totally free of charge.'
    },
    {
      q: 'Does Summit Peak help coordinate directly with home insurance claims?',
      a: 'Absolutely. We specialize in insurance claim management. We document storm/hail damages, meet directly with your insurance adjuster on-site to advocate for you, and supply all necessary scope-of-work sheets to ensure your claim is fully approved.'
    },
    {
      q: 'Are you fully licensed, bonded, and insured in the state of Texas?',
      a: 'Yes. While Texas does not mandate state-level general contractor licensing, we maintain active regional credentials, are fully bonded, and hold a $2,000,000 general liability insurance policy alongside workers\' compensation insurance for our crew\'s safety.'
    },
    {
      q: 'How long does a full residential roof replacement typically take?',
      a: 'Most standard residential roof replacements are completed in just 1 to 2 days. Large or structurally complex homes might take 3 days. We prioritize safety and clean the workspace daily to minimize disruptions to your schedule.'
    },
    {
      q: 'What types of roofing materials do you install in Austin?',
      a: 'We install premium architectural asphalt shingles (standard, impact-rated, and cool roof styles), standing seam metal panels, slate tiles, clay tiles, and flat roof single-ply TPO systems. We only source certified materials from Owens Corning, GAF, and CertainTeed.'
    },
    {
      q: 'What are the main indicators that my roof needs replacement rather than repair?',
      a: 'Key signs of replacement include: age exceeding 15-20 years, widespread bald spots on shingles (granular loss), curling or cracking shingles, ceiling stains in multiple rooms, or extensive wind/hail damage that covers more than 25% of the total roof surface.'
    },
    {
      q: 'Do you offer emergency roofing services after hail or wind storms?',
      a: 'Yes. We run a 24/7 emergency hotline for critical situations. If you experience active leaks or storm breaches, our emergency dispatchers will send technicians immediately to apply heavy-duty tarping and prevent secondary structural damage.'
    },
    {
      q: 'Do you offer financing options for roof replacements or repairs?',
      a: 'Yes, we provide flexible financing options starting as low as $119/month, including $0 down, low APR terms, and deferred interest programs. The approval portal takes less than 3 minutes and performs a soft credit pull.'
    },
    {
      q: 'Do I need to be home when you perform the inspection?',
      a: 'You do not need to be home if we are only inspecting the exterior of the roof and gutters. We will take comprehensive photos and email you the full report. However, if you suspect active interior leaks, we recommend being home so we can inspect the attic.'
    },
    {
      q: 'What warranties are provided on my new roof?',
      a: 'We offer two layers of protection: a Lifetime Manufacturer Material Warranty (since we are certified GAF and Owens Corning installers) and our own Summit Peak Lifetime Workmanship Warranty covering any installation issues.'
    },
    {
      q: 'What geographical areas do you service around Austin?',
      a: 'We cover all areas within a 50-mile radius of downtown Austin, Texas. This includes Austin, Round Rock, Pflugerville, Georgetown, Cedar Park, Leander, Lakeway, Bee Cave, Kyle, Buda, and Bastrop.'
    },
    {
      q: 'How does your crew handle cleanup and stray nails in my lawn?',
      a: 'Safety is paramount to us. Our crews use protective tarps to collect debris as it is removed. After installation, we perform multiple magnetic sweeps across your entire lawn, gardens, and driveway to capture stray nails before leaving.'
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
    <section id="faq" className="py-20 md:py-32 bg-slate-50 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-secondary px-3 py-1 rounded-full bg-blue-50 border border-blue-100 inline-block mb-4">
            Got Questions?
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-primary tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-500">
            Find immediate answers regarding inspections, materials, timelines, warranties, and insurance claims.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4 text-left">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-100 rounded-2xl shadow-premium overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left font-display font-bold text-base md:text-lg text-brand-primary group transition-colors"
                >
                  <span className="pr-4 flex items-start gap-3">
                    <HelpCircle size={20} className="text-slate-400 shrink-0 mt-0.5 group-hover:text-brand-secondary transition-colors" />
                    <span>{faq.q}</span>
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-slate-400 group-hover:text-brand-primary shrink-0"
                  >
                    <ChevronDown size={18} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-1 text-sm text-slate-500 leading-relaxed font-normal border-t border-slate-50 ml-8">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* CTA Question box */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-slate-100 flex flex-col sm:flex-row items-center justify-between text-left gap-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-brand-secondary shrink-0">
              <MessageSquare size={18} />
            </div>
            <div>
              <span className="block font-bold text-sm text-brand-primary">Have a different question?</span>
              <span className="block text-xs text-slate-400">Our Austin team is available to help.</span>
            </div>
          </div>
          <button
            onClick={handleScrollToForm}
            className="text-xs text-brand-secondary hover:text-blue-700 font-bold uppercase tracking-wider flex items-center gap-1 group py-2"
          >
            <span>Ask Us Directly</span>
            <ChevronDown size={14} className="-rotate-90 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
}
