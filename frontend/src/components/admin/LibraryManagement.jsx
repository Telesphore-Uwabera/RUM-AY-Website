import React, { useState, useEffect } from 'react';
import { 
  PlusIcon, 
  MagnifyingGlassIcon,
  BookOpenIcon,
  TagIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon
} from '@heroicons/react/24/outline';
import adminApiService from '../../services/adminApi';

const LibraryManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [activeTab, setActiveTab] = useState('books');

  // Real data from API
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [uploading, setUploading] = useState(false);

  const [categories, setCategories] = useState([
    { id: '1', name: 'Spiritual', description: 'Spiritual and religious books', color: '#3B82F6' },
    { id: '2', name: 'Educational', description: 'Educational and learning materials', color: '#10B981' },
    { id: '3', name: 'Youth Ministry', description: 'Youth ministry resources and guides', color: '#8B5CF6' },
    { id: '4', name: 'Leadership', description: 'Leadership development and training materials', color: '#F59E0B' },
    { id: '5', name: 'Bible Study', description: 'Books and resources for Bible study', color: '#8B5CF6' },
    { id: '6', name: 'Other', description: 'Other categories', color: '#6B7280' }
  ]);

  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    description: '',
    category: 'Other',
    isbn: '',
    pages: '',
    language: 'English',
    featured: false,
    available: true,
    tags: ''
  });

  const [files, setFiles] = useState({
    bookFile: null,
    coverImage: null
  });

  // Fetch books from API
  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await adminApiService.getAllBooks();
      if (response.success) {
        setBooks(response.data);
      } else {
        setError('Failed to fetch books');
      }
    } catch (err) {
      setError('Error connecting to server: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const [newCategory, setNewCategory] = useState({
    name: '',
    description: '',
    color: '#3B82F6'
  });

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddBook = async () => {
    if (newBook.title && newBook.author && newBook.category && files.bookFile) {
      setUploading(true);
      try {
        const response = await adminApiService.uploadBook(newBook, files);
        if (response.success) {
          setBooks(prev => [response.data, ...prev]);
          setNewBook({
            title: '',
            author: '',
            description: '',
            category: 'Other',
            isbn: '',
            pages: '',
            language: 'English',
            featured: false,
            available: true,
            tags: ''
          });
          setFiles({ bookFile: null, coverImage: null });
          setShowAddModal(false);
          alert('Book uploaded successfully!');
        } else {
          alert('Failed to upload book');
        }
      } catch (err) {
        alert('Upload error: ' + err.message);
      } finally {
        setUploading(false);
      }
    } else {
      alert('Please fill in all required fields and select a book file');
    }
  };

  const handleEditBook = (book) => {
    setEditingBook(book);
    setNewBook({
      title: book.title,
      author: book.author,
      description: book.description,
      category: book.category,
      isbn: book.isbn,
      pages: book.pages,
      language: book.language,
      featured: book.featured,
      available: book.available
    });
    setShowAddModal(true);
  };

  const handleUpdateBook = () => {
    if (editingBook && newBook.title && newBook.author && newBook.category) {
      const updatedBooks = books.map(book => 
        book.id === editingBook.id 
          ? { ...book, ...newBook }
          : book
      );
      setBooks(updatedBooks);
      setEditingBook(null);
      setNewBook({
        title: '',
        author: '',
        description: '',
        category: 'Other',
        isbn: '',
        pages: '',
        language: 'English',
        featured: false,
        available: true
      });
      setShowAddModal(false);
    }
  };

  const handleDeleteBook = async (bookId) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        const response = await adminApiService.deleteBook(bookId);
        if (response.success) {
          setBooks(books.filter(book => book._id !== bookId));
          alert('Book deleted successfully!');
        } else {
          alert('Failed to delete book');
        }
      } catch (err) {
        alert('Delete error: ' + err.message);
      }
    }
  };

  const handleAddCategory = () => {
    if (newCategory.name && newCategory.description) {
      const category = {
        ...newCategory,
        id: Date.now().toString()
      };
      setCategories([...categories, category]);
      setNewCategory({
        name: '',
        description: '',
        color: '#3B82F6'
      });
    }
  };

  const handleDeleteCategory = (categoryId) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      setCategories(categories.filter(cat => cat.id !== categoryId));
    }
  };

  const getCategoryName = (categoryId) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.name : 'Unknown';
  };

  const getCategoryColor = (categoryId) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.color : '#6B7280';
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Library Management</h1>
          <p className="text-gray-600">Manage books, categories, and digital resources</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <PlusIcon className="h-5 w-5" />
          <span>Add {activeTab === 'books' ? 'Book' : 'Category'}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('books')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'books'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Books
            </button>
            <button
              onClick={() => setActiveTab('categories')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'categories'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Categories
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'books' ? (
            <>
              {/* Filters and Search */}
              <div className="mb-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search books..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Categories</option>
                    {categories.map(category => (
                      <option key={category.id} value={category.name}>{category.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Loading State */}
              {loading && (
                <div className="text-center py-8">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  <p className="mt-2 text-gray-600">Loading books...</p>
                </div>
              )}

              {/* Error State */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                  <p className="text-red-800">{error}</p>
                  <button 
                    onClick={fetchBooks}
                    className="mt-2 text-red-600 hover:text-red-800 underline"
                  >
                    Retry
                  </button>
                </div>
              )}

              {/* Books Grid */}
              {!loading && !error && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredBooks.map((book) => (
                    <div key={book._id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                      {/* Book Cover */}
                      <div className="h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
                        {book.coverImageUrl ? (
                          <img 
                            src={book.coverImageUrl} 
                            alt={book.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <BookOpenIcon className="h-16 w-16 text-gray-400" />
                        )}
                      </div>
                    
                    {/* Book Content */}
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <span 
                          className="inline-flex px-2 py-1 text-xs font-semibold rounded-full text-white bg-blue-600"
                        >
                          {book.category}
                        </span>
                        <div className="flex space-x-1">
                          {book.featured && (
                            <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                              Featured
                            </span>
                          )}
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            book.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {book.isActive ? 'Available' : 'Unavailable'}
                          </span>
                        </div>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{book.title}</h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{book.description}</p>
                      
                      {/* Book Details */}
                      <div className="space-y-2 mb-4">
                        <div className="text-sm text-gray-500">
                          <strong>Author:</strong> {book.author}
                        </div>
                        <div className="text-sm text-gray-500">
                          <strong>Pages:</strong> {book.pages}
                        </div>
                        <div className="text-sm text-gray-500">
                          <strong>Language:</strong> {book.language}
                        </div>
                        <div className="text-sm text-gray-500">
                          <strong>ISBN:</strong> {book.isbn || 'N/A'}
                        </div>
                        <div className="text-sm text-gray-500">
                          <strong>Downloads:</strong> {book.downloads || 0}
                        </div>
                      </div>
                      
                      {/* Actions */}
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEditBook(book)}
                          className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-1"
                        >
                          <PencilIcon className="h-4 w-4" />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => handleDeleteBook(book._id)}
                          className="px-3 py-2 border border-red-300 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                </div>
              )}
            </>
          ) : (
            <>
              {/* Categories Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.map((category) => (
                  <div key={category.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: category.color }}
                      ></div>
                      <button
                        onClick={() => handleDeleteCategory(category.id)}
                        className="text-red-600 hover:text-red-800 p-1"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.name}</h3>
                    <p className="text-gray-600 text-sm">{category.description}</p>
                    
                    <div className="mt-4">
                      <span className="text-xs text-gray-500">
                        {books.filter(book => book.category === category.name).length} books
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Add Category Form */}
              <div className="mt-8 bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Category</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input
                      type="text"
                      value={newCategory.name}
                      onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter category name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <input
                      type="text"
                      value={newCategory.description}
                      onChange={(e) => setNewCategory({...newCategory, description: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter category description"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
                    <input
                      type="color"
                      value={newCategory.color}
                      onChange={(e) => setNewCategory({...newCategory, color: e.target.value})}
                      className="w-full h-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <button
                  onClick={handleAddCategory}
                  className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add Category
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Add/Edit Book Modal */}
      {showAddModal && activeTab === 'books' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {editingBook ? 'Edit Book' : 'Add New Book'}
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  value={newBook.title}
                  onChange={(e) => setNewBook({...newBook, title: e.target.value})}
                  disabled={uploading}
                  className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    uploading ? 'bg-gray-100 cursor-not-allowed' : ''
                  }`}
                  placeholder="Enter book title"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Author</label>
                <input
                  type="text"
                  value={newBook.author}
                  onChange={(e) => setNewBook({...newBook, author: e.target.value})}
                  disabled={uploading}
                  className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    uploading ? 'bg-gray-100 cursor-not-allowed' : ''
                  }`}
                  placeholder="Enter author name"
                />
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-sm font-medium text-gray-700">Description</label>
                  <span className={`text-xs ${
                    newBook.description.length > 150 
                      ? 'text-red-500' 
                      : newBook.description.length > 120 
                        ? 'text-yellow-500' 
                        : 'text-gray-500'
                  }`}>
                    {newBook.description.length}/150 characters
                  </span>
                </div>
                <textarea
                  value={newBook.description}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value.length <= 150) {
                      setNewBook({...newBook, description: value});
                    }
                  }}
                  rows="3"
                  disabled={uploading}
                  maxLength={150}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    uploading 
                      ? 'bg-gray-100 cursor-not-allowed border-gray-300' 
                      : newBook.description.length > 150 
                        ? 'border-red-300 focus:border-red-500 focus:ring-red-500' 
                        : 'border-gray-300'
                  }`}
                  placeholder="Enter book description (max 150 characters for better card display)"
                />
                {newBook.description.length > 150 && (
                  <p className="text-red-500 text-xs mt-1">
                    Description is too long. Please keep it under 150 characters for better display on library cards.
                  </p>
                )}
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select
                    value={newBook.category || ''}
                    onChange={(e) => setNewBook({...newBook, category: e.target.value})}
                    disabled={uploading}
                    className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      uploading ? 'bg-gray-100 cursor-not-allowed' : ''
                    }`}
                  >
                    <option value="">Select category</option>
                    {categories.map(category => (
                      <option key={category.id} value={category.name}>{category.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
                  <select
                    value={newBook.language || ''}
                    onChange={(e) => setNewBook({...newBook, language: e.target.value})}
                    disabled={uploading}
                    className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      uploading ? 'bg-gray-100 cursor-not-allowed' : ''
                    }`}
                  >
                    <option value="English">English</option>
                    <option value="Kinyarwanda">Kinyarwanda</option>
                    <option value="French">French</option>
                  </select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ISBN</label>
                  <input
                    type="text"
                    value={newBook.isbn}
                    onChange={(e) => setNewBook({...newBook, isbn: e.target.value})}
                    disabled={uploading}
                    className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      uploading ? 'bg-gray-100 cursor-not-allowed' : ''
                    }`}
                    placeholder="Enter ISBN"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pages</label>
                  <input
                    type="number"
                    value={newBook.pages || ''}
                    onChange={(e) => setNewBook({...newBook, pages: e.target.value})}
                    disabled={uploading}
                    className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      uploading ? 'bg-gray-100 cursor-not-allowed' : ''
                    }`}
                    placeholder="Enter number of pages"
                  />
                </div>
              </div>
              
              {/* File Upload */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Book File (PDF, EPUB, DOC) *</label>
                  <input
                    type="file"
                    onChange={(e) => setFiles({...files, bookFile: e.target.files[0]})}
                    accept=".pdf,.epub,.doc,.docx"
                    required
                    disabled={uploading}
                    className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      uploading ? 'bg-gray-100 cursor-not-allowed' : ''
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Cover Image (Optional)</label>
                  <input
                    type="file"
                    onChange={(e) => setFiles({...files, coverImage: e.target.files[0]})}
                    accept="image/*"
                    disabled={uploading}
                    className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      uploading ? 'bg-gray-100 cursor-not-allowed' : ''
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tags (comma-separated)</label>
                <input
                  type="text"
                  value={newBook.tags || ''}
                  onChange={(e) => setNewBook({...newBook, tags: e.target.value})}
                  disabled={uploading}
                  className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    uploading ? 'bg-gray-100 cursor-not-allowed' : ''
                  }`}
                  placeholder="youth, ministry, spiritual, leadership"
                />
              </div>

              <div className="flex items-center space-x-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={newBook.featured}
                    onChange={(e) => setNewBook({...newBook, featured: e.target.checked})}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">Featured Book</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={newBook.available}
                    onChange={(e) => setNewBook({...newBook, available: e.target.checked})}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">Available</span>
                </label>
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setEditingBook(null);
                  setNewBook({
                    title: '',
                    author: '',
                    description: '',
                    category: '',
                    isbn: '',
                    pages: '',
                    language: 'English',
                    featured: false,
                    available: true
                  });
                }}
                disabled={uploading}
                className={`flex-1 px-4 py-2 border border-gray-300 rounded-lg transition-colors ${
                  uploading 
                    ? 'text-gray-400 cursor-not-allowed' 
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={editingBook ? handleUpdateBook : handleAddBook}
                disabled={uploading}
                className={`flex-1 px-4 py-2 rounded-lg transition-colors flex items-center justify-center ${
                  uploading 
                    ? 'bg-gray-400 text-gray-200 cursor-not-allowed' 
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {uploading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Uploading...
                  </>
                ) : (
                  editingBook ? 'Update Book' : 'Add Book'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LibraryManagement;
