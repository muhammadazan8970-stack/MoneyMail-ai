import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { Card, CardHeader, CardContent } from '../ui/Card';
import { motion } from 'framer-motion';

const revenueData = [
  { name: 'Jan', revenue: 4000 },
  { name: 'Feb', revenue: 3000 },
  { name: 'Mar', revenue: 5000 },
  { name: 'Apr', revenue: 4500 },
  { name: 'May', revenue: 6000 },
  { name: 'Jun', revenue: 7500 },
];

const flowHealthData = [
  { name: 'Active', value: 65, color: '#10B981' },
  { name: 'Missing', value: 20, color: '#EF4444' },
  { name: 'Weak', value: 15, color: '#F59E0B' },
];

export const DemoDashboard: React.FC = () => {
  return (
    <section className="bg-gray-50 py-16 sm:py-24" id="features">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base font-semibold text-blue-600 uppercase tracking-wide">
            Insights
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            See What You're Missing
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
            Our dashboard highlights opportunities instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Revenue Chart */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="h-full">
              <CardHeader>
                <h3 className="text-lg font-semibold text-gray-900">Projected Revenue Growth</h3>
                <p className="text-sm text-gray-500">Based on optimizing identified flows</p>
              </CardHeader>
              <CardContent>
                <div className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={revenueData}>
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
          </motion.div>

          {/* Health Score */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="h-full">
              <CardHeader>
                <h3 className="text-lg font-semibold text-gray-900">Flow Health</h3>
                <p className="text-sm text-gray-500">Current status of your automations</p>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center">
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={flowHealthData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {flowHealthData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-4 text-center w-full">
                  {flowHealthData.map((item) => (
                    <div key={item.name}>
                      <p className="text-2xl font-bold" style={{ color: item.color }}>
                        {item.value}%
                      </p>
                      <p className="text-xs text-gray-500">{item.name}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Alert Cards */}
          <motion.div
            className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {[
              {
                title: 'Welcome Flow Missing',
                desc: 'Potential 20–30% revenue impact. High Priority.',
                type: 'critical',
              },
              {
                title: 'Cart Abandonment',
                desc: 'Email #2 has low open rate (12%). Optimization needed.',
                type: 'warning',
              },
              {
                title: 'Winback Campaign',
                desc: 'Generating consistent revenue. Good job!',
                type: 'success',
              },
            ].map((alert, idx) => (
              <Card key={idx} className="border-l-4" style={{
                  borderLeftColor: alert.type === 'critical' ? '#EF4444' : alert.type === 'warning' ? '#F59E0B' : '#10B981'
              }}>
                <CardContent className="p-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-2">{alert.title}</h4>
                  <p className="text-sm text-gray-600">{alert.desc}</p>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
