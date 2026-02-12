import React from 'react';
import { motion } from 'framer-motion';
import { Link2, Search, Zap } from 'lucide-react';

const steps = [
  {
    icon: Link2,
    title: 'Connect',
    description: 'Securely link your Klaviyo or email platform with one click.',
  },
  {
    icon: Search,
    title: 'Analyze',
    description: 'Our AI scans your campaigns, flows, and engagement metrics.',
  },
  {
    icon: Zap,
    title: 'Get Insights',
    description: 'Receive a prioritized roadmap to unlock hidden revenue.',
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-semibold text-blue-600 uppercase tracking-wide">
            Process
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            How MoneyMail AI Works
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
            From connection to actionable strategy in minutes.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-600 mb-6">
                <step.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-500">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
