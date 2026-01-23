import React, { useState, useEffect } from 'react';
import { BookOpenIcon, ExclamationTriangleIcon, EyeIcon } from '@heroicons/react/24/solid';
import { ArrowDownTrayIcon } from '@heroicons/react/24/outline';
import apiService from '../services/api';
import BookReader from './BookReader';

const LibraryManagement = () => {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [selectedBookId, setSelectedBookId] = useState(null);
  // Removed upload functionality - only admin can upload books

  // Fetch books from API
  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await apiService.getAllBooks();
      if (response.success) {
        setBooks(response.data);
      } else {
        setError('Failed to fetch books');
      }
    } catch (err) {
      console.error('Error fetching books:', err);
      setError('Failed to load books');
    } finally {
      setLoading(false);
    }
  };

  // Filter books based on search term, category, and language
  useEffect(() => {
    let filtered = books;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(book =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(book => book.category === selectedCategory);
    }

    // Filter by language
    if (selectedLanguage) {
      filtered = filtered.filter(book => book.language === selectedLanguage);
    }

    setFilteredBooks(filtered);
  }, [books, searchTerm, selectedCategory, selectedLanguage]);

  useEffect(() => {
    fetchBooks();
  }, []);

  // Upload functionality removed - only admin can upload books

  // Handle book read online
  const handleReadOnline = (bookId) => {
    setSelectedBookId(bookId);
  };

  // Close book reader
  const closeBookReader = () => {
    setSelectedBookId(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900"></div>
      </div>
    );
  }

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">AY Rwanda Library</h1>
          <p className="text-gray-600 mt-2">Access spiritual resources and digital books</p>
        </div>

        {/* Search and Filter Controls */}
        <div className="mb-8 bg-white rounded-lg shadow-md p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search Bar */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search Books</label>
              <input
                type="text"
                placeholder="Search by title, author, or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
              >
                <option value="">All Categories</option>
                <option value="Spiritual">Spiritual</option>
                <option value="Educational">Educational</option>
                <option value="Youth Ministry">Youth Ministry</option>
                <option value="Leadership">Leadership</option>
                <option value="Bible Study">Bible Study</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Language Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent"
              >
                <option value="">All Languages</option>
                <option value="English">English</option>
                <option value="Kinyarwanda">Kinyarwanda</option>
                <option value="French">French</option>
                <option value="Swahili">Swahili</option>
              </select>
            </div>
          </div>

          {/* Clear Filters Button */}
          <div className="mt-4 flex justify-end">
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('');
                setSelectedLanguage('');
              }}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 underline"
            >
              Clear All Filters
            </button>
          </div>
        </div>

        {/* Upload functionality removed - only admin can upload books */}

        {/* Results Counter */}
        <div className="mb-4 flex justify-between items-center">
          <p className="text-gray-600">
            Showing {filteredBooks.length} of {books.length} books
            {(searchTerm || selectedCategory || selectedLanguage) && (
              <span className="text-blue-900 ml-2">
                (filtered)
              </span>
            )}
          </p>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBooks.map((book) => (
            <BookCard 
              key={book._id} 
              book={book} 
              onReadOnline={handleReadOnline}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredBooks.length === 0 && !loading && (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-lg p-12 border border-blue-200">
              <BookOpenIcon className="w-16 h-16 mx-auto mb-4 text-blue-900" />
              <h3 className="text-2xl font-bold text-blue-800 mb-4">No Books Available</h3>
              <p className="text-blue-900 text-lg">
                We don't have any books in our library at the moment. Check back soon for spiritual resources!
              </p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-lg p-12 border border-red-200">
              <ExclamationTriangleIcon className="w-16 h-16 mx-auto mb-4 text-yellow-500" />
              <h3 className="text-2xl font-bold text-red-800 mb-4">Error Loading Books</h3>
              <p className="text-red-600 text-lg mb-4">{error}</p>
              <button
                onClick={fetchBooks}
                className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {/* Book Reader Modal */}
        {selectedBookId && (
          <BookReader 
            bookId={selectedBookId} 
            onClose={closeBookReader}
          />
        )}
      </div>
    </div>
  );
};

// Book Card Component
const BookCard = ({ book, onReadOnline }) => {
  // Truncate description to 100 characters for better display
  const truncateDescription = (text, maxLength = 100) => {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  // Handle direct download without modal
  const handleDirectDownload = async (book) => {
    try {
      // Get the book details for download
      const response = await fetch(`http://localhost:5000/api/library/${book._id}/read`);
      const data = await response.json();
      
      if (data.success && data.downloadUrl) {
        // Clean the title for filename (remove invalid characters)
        const cleanTitle = book.title.replace(/[<>:"/\\|?*]/g, '_');
        const filename = `${cleanTitle}.pdf`;
        
        console.log('Direct download:', filename);
        console.log('Download URL:', data.downloadUrl);
        
        // Fetch the file content first
        const fileResponse = await fetch(data.downloadUrl);
        if (!fileResponse.ok) {
          throw new Error('Failed to fetch file');
        }
        
        // Get the file as a blob
        const blob = await fileResponse.blob();
        
        // Create a blob URL with the correct MIME type
        const blobUrl = URL.createObjectURL(blob);
        
        // Create a temporary link and trigger download
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = filename;
        link.style.display = 'none';
        
        // Add to DOM, click, and remove
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Clean up the blob URL
        URL.revokeObjectURL(blobUrl);
      } else {
        console.error('Failed to get download URL');
        alert('Failed to download the book. Please try again.');
      }
    } catch (error) {
      console.error('Download error:', error);
      alert('Failed to download the book. Please try again.');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {/* Cover Image */}
      <div className="aspect-w-3 aspect-h-4 bg-gray-200">
        {(book.coverUrl || book.localCoverUrl || book.coverImageUrl) ? (
          <img
            src={book.coverUrl || book.localCoverUrl || book.coverImageUrl}
            alt={book.title}
            className="w-full h-48 object-cover"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center" style={{display: 'none'}}>
          <div className="text-center">
            <BookOpenIcon className="w-10 h-10 mb-2 text-blue-900" />
            <p className="text-gray-500 text-sm">No Cover</p>
          </div>
        </div>
      </div>

      {/* Book Info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
          {book.title}
        </h3>
        <p className="text-sm text-gray-600 mb-2">
          by {book.author}
        </p>
        <p className="text-xs text-gray-500 mb-3 line-clamp-3" title={book.description}>
          {truncateDescription(book.description)}
        </p>

        {/* Book Details */}
        <div className="space-y-1 mb-4">
          <div className="flex justify-between text-xs text-gray-500">
            <span>Category:</span>
            <span className="font-medium">{book.category}</span>
          </div>
          <div className="flex justify-between text-xs text-gray-500">
            <span>Language:</span>
            <span className="font-medium">{book.language}</span>
          </div>
          {book.pages && (
            <div className="flex justify-between text-xs text-gray-500">
              <span>Pages:</span>
              <span className="font-medium">{book.pages}</span>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="flex justify-center text-xs text-gray-500 mb-4">
          <span className="flex items-center"><EyeIcon className="w-4 h-4 mr-1" /> {book.views || 0} views</span>
        </div>

        {/* Download Button */}
        <button
          onClick={() => handleDirectDownload(book)}
          className="w-full bg-green-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-green-700 transform hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg"
        >
          💾 Download PDF
        </button>
      </div>
    </div>
  );
};

export default LibraryManagement;