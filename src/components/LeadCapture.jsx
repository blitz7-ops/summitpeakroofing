import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ShieldCheck, Mail, Send, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function LeadCapture() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    problem: '',
    date: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Full name is required';
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/.test(formData.phone.trim())) {
      tempErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
      tempErrors.email = 'Please enter a valid email address';
    }
    if (!formData.address.trim()) tempErrors.address = 'Property address is required';
    if (!formData.problem) tempErrors.problem = 'Please select a roofing service';
    if (!formData.date) tempErrors.date = 'Preferred date is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate database post
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Trigger canvas-confetti burst!
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });
    }, 1500);
  };

  return (
    <section id="inspection" className="py-20 md:py-32 bg-slate-50 relative overflow-hidden">
      {/* Visual background grids */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left copy text block */}
          <div className="lg:col-span-5 space-y-6 text-left flex flex-col justify-center">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-secondary px-3 py-1 rounded-full bg-blue-50 border border-blue-100 inline-block w-fit">
              Secure Booking Portal
            </span>
            
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-primary tracking-tight leading-[1.1]">
              Get Your FREE 17-Point Roof Inspection
            </h2>

            <p className="text-sm sm:text-base text-slate-500 leading-relaxed font-normal">
              Don't leave your roof health to chance. Book a certified inspector today to secure a photographic damage assessment, structural decking review, and exact estimate—fully free.
            </p>

            {/* Checklist */}
            <div className="space-y-4 pt-4 border-t border-slate-200">
              <div className="flex gap-3">
                <div className="h-6 w-6 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500 font-bold shrink-0">
                  ✓
                </div>
                <div>
                  <span className="block font-bold text-sm text-brand-primary">Free Damage Report</span>
                  <span className="block text-xs text-slate-500">Includes drone photographic evidence of shingle and valley decay.</span>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="h-6 w-6 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500 font-bold shrink-0">
                  ✓
                </div>
                <div>
                  <span className="block font-bold text-sm text-brand-primary">Direct Insurance Meeting</span>
                  <span className="block text-xs text-slate-500">We align with your adjuster to ensure repairs are properly claimed.</span>
                </div>
              </div>
            </div>

            {/* Trust statement */}
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
              <ShieldCheck size={16} className="text-emerald-500" />
              <span>Licensed, Bonded, and Insured in Texas.</span>
            </div>
          </div>

          {/* Right Lead Form Panel */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-100 p-8 rounded-3xl shadow-premium relative min-h-[500px] flex flex-col justify-center">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-5 text-left"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-sm font-medium text-brand-primary outline-none transition-colors ${
                            errors.name ? 'border-rose-400 focus:border-rose-500' : 'border-slate-100 focus:border-brand-secondary'
                          }`}
                        />
                        {errors.name && <span className="text-[10px] text-rose-500 font-semibold">{errors.name}</span>}
                      </div>

                      {/* Phone */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="(512) 555-0199"
                          className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-sm font-medium text-brand-primary outline-none transition-colors ${
                            errors.phone ? 'border-rose-400 focus:border-rose-500' : 'border-slate-100 focus:border-brand-secondary'
                          }`}
                        />
                        {errors.phone && <span className="text-[10px] text-rose-500 font-semibold">{errors.phone}</span>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Email */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-sm font-medium text-brand-primary outline-none transition-colors ${
                            errors.email ? 'border-rose-400 focus:border-rose-500' : 'border-slate-100 focus:border-brand-secondary'
                          }`}
                        />
                        {errors.email && <span className="text-[10px] text-rose-500 font-semibold">{errors.email}</span>}
                      </div>

                      {/* Address */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Property Address</label>
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          placeholder="123 Main St, Austin, TX"
                          className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-sm font-medium text-brand-primary outline-none transition-colors ${
                            errors.address ? 'border-rose-400 focus:border-rose-500' : 'border-slate-100 focus:border-brand-secondary'
                          }`}
                        />
                        {errors.address && <span className="text-[10px] text-rose-500 font-semibold">{errors.address}</span>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Dropdown Problem */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Service Required</label>
                        <select
                          name="problem"
                          value={formData.problem}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-sm font-medium text-brand-primary outline-none transition-colors ${
                            errors.problem ? 'border-rose-400 focus:border-rose-500' : 'border-slate-100 focus:border-brand-secondary'
                          }`}
                        >
                          <option value="">Select Service Type...</option>
                          <option value="emergency">Active Leak / Emergency Repair</option>
                          <option value="storm">Storm / Hail Damage Inspection</option>
                          <option value="replacement">Full Roof Replacement Estimate</option>
                          <option value="repair">Roof Repair & Maintenance</option>
                          <option value="commercial">Commercial flat roof solution</option>
                          <option value="inspection">General Roof Check-up</option>
                        </select>
                        {errors.problem && <span className="text-[10px] text-rose-500 font-semibold">{errors.problem}</span>}
                      </div>

                      {/* Preferred Date */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Preferred Date</label>
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-sm font-medium text-brand-primary outline-none transition-colors ${
                            errors.date ? 'border-rose-400 focus:border-rose-500' : 'border-slate-100 focus:border-brand-secondary'
                          }`}
                        />
                        {errors.date && <span className="text-[10px] text-rose-500 font-semibold">{errors.date}</span>}
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Message (Optional)</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Please detail any specific leaks, age concerns, or storm dates..."
                        rows="3"
                        className="w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-sm font-medium text-brand-primary outline-none focus:border-brand-secondary resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full text-center py-4 bg-brand-secondary hover:bg-blue-700 text-white font-extrabold text-sm rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 disabled:bg-blue-300 disabled:scale-100"
                    >
                      <Send size={15} />
                      <span>{isSubmitting ? 'Submitting request...' : 'Get My Free Estimate'}</span>
                    </button>

                    {/* Spam trust statement */}
                    <p className="text-[10px] text-slate-400 text-center font-medium mt-2">
                      🔒 We never spam. Your details are fully encrypted and only used to contact you for this request.
                    </p>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="text-center py-12 space-y-6"
                  >
                    <div className="inline-flex h-20 w-20 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-500 items-center justify-center shadow-md animate-bounce">
                      <CheckCircle2 size={40} fill="currentColor" className="text-white" />
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="font-display font-black text-3xl text-brand-primary tracking-tight">Request Received!</h3>
                      <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                        Thank you, <strong>{formData.name}</strong>. Your free roof inspection request has been logged in our system. 
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 max-w-md mx-auto text-left space-y-2">
                      <span className="block text-[10px] font-bold text-brand-secondary uppercase tracking-wider">What happens next?</span>
                      <div className="flex items-start gap-2.5 text-xs text-slate-600">
                        <span className="h-5 w-5 rounded-full bg-blue-100 text-brand-secondary flex items-center justify-center font-bold shrink-0">1</span>
                        <span>Our Austin coordinator will call you within <strong>15 minutes</strong> to confirm details.</span>
                      </div>
                      <div className="flex items-start gap-2.5 text-xs text-slate-600">
                        <span className="h-5 w-5 rounded-full bg-blue-100 text-brand-secondary flex items-center justify-center font-bold shrink-0">2</span>
                        <span>A certified inspector will conduct the physical check-up on <strong>{formData.date}</strong>.</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 font-semibold">
                      Need immediate help? Call us at <a href="tel:5125550148" className="text-brand-secondary underline">(512) 555-0148</a>
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
