// API service for admin panel to connect to backend
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://ayrwandadmin.onrender.com/api';

class AdminApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.token = localStorage.getItem('adminToken');
  }

  // Set authentication token
  setToken(token) {
    console.log('Setting token in API service:', token ? token.substring(0, 20) + '...' : 'none');
    this.token = token;
    localStorage.setItem('adminToken', token);
    console.log('Token stored in localStorage:', localStorage.getItem('adminToken') ? localStorage.getItem('adminToken').substring(0, 20) + '...' : 'none');
  }

  // Clear authentication token
  clearToken() {
    this.token = null;
    localStorage.removeItem('adminToken');
  }

  // Validate JWT token format
  isValidJWT(token) {
    if (!token || typeof token !== 'string') {
      return false;
    }
    
    // JWT should have 3 parts separated by dots
    const parts = token.split('.');
    if (parts.length !== 3) {
      return false;
    }
    
    // Each part should be base64 encoded
    try {
      parts.forEach(part => {
        if (part.length === 0) {
          throw new Error('Empty part');
        }
        // Try to decode each part
        atob(part.replace(/-/g, '+').replace(/_/g, '/'));
      });
      return true;
    } catch (error) {
      return false;
    }
  }

  // Generic request method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    
    // Get fresh token from localStorage
    const token = localStorage.getItem('adminToken');
    console.log('Request method - token from localStorage:', token ? token.substring(0, 20) + '...' : 'none');
    console.log('Request method - this.token:', this.token ? this.token.substring(0, 20) + '...' : 'none');
    
    // Validate token format before using it
    if (token && !this.isValidJWT(token)) {
      console.error('Invalid JWT token format detected, clearing token');
      this.clearToken();
      // Redirect to login or show error
      if (typeof window !== 'undefined') {
        window.location.href = '/admin';
      }
      throw new Error('Invalid token format');
    }
    
    // Don't set Content-Type for FormData, let browser set it with boundary
    const isFormData = options.body instanceof FormData;
    const headers = {
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    };
    
    console.log('Request headers:', headers);
    
    if (!isFormData) {
      headers['Content-Type'] = 'application/json';
    }

    const config = {
      headers,
      ...options,
    };

    // Debug logging
    console.log('API Request:', {
      url,
      hasToken: !!token,
      token: token ? token.substring(0, 20) + '...' : 'none',
      method: options.method || 'GET',
      isFormData
    });

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        console.error('API Error Response:', {
          status: response.status,
          statusText: response.statusText,
          url
        });
        
        // If 401 Unauthorized, clear the token as it's invalid
        if (response.status === 401) {
          console.error('401 Unauthorized - clearing invalid token');
          this.clearToken();
          if (typeof window !== 'undefined') {
            window.location.href = '/admin';
          }
        }
        
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Library API methods
  async getAllBooks(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/library${queryString ? `?${queryString}` : ''}`);
  }

  async getBookById(id) {
    return this.request(`/library/${id}`);
  }

  async getFeaturedBooks() {
    return this.request('/library/featured');
  }

  async getBooksByCategory(category) {
    return this.request(`/library/category/${category}`);
  }

  async downloadBook(id) {
    return this.request(`/library/${id}/download`);
  }

  // Upload book with file
  async uploadBook(bookData, files) {
    const formData = new FormData();
    
    // Add book data
    Object.keys(bookData).forEach(key => {
      formData.append(key, bookData[key]);
    });

    // Add files
    if (files.bookFile) {
      formData.append('bookFile', files.bookFile);
    }
    if (files.coverImage) {
      formData.append('coverImage', files.coverImage);
    }

    return this.request('/library', {
      method: 'POST',
      // Don't override headers - let request() method handle Authorization
      body: formData,
    });
  }

  async updateBook(id, bookData, files = {}) {
    const formData = new FormData();
    
    // Add book data
    Object.keys(bookData).forEach(key => {
      formData.append(key, bookData[key]);
    });

    // Add files if provided
    if (files.bookFile) {
      formData.append('bookFile', files.bookFile);
    }
    if (files.coverImage) {
      formData.append('coverImage', files.coverImage);
    }

    return this.request(`/library/${id}`, {
      method: 'PUT',
      // Don't override headers - let request() method handle Authorization
      body: formData,
    });
  }

  async deleteBook(id) {
    return this.request(`/library/${id}`, {
      method: 'DELETE',
    });
  }

  // Events API methods
  async getAllEvents() {
    return this.request('/events');
  }

  async createEvent(formData) {
    return this.request('/events', {
      method: 'POST',
      body: formData,
      // Don't override headers - let request() method handle Authorization
    });
  }

  async getEventById(id) {
    return this.request(`/events/${id}`);
  }

  async updateEvent(id, eventData) {
    if (eventData instanceof FormData) {
      return this.request(`/events/${id}`, {
        method: 'PUT',
        // Don't override headers - let request() method handle Authorization
        body: eventData,
      });
    }
    return this.request(`/events/${id}`, {
      method: 'PUT',
      body: JSON.stringify(eventData),
    });
  }

  async deleteEvent(id) {
    return this.request(`/events/${id}`, {
      method: 'DELETE',
    });
  }

  // Users API methods
  async getAllUsers() {
    return this.request('/users');
  }

  async getUserById(id) {
    return this.request(`/users/${id}`);
  }

  async createUser(userData) {
    return this.request('/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async updateUser(id, userData) {
    return this.request(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  async deleteUser(id) {
    return this.request(`/users/${id}`, {
      method: 'DELETE',
    });
  }

  async testUserLogin(credentials) {
    return this.request('/users/test-login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  // Clubs API methods removed - clubs are managed separately

  // Contact API methods
  async getAllContacts() {
    return this.request('/contact');
  }

  async getContactById(id) {
    return this.request(`/contact/${id}`);
  }

  async respondToContact(id, responseData) {
    return this.request(`/contact/${id}/respond`, {
      method: 'POST',
      body: JSON.stringify(responseData)
    });
  }

  async updateContactStatus(id, status) {
    return this.request(`/contact/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  async deleteContact(id) {
    return this.request(`/contact/${id}`, {
      method: 'DELETE'
    });
  }

  // Registrations API methods
  async getAllRegistrations() {
    return this.request('/registrations');
  }

  async getRegistrationById(id) {
    return this.request(`/registrations/${id}`);
  }

  async updateRegistrationStatus(id, status) {
    return this.request(`/registrations/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status })
    });
  }

  async deleteRegistration(id) {
    return this.request(`/registrations/${id}`, {
      method: 'DELETE'
    });
  }

  // Devotions API methods
  async getAllDevotions() {
    return this.request('/devotions');
  }

  async getDevotionById(id) {
    return this.request(`/devotions/${id}`);
  }

  async createDevotion(devotionData, file = null) {
    const formData = new FormData();
    
    // Add devotion data
    Object.keys(devotionData).forEach(key => {
      if (devotionData[key] !== null && devotionData[key] !== undefined) {
        if (typeof devotionData[key] === 'object') {
          // Handle nested objects like scripture, author
          Object.keys(devotionData[key]).forEach(nestedKey => {
            formData.append(`${key}[${nestedKey}]`, devotionData[key][nestedKey]);
          });
        } else {
          formData.append(key, devotionData[key]);
        }
      }
    });
    
    // Add file if provided
    if (file) {
      formData.append('image', file);
    }
    
    return this.request('/devotions', {
      method: 'POST',
      body: formData
    });
  }

  async updateDevotion(id, devotionData) {
    return this.request(`/devotions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(devotionData)
    });
  }

  async deleteDevotion(id) {
    return this.request(`/devotions/${id}`, {
      method: 'DELETE'
    });
  }

  // Announcements API methods
  async getAllAnnouncements() {
    return this.request('/announcements');
  }

  async getAnnouncementById(id) {
    return this.request(`/announcements/${id}`);
  }

  async createAnnouncement(announcementData) {
    return this.request('/announcements', {
      method: 'POST',
      body: JSON.stringify(announcementData)
    });
  }

  async updateAnnouncement(id, announcementData) {
    return this.request(`/announcements/${id}`, {
      method: 'PUT',
      body: JSON.stringify(announcementData)
    });
  }

  async deleteAnnouncement(id) {
    return this.request(`/announcements/${id}`, {
      method: 'DELETE'
    });
  }

  // Verses API methods
  async getAllVerses() {
    return this.request('/verses');
  }

  async getVerseById(id) {
    return this.request(`/verses/${id}`);
  }

  async createVerse(verseData) {
    return this.request('/verses', {
      method: 'POST',
      body: JSON.stringify(verseData)
    });
  }

  async updateVerse(id, verseData) {
    return this.request(`/verses/${id}`, {
      method: 'PUT',
      body: JSON.stringify(verseData)
    });
  }

  async deleteVerse(id) {
    return this.request(`/verses/${id}`, {
      method: 'DELETE'
    });
  }

  // Analytics API methods
  async getAnalytics() {
    return this.request('/analytics');
  }

  // Authentication methods
  async login(email, password) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    
    console.log('Login response:', response);
    
    if (response.success && response.data.token) {
      console.log('Setting token:', response.data.token);
      this.setToken(response.data.token);
      console.log('Token stored in localStorage:', localStorage.getItem('adminToken'));
    } else {
      console.error('Login failed or no token received:', response);
    }
    
    return response;
  }

  async logout() {
    const response = await this.request('/auth/logout', {
      method: 'POST',
    });
    
    this.clearToken();
    return response;
  }

  async getProfile() {
    return this.request('/auth/profile');
  }

  async forgotPassword(email) {
    return this.request('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  async resetPassword(token, newPassword) {
    return this.request('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, password: newPassword }),
    });
  }

  // Health check
  async healthCheck() {
    return this.request('/health');
  }

  // Activities
  async getRecentActivities() {
    return this.request('/activities/recent');
  }

  async getActivitiesByDateRange(startDate, endDate, limit = 50) {
    return this.request(`/activities/range?startDate=${startDate}&endDate=${endDate}&limit=${limit}`);
  }

  // Notifications
  async getAllNotifications(page = 1, limit = 20, unreadOnly = false) {
    return this.request(`/notifications?page=${page}&limit=${limit}&unreadOnly=${unreadOnly}`);
  }

  async markNotificationAsRead(id) {
    return this.request(`/notifications/${id}/read`, {
      method: 'PUT'
    });
  }

  async markAllNotificationsAsRead() {
    return this.request('/notifications/read-all', {
      method: 'PUT'
    });
  }

  async deleteNotification(id) {
    return this.request(`/notifications/${id}`, {
      method: 'DELETE'
    });
  }

  // News
  async getAllNews() {
    return this.request('/news');
  }

  async getNewsById(id) {
    return this.request(`/news/${id}`);
  }

  async createNews(newsData) {
    return this.request('/news', {
      method: 'POST',
      body: newsData,
      // Don't override headers for FormData - let request() method handle Authorization
    });
  }

  async updateNews(id, newsData) {
    return this.request(`/news/${id}`, {
      method: 'PUT',
      body: newsData,
      // Don't override headers for FormData - let request() method handle Authorization
    });
  }

  async deleteNews(id) {
    return this.request(`/news/${id}`, { method: 'DELETE' });
  }
}

// Create and export a singleton instance
const adminApiService = new AdminApiService();
export default adminApiService;
