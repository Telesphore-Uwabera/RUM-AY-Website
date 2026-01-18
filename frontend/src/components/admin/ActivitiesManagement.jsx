import React, { useState, useEffect } from 'react';
import { 
  ChartBarIcon,
  CalendarIcon,
  UserIcon,
  BookOpenIcon,
  MegaphoneIcon,
  HeartIcon,
  EnvelopeIcon,
  TicketIcon,
  FunnelIcon,
  CalendarDaysIcon
} from '@heroicons/react/24/outline';
import adminApiService from '../../services/adminApi';

const ActivitiesManagement = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedType, setSelectedType] = useState('all');
  const [dateRange, setDateRange] = useState('today');
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');

  const activityTypes = [
    { value: 'all', label: 'All Activities', icon: ChartBarIcon },
    { value: 'event_created', label: 'Events Created', icon: CalendarIcon },
    { value: 'user_registered', label: 'User Registrations', icon: UserIcon },
    { value: 'event_registration', label: 'Event Registrations', icon: TicketIcon },
    { value: 'book_added', label: 'Books Added', icon: BookOpenIcon },
    { value: 'announcement_created', label: 'Announcements', icon: MegaphoneIcon },
    { value: 'devotion_created', label: 'Devotions', icon: HeartIcon },
    { value: 'contact_received', label: 'Contact Forms', icon: EnvelopeIcon }
  ];

  const dateRanges = [
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'Last 7 Days' },
    { value: 'month', label: 'Last 30 Days' },
    { value: 'quarter', label: 'Last 3 Months' },
    { value: 'all', label: 'All Time' },
    { value: 'custom', label: 'Custom Range' }
  ];

  useEffect(() => {
    console.log('ActivitiesManagement useEffect triggered with:', { dateRange, customStartDate, customEndDate, selectedType });
    fetchActivities();
}, [dateRange, customStartDate, customEndDate, selectedType]);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('Fetching activities with dateRange:', dateRange, 'selectedType:', selectedType);
      
      // Check authentication status
      const token = localStorage.getItem('adminToken');
      console.log('Current token status:', token ? 'Token exists' : 'No token');
      console.log('Token preview:', token ? token.substring(0, 20) + '...' : 'none');

      let response;
      if (dateRange === 'custom' && customStartDate && customEndDate) {
        response = await adminApiService.getActivitiesByDateRange(
          customStartDate,
          customEndDate,
          100
        );
      } else if (dateRange === 'today') {
        // Get today's activities
        const endDate = new Date();
        const startDate = new Date();
        startDate.setHours(0, 0, 0, 0);
        endDate.setHours(23, 59, 59, 999);
        
        response = await adminApiService.getActivitiesByDateRange(
          startDate.toISOString().split('T')[0],
          endDate.toISOString().split('T')[0],
          100
        );
      } else if (dateRange === 'week') {
        // Get last 7 days - use the same endpoint as dashboard
        response = await adminApiService.getRecentActivities();
      } else if (dateRange === 'month') {
        // Get last 30 days
        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - 30);
        
        response = await adminApiService.getActivitiesByDateRange(
          startDate.toISOString().split('T')[0],
          endDate.toISOString().split('T')[0],
          500
        );
      } else if (dateRange === 'quarter') {
        // Get last 90 days
        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - 90);
        
        response = await adminApiService.getActivitiesByDateRange(
          startDate.toISOString().split('T')[0],
          endDate.toISOString().split('T')[0],
          1000
        );
      } else if (dateRange === 'all') {
        // Get all activities (last 2 years)
        const endDate = new Date();
        const startDate = new Date();
        startDate.setFullYear(startDate.getFullYear() - 2);
        
        response = await adminApiService.getActivitiesByDateRange(
          startDate.toISOString().split('T')[0],
          endDate.toISOString().split('T')[0],
          2000
        );
      } else {
        // Default to last 30 days for "All Activities"
        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - 30);
        
        response = await adminApiService.getActivitiesByDateRange(
          startDate.toISOString().split('T')[0],
          endDate.toISOString().split('T')[0],
          500
        );
      }

      if (response.success) {
        console.log('Activities fetched successfully:', response.data.length, 'activities');
        let filteredActivities = response.data;
        
        // Filter by activity type if not 'all'
        if (selectedType !== 'all') {
          filteredActivities = response.data.filter(activity => activity.type === selectedType);
          console.log('After filtering by type:', filteredActivities.length, 'activities');
        }
        
        setActivities(filteredActivities);
      } else {
        console.error('Failed to fetch activities:', response);
        setError('Failed to fetch activities');
      }
    } catch (err) {
      console.error('Error fetching activities:', err);
      if (err.message === 'Invalid token format') {
        setError('Authentication error. Please clear your token and login again.');
      } else if (err.message.includes('401')) {
        setError('Authentication failed. Please login again.');
      } else {
        setError(`Failed to load activities: ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const getActivityIcon = (type) => {
    const activityType = activityTypes.find(t => t.value === type);
    return activityType ? activityType.icon : ChartBarIcon;
  };

  const getActivityColor = (color) => {
    const colorMap = {
      blue: 'bg-blue-500',
      green: 'bg-green-500',
      purple: 'bg-purple-500',
      indigo: 'bg-indigo-500',
      orange: 'bg-orange-500',
      pink: 'bg-pink-500',
      gray: 'bg-gray-500'
    };
    return colorMap[color] || 'bg-gray-500';
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      if (diffInDays < 7) {
        return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
      } else {
        return date.toLocaleDateString();
      }
    }
  };

  const filteredActivities = selectedType === 'all' 
    ? activities 
    : activities.filter(activity => activity.type === selectedType);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-500 mb-4">
          <ChartBarIcon className="h-12 w-12 mx-auto" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading Activities</h3>
        <p className="text-gray-500 mb-4">{error}</p>
        <button
          onClick={fetchActivities}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Activities Management</h1>
          <p className="text-gray-600">View and track all system activities</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={fetchActivities}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
          >
            <ChartBarIcon className="h-4 w-4" />
            <span>Refresh</span>
          </button>
          <button
            onClick={async () => {
              setDateRange('all');
              setSelectedType('all');
              await fetchActivities();
            }}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2"
          >
            <ChartBarIcon className="h-4 w-4" />
            <span>View All Activities</span>
          </button>
          <button
            onClick={async () => {
              setDateRange('today');
              setSelectedType('all');
              await fetchActivities();
            }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
          >
            <ChartBarIcon className="h-4 w-4" />
            <span>Today's Activities</span>
          </button>
          <button
            onClick={async () => {
              console.log('Testing dashboard method...');
              try {
                const response = await adminApiService.getRecentActivities();
                console.log('Dashboard method response:', response);
                if (response.success) {
                  setActivities(response.data);
                  setDateRange('week');
                }
              } catch (error) {
                console.error('Dashboard method error:', error);
                setError('Test failed: ' + error.message);
              }
            }}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center space-x-2"
          >
            <ChartBarIcon className="h-4 w-4" />
            <span>Test Dashboard Method</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Activity Type Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FunnelIcon className="h-4 w-4 inline mr-1" />
              Activity Type
            </label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {activityTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          {/* Date Range Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <CalendarDaysIcon className="h-4 w-4 inline mr-1" />
              Date Range
            </label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {dateRanges.map(range => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>

          {/* Custom Date Range */}
          {dateRange === 'custom' && (
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Custom Date Range
              </label>
              <div className="flex space-x-2">
                <input
                  type="date"
                  value={customStartDate}
                  onChange={(e) => setCustomStartDate(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Start Date"
                />
                <input
                  type="date"
                  value={customEndDate}
                  onChange={(e) => setCustomEndDate(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="End Date"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Activity Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <ChartBarIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Total Activities</p>
              <p className="text-2xl font-bold text-gray-900">{activities.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <CalendarIcon className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Events</p>
              <p className="text-2xl font-bold text-gray-900">
                {activities.filter(a => a.type === 'event_created').length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <UserIcon className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Users</p>
              <p className="text-2xl font-bold text-gray-900">
                {activities.filter(a => a.type === 'user_registered').length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <TicketIcon className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-600">Registrations</p>
              <p className="text-2xl font-bold text-gray-900">
                {activities.filter(a => a.type === 'event_registration').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Activities List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">
              Activities ({filteredActivities.length})
            </h3>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <CalendarDaysIcon className="h-4 w-4" />
              <span>
                {dateRange === 'custom' 
                  ? `${customStartDate} to ${customEndDate}`
                  : dateRanges.find(r => r.value === dateRange)?.label
                }
              </span>
            </div>
          </div>
        </div>

        {filteredActivities.length > 0 ? (
          <div className="divide-y divide-gray-200">
            {filteredActivities.map((activity) => {
              const getActivityEmoji = (type) => {
                const emojiMap = {
                  'event_created': '📅',
                  'user_registered': '👤',
                  'event_registration': '🎫',
                  'book_added': '📚',
                  'announcement_created': '📢',
                  'devotion_created': '❤️',
                  'contact_received': '📧'
                };
                return emojiMap[type] || '📊';
              };

              return (
                <div key={activity.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start space-x-4">
                    <div className={`flex-shrink-0 w-12 h-12 rounded-full ${getActivityColor(activity.color)} flex items-center justify-center text-white text-lg`}>
                      {getActivityEmoji(activity.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-semibold text-gray-900">
                          {activity.title}
                        </h4>
                        <time className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                          {formatTimestamp(activity.timestamp)}
                        </time>
                      </div>
                      <p className="mt-2 text-sm text-gray-700 leading-relaxed">
                        {activity.description}
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-gray-500">by</span>
                          <span className="text-xs font-medium text-gray-700">{activity.user}</span>
                        </div>
                        <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          activity.type === 'event_created' ? 'bg-blue-100 text-blue-800' :
                          activity.type === 'user_registered' ? 'bg-green-100 text-green-800' :
                          activity.type === 'event_registration' ? 'bg-purple-100 text-purple-800' :
                          activity.type === 'book_added' ? 'bg-indigo-100 text-indigo-800' :
                          activity.type === 'announcement_created' ? 'bg-orange-100 text-orange-800' :
                          activity.type === 'devotion_created' ? 'bg-pink-100 text-pink-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {activityTypes.find(t => t.value === activity.type)?.label || 'Activity'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <ChartBarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Activities Found</h3>
            <p className="text-gray-500">
              {selectedType === 'all' 
                ? 'No activities found for the selected time period'
                : `No ${activityTypes.find(t => t.value === selectedType)?.label.toLowerCase()} found`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivitiesManagement;
