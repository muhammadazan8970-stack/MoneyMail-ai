import React from 'react';
import { Card, CardHeader } from '../../components/ui/Card';
import { CheckCircle, Clock, XCircle } from 'lucide-react';

const audits = [
  {
    id: 1,
    store: 'Fashion Nova',
    platform: 'Klaviyo',
    date: 'Oct 24, 2023',
    status: 'Completed',
    score: 85,
    revenue: '$12.5k',
  },
  {
    id: 2,
    store: 'Gymshark',
    platform: 'Klaviyo',
    date: 'Oct 22, 2023',
    status: 'In Progress',
    score: null,
    revenue: '-',
  },
  {
    id: 3,
    store: 'Tech Haven',
    platform: 'Mailchimp',
    date: 'Oct 15, 2023',
    status: 'Failed',
    score: null,
    revenue: '-',
  },
  {
    id: 4,
    store: 'Beauty Bliss',
    platform: 'Klaviyo',
    date: 'Oct 10, 2023',
    status: 'Completed',
    score: 92,
    revenue: '$45k',
  },
];

export const AuditHistory: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Audit History</h1>
        <p className="mt-1 text-sm text-gray-500">
          View past audits and their results.
        </p>
      </div>

      <Card>
        <CardHeader className="border-0 pb-0">
          <div className="sm:flex sm:items-center">
            <div className="sm:flex-auto">
              <h3 className="text-base font-semibold leading-6 text-gray-900">Recent Audits</h3>
            </div>
            <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
              <button
                type="button"
                className="block rounded-md bg-blue-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Export CSV
              </button>
            </div>
          </div>
        </CardHeader>
        <div className="mt-8 flow-root overflow-x-auto">
          <div className="inline-block min-w-full align-middle">
            <table className="min-w-full divide-y divide-gray-300">
              <thead>
                <tr>
                  <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                    Store
                  </th>
                  <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                    Platform
                  </th>
                  <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                    Date
                  </th>
                  <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                    Status
                  </th>
                  <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                    Score
                  </th>
                  <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                    Est. Rev
                  </th>
                  <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                    <span className="sr-only">View</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {audits.map((audit) => (
                  <tr key={audit.id}>
                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                      {audit.store}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{audit.platform}</td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{audit.date}</td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ${
                        audit.status === 'Completed' ? 'bg-green-50 text-green-700 ring-green-600/20' :
                        audit.status === 'In Progress' ? 'bg-yellow-50 text-yellow-700 ring-yellow-600/20' :
                        'bg-red-50 text-red-700 ring-red-600/20'
                      }`}>
                        {audit.status === 'Completed' && <CheckCircle className="h-3 w-3" />}
                        {audit.status === 'In Progress' && <Clock className="h-3 w-3" />}
                        {audit.status === 'Failed' && <XCircle className="h-3 w-3" />}
                        {audit.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                      {audit.score ? (
                        <div className="flex items-center gap-2">
                           <div className="h-2 w-16 bg-gray-200 rounded-full overflow-hidden">
                              <div className={`h-full ${audit.score > 90 ? 'bg-green-500' : audit.score > 70 ? 'bg-blue-500' : 'bg-yellow-500'}`} style={{ width: `${audit.score}%` }}></div>
                           </div>
                           <span>{audit.score}</span>
                        </div>
                      ) : '-'}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{audit.revenue}</td>
                    <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                      <a href="#" className="text-blue-600 hover:text-blue-900">
                        View<span className="sr-only">, {audit.store}</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>
    </div>
  );
};
