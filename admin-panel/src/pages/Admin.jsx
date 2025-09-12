import React, { useState, useEffect } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import Dashboard from '../components/Dashboard';
import UsersManagement from '../components/UsersManagement';
import EventsManagement from '../components/EventsManagement';
import EventRegistrations from '../components/EventRegistrations';
import LibraryManagement from '../components/LibraryManagement';
import ContactManagement from '../components/ContactManagement';
import DevotionsManagement from '../components/DevotionsManagement';
import AnnouncementsManagement from '../components/AnnouncementsManagement';
import NewsManagement from '../components/NewsManagement';
import VersesManagement from '../components/VersesManagement';
import Analytics from '../components/Analytics';
import Notifications from '../components/Notifications';
import Settings from '../components/Settings';
import adminApiService from '../services/api';

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isValidating, setIsValidating] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [user, setUser] = useState(null);
  const [loginError, setLoginError] = useState('');
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');
  const [forgotPasswordMessage, setForgotPasswordMessage] = useState('');

  // Check if user is already authenticated on component mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        setIsValidating(true);
        // Check if token exists in localStorage
        const token = localStorage.getItem('adminToken');
        console.log('Auth check - token from localStorage:', token ? token.substring(0, 20) + '...' : 'none');
        
        if (!token) {
          console.log('No token found, setting not authenticated');
          setIsAuthenticated(false);
          return;
        }

        // Ensure the API service has the token
        adminApiService.setToken(token);
        console.log('Token set in API service, making profile request...');
        
        const response = await adminApiService.getProfile();
        console.log('Profile response:', response);
        
        if (response.success) {
          console.log('Profile check successful, setting authenticated');
          setIsAuthenticated(true);
          setUser(response.data);
        } else {
          console.log('Profile check failed, clearing token');
          setIsAuthenticated(false);
          adminApiService.clearToken();
        }
      } catch (error) {
        console.error('Auth check error:', error);
        setIsAuthenticated(false);
        adminApiService.clearToken();
      } finally {
        setIsValidating(false);
      }
    };
    
    checkAuth();
  }, []);

  // Real authentication
  const handleLogin = async (credentials) => {
    try {
      setLoginError('');
      const response = await adminApiService.login(credentials.email, credentials.password);
      
      if (response.success) {
        setIsAuthenticated(true);
        setUser(response.data.user);
      } else {
        setLoginError(response.message || 'Login failed');
      }
    } catch (error) {
      setLoginError('Connection error. Please check your internet connection.');
    }
  };

  const handleLogout = async () => {
    try {
      await adminApiService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setIsAuthenticated(false);
      setUser(null);
      adminApiService.clearToken();
    }
  };

  const handleClearToken = () => {
    console.log('Manually clearing token...');
    adminApiService.clearToken();
    setIsAuthenticated(false);
    setUser(null);
    console.log('Token cleared, please login again');
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    try {
      setForgotPasswordMessage('');
      const response = await adminApiService.forgotPassword(forgotPasswordEmail);
      if (response.success) {
        setForgotPasswordMessage('Password reset link sent to your email!');
        setForgotPasswordEmail('');
      } else {
        setForgotPasswordMessage(response.message || 'Failed to send reset link');
      }
    } catch (error) {
      console.error('Forgot password error:', error);
      setForgotPasswordMessage('Error sending reset link. Please try again.');
    }
  };

  // Show loading screen while validating credentials
  if (isValidating) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4" style={{background: 'linear-gradient(135deg, #f8fafc 0%, #e0e7ff 50%, #c7d2fe 100%)'}}>
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl animate-pulse">
            <span className="text-white text-2xl font-bold">AY</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Validating Credentials</h2>
          <p className="text-gray-600 mb-8">Please wait while we verify your access...</p>
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4" style={{background: 'linear-gradient(135deg, #f8fafc 0%, #e0e7ff 50%, #c7d2fe 100%)'}}>
        <div className="w-full max-w-sm">
          {/* Logo Section */}
          <div className="text-center mb-6">
                          <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-xl" style={{background: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)', borderRadius: '16px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'}}>
              <span className="text-white text-2xl font-bold">AY</span>
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2" style={{fontSize: '28px', fontWeight: 'bold', background: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '8px'}}>
              Admin Panel
            </h1>
            <p className="text-gray-600 text-base font-medium" style={{color: '#4b5563', fontSize: '16px', fontWeight: '500'}}>Adventist Youth Rwanda</p>
          </div>
          
          {/* Login Form */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02] overflow-hidden" style={{backgroundColor: 'white', borderRadius: '16px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', border: '1px solid #e5e7eb', backdropFilter: 'blur(10px)'}}>
            <div className="px-6 py-6">
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                handleLogin({
                  email: formData.get('email'),
                  password: formData.get('password')
                });
              }}>
                <div className="space-y-4">
                  {loginError && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                      <p className="text-red-800 text-sm">{loginError}</p>
                    </div>
                  )}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2" style={{display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px'}}>
                      Email
                    </label>
                    <input
                        type="email"
                        name="email"
                        required
                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-gray-900 placeholder-gray-500"
                        placeholder="Enter email address"
                        style={{width: '100%', padding: '12px', border: '2px solid #e5e7eb', borderRadius: '12px', fontSize: '16px', transition: 'all 0.2s ease', outline: 'none'}}
                      />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2" style={{display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px'}}>
                      Password
                    </label>
                                                                                   <input
                        type="password"
                        name="password"
                        required
                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-gray-900 placeholder-gray-500"
                        placeholder="Enter password"
                        style={{width: '100%', padding: '12px', border: '2px solid #e5e7eb', borderRadius: '12px', fontSize: '16px', transition: 'all 0.2s ease', outline: 'none'}}
                      />
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 focus:ring-4 focus:ring-blue-500/20 text-lg shadow-lg hover:shadow-xl"
                    style={{background: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)', color: 'white', fontWeight: 'bold', padding: '12px 20px', borderRadius: '12px', fontSize: '16px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', transition: 'all 0.2s ease', cursor: 'pointer'}}
                  >
                    Sign In
                  </button>
                  
                  <div className="text-center mt-4">
                    <button
                      type="button"
                      onClick={() => setShowForgotPassword(true)}
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Forgot your password?
                    </button>
                  </div>
                </div>
              </form>
              
            </div>
          </div>
        </div>
        
        {/* Forgot Password Modal */}
        {showForgotPassword && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 w-full max-w-md">
              <div className="px-6 py-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-900">Reset Password</h2>
                  <button
                    onClick={() => {
                      setShowForgotPassword(false);
                      setForgotPasswordMessage('');
                      setForgotPasswordEmail('');
                    }}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                <form onSubmit={handleForgotPassword}>
                  <div className="mb-4">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={forgotPasswordEmail}
                      onChange={(e) => setForgotPasswordEmail(e.target.value)}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-gray-900 placeholder-gray-500"
                      placeholder="Enter your email address"
                    />
                  </div>
                  
                  {forgotPasswordMessage && (
                    <div className={`mb-4 p-3 rounded-lg text-sm ${
                      forgotPasswordMessage.includes('sent') 
                        ? 'bg-green-50 text-green-800 border border-green-200' 
                        : 'bg-red-50 text-red-800 border border-red-200'
                    }`}>
                      {forgotPasswordMessage}
                    </div>
                  )}
                  
                  <div className="flex space-x-3">
                    <button
                      type="button"
                      onClick={() => {
                        setShowForgotPassword(false);
                        setForgotPasswordMessage('');
                        setForgotPasswordEmail('');
                      }}
                      className="flex-1 px-4 py-3 border-2 border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-blue-600 text-white px-4 py-3 rounded-xl hover:bg-blue-700 transition-colors"
                    >
                      Send Reset Link
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onNavigate={setActiveTab} />;
      case 'users':
        return <UsersManagement />;
      case 'events':
        return <EventsManagement />;
      case 'registrations':
        return <EventRegistrations />;
      case 'library':
        return <LibraryManagement />;
      case 'contact':
        return <ContactManagement />;
      case 'devotions':
        return <DevotionsManagement />;
      case 'announcements':
        return <AnnouncementsManagement />;
      case 'news':
        return <NewsManagement />;
      case 'verses':
        return <VersesManagement />;
      case 'analytics':
        return <Analytics onNavigate={setActiveTab} />;
      case 'notifications':
        return <Notifications />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="flex relative">
        {/* Mobile overlay */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-30 sm:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
        
        <AdminSidebar 
          activeTab={activeTab} 
          onTabChange={setActiveTab} 
          isOpen={isSidebarOpen}
          user={user}
          onLogout={handleLogout}
          onClearToken={handleClearToken}
        />
        
        <main className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'ml-0 sm:ml-64' : 'ml-0 sm:ml-16'}`}>
          {/* Mobile Menu Button */}
          <div className="sm:hidden fixed top-4 left-4 z-50">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded-lg bg-white shadow-lg border border-gray-200 text-gray-600 hover:bg-gray-50"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
          
          <div className="p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
              {renderContent()}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Admin;
