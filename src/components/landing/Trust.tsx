import React from 'react';
import { ShieldCheck, Lock, EyeOff } from 'lucide-react';

export const Trust: React.FC = () => {
  return (
    <section className="bg-white py-16 sm:py-24 border-t border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-12">
          Your Data is Safe & Secure
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center">
            <div className="bg-green-100 p-4 rounded-full mb-6">
              <ShieldCheck className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Read-Only Access</h3>
            <p className="text-gray-500">
              We only request permission to view your campaign data. We can never send emails on your behalf.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div className="bg-blue-100 p-4 rounded-full mb-6">
              <Lock className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Encrypted Connections</h3>
            <p className="text-gray-500">
              All data transfer is encrypted using bank-grade SSL/TLS protocols.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div className="bg-purple-100 p-4 rounded-full mb-6">
              <EyeOff className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Privacy First</h3>
            <p className="text-gray-500">
              We never share or sell your data. Your insights are yours alone.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
