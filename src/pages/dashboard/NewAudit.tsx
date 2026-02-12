import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Loader2 } from 'lucide-react';

export const NewAudit: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [storeUrl, setStoreUrl] = useState('');

  const handleAudit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      alert('Audit initiated! You will receive an email when it is ready.');
    }, 2000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Start New Audit</h1>
        <p className="mt-1 text-sm text-gray-500">
          Enter your store URL to begin analyzing your email marketing performance.
        </p>
      </div>

      <Card>
        <CardHeader>
          <h3 className="text-lg font-medium leading-6 text-gray-900">Audit Details</h3>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAudit} className="space-y-6">
            <Input
              label="Store URL"
              placeholder="https://yourstore.com"
              required
              value={storeUrl}
              onChange={(e) => setStoreUrl(e.target.value)}
            />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Platform</label>
                  <select className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm h-10 px-3 border bg-white">
                     <option>Klaviyo</option>
                     <option>Mailchimp</option>
                     <option>Omnisend</option>
                  </select>
               </div>
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Industry</label>
                  <select className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm h-10 px-3 border bg-white">
                     <option>Fashion & Apparel</option>
                     <option>Health & Beauty</option>
                     <option>Home & Garden</option>
                     <option>Electronics</option>
                     <option>Other</option>
                  </select>
               </div>
            </div>

            <div className="pt-4">
               <Button type="submit" disabled={loading} className="w-full sm:w-auto">
                 {loading ? (
                   <>
                     <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                     Analyzing...
                   </>
                 ) : (
                   'Start Audit'
                 )}
               </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
