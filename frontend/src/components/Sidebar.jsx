import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Receipt, PlusCircle, History, Settings, PieChart, CreditCard } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Receipt, label: 'My Bills', path: '/bills' },
    { icon: CreditCard, label: 'Pay Bills', path: '/pay' },
    { icon: History, label: 'Payment History', path: '/history' },
    { icon: PieChart, label: 'Reports', path: '/reports' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-100 hidden md:flex flex-col h-full shadow-sm z-20">
      <div className="h-16 flex items-center px-6 border-b border-gray-100">
        <div className="w-8 h-8 bg-gradient-to-tr from-primary-600 to-primary-400 rounded-lg flex items-center justify-center mr-3 shadow-md shadow-primary-500/20">
          <span className="text-white font-bold text-lg leading-none">S</span>
        </div>
        <span className="font-bold text-lg tracking-tight text-gray-800">SmartPay</span>
      </div>
      <div className="flex-1 overflow-y-auto py-6 px-4">
        <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4 ml-3 flex">Menu</div>
        <nav className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center px-3 py-2.5 rounded-xl transition-all duration-200 group relative overflow-hidden ${
                  isActive
                    ? 'bg-primary-50 text-primary-600 font-semibold'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <item.icon className="w-5 h-5 mr-3 flex-shrink-0" />
              <span className="text-sm">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="p-4 border-t border-gray-100 relative overflow-hidden">
         <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-4 text-white relative shadow-lg shadow-primary-500/30">
            <div className="absolute top-0 right-0 -mr-4 -mt-4 w-20 h-20 rounded-full bg-white opacity-10"></div>
            <div className="absolute bottom-0 left-0 -ml-4 -mb-4 w-16 h-16 rounded-full bg-white opacity-10"></div>
            <h4 className="font-medium text-sm mb-1 relative z-10">Upgrade to Pro</h4>
            <p className="text-xs text-primary-100 mb-3 relative z-10">Get smart insights & auto-pay features</p>
            <button className="bg-white text-primary-600 text-xs font-bold py-2 px-4 rounded-lg w-full shadow-sm hover:shadow relative z-10 transition-all active:scale-95">Upgrade</button>
         </div>
      </div>
    </div>
  );
};

export default Sidebar;
