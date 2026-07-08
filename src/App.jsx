import React, { useState } from 'react';
import LoadingScreen from './components/LoadingScreen.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import TrustLogos from './components/TrustLogos.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import Services from './components/Services.jsx';
import BeforeAfter from './components/BeforeAfter.jsx';
import Process from './components/Process.jsx';
import EmergencyCTA from './components/EmergencyCTA.jsx';
import Testimonials from './components/Testimonials.jsx';
import GoogleReviews from './components/GoogleReviews.jsx';
import ProjectGallery from './components/ProjectGallery.jsx';
import CostEstimator from './components/CostEstimator.jsx';
import Financing from './components/Financing.jsx';
import FAQ from './components/FAQ.jsx';
import ServiceAreaMap from './components/ServiceAreaMap.jsx';
import LeadCapture from './components/LeadCapture.jsx';
import FinalCTA from './components/FinalCTA.jsx';
import Footer from './components/Footer.jsx';
import FloatingCTA from './components/FloatingCTA.jsx';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* 1. Loading preloader */}
      <LoadingScreen onComplete={() => setLoading(false)} />

      {!loading && (
        <div className="relative min-h-screen flex flex-col bg-brand-bg text-brand-primary">
          {/* 2. Navigation */}
          <Navbar />

          {/* 3. Main layout content */}
          <main className="flex-grow">
            {/* Hero Banner with active statistics */}
            <Hero />

            {/* Manufacturer Trust Logos */}
            <TrustLogos />

            {/* Core Value Grid: Why Choose Us */}
            <WhyChooseUs />

            {/* Services Visual Grid */}
            <Services />

            {/* Interactive Before/After image slider */}
            <BeforeAfter />

            {/* Vertical/Horizontal Process Timeline */}
            <Process />

            {/* Pulse Urgent Storm Repair Banner */}
            <EmergencyCTA />

            {/* Cost budget cost calculator */}
            <CostEstimator />

            {/* low payment financing details */}
            <Financing />

            {/* Verified client reviews carousel */}
            <Testimonials />

            {/* Ratings distribution breakdown */}
            <GoogleReviews />

            {/* Recent work filterable gallery */}
            <ProjectGallery />

            {/* Interactive accordions */}
            <FAQ />

            {/* Local radius coverage map & details */}
            <ServiceAreaMap />

            {/* Conversion Lead Form with Confetti alerts */}
            <LeadCapture />

            {/* High impact final closure panel */}
            <FinalCTA />
          </main>

          {/* 4. Footer */}
          <Footer />

          {/* 5. Floating overlays */}
          <FloatingCTA />
        </div>
      )}
    </>
  );
}
