import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BookOpenIcon, StarIcon } from '@heroicons/react/24/solid'
import apiService from '../services/api'

const FeaturedBooks = ({ searchTerm, activeCategory }) => {
  const [featuredBooks, setFeaturedBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchFeaturedBooks = async () => {
      try {
        setLoading(true)
        const response = await apiService.getAllBooks({ limit: 6 })
        
        if (response.success && response.data) {
          setFeaturedBooks(response.data)
        } else {
          setError('No books available')
        }
      } catch (err) {
        console.error('Error fetching books:', err)
        setError('Unable to load books')
      } finally {
        setLoading(false)
      }
    }

    fetchFeaturedBooks()
  }, [])

  // Filter books based on search term and category
  const filteredBooks = featuredBooks.filter(book => {
    const matchesSearch = searchTerm === '' || 
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (book.description && book.description.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = activeCategory === 'All' || book.category === activeCategory
    
    return matchesSearch && matchesCategory
  })

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900 mx-auto"></div>
        <p className="text-gray-600 mt-4">Loading books...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <BookOpenIcon className="w-16 h-16 mx-auto mb-4 text-blue-900" />
        <h3 className="text-xl font-semibold text-gray-700 mb-2">Unable to load books</h3>
        <p className="text-gray-500">{error}</p>
      </div>
    )
  }

  if (filteredBooks.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">No books found</h3>
        <p className="text-gray-500">Try adjusting your search terms or category filter</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredBooks.map((book) => (
        <div 
          key={book._id} 
          className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 transform hover:scale-105 transition-all duration-300 hover:shadow-xl"
        >
          <div className="p-6">
            <BookOpenIcon className="w-10 h-10 mx-auto mb-4 text-blue-900" />
            <h3 className="text-xl font-bold text-blue-900 mb-2 line-clamp-2">{book.title}</h3>
            <p className="text-gray-600 mb-3 font-medium">{book.author}</p>
            <p className="text-gray-600 mb-4 leading-relaxed text-sm line-clamp-3">
              {book.description || 'A valuable resource for spiritual growth and learning.'}
            </p>
            
            {/* Book Meta Info */}
            <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
              <div className="flex items-center">
                <StarIcon className="w-4 h-4 text-yellow-500 mr-1" />
                <span>{book.rating || '4.5'}</span>
              </div>
              <span className="flex items-center"><BookOpenIcon className="w-4 h-4 mr-1" /> {book.readTime || '2 hours'}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">
                {book.category || 'General'}
              </span>
              <Link 
                to={`/library/${book._id}`}
                className="bg-gradient-to-r from-blue-900 to-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:from-blue-900 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Read Now
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default FeaturedBooks
