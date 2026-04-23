import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Receipt, Search, Bell, Menu, UserCircle, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white border-b border-gray-100 h-16 flex items-center justify-between px-6 shadow-sm z-10 w-full transition-all">
      <div className="flex items-center gap-4 flex-1">
        <button className="text-gray-500 hover:text-gray-700 md:hidden block">
          <Menu className="w-6 h-6" />
        </button>
        <div className="relative hidden md:block w-96">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search bills, providers..." 
            className="w-full bg-gray-50 text-gray-800 rounded-full pl-10 pr-4 py-2 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all text-sm"
          />
        </div>
      </div>
      <div className="flex items-center gap-6">
        <button className="relative text-gray-400 hover:text-primary-500 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="flex items-center gap-3 border-l border-gray-100 pl-6">
          <div className="flex flex-col items-end hidden md:flex">
            <span className="text-sm font-medium text-gray-700">{user?.name}</span>
            <span className="text-xs text-gray-400">{user?.role}</span>
          </div>
          <UserCircle className="w-9 h-9 text-gray-300" />
          <button onClick={logout} className="text-gray-400 hover:text-red-500 ml-2 transition-colors">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
