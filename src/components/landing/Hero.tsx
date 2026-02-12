import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, TrendingUp } from 'lucide-react';
import { Button } from '../ui/Button';

export const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-white pt-24 pb-16 sm:pt-32 lg:pb-32 lg:pt-40">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <motion.div
            className="sm:text-center md:mx-auto md:max-w-2xl lg:col-span-6 lg:text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1>
              <span className="block text-base font-semibold text-blue-600 uppercase tracking-wide">
                AI Email Marketing Audit
              </span>
              <span className="mt-1 block text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl xl:text-6xl">
                Unlock Hidden Revenue in Your Emails
              </span>
            </h1>
            <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-xl lg:text-lg xl:text-xl">
              Connect your email platform and let MoneyMail AI analyze your campaigns.
              Detect missing flows, optimize frequency, and get actionable insights to increase revenue by 20-30%.
            </p>
            <div className="mt-8 sm:mx-auto sm:max-w-lg sm:text-center lg:mx-0 lg:text-left">
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
                <Link to="/login">
                  <Button size="lg" className="w-full sm:w-auto gap-2">
                    Analyze My Email Marketing
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/features">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    View Demo
                  </Button>
                </Link>
              </div>
              <p className="mt-3 text-sm text-gray-500 sm:mt-4">
                No credit card required. Read-only access ensures your data is safe.
              </p>
            </div>
          </motion.div>
          <motion.div
            className="relative mt-12 sm:mx-auto sm:max-w-lg lg:col-span-6 lg:mx-0 lg:mt-0 lg:flex lg:max-w-none lg:items-center"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="relative mx-auto w-full rounded-lg shadow-lg lg:max-w-md">
              <div className="relative block w-full overflow-hidden rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                <div className="p-6 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-blue-600" />
                    <span className="font-semibold text-gray-900">Revenue Potential</span>
                  </div>
                  <span className="text-sm font-medium text-green-600 flex items-center gap-1">
                    <TrendingUp className="h-4 w-4" /> +28%
                  </span>
                </div>
                <div className="p-6 space-y-4">
                   {/* Mock Data Visualization */}
                   <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Welcome Series</span>
                        <span className="font-medium text-red-500">Missing</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-red-500 w-full opacity-20"></div>
                      </div>
                      <p className="text-xs text-gray-400">Potential Revenue: $12k/mo</p>
                   </div>

                   <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Abandoned Cart</span>
                        <span className="font-medium text-yellow-600">Needs Optimization</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-yellow-400 w-3/4"></div>
                      </div>
                      <p className="text-xs text-gray-400">Current: 2.1% → Target: 4.5%</p>
                   </div>

                   <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Post-Purchase</span>
                        <span className="font-medium text-green-600">Good</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-green-500 w-full"></div>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
