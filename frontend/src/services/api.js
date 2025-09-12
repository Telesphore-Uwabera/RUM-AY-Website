// API service for connecting frontend to backend
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://ayrwandadmin.onrender.com/api';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Generic request method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    console.log('API Request:', { url, config });

    try {
      const response = await fetch(url, config);
      console.log('API Response status:', response.status);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('API Response data:', data);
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


  async getBookForReading(id) {
    return this.request(`/library/${id}/read`);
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
  async getAllEvents(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/events${queryString ? `?${queryString}` : ''}`);
  }

  async getEventById(id) {
    return this.request(`/events/${id}`);
  }

  async getUpcomingEvents(limit = 10) {
    return this.request(`/events/upcoming?limit=${limit}`);
  }

  async getFeaturedEvents() {
    return this.request('/events/featured');
  }

  async getEventsByType(type, limit = 10) {
    return this.request(`/events/type/${type}?limit=${limit}`);
  }

  async createEvent(eventData, files = {}) {
    const formData = new FormData();
    
    // Add event data
    Object.keys(eventData).forEach(key => {
      if (eventData[key] !== null && eventData[key] !== undefined) {
        if (typeof eventData[key] === 'object') {
          // Handle nested objects like location, organizer, etc.
          Object.keys(eventData[key]).forEach(nestedKey => {
            formData.append(`${key}[${nestedKey}]`, eventData[key][nestedKey]);
          });
        } else {
          formData.append(key, eventData[key]);
        }
      }
    });

    // Add image files
    if (files.images && files.images.length > 0) {
      files.images.forEach(file => {
        formData.append('images', file);
      });
    }

    return this.request('/events', {
      method: 'POST',
      headers: {}, // Let browser set Content-Type for FormData
      body: formData,
    });
  }

  async updateEvent(id, eventData, files = {}) {
    const formData = new FormData();
    
    // Add event data
    Object.keys(eventData).forEach(key => {
      if (eventData[key] !== null && eventData[key] !== undefined) {
        if (typeof eventData[key] === 'object') {
          // Handle nested objects like location, organizer, etc.
          Object.keys(eventData[key]).forEach(nestedKey => {
            formData.append(`${key}[${nestedKey}]`, eventData[key][nestedKey]);
          });
        } else {
          formData.append(key, eventData[key]);
        }
      }
    });

    // Add image files
    if (files.images && files.images.length > 0) {
      files.images.forEach(file => {
        formData.append('images', file);
      });
    }

    return this.request(`/events/${id}`, {
      method: 'PUT',
      headers: {},
      body: formData,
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

  // Clubs API methods
  async getAllClubs() {
    return this.request('/clubs');
  }

  async getClubById(id) {
    return this.request(`/clubs/${id}`);
  }

  // Announcements API methods
  async getAllAnnouncements() {
    return this.request('/announcements');
  }

  async getAnnouncementById(id) {
    return this.request(`/announcements/${id}`);
  }

  async getFeaturedAnnouncements() {
    return this.request('/announcements/featured');
  }

  // Verses API methods
  async getAllVerses() {
    return this.request('/verses');
  }

  async getVerseById(id) {
    return this.request(`/verses/${id}`);
  }

  async getDailyVerse() {
    return this.request('/verses/daily');
  }

  async getFeaturedVerses() {
    return this.request('/verses/featured');
  }

  async searchVerses(query) {
    return this.request(`/verses/search?q=${encodeURIComponent(query)}`);
  }

  // Devotions API methods
  async getAllDevotions(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/devotions${queryString ? `?${queryString}` : ''}`);
  }

  async getDevotionById(id) {
    return this.request(`/devotions/${id}`);
  }

  async getTodaysDevotion() {
    return this.request('/devotions/today');
  }

  async getFeaturedDevotions() {
    return this.request('/devotions/featured');
  }

  async createDevotion(devotionData, file = null) {
    const formData = new FormData();
    
    // Add devotion data
    Object.keys(devotionData).forEach(key => {
      if (devotionData[key] !== null && devotionData[key] !== undefined) {
        if (typeof devotionData[key] === 'object') {
          // Handle nested objects like scripture, author, etc.
          Object.keys(devotionData[key]).forEach(nestedKey => {
            formData.append(`${key}[${nestedKey}]`, devotionData[key][nestedKey]);
          });
        } else {
          formData.append(key, devotionData[key]);
        }
      }
    });

    // Add image file
    if (file) {
      formData.append('image', file);
    }

    return this.request('/devotions', {
      method: 'POST',
      headers: {},
      body: formData,
    });
  }

  async updateDevotion(id, devotionData) {
    return this.request(`/devotions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(devotionData),
    });
  }

  async deleteDevotion(id) {
    return this.request(`/devotions/${id}`, {
      method: 'DELETE',
    });
  }

  async publishDevotion(id) {
    return this.request(`/devotions/${id}/publish`, {
      method: 'POST',
    });
  }

  async likeDevotion(id) {
    return this.request(`/devotions/${id}/like`, {
      method: 'POST',
    });
  }

  async shareDevotion(id) {
    return this.request(`/devotions/${id}/share`, {
      method: 'POST',
    });
  }

  // News API methods
  async getLatestNews(limit = 3) {
    return this.request(`/news/latest?limit=${limit}`);
  }

  async getAllNews(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/news${queryString ? `?${queryString}` : ''}`);
  }

  async getNewsById(id) {
    return this.request(`/news/${id}`);
  }

  async incrementNewsViews(id) {
    return this.request(`/news/${id}/views`, { method: 'POST' });
  }

  async likeNews(id) {
    return this.request(`/news/${id}/like`, { method: 'POST' });
  }

  async shareNews(id) {
    return this.request(`/news/${id}/share`, { method: 'POST' });
  }

  async createNews(newsData, files = {}) {
    const formData = new FormData();
    
    // Add news data
    Object.keys(newsData).forEach(key => {
      if (newsData[key] !== null && newsData[key] !== undefined) {
        if (typeof newsData[key] === 'object') {
          // Handle nested objects like author
          Object.keys(newsData[key]).forEach(nestedKey => {
            formData.append(`${key}[${nestedKey}]`, newsData[key][nestedKey]);
          });
        } else {
          formData.append(key, newsData[key]);
        }
      }
    });

    // Add cover image
    if (files.coverImage) {
      formData.append('coverImage', files.coverImage);
    }

    // Add gallery images
    if (files.images && files.images.length > 0) {
      files.images.forEach(file => {
        formData.append('images', file);
      });
    }

    return this.request('/news', {
      method: 'POST',
      headers: {},
      body: formData,
    });
  }

  async updateNews(id, newsData, files = {}) {
    const formData = new FormData();
    
    // Add news data
    Object.keys(newsData).forEach(key => {
      if (newsData[key] !== null && newsData[key] !== undefined) {
        if (typeof newsData[key] === 'object') {
          // Handle nested objects like author
          Object.keys(newsData[key]).forEach(nestedKey => {
            formData.append(`${key}[${nestedKey}]`, newsData[key][nestedKey]);
          });
        } else {
          formData.append(key, newsData[key]);
        }
      }
    });

    // Add cover image
    if (files.coverImage) {
      formData.append('coverImage', files.coverImage);
    }

    // Add gallery images
    if (files.images && files.images.length > 0) {
      files.images.forEach(file => {
        formData.append('images', file);
      });
    }

    return this.request(`/news/${id}`, {
      method: 'PUT',
      headers: {},
      body: formData,
    });
  }

  async deleteNews(id) {
    return this.request(`/news/${id}`, {
      method: 'DELETE',
    });
  }

  // Contact API methods
  async submitContact(contactData) {
    return this.request('/contact', {
      method: 'POST',
      body: JSON.stringify(contactData),
    });
  }

  async submitContactForm(contactData) {
    return this.request('/contact', {
      method: 'POST',
      body: JSON.stringify(contactData),
    });
  }

  // Registration API methods
  async createRegistration(registrationData) {
    return this.request('/registrations', {
      method: 'POST',
      body: JSON.stringify(registrationData),
    });
  }

  async getRegistrationsByEvent(eventId) {
    return this.request(`/registrations/event/${eventId}`);
  }

  async getUserRegistrations() {
    return this.request('/registrations/user');
  }

  // Health check
  async healthCheck() {
    return this.request('/health');
  }
}

// Create and export a singleton instance
const apiService = new ApiService();
export default apiService;
