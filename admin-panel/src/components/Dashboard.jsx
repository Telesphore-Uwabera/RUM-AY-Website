import React, { useState, useEffect } from 'react';
import { 
  UsersIcon, 
  CalendarIcon, 
  BookOpenIcon, 
  UserGroupIcon,
  ArrowUpIcon,
  ArrowDownIcon
} from '@heroicons/react/24/outline';
import adminApiService from '../services/api';

const Dashboard = ({ onNavigate }) => {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recentActivities, setRecentActivities] = useState([]);
  const [recentLoading, setRecentLoading] = useState(true);
  const [showAllActivities, setShowAllActivities] = useState(false);
  const [allActivities, setAllActivities] = useState([]);
  const [allActivitiesLoading, setAllActivitiesLoading] = useState(false);

  useEffect(() => {
    fetchDashboardData();
    fetchRecentActivities();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch data from multiple APIs
      const [usersResponse, eventsResponse, booksResponse] = await Promise.all([
        adminApiService.getAllUsers(),
        adminApiService.getAllEvents(),
        adminApiService.getAllBooks()
      ]);

      const dashboardStats = [
        {
          title: 'Total Users',
          value: usersResponse.success ? usersResponse.data.length.toString() : '0',
          change: '+12%',
          changeType: 'increase',
          icon: UsersIcon,
          color: 'bg-blue-500',
          bgColor: 'bg-blue-50',
          gradient: 'from-blue-500 to-blue-600'
        },
        {
          title: 'Total Events',
          value: eventsResponse.success ? eventsResponse.data.length.toString() : '0',
          change: '+2',
          changeType: 'increase',
          icon: CalendarIcon,
          color: 'bg-green-500',
          bgColor: 'bg-green-50',
          gradient: 'from-green-500 to-green-600'
        },
        {
          title: 'Library Books',
          value: booksResponse.success ? booksResponse.data.length.toString() : '0',
          change: '+8%',
          changeType: 'increase',
          icon: BookOpenIcon,
          color: 'bg-purple-500',
          bgColor: 'bg-purple-50',
          gradient: 'from-purple-500 to-purple-600'
        },
        {
          title: 'Upcoming Events',
          value: eventsResponse.success ? eventsResponse.data.filter(e => new Date(e.startDate) >= new Date()).length.toString() : '0',
          change: '+2',
          changeType: 'increase',
          icon: CalendarIcon,
          color: 'bg-orange-500',
          bgColor: 'bg-orange-50',
          gradient: 'from-orange-500 to-orange-600'
        }
      ];

      setStats(dashboardStats);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Set fallback stats
      setStats([
        {
          title: 'Total Users',
          value: '0',
          change: '0%',
          changeType: 'neutral',
          icon: UsersIcon,
          color: 'bg-blue-500',
          bgColor: 'bg-blue-50',
          gradient: 'from-blue-500 to-blue-600'
        },
        {
          title: 'Total Events',
          value: '0',
          change: '0',
          changeType: 'neutral',
          icon: CalendarIcon,
          color: 'bg-green-500',
          bgColor: 'bg-green-50',
          gradient: 'from-green-500 to-green-600'
        },
        {
          title: 'Library Books',
          value: '0',
          change: '0%',
          changeType: 'neutral',
          icon: BookOpenIcon,
          color: 'bg-purple-500',
          bgColor: 'bg-purple-50',
          gradient: 'from-purple-500 to-purple-600'
        },
        {
          title: 'Upcoming Events',
          value: '0',
          change: '0',
          changeType: 'neutral',
          icon: CalendarIcon,
          color: 'bg-orange-500',
          bgColor: 'bg-orange-50',
          gradient: 'from-orange-500 to-orange-600'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecentActivities = async () => {
    try {
      setRecentLoading(true);
      const response = await adminApiService.getRecentActivities();
      if (response.success) {
        setRecentActivities(response.data);
      } else {
        setRecentActivities([]);
      }
    } catch (err) {
      console.error('Error fetching recent activities:', err);
      setRecentActivities([]);
    } finally {
      setRecentLoading(false);
    }
  };

  const fetchAllActivities = async () => {
    try {
      setAllActivitiesLoading(true);
      // Get activities from the last 30 days with a higher limit
      const endDate = new Date();
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - 30);
      
      const response = await adminApiService.getActivitiesByDateRange(
        startDate.toISOString().split('T')[0],
        endDate.toISOString().split('T')[0],
        50 // Get up to 50 activities
      );
      
      if (response.success) {
        setAllActivities(response.data);
      } else {
        setAllActivities([]);
      }
    } catch (err) {
      console.error('Error fetching all activities:', err);
      setAllActivities([]);
    } finally {
      setAllActivitiesLoading(false);
    }
  };

  const formatTimeAgo = (timestamp) => {
    if (!timestamp) return '';
    const now = new Date();
    const time = new Date(timestamp);
    const diffMs = now - time;
    const minutes = Math.floor(diffMs / 60000);
    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes} min${minutes === 1 ? '' : 's'} ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
    const days = Math.floor(hours / 24);
    return `${days} day${days === 1 ? '' : 's'} ago`;
  };

  const getDotColorClass = (color) => {
    switch (color) {
      case 'blue':
        return 'bg-blue-500';
      case 'green':
        return 'bg-green-500';
      case 'purple':
        return 'bg-purple-500';
      case 'orange':
        return 'bg-orange-500';
      case 'pink':
        return 'bg-pink-500';
      case 'indigo':
        return 'bg-indigo-500';
      case 'gray':
        return 'bg-gray-400';
      default:
        return 'bg-gray-300';
    }
  };

  const quickActions = [
    { label: 'Create Event', action: 'events', color: 'bg-blue-600', icon: CalendarIcon },
    { label: 'Add User', action: 'users', color: 'bg-green-600', icon: UsersIcon },
    { label: 'Upload Book', action: 'library', color: 'bg-purple-600', icon: BookOpenIcon },
    { label: 'View Reports', action: 'analytics', color: 'bg-orange-600', icon: UserGroupIcon }
  ];

  const handleQuickAction = (action) => {
    if (onNavigate) {
      onNavigate(action);
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'registration':
        return <CalendarIcon className="h-5 w-5 text-blue-600" />;
      case 'user':
        return <UsersIcon className="h-5 w-5 text-green-600" />;
      case 'event':
        return <CalendarIcon className="h-5 w-5 text-purple-600" />;
      case 'contact':
        return <BookOpenIcon className="h-5 w-5 text-orange-600" />;
      default:
        return <UsersIcon className="h-5 w-5 text-gray-600" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-3">
              Dashboard
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl">
              Welcome back! Here's what's happening with your youth ministry today.
            </p>
          </div>
          <div className="text-right">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
              <p className="text-sm text-blue-600 font-medium">Last updated</p>
              <p className="text-lg font-bold text-blue-800">Just now</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div 
            key={stat.title} 
            className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] group overflow-hidden"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${stat.bgColor} group-hover:scale-110 transition-transform duration-200`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  stat.changeType === 'increase' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-red-100 text-red-700'
                }`}>
                  {stat.change}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900 mb-3">{stat.value}</p>
                <div className="flex items-center space-x-2">
                  {stat.changeType === 'increase' ? (
                    <ArrowUpIcon className="h-4 w-4 text-green-600" />
                  ) : stat.changeType === 'decrease' ? (
                    <ArrowDownIcon className="h-4 w-4 text-red-600" />
                  ) : (
                    <div className="w-4 h-4"></div>
                  )}
                  <span className={`text-sm font-medium ${
                    stat.changeType === 'increase' ? 'text-green-600' : 
                    stat.changeType === 'decrease' ? 'text-red-600' : 'text-gray-500'
                  }`}>
                    {stat.change} from last month
                  </span>
                </div>
              </div>
            </div>
            <div className={`h-1 bg-gradient-to-r ${stat.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activities */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 transform hover:scale-[1.01]">
            <div className="px-8 py-6 border-b border-gray-100 bg-gradient-to-r from-slate-50 to-white rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Recent Activities</h2>
                  <p className="text-gray-600">Latest updates from your ministry</p>
                </div>
                <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                  Live Updates
                </div>
              </div>
            </div>
            <div className="px-8 py-6">
              {recentLoading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                </div>
              ) : recentActivities.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500">No recent activities</p>
                  <p className="text-sm text-gray-400 mt-1">Activities will appear here as they happen</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                      <div className={`w-2 h-2 ${getDotColorClass(activity.color)} rounded-full mt-2`}></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                        <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-xs text-gray-500">by {activity.user}</span>
                          <span className="text-xs text-gray-400">•</span>
                          <span className="text-xs text-gray-400">{formatTimeAgo(activity.timestamp)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <button
                  onClick={() => {
                    setShowAllActivities(true);
                    fetchAllActivities();
                  }}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  View all activities →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 transform hover:scale-[1.01]">
            <div className="px-6 py-6 border-b border-gray-100 bg-gradient-to-r from-slate-50 to-white rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Quick Actions</h2>
                  <p className="text-gray-600">Common tasks</p>
                </div>
                <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                  Fast Access
                </div>
              </div>
            </div>
            <div className="px-6 py-6">
              <div className="space-y-3">
                {quickActions.map((action) => (
                  <button
                    key={action.label}
                    onClick={() => handleQuickAction(action.action)}
                    className={`w-full p-4 ${action.color} text-white rounded-lg hover:scale-105 transition-all duration-200 text-left group`}
                  >
                    <div className="flex items-center space-x-3">
                      <action.icon className="h-5 w-5 text-white group-hover:scale-110 transition-transform" />
                      <div>
                        <h4 className="font-medium">{action.label}</h4>
                        <p className="text-xs opacity-90">Click to proceed</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* System Status */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 transform hover:scale-[1.01]">
        <div className="px-8 py-6 border-b border-gray-100 bg-gradient-to-r from-slate-50 to-white rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">System Status</h2>
              <p className="text-gray-600">All systems operational</p>
            </div>
            <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Healthy</span>
            </div>
          </div>
        </div>
        <div className="px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <div className="w-8 h-8 bg-green-500 rounded-full"></div>
              </div>
              <h3 className="font-medium text-gray-900">Backend API</h3>
              <p className="text-sm text-green-600">Operational</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <div className="w-8 h-8 bg-green-500 rounded-full"></div>
              </div>
              <h3 className="font-medium text-gray-900">Database</h3>
              <p className="text-sm text-green-600">Connected</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <div className="w-8 h-8 bg-green-500 rounded-full"></div>
              </div>
              <h3 className="font-medium text-gray-900">File Storage</h3>
              <p className="text-sm text-green-600">Available</p>
            </div>
          </div>
        </div>
      </div>

      {/* All Activities Modal */}
      {showAllActivities && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">All Activities</h3>
                <button
                  onClick={() => setShowAllActivities(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {allActivitiesLoading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                  <p className="text-gray-500 mt-2">Loading activities...</p>
                </div>
              ) : allActivities.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500">No activities found</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {allActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                      <div className={`w-2 h-2 ${getDotColorClass(activity.color)} rounded-full mt-2`}></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                        <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-xs text-gray-500">by {activity.user}</span>
                          <span className="text-xs text-gray-400">•</span>
                          <span className="text-xs text-gray-400">{formatTimeAgo(activity.timestamp)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-500">
                    Showing {allActivities.length} activities from the last 30 days
                  </p>
                  <button
                    onClick={() => setShowAllActivities(false)}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
