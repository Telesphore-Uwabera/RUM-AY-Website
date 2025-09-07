// API service for connecting frontend to backend
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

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

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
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

  async getEventById(id) {
    return this.request(`/events/${id}`);
  }

  async createEvent(eventData) {
    return this.request('/events', {
      method: 'POST',
      body: JSON.stringify(eventData),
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
  async getAllDevotions() {
    return this.request('/devotions');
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

  // News API methods
  async getLatestNews() {
    return this.request('/news/latest');
  }

  async getAllNews() {
    return this.request('/news');
  }

  async getNewsById(id) {
    return this.request(`/news/${id}`);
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

  // Health check
  async healthCheck() {
    return this.request('/health');
  }
}

// Create and export a singleton instance
const apiService = new ApiService();
export default apiService;
