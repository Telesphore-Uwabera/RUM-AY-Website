// API service for admin panel to connect to backend
const API_BASE_URL = 'http://localhost:5000/api';

class AdminApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.token = localStorage.getItem('adminToken');
  }

  // Set authentication token
  setToken(token) {
    this.token = token;
    localStorage.setItem('adminToken', token);
  }

  // Clear authentication token
  clearToken() {
    this.token = null;
    localStorage.removeItem('adminToken');
  }

  // Generic request method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    
    // Get fresh token from localStorage
    const token = localStorage.getItem('adminToken');
    
    // Don't set Content-Type for FormData, let browser set it with boundary
    const isFormData = options.body instanceof FormData;
    const headers = {
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    };
    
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
      headers: {}, // Let browser set Content-Type for FormData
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
      headers: {},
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
      headers: {
        // Don't set Content-Type, let browser set it with boundary for FormData
      }
    });
  }

  async getEventById(id) {
    return this.request(`/events/${id}`);
  }

  async updateEvent(id, eventData) {
    if (eventData instanceof FormData) {
      return this.request(`/events/${id}`, {
        method: 'PUT',
        headers: {},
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

  async createDevotion(devotionData) {
    return this.request('/devotions', {
      method: 'POST',
      body: JSON.stringify(devotionData)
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
    
    if (response.success && response.data.token) {
      this.setToken(response.data.token);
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
      headers: newsData instanceof FormData ? {} : { 'Content-Type': 'application/json' }
    });
  }

  async updateNews(id, newsData) {
    return this.request(`/news/${id}`, {
      method: 'PUT',
      body: newsData,
      headers: newsData instanceof FormData ? {} : { 'Content-Type': 'application/json' }
    });
  }

  async deleteNews(id) {
    return this.request(`/news/${id}`, { method: 'DELETE' });
  }
}

// Create and export a singleton instance
const adminApiService = new AdminApiService();
export default adminApiService;
