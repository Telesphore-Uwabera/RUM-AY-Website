import React, { useState } from 'react';
import { 
  Bars3Icon,
  BellIcon,
  Cog6ToothIcon,
  UserCircleIcon
} from '@heroicons/react/24/outline';

const AdminHeader = ({ user, onLogout, onToggleSidebar }) => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="bg-white shadow-lg border-b border-gray-100 sticky top-0 z-50">
      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="flex items-center justify-between">
          {/* Left Section */}
          <div className="flex items-center space-x-6">
            <button
              onClick={onToggleSidebar}
              className="sm:hidden p-3 rounded-xl text-gray-600 hover:bg-blue-50 hover:text-blue-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 group"
            >
              <Bars3Icon className="h-6 w-6 group-hover:scale-110 transition-transform" />
            </button>
            
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white text-sm sm:text-lg font-bold">AY</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  AY Rwanda Admin
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 font-medium">Manage your youth ministry</p>
              </div>
            </div>
          </div>

          {/* Right Section - Empty for clean look */}
          <div></div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
