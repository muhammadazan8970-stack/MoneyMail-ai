import React from 'react';
import { Check } from 'lucide-react';
import { Button } from '../ui/Button';

const tiers = [
  {
    name: 'Starter',
    id: 'starter',
    price: '$0',
    description: 'Perfect for small stores just getting started.',
    features: [
      'Basic Campaign Audit',
      'Revenue Estimation',
      'Connect 1 Store',
      'Standard Support',
    ],
    cta: 'Get Started for Free',
    mostPopular: false,
  },
  {
    name: 'Growth',
    id: 'growth',
    price: '$49',
    description: 'Deep insights for growing brands.',
    features: [
      'Advanced Flow Analysis',
      'Priority Roadmap',
      'Connect up to 3 Stores',
      'Competitor Benchmarking',
      'Priority Support',
    ],
    cta: 'Start 14-Day Trial',
    mostPopular: true,
  },
  {
    name: 'Agency',
    id: 'agency',
    price: '$199',
    description: 'For agencies managing multiple clients.',
    features: [
      'Unlimited Stores',
      'White-label Reports',
      'API Access',
      'Dedicated Account Manager',
      'Custom Integrations',
    ],
    cta: 'Contact Sales',
    mostPopular: false,
  },
];

export const Pricing: React.FC = () => {
  return (
    <section className="bg-gray-50 py-24 sm:py-32" id="pricing">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-base font-semibold leading-7 text-blue-600">Pricing</h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Choose the Right Plan for You
          </p>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-8 text-gray-600">
          Start for free and upgrade as you grow. No hidden fees.
        </p>
        <div className="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-y-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col justify-between rounded-3xl bg-white p-8 ring-1 ring-gray-200 xl:p-10 ${
                tier.mostPopular ? 'ring-2 ring-blue-600 shadow-xl scale-105 z-10' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-x-4">
                  <h3 className="text-lg font-semibold leading-8 text-gray-900">
                    {tier.name}
                  </h3>
                  {tier.mostPopular && (
                    <span className="rounded-full bg-blue-600/10 px-2.5 py-1 text-xs font-semibold leading-5 text-blue-600">
                      Most popular
                    </span>
                  )}
                </div>
                <p className="mt-4 text-sm leading-6 text-gray-600">{tier.description}</p>
                <p className="mt-6 flex items-baseline gap-x-1">
                  <span className="text-4xl font-bold tracking-tight text-gray-900">
                    {tier.price}
                  </span>
                  <span className="text-sm font-semibold leading-6 text-gray-600">
                    /month
                  </span>
                </p>
                <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-gray-600">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex gap-x-3">
                      <Check className="h-6 w-5 flex-none text-blue-600" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <Button
                variant={tier.mostPopular ? 'primary' : 'outline'}
                className="mt-8 w-full"
              >
                {tier.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
