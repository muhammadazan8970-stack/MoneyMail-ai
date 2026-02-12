import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  PlusCircle,
  History,
  User,
  LogOut,
  Menu,
  X,
  Mail,
} from 'lucide-react';
import { cn } from '../utils/cn';

export const DashboardLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const navigation = [
    { name: 'Overview', href: '/dashboard', icon: LayoutDashboard, end: true },
    { name: 'New Audit', href: '/dashboard/audit/new', icon: PlusCircle, end: false },
    { name: 'Audit History', href: '/dashboard/history', icon: History, end: false },
    { name: 'Profile', href: '/dashboard/profile', icon: User, end: false },
  ];

  const handleLogout = () => {
    // Clear auth tokens etc
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 md:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Mobile sidebar */}
      <div
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-64 transform bg-white transition-transform duration-300 ease-in-out md:hidden flex flex-col',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex h-16 items-center justify-between px-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
             <div className="bg-blue-600 rounded-lg p-1.5">
               <Mail className="h-6 w-6 text-white" />
             </div>
             <span className="text-lg font-bold text-gray-900">MoneyMail AI</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        <nav className="mt-5 space-y-1 px-2 flex-1">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                cn(
                  'group flex items-center rounded-md px-2 py-2 text-base font-medium',
                  isActive
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    className={cn(
                      'mr-4 h-6 w-6 flex-shrink-0 transition-colors',
                      isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-500'
                    )}
                    aria-hidden="true"
                  />
                  {item.name}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-gray-200 p-4">
             <button
               onClick={handleLogout}
               className="flex items-center w-full"
             >
                <LogOut className="h-5 w-5 text-gray-400 mr-3" />
                <span className="text-base font-medium text-gray-600">Logout</span>
             </button>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
        <div className="flex flex-col flex-grow border-r border-gray-200 bg-white overflow-y-auto">
          <div className="flex h-16 items-center px-4 border-b border-gray-200 sticky top-0 bg-white z-10">
             <div className="flex items-center gap-2">
               <div className="bg-blue-600 rounded-lg p-1.5">
                 <Mail className="h-6 w-6 text-white" />
               </div>
               <span className="text-lg font-bold text-gray-900">MoneyMail AI</span>
             </div>
          </div>
          <div className="flex-1 flex flex-col pt-5 pb-4">
            <nav className="mt-5 flex-1 space-y-1 px-2">
              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  end={item.end}
                  className={({ isActive }) =>
                    cn(
                      'group flex items-center rounded-md px-2 py-2 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <item.icon
                        className={cn(
                          'mr-3 h-5 w-5 flex-shrink-0 transition-colors',
                          isActive
                            ? 'text-blue-600'
                            : 'text-gray-400 group-hover:text-gray-500'
                        )}
                        aria-hidden="true"
                      />
                      {item.name}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>
          <div className="flex-shrink-0 border-t border-gray-200 p-4">
            <button
              onClick={handleLogout}
              className="group block w-full flex-shrink-0"
            >
              <div className="flex items-center">
                <div className="inline-block h-9 w-9 rounded-full bg-gray-200 flex items-center justify-center">
                   <User className="h-5 w-5 text-gray-400" />
                </div>
                <div className="ml-3 text-left">
                  <p className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                    Demo User
                  </p>
                  <p className="text-xs font-medium text-gray-500 group-hover:text-gray-700 flex items-center gap-1">
                     Sign out
                  </p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-1 flex-col md:pl-64 min-w-0">
        <div className="sticky top-0 z-10 bg-white shadow-sm md:hidden pl-1 pt-1 sm:pl-3 sm:pt-3 h-16 flex items-center">
          <button
            type="button"
            className="-ml-0.5 -mt-0.5 inline-flex h-12 w-12 items-center justify-center rounded-md text-gray-500 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            onClick={() => setSidebarOpen(true)}
          >
            <span className="sr-only">Open sidebar</span>
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
          <span className="ml-2 text-lg font-semibold text-gray-900">Dashboard</span>
        </div>
        <main className="flex-1">
          <div className="py-6">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
