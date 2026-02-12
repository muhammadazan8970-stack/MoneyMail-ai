import React from 'react';
import { CheckCircle2, ShoppingBag, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const storeOwnerBenefits = [
  'Detect missing revenue-critical flows',
  'Optimize campaign frequency',
  'Improve engagement metrics',
  'Increase average order value (AOV)',
];

const agencyBenefits = [
  'Generate audits for clients in minutes',
  'Showcase missed opportunities visually',
  'White-label reports (Pro)',
  'Track multiple client accounts',
];

export const Benefits: React.FC = () => {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base font-semibold text-blue-600 uppercase tracking-wide">
            Benefits
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Why Use MoneyMail AI?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {/* Store Owners */}
          <motion.div
            className="flex flex-col rounded-2xl border border-gray-100 bg-gray-50 p-8 shadow-sm"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600 text-white">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">For Store Owners</h3>
            </div>
            <ul className="space-y-4">
              {storeOwnerBenefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0" />
                  <span className="text-gray-600 font-medium">{benefit}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Agencies */}
          <motion.div
            className="flex flex-col rounded-2xl border border-gray-100 bg-gray-50 p-8 shadow-sm"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">For Agencies</h3>
            </div>
            <ul className="space-y-4">
              {agencyBenefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0" />
                  <span className="text-gray-600 font-medium">{benefit}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
