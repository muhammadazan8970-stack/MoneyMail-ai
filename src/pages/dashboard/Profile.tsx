import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { User, Bell, Lock } from 'lucide-react';

export const Profile: React.FC = () => {
  const [name, setName] = useState('Demo User');
  const [email, setEmail] = useState('user@example.com');
  const [company, setCompany] = useState('Acme Inc.');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Profile updated!');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Profile Settings</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your account information and preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sidebar Navigation for Profile (Visual only for now) */}
        <div className="md:col-span-1 space-y-1">
           <button className="w-full text-left px-3 py-2 rounded-md bg-blue-50 text-blue-700 font-medium flex items-center gap-2">
              <User className="h-4 w-4" /> General
           </button>
           <button className="w-full text-left px-3 py-2 rounded-md text-gray-600 hover:bg-gray-50 flex items-center gap-2">
              <Lock className="h-4 w-4" /> Security
           </button>
           <button className="w-full text-left px-3 py-2 rounded-md text-gray-600 hover:bg-gray-50 flex items-center gap-2">
              <Bell className="h-4 w-4" /> Notifications
           </button>
        </div>

        <div className="md:col-span-2 space-y-6">
           <Card>
              <CardHeader>
                 <h3 className="text-lg font-medium leading-6 text-gray-900">Personal Information</h3>
              </CardHeader>
              <CardContent>
                 <form onSubmit={handleSave} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                       <Input
                         label="Full Name"
                         value={name}
                         onChange={(e) => setName(e.target.value)}
                       />
                       <Input
                         label="Company Name"
                         value={company}
                         onChange={(e) => setCompany(e.target.value)}
                       />
                    </div>
                    <Input
                      label="Email Address"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />

                    <div className="flex justify-end pt-4">
                       <Button type="submit">Save Changes</Button>
                    </div>
                 </form>
              </CardContent>
           </Card>

           <Card>
              <CardHeader>
                 <h3 className="text-lg font-medium leading-6 text-gray-900">Integrations</h3>
              </CardHeader>
              <CardContent>
                 <div className="space-y-4">
                    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                       <div className="flex items-center gap-3">
                          <div className="h-10 w-10 bg-gray-100 rounded-lg flex items-center justify-center font-bold text-gray-700">K</div>
                          <div>
                             <p className="font-medium text-gray-900">Klaviyo</p>
                             <p className="text-sm text-green-600">Connected</p>
                          </div>
                       </div>
                       <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200">Disconnect</Button>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                       <div className="flex items-center gap-3">
                          <div className="h-10 w-10 bg-gray-100 rounded-lg flex items-center justify-center font-bold text-yellow-600">M</div>
                          <div>
                             <p className="font-medium text-gray-900">Mailchimp</p>
                             <p className="text-sm text-gray-500">Not Connected</p>
                          </div>
                       </div>
                       <Button variant="outline" size="sm">Connect</Button>
                    </div>
                 </div>
              </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
};
