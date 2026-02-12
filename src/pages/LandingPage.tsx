import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Hero } from '../components/landing/Hero';
import { HowItWorks } from '../components/landing/HowItWorks';
import { Benefits } from '../components/landing/Benefits';
import { DemoDashboard } from '../components/landing/DemoDashboard';
import { Trust } from '../components/landing/Trust';
import { Pricing } from '../components/landing/Pricing';
import { Footer } from '../components/layout/Footer';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Benefits />
        <DemoDashboard />
        <Trust />
        <Pricing />
        <section className="bg-blue-600 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
             <h2 className="text-3xl font-bold tracking-tight text-white mb-6">
                Ready to Boost Your Email Revenue?
             </h2>
             <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
                Join hundreds of eCommerce brands using MoneyMail AI to optimize their campaigns.
             </p>
             <div className="flex justify-center gap-4">
                 <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                    Get Started Free
                 </button>
             </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};
