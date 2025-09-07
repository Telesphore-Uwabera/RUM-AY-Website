import React, { useState, useEffect } from 'react';
import { 
  ChartBarIcon,
  UsersIcon,
  CalendarIcon,
  BookOpenIcon,
  UserGroupIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon
} from '@heroicons/react/24/outline';
import adminApiService from '../services/api';

const Analytics = ({ onNavigate }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  // Real analytics data - will be fetched from API
  const [analyticsData, setAnalyticsData] = useState({
    users: { total: 0, growth: 0, trend: 'up' },
    events: { total: 0, upcoming: 0, completed: 0, participants: 0, avgAttendance: 0 },
    registrations: { total: 0, pending: 0, approved: 0, rejected: 0 },
    library: { totalBooks: 0, categories: 0, downloads: 0 },
    announcements: { total: 0, published: 0, draft: 0 },
    devotions: { total: 0, published: 0, draft: 0 },
    verses: { total: 0, featured: 0 },
    contacts: { total: 0, pending: 0, replied: 0 },
    clubs: { total: 0, avgMembers: 0 }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch real analytics data
  useEffect(() => {
    fetchAnalyticsData();
    fetchRecentActivities();
  }, []);

  const [recentActivities, setRecentActivities] = useState([]);
  const [activitiesLoading, setActivitiesLoading] = useState(true);

  const fetchRecentActivities = async () => {
    try {
      setActivitiesLoading(true);
      const response = await adminApiService.getRecentActivities();
      if (response.success) {
        setRecentActivities(response.data);
      }
    } catch (error) {
      console.error('Error fetching recent activities:', error);
    } finally {
      setActivitiesLoading(false);
    }
  };

  const fetchAnalyticsData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch all data in parallel
      const [
        usersRes,
        eventsRes,
        registrationsRes,
        booksRes,
        announcementsRes,
        devotionsRes,
        versesRes,
        contactsRes
      ] = await Promise.all([
        adminApiService.getAllUsers().catch(() => ({ success: false, data: [] })),
        adminApiService.getAllEvents().catch(() => ({ success: false, data: [] })),
        adminApiService.getAllRegistrations().catch(() => ({ success: false, data: [] })),
        adminApiService.getAllBooks().catch(() => ({ success: false, data: [] })),
        adminApiService.getAllAnnouncements().catch(() => ({ success: false, data: [] })),
        adminApiService.getAllDevotions().catch(() => ({ success: false, data: [] })),
        adminApiService.getAllVerses().catch(() => ({ success: false, data: [] })),
        adminApiService.getAllContacts().catch(() => ({ success: false, data: [] }))
      ]);

      const users = usersRes.success ? usersRes.data : [];
      const events = eventsRes.success ? eventsRes.data : [];
      const registrations = registrationsRes.success ? registrationsRes.data : [];
      const books = booksRes.success ? booksRes.data : [];
      const announcements = announcementsRes.success ? announcementsRes.data : [];
      const devotions = devotionsRes.success ? devotionsRes.data : [];
      const verses = versesRes.success ? versesRes.data : [];
      const contacts = contactsRes.success ? contactsRes.data : [];

      // Calculate analytics
      const now = new Date();
      const currentMonth = now.getMonth();
      const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
      
      const getEventDate = (e) => new Date(e.startDate || e.date || e.createdAt || 0);
      const upcomingEvents = events.filter(event => getEventDate(event) > now);
      const completedEvents = events.filter(event => getEventDate(event) <= now);
      
      const pendingRegistrations = registrations.filter(reg => reg.status === 'pending');
      const approvedRegistrations = registrations.filter(reg => reg.status === 'confirmed');
      const rejectedRegistrations = registrations.filter(reg => reg.status === 'cancelled');
      
      const publishedAnnouncements = announcements.filter(ann => ann.status === 'published');
      const draftAnnouncements = announcements.filter(ann => ann.status === 'draft');
      
      const publishedDevotions = devotions.filter(dev => dev.status === 'published');
      const draftDevotions = devotions.filter(dev => dev.status === 'draft');
      
      const pendingContacts = contacts.filter(contact => contact.status === 'pending');
      const repliedContacts = contacts.filter(contact => contact.status === 'replied');

      setAnalyticsData({
        users: {
          total: users.length,
          growth: 0, // Calculate based on previous month data
          trend: 'up'
        },
        events: {
          total: events.length,
          upcoming: upcomingEvents.length,
          completed: completedEvents.length,
          participants: registrations.length,
          avgAttendance: events.length > 0 ? Math.round((registrations.length / Math.max(events.length, 1)) * 100) / 100 : 0
        },
        registrations: {
          total: registrations.length,
          pending: pendingRegistrations.length,
          approved: approvedRegistrations.length,
          rejected: rejectedRegistrations.length
        },
        library: {
          totalBooks: books.length,
          categories: [...new Set(books.map(book => book.category))].length,
          downloads: books.reduce((total, book) => total + (book.views || 0), 0)
        },
        announcements: {
          total: announcements.length,
          published: publishedAnnouncements.length,
          draft: draftAnnouncements.length
        },
        devotions: {
          total: devotions.length,
          published: publishedDevotions.length,
          draft: draftDevotions.length
        },
        verses: {
          total: verses.length,
          featured: verses.filter(verse => verse.isFeatured).length
        },
        contacts: {
          total: contacts.length,
          pending: pendingContacts.length,
          replied: repliedContacts.length
        },
        clubs: {
          avgMembers: 0
        }
      });
    } catch (err) {
      console.error('Error fetching analytics:', err);
      setError('Failed to load analytics data');
    } finally {
      setLoading(false);
    }
  };

  const getTrendIcon = (trend) => {
    return trend === 'up' ? (
      <ArrowTrendingUpIcon className="h-4 w-4 text-green-600" />
    ) : (
      <ArrowTrendingDownIcon className="h-4 w-4 text-red-600" />
    );
  };

  const getTrendColor = (trend) => {
    return trend === 'up' ? 'text-green-600' : 'text-red-600';
  };

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const getMonthLabels = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months.slice(-6); // Last 6 months
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600">Comprehensive insights into youth ministry performance</p>
        </div>
        
        <select
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="week">Last Week</option>
          <option value="month">Last Month</option>
          <option value="quarter">Last Quarter</option>
          <option value="year">Last Year</option>
        </select>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-600 text-sm font-medium">Error: {error}</p>
          <button 
            onClick={fetchAnalyticsData}
            className="mt-2 px-3 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700 transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      {/* Key Metrics */}
      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Users</p>
                <p className="text-2xl font-bold text-gray-900">{formatNumber(analyticsData.users.total)}</p>
              </div>
              <div className="p-3 rounded-full bg-blue-50">
                <UsersIcon className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <div className="flex items-center mt-4">
              {getTrendIcon(analyticsData.users.trend)}
              <span className={`text-sm font-medium ml-1 ${getTrendColor(analyticsData.users.trend)}`}>
                Active
              </span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Upcoming Events</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsData.events.upcoming}</p>
              </div>
              <div className="p-3 rounded-full bg-green-50">
                <CalendarIcon className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-gray-500">
                {analyticsData.events.total} total events
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Event Registrations</p>
                <p className="text-2xl font-bold text-gray-900">{formatNumber(analyticsData.registrations.total)}</p>
              </div>
              <div className="p-3 rounded-full bg-purple-50">
                <ChartBarIcon className="h-6 w-6 text-purple-600" />
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-gray-500">
                {analyticsData.registrations.pending} pending approval
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Library Books</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsData.library.totalBooks}</p>
              </div>
              <div className="p-3 rounded-full bg-orange-50">
                <BookOpenIcon className="h-6 w-6 text-orange-600" />
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-gray-500">
                {analyticsData.library.downloads} total views
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Growth Chart */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">User Growth</h3>
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <ChartBarIcon className="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-500">User Growth Chart</p>
              <p className="text-sm text-gray-400">Last 6 months: {getMonthLabels().join(', ')}</p>
            </div>
          </div>
        </div>

        {/* Event Participation Chart */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Event Participation</h3>
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <CalendarIcon className="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-500">Event Participation Chart</p>
              <p className="text-sm text-gray-400">Monthly event registrations</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content Analytics */}
      {!loading && !error && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Content Overview */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Content Overview</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span className="text-sm font-medium text-gray-700">Announcements</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-900">{analyticsData.announcements.published}</span>
                  <span className="text-sm text-gray-500">published</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-sm font-medium text-gray-700">Devotions</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-900">{analyticsData.devotions.published}</span>
                  <span className="text-sm text-gray-500">published</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                  <span className="text-sm font-medium text-gray-700">Bible Verses</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-900">{analyticsData.verses.total}</span>
                  <span className="text-sm text-gray-500">total</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Management */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Management</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <span className="text-sm font-medium text-gray-700">Pending Contacts</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-900">{analyticsData.contacts.pending}</span>
                  <span className="text-sm text-gray-500">awaiting response</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-sm font-medium text-gray-700">Replied Contacts</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-900">{analyticsData.contacts.replied}</span>
                  <span className="text-sm text-gray-500">responded</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span className="text-sm font-medium text-gray-700">Total Contacts</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-900">{analyticsData.contacts.total}</span>
                  <span className="text-sm text-gray-500">all time</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Performance Metrics */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {analyticsData.events.avgAttendance}%
            </div>
            <p className="text-sm text-gray-600">Average Event Attendance</p>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {analyticsData.clubs.avgMembers}
            </div>
            <p className="text-sm text-gray-600">Average Club Members</p>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {formatNumber(analyticsData.library.downloads)}
            </div>
            <p className="text-sm text-gray-600">Library Downloads</p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
            <p className="text-sm text-gray-600">Latest updates from your ministry</p>
          </div>
          <button
            onClick={() => onNavigate && onNavigate('activities')}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm font-medium flex items-center space-x-2"
          >
            <ChartBarIcon className="h-4 w-4" />
            <span>View All Activities</span>
          </button>
        </div>
        
        {activitiesLoading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-500 mt-2">Loading activities...</p>
          </div>
        ) : recentActivities.length > 0 ? (
          <div className="space-y-3">
            {recentActivities.slice(0, 5).map((activity) => {
              const getActivityIcon = (type) => {
                const iconMap = {
                  'event_created': '📅',
                  'user_registered': '👤',
                  'event_registration': '🎫',
                  'book_added': '📚',
                  'announcement_created': '📢',
                  'devotion_created': '❤️',
                  'contact_received': '📧'
                };
                return iconMap[type] || '📊';
              };

              const getActivityColor = (color) => {
                const colorMap = {
                  'blue': 'bg-blue-500',
                  'green': 'bg-green-500',
                  'purple': 'bg-purple-500',
                  'indigo': 'bg-indigo-500',
                  'orange': 'bg-orange-500',
                  'pink': 'bg-pink-500',
                  'gray': 'bg-gray-500'
                };
                return colorMap[color] || 'bg-gray-500';
              };

              const formatTimeAgo = (timestamp) => {
                const now = new Date();
                const activityTime = new Date(timestamp);
                const diffInMinutes = Math.floor((now - activityTime) / (1000 * 60));
                
                if (diffInMinutes < 1) return 'Just now';
                if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
                if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
                return `${Math.floor(diffInMinutes / 1440)}d ago`;
              };

              return (
                <div key={activity.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className={`w-8 h-8 rounded-full ${getActivityColor(activity.color)} flex items-center justify-center text-white text-sm`}>
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                    <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-xs text-gray-500">by {activity.user}</p>
                      <p className="text-xs text-gray-500">{formatTimeAgo(activity.timestamp)}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="text-gray-400 mb-2">
              <ChartBarIcon className="h-12 w-12 mx-auto" />
            </div>
            <p className="text-gray-500">No recent activities</p>
            <p className="text-sm text-gray-400 mt-1">Activities will appear here as they happen</p>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors text-left">
            <div className="text-blue-600 mb-2">
              <ChartBarIcon className="h-6 w-6" />
            </div>
            <h4 className="font-medium text-gray-900">Generate Report</h4>
            <p className="text-sm text-gray-600">Create custom analytics report</p>
          </button>
          
          <button className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors text-left">
            <div className="text-green-600 mb-2">
              <UsersIcon className="h-6 w-6" />
            </div>
            <h4 className="font-medium text-gray-900">Export Data</h4>
            <p className="text-sm text-gray-600">Download analytics data</p>
          </button>
          
          <button className="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors text-left">
            <div className="text-purple-600 mb-2">
              <CalendarIcon className="h-6 w-6" />
            </div>
            <h4 className="font-medium text-gray-900">Schedule Report</h4>
            <p className="text-sm text-gray-600">Set up automated reports</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
