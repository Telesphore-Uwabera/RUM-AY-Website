import React, { useState, useEffect } from 'react';
import apiService from '../services/api';

const LibraryManagement = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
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

  useEffect(() => {
    fetchBooks();
  }, []);

  // Upload functionality removed - only admin can upload books

  // Handle book reading (online)
  const handleRead = async (bookId, bookTitle) => {
    try {
      const response = await apiService.downloadBook(bookId);
      if (response.success) {
        // Open book URL in new tab for online reading
        window.open(response.downloadUrl, '_blank');
      }
    } catch (err) {
      console.error('Error reading book:', err);
      alert('Failed to open book for reading');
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
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">AY Rwanda Library</h1>
          <p className="text-gray-600 mt-2">Access spiritual resources and digital books</p>
        </div>

        {/* Upload functionality removed - only admin can upload books */}

        {/* Books Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {books.map((book) => (
            <BookCard 
              key={book._id} 
              book={book} 
              onRead={handleRead}
            />
          ))}
        </div>

        {/* Empty State */}
        {books.length === 0 && !loading && (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-lg p-12 border border-blue-200">
              <div className="text-6xl mb-4">📚</div>
              <h3 className="text-2xl font-bold text-blue-800 mb-4">No Books Available</h3>
              <p className="text-blue-600 text-lg">
                We don't have any books in our library at the moment. Check back soon for spiritual resources!
              </p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-lg p-12 border border-red-200">
              <div className="text-6xl mb-4">⚠️</div>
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
      </div>
    </div>
  );
};

// Book Card Component
const BookCard = ({ book, onRead }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {/* Cover Image */}
      <div className="aspect-w-3 aspect-h-4 bg-gray-200">
        {book.coverImageUrl ? (
          <img
            src={book.coverImageUrl}
            alt={book.title}
            className="w-full h-48 object-cover"
          />
        ) : (
          <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-2">📖</div>
              <p className="text-gray-500 text-sm">No Cover</p>
            </div>
          </div>
        )}
      </div>

      {/* Book Info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
          {book.title}
        </h3>
        <p className="text-sm text-gray-600 mb-2">
          by {book.author}
        </p>
        <p className="text-xs text-gray-500 mb-3 line-clamp-2">
          {book.description}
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
        <div className="flex justify-between text-xs text-gray-500 mb-4">
          <span>👁️ {book.views || 0} views</span>
          <span>📖 {book.reads || 0} reads</span>
        </div>

        {/* Read Button */}
        <button
          onClick={() => onRead(book._id, book.title)}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transform hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg"
        >
          Read Online
        </button>
      </div>
    </div>
  );
};

export default LibraryManagement;