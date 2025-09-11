import React from 'react';
import { 
  HomeIcon,
  UsersIcon,
  CalendarIcon,
  ClipboardDocumentListIcon,
  UserGroupIcon,
  BookOpenIcon,
  ChatBubbleLeftRightIcon,
  ChartBarIcon,
  MegaphoneIcon,
  BookmarkIcon,
  DocumentTextIcon,
  Cog6ToothIcon,
  BellIcon,
  NewspaperIcon
} from '@heroicons/react/24/outline';

const AdminSidebar = ({ activeTab, onTabChange, isOpen, user, onLogout, onClearToken }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: HomeIcon, color: 'text-blue-600', bgColor: 'bg-blue-50', borderColor: 'border-blue-200' },
    { id: 'users', label: 'Users', icon: UsersIcon, color: 'text-green-600', bgColor: 'bg-green-50', borderColor: 'border-green-200' },
    { id: 'events', label: 'Events', icon: CalendarIcon, color: 'text-purple-600', bgColor: 'bg-purple-50', borderColor: 'border-purple-200' },
    { id: 'registrations', label: 'Registrations', icon: ClipboardDocumentListIcon, color: 'text-orange-600', bgColor: 'bg-orange-50', borderColor: 'border-orange-200' },
    { id: 'library', label: 'Library', icon: BookOpenIcon, color: 'text-teal-600', bgColor: 'bg-teal-50', borderColor: 'border-teal-200' },
    { id: 'announcements', label: 'Announcements', icon: MegaphoneIcon, color: 'text-yellow-600', bgColor: 'bg-yellow-50', borderColor: 'border-yellow-200' },
    { id: 'devotions', label: 'Devotions', icon: BookmarkIcon, color: 'text-emerald-600', bgColor: 'bg-emerald-50', borderColor: 'border-emerald-200' },
    { id: 'news', label: 'News', icon: NewspaperIcon, color: 'text-cyan-600', bgColor: 'bg-cyan-50', borderColor: 'border-cyan-200' },
    { id: 'verses', label: 'Bible Verses', icon: DocumentTextIcon, color: 'text-amber-600', bgColor: 'bg-amber-50', borderColor: 'border-amber-200' },
    { id: 'contact', label: 'Contact', icon: ChatBubbleLeftRightIcon, color: 'text-pink-600', bgColor: 'bg-pink-50', borderColor: 'border-pink-200' },
    { id: 'analytics', label: 'Analytics', icon: ChartBarIcon, color: 'text-gray-600', bgColor: 'bg-gray-50', borderColor: 'border-gray-200' },
  ];

  const systemItems = [
    { id: 'notifications', label: 'Notifications', icon: BellIcon, color: 'text-red-600', bgColor: 'bg-red-50', borderColor: 'border-red-200' },
    { id: 'settings', label: 'Settings', icon: Cog6ToothIcon, color: 'text-slate-600', bgColor: 'bg-slate-50', borderColor: 'border-slate-200' },
  ];

  return (
    <aside className={`fixed left-0 top-0 h-full bg-white shadow-lg border-r border-gray-100 transition-all duration-300 z-40 ${
      isOpen ? 'w-64' : 'w-0 sm:w-16'
    }`}>
      <nav className="h-full overflow-y-auto p-4 sm:p-6 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 hover:scrollbar-thumb-gray-400 relative">
        {/* Logo and Title Section */}
        {isOpen && (
          <div className="mb-8 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white text-lg font-bold">AY</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">AY Rwanda Admin</h1>
                <p className="text-xs text-gray-600">Manage your youth ministry</p>
              </div>
            </div>
            
            {/* User Profile */}
            <div className="flex items-center space-x-3 pt-4 border-t border-blue-200">
              <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">
                  {(user?.name || 'A').charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 truncate text-sm">{user?.name || 'Admin User'}</h3>
                <p className="text-xs text-gray-600 truncate">{user?.email || 'admin@ayrwanda.org'}</p>
                <p className="text-xs text-green-600 font-medium capitalize">{user?.role || 'Admin'}</p>
              </div>
            </div>
          </div>
        )}
        
        {/* Navigation Menu */}
        <div className="mb-6">
          <h3 className={`text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 ${isOpen ? 'px-3' : 'text-center'}`}>
            {isOpen ? 'Navigation' : 'NAV'}
          </h3>
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onTabChange(item.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-3 rounded-xl transition-all duration-200 group hover:scale-105 hover:shadow-md ${
                      isActive 
                        ? `${item.bgColor} border ${item.borderColor} shadow-md` 
                        : 'hover:bg-gray-50 hover:border hover:border-gray-200'
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${isActive ? item.bgColor : 'bg-gray-50 group-hover:bg-gray-100'}`}>
                      <Icon className={`h-5 w-5 ${isActive ? item.color : 'text-gray-500 group-hover:text-gray-700'}`} />
                    </div>
                    
                    {isOpen && (
                      <span className={`font-medium transition-all duration-200 ${
                        isActive ? 'text-gray-900' : 'text-gray-700 group-hover:text-gray-900'
                      }`}>
                        {item.label}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        
        {/* Divider */}
        {isOpen && (
          <div className="my-6 border-t border-gray-200"></div>
        )}
        
        {/* System Items */}
        {isOpen && (
          <div className="space-y-3">
            <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              System
            </h3>
            <div className="space-y-1">
              {systemItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onTabChange(item.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-sm transition-all duration-200 group hover:scale-105 ${
                      isActive
                        ? `${item.bgColor} ${item.color} ${item.borderColor} border-l-4`
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="h-5 w-5 group-hover:scale-110 transition-transform" />
                    <span className="font-medium">{item.label}</span>
                    {item.id === 'notifications' && (
                      <span className="ml-auto w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        {isOpen && (
          <div className="space-y-3">
            <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Quick Actions
            </h3>
            <div className="space-y-2">
              <button 
                onClick={() => onTabChange('users')}
                className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-700 transition-all duration-200 group hover:scale-105"
              >
                <div className="w-2 h-2 bg-blue-500 rounded-full group-hover:scale-125 transition-transform"></div>
                <span className="font-medium">Add User</span>
              </button>
              <button 
                onClick={() => onTabChange('events')}
                className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-sm text-gray-600 hover:bg-green-50 hover:text-green-700 transition-all duration-200 group hover:scale-105"
              >
                <div className="w-2 h-2 bg-green-500 rounded-full group-hover:scale-125 transition-transform"></div>
                <span className="font-medium">Create Event</span>
              </button>
              <button 
                onClick={() => onTabChange('library')}
                className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-sm text-gray-600 hover:bg-purple-50 hover:text-purple-700 transition-all duration-200 group hover:scale-105"
              >
                <div className="w-2 h-2 bg-purple-500 rounded-full group-hover:scale-125 transition-transform"></div>
                <span className="font-medium">Upload Book</span>
              </button>
              <button 
                onClick={() => onTabChange('announcements')}
                className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-sm text-gray-600 hover:bg-yellow-50 hover:text-yellow-700 transition-all duration-200 group hover:scale-105"
              >
                <div className="w-2 h-2 bg-yellow-500 rounded-full group-hover:scale-125 transition-transform"></div>
                <span className="font-medium">New Announcement</span>
              </button>
              <button 
                onClick={() => onTabChange('devotions')}
                className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-sm text-gray-600 hover:bg-emerald-50 hover:text-emerald-700 transition-all duration-200 group hover:scale-105"
              >
                <div className="w-2 h-2 bg-emerald-500 rounded-full group-hover:scale-125 transition-transform"></div>
                <span className="font-medium">Add Devotion</span>
              </button>
            </div>
          </div>
        )}
        
        {/* Debug Section */}
        {isOpen && (
          <div className="mt-auto pt-4 border-t border-gray-200">
            <button
              onClick={onClearToken}
              className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-sm text-orange-600 hover:bg-orange-50 hover:text-orange-700 transition-all duration-200 group hover:scale-105 mb-2"
            >
              <svg className="h-5 w-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <span>Clear Token (Debug)</span>
            </button>
            <button
              onClick={onLogout}
              className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-sm text-red-600 hover:bg-red-50 hover:text-red-700 transition-all duration-200 group hover:scale-105"
            >
              <svg className="h-5 w-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span className="font-medium">Sign Out</span>
            </button>
          </div>
        )}
        
        {/* Bottom spacing for better scroll experience */}
        <div className="h-6"></div>
        
        {/* Scroll fade indicator */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
      </nav>
      
      {/* Collapsed indicator */}
      {!isOpen && (
        <div className="absolute bottom-4 left-0 right-0 text-center">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full mx-auto flex items-center justify-center shadow-lg">
            <span className="text-white text-xs font-bold">AY</span>
          </div>
        </div>
      )}
    </aside>
  );
};

export default AdminSidebar;
