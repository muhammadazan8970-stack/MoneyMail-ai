import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Plus, Zap, AlertTriangle, CheckCircle } from 'lucide-react';

const mockRevenueData = [
  { name: 'Jan', revenue: 12000 },
  { name: 'Feb', revenue: 19000 },
  { name: 'Mar', revenue: 15000 },
  { name: 'Apr', revenue: 22000 },
  { name: 'May', revenue: 28000 },
  { name: 'Jun', revenue: 35000 },
];

export const DashboardOverview: React.FC = () => {
  const [isConnected, setIsConnected] = useState(false);

  if (!isConnected) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="mt-1 text-sm text-gray-500">
            Connect your email platform to get started.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-2 border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center p-12 text-center hover:border-blue-500 hover:bg-blue-50 transition-all cursor-pointer" onClick={() => setIsConnected(true)}>
            <div className="h-16 w-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4">
               {/* Klaviyo Logo Placeholder */}
               <span className="text-xl font-bold text-gray-800">K</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900">Connect Klaviyo</h3>
            <p className="text-sm text-gray-500 mt-2">
              Import your campaigns, flows, and metrics instantly.
            </p>
            <Button className="mt-6">Connect Now</Button>
          </Card>

          <Card className="border-2 border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center p-12 text-center hover:border-yellow-500 hover:bg-yellow-50 transition-all cursor-pointer">
            <div className="h-16 w-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4">
               {/* Mailchimp Logo Placeholder */}
               <span className="text-xl font-bold text-yellow-500">M</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900">Connect Mailchimp</h3>
            <p className="text-sm text-gray-500 mt-2">
              Sync your audience and campaign data.
            </p>
            <Button variant="outline" className="mt-6">Connect Now</Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="mt-1 text-sm text-gray-500">
            Last audit: <span className="font-medium text-gray-900">Today, 10:23 AM</span>
          </p>
        </div>
        <Button onClick={() => setIsConnected(false)} variant="outline">Disconnect Demo</Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { name: 'Revenue Opportunity', stat: '$14,200', icon: Zap, color: 'text-green-600', bg: 'bg-green-100' },
          { name: 'Missing Flows', stat: '3', icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-100' },
          { name: 'Active Flows', stat: '8', icon: CheckCircle, color: 'text-blue-600', bg: 'bg-blue-100' },
          { name: 'Avg. Open Rate', stat: '24.8%', icon: Plus, color: 'text-purple-600', bg: 'bg-purple-100' },
        ].map((item) => (
          <Card key={item.name} className="overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-center">
                <div className={`flex-shrink-0 rounded-md p-3 ${item.bg}`}>
                  <item.icon className={`h-6 w-6 ${item.color}`} aria-hidden="true" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="truncate text-sm font-medium text-gray-500">{item.name}</dt>
                    <dd>
                      <div className="text-lg font-medium text-gray-900">{item.stat}</div>
                    </dd>
                  </dl>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <h3 className="text-lg font-medium leading-6 text-gray-900">Revenue Performance</h3>
          </CardHeader>
          <CardContent>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockRevenueData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="revenue" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Priority Actions */}
        <Card>
          <CardHeader>
            <h3 className="text-lg font-medium leading-6 text-gray-900">Priority Actions</h3>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {[
                { title: 'Enable Welcome Series', impact: 'High', revenue: '$5k+', color: 'bg-red-500' },
                { title: 'Optimize Abandoned Cart', impact: 'Medium', revenue: '$2k+', color: 'bg-yellow-500' },
                { title: 'Setup Browse Abandonment', impact: 'Medium', revenue: '$1.5k', color: 'bg-yellow-500' },
                { title: 'Segment Winback Flow', impact: 'Low', revenue: '$500', color: 'bg-blue-500' },
              ].map((action, idx) => (
                <li key={idx} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                  <div className={`mt-1 h-2 w-2 rounded-full ${action.color} flex-shrink-0`} />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{action.title}</p>
                    <p className="text-xs text-gray-500">Est. Revenue: {action.revenue}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Button variant="outline" className="w-full mt-6" size="sm">
              View All Recommendations
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
