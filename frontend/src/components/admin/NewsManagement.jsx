import React, { useState, useEffect } from 'react';
import { 
  NewspaperIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  CalendarIcon,
  TagIcon,
  UserIcon,
  PhotoIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import adminApiService from '../../services/adminApi';

const NewsManagement = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingNews, setEditingNews] = useState(null);
  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  const [newNews, setNewNews] = useState({
    title: '',
    content: '',
    shortContent: '',
    category: 'General',
    priority: 'Medium',
    isFeatured: false,
    isBreaking: false,
    tags: '',
    source: '',
    author: {
      name: '',
      email: '',
      title: ''
    }
  });
  const [showPreview, setShowPreview] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  const categories = [
    'General', 'Events', 'Ministry', 'Youth', 
    'Leadership', 'Community', 'International'
  ];

  const priorities = ['Low', 'Medium', 'High', 'Breaking'];

  useEffect(() => {
    fetchNews();
  }, []);

  // Form validation
  const validateForm = () => {
    const errors = {};
    
    if (!newNews.title.trim()) {
      errors.title = 'Title is required';
    } else if (newNews.title.length > 200) {
      errors.title = 'Title cannot exceed 200 characters';
    }
    
    if (!newNews.content.trim()) {
      errors.content = 'Content is required';
    }
    
    if (newNews.shortContent && newNews.shortContent.length > 300) {
      errors.shortContent = 'Short content cannot exceed 300 characters';
    }
    
    if (!newNews.author.name.trim()) {
      errors.authorName = 'Author name is required';
    }
    
    if (newNews.author.email && !/\S+@\S+\.\S+/.test(newNews.author.email)) {
      errors.authorEmail = 'Please enter a valid email address';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Preview function
  const togglePreview = () => {
    if (!showPreview && !validateForm()) {
      return;
    }
    setShowPreview(!showPreview);
  };

  const fetchNews = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await adminApiService.getAllNews();
      if (response.success) {
        setNews(response.data);
      } else {
        setError('Failed to fetch news');
      }
    } catch (err) {
      console.error('Error fetching news:', err);
      setError('Failed to load news');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.includes('author.')) {
      const authorField = name.split('.')[1];
      setNewNews(prev => ({
        ...prev,
        author: {
          ...prev.author,
          [authorField]: value
        }
      }));
    } else {
      setNewNews(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImageFiles(files);
    
    const previews = files.map(file => URL.createObjectURL(file));
    setImagePreviews(previews);
  };

  const removeImage = (index) => {
    const newFiles = imageFiles.filter((_, i) => i !== index);
    const newPreviews = imagePreviews.filter((_, i) => i !== index);
    
    setImageFiles(newFiles);
    setImagePreviews(newPreviews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    try {
      const formData = new FormData();
      
      // Add text fields
      Object.keys(newNews).forEach(key => {
        if (key === 'author') {
          formData.append('author', JSON.stringify(newNews[key]));
        } else if (key === 'tags') {
          const tagsArray = newNews[key].split(',').map(tag => tag.trim()).filter(tag => tag);
          formData.append('tags', JSON.stringify(tagsArray));
        } else {
          formData.append(key, newNews[key]);
        }
      });

      // Add images
      imageFiles.forEach((file, index) => {
        formData.append('images', file);
      });

      let response;
      if (editingNews) {
        response = await adminApiService.updateNews(editingNews._id, formData);
      } else {
        response = await adminApiService.createNews(formData);
      }

      if (response.success) {
        setShowForm(false);
        setEditingNews(null);
        setNewNews({
          title: '',
          content: '',
          shortContent: '',
          category: 'General',
          priority: 'Medium',
          isFeatured: false,
          isBreaking: false,
          tags: '',
          source: '',
          author: {
            name: '',
            email: '',
            title: ''
          }
        });
        setImageFiles([]);
        setImagePreviews([]);
        fetchNews();
      } else {
        setError(response.message || 'Failed to save news');
      }
    } catch (err) {
      console.error('Error saving news:', err);
      setError('Failed to save news');
    }
  };

  const handleEdit = (newsItem) => {
    setEditingNews(newsItem);
    
    // Parse author data if it's a string
    let authorData = { name: '', email: '', title: '' };
    if (newsItem.author) {
      if (typeof newsItem.author === 'string') {
        try {
          authorData = JSON.parse(newsItem.author);
        } catch (e) {
          authorData = { name: newsItem.author };
        }
      } else {
        authorData = newsItem.author;
      }
    }
    
    // Parse tags data if it's a string
    let tagsData = '';
    if (newsItem.tags) {
      if (Array.isArray(newsItem.tags)) {
        tagsData = newsItem.tags.join(', ');
      } else if (typeof newsItem.tags === 'string') {
        try {
          const parsed = JSON.parse(newsItem.tags);
          tagsData = Array.isArray(parsed) ? parsed.join(', ') : newsItem.tags;
        } catch (e) {
          tagsData = newsItem.tags;
        }
      }
    }
    
    setNewNews({
      title: newsItem.title || '',
      content: newsItem.content || '',
      shortContent: newsItem.shortContent || '',
      category: newsItem.category || 'General',
      priority: newsItem.priority || 'Medium',
      isFeatured: newsItem.isFeatured || false,
      isBreaking: newsItem.isBreaking || false,
      tags: tagsData,
      source: newsItem.source || '',
      author: authorData
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this news item?')) {
      try {
        const response = await adminApiService.deleteNews(id);
        if (response.success) {
          fetchNews();
        } else {
          setError('Failed to delete news');
        }
      } catch (err) {
        console.error('Error deleting news:', err);
        setError('Failed to delete news');
      }
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Breaking': return 'bg-red-100 text-red-800';
      case 'High': return 'bg-orange-100 text-orange-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">News Management</h1>
          <p className="text-gray-600">Manage news articles and announcements</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
        >
          <PlusIcon className="h-5 w-5" />
          <span>Add News</span>
        </button>
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-600 text-sm font-medium">{error}</p>
          <button 
            onClick={() => setError(null)}
            className="mt-2 text-red-600 hover:text-red-800 text-sm"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* News List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">All News ({news.length})</h3>
        </div>
        
        {news.length > 0 ? (
          <div className="divide-y divide-gray-200">
            {news.map((newsItem) => (
              <div key={newsItem._id} className="p-6 hover:bg-gray-50">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="text-lg font-semibold text-gray-900">
                        {newsItem.title}
                      </h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(newsItem.priority)}`}>
                        {newsItem.priority}
                      </span>
                      {newsItem.isBreaking && (
                        <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium">
                          Breaking
                        </span>
                      )}
                      {newsItem.isFeatured && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                          Featured
                        </span>
                      )}
                    </div>
                    
                    <p className="text-gray-600 mb-3 line-clamp-2">
                      {newsItem.shortContent || newsItem.content}
                    </p>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <TagIcon className="h-4 w-4" />
                        <span>{newsItem.category}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <UserIcon className="h-4 w-4" />
                        <span>
                          {newsItem.author ? 
                            (typeof newsItem.author === 'string' ? 
                              (() => {
                                try {
                                  const parsed = JSON.parse(newsItem.author);
                                  return parsed.name || 'Unknown Author';
                                } catch (e) {
                                  return newsItem.author;
                                }
                              })() : 
                              newsItem.author.name || 'Unknown Author'
                            ) : 
                            'Unknown Author'
                          }
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <CalendarIcon className="h-4 w-4" />
                        <span>{formatDate(newsItem.publishDate)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <EyeIcon className="h-4 w-4" />
                        <span>{newsItem.views || 0} views</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    <button
                      onClick={() => handleEdit(newsItem)}
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
                    >
                      <PencilIcon className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(newsItem._id)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <NewspaperIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No News Found</h3>
            <p className="text-gray-500">Get started by creating your first news article.</p>
          </div>
        )}
      </div>

      {/* News Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">
                  {editingNews ? 'Edit News' : 'Add New News'}
                </h3>
                <button
                  onClick={() => {
                    setShowForm(false);
                    setEditingNews(null);
                    setNewNews({
                      title: '',
                      content: '',
                      shortContent: '',
                      category: 'General',
                      priority: 'Medium',
                      isFeatured: false,
                      isBreaking: false,
                      tags: '',
                      source: '',
                      author: {
                        name: '',
                        email: '',
                        title: ''
                      }
                    });
                    setImageFiles([]);
                    setImagePreviews([]);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={newNews.title}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      formErrors.title ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Enter news title"
                  />
                  {formErrors.title && (
                    <p className="mt-1 text-sm text-red-600">{formErrors.title}</p>
                  )}
                  <p className="mt-1 text-xs text-gray-500">
                    {newNews.title.length}/200 characters
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    name="category"
                    value={newNews.category}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Short Content
                </label>
                <textarea
                  name="shortContent"
                  value={newNews.shortContent}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Brief summary of the news"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Content *
                </label>
                <textarea
                  name="content"
                  value={newNews.content}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    formErrors.content ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="Enter full news content"
                />
                {formErrors.content && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.content}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Priority
                  </label>
                  <select
                    name="priority"
                    value={newNews.priority}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {priorities.map(priority => (
                      <option key={priority} value={priority}>{priority}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Source
                  </label>
                  <input
                    type="text"
                    name="source"
                    value={newNews.source}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="News source"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tags
                  </label>
                  <input
                    type="text"
                    name="tags"
                    value={newNews.tags}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="tag1, tag2, tag3"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Author Name *
                  </label>
                  <input
                    type="text"
                    name="author.name"
                    value={newNews.author.name}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      formErrors.authorName ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Author name"
                  />
                  {formErrors.authorName && (
                    <p className="mt-1 text-sm text-red-600">{formErrors.authorName}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Author Email
                  </label>
                  <input
                    type="email"
                    name="author.email"
                    value={newNews.author.email}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      formErrors.authorEmail ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="author@example.com"
                  />
                  {formErrors.authorEmail && (
                    <p className="mt-1 text-sm text-red-600">{formErrors.authorEmail}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Author Title
                  </label>
                  <input
                    type="text"
                    name="author.title"
                    value={newNews.author.title}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Author title"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Images
                </label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                
                {imagePreviews.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                    {imagePreviews.map((preview, index) => (
                      <div key={index} className="relative">
                        <img
                          src={preview}
                          alt={`Preview ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                        >
                          <XMarkIcon className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center space-x-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="isFeatured"
                    checked={newNews.isFeatured}
                    onChange={handleInputChange}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">Featured</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="isBreaking"
                    checked={newNews.isBreaking}
                    onChange={handleInputChange}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">Breaking News</span>
                </label>
              </div>

              <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingNews(null);
                  }}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {editingNews ? 'Update News' : 'Create News'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsManagement;
