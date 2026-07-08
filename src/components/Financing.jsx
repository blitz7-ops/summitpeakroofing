import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, BadgePercent, ShieldCheck, Landmark } from 'lucide-react';

export default function Financing() {
  const options = [
    {
      title: 'Architectural Asphalt Shingles',
      totalPrice: 'Est. $8,500 replacement',
      payment: '$119',
      details: 'Based on 84 months at 6.99% APR, $0 down. Perfect for standard residential homes.'
    },
    {
      title: 'Premium Standing Seam Metal',
      totalPrice: 'Est. $16,000 replacement',
      payment: '$199',
      details: 'Based on 120 months at 5.99% APR, $0 down. Maximizes energy savings and warranty protection.'
    }
  ];

  const partners = [
    { name: 'GreenSky® Program', desc: 'Direct consumer lending portal' },
    { name: 'Service Finance Company', desc: 'FHA-approved home improvement credit' },
    { name: 'Wells Fargo Home Projects', desc: 'Revolving line of credit lines' }
  ];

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
    <section className="py-20 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text details */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 border border-blue-100 text-brand-secondary">
              <BadgePercent size={14} />
              <span>Smart Financing Options</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-primary tracking-tight leading-none">
              Roof Now. Pay Later. <br />
              Plans Starting At $119/Mo.
            </h2>

            <p className="text-sm sm:text-base text-slate-500 leading-relaxed font-normal">
              A damaged roof cannot wait. We offer flexible, stress-free financing programs through top national lenders. Get pre-approved in under 3 minutes with soft credit checks that won't impact your score.
            </p>

            {/* Checklist */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                <span>$0 Down Payment & Deferred Interest Options</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                <span>Soft credit pull checks for instant approvals</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                <span>No prepayment penalties or hidden fees</span>
              </div>
            </div>

            {/* Financing Lenders logos */}
            <div className="pt-6 border-t border-slate-100">
              <span className="block text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-4">
                Approved Lending Partners
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {partners.map((partner) => (
                  <div key={partner.name} className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-center">
                    <span className="block text-xs font-extrabold text-brand-primary tracking-tight">{partner.name}</span>
                    <span className="block text-[9px] text-slate-400 mt-0.5">{partner.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Cards breakdown */}
          <div className="lg:col-span-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {options.map((opt) => (
                <div key={opt.title} className="bg-slate-50 border border-slate-100 p-6 rounded-3xl text-left shadow-premium flex flex-col justify-between min-h-[220px]">
                  <div>
                    <h3 className="font-display font-bold text-sm text-brand-primary uppercase tracking-tight">{opt.title}</h3>
                    <span className="block text-[10px] text-slate-400 font-semibold mt-1">{opt.totalPrice}</span>
                  </div>
                  
                  <div className="py-4">
                    <span className="text-4xl font-display font-black text-brand-secondary">{opt.payment}</span>
                    <span className="text-xs text-slate-500 font-semibold"> / month</span>
                  </div>

                  <p className="text-[10px] text-slate-400 leading-normal border-t border-slate-200/60 pt-3">
                    {opt.details}
                  </p>
                </div>
              ))}
            </div>

            {/* Application call to action */}
            <div className="bg-brand-primary text-white p-6 rounded-3xl flex items-center justify-between text-left relative overflow-hidden shadow-lg">
              <div className="absolute right-0 top-0 opacity-10 transform translate-x-4 -translate-y-4 text-white">
                <Landmark size={120} />
              </div>
              <div className="relative z-10 space-y-1 max-w-[65%]">
                <span className="block text-xs font-bold text-brand-accent uppercase tracking-wider">Fast Application Portal</span>
                <h4 className="font-display font-bold text-base tracking-tight text-white">Check Your Eligibility</h4>
                <p className="text-[10px] text-slate-400">See your approved limit with a 3-minute application.</p>
              </div>
              <button
                onClick={handleScrollToForm}
                className="relative z-10 px-5 py-3 bg-white hover:bg-slate-50 text-brand-primary font-bold text-xs rounded-xl shadow transition-colors active:scale-95 shrink-0"
              >
                Apply Now
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
