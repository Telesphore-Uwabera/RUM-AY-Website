import React from 'react'

const FeaturedBooks = ({ searchTerm, activeCategory }) => {
  const featuredBooks = [
    {
      id: 1,
      title: "Steps to Christ",
      author: "Ellen G. White",
      description: "A timeless guide to developing a closer relationship with Jesus Christ.",
      image: "📖",
      category: "Spiritual Growth",
      rating: 4.9,
      readTime: "2 hours"
    },
    {
      id: 2,
      title: "The Great Controversy",
      author: "Ellen G. White",
      description: "Understanding the cosmic conflict between good and evil throughout history.",
      image: "📚",
      category: "Biblical History",
      rating: 4.8,
      readTime: "4 hours"
    },
    {
      id: 3,
      title: "Desire of Ages",
      author: "Ellen G. White",
      description: "A comprehensive look at the life and ministry of Jesus Christ.",
      image: "✝️",
      category: "Christology",
      rating: 4.9,
      readTime: "6 hours"
    },
    {
      id: 4,
      title: "Patriarchs and Prophets",
      author: "Ellen G. White",
      description: "Exploring the lives of biblical figures and their faith journeys.",
      image: "🏛️",
      category: "Biography",
      rating: 4.7,
      readTime: "5 hours"
    },
    {
      id: 5,
      title: "Prophets and Kings",
      author: "Ellen G. White",
      description: "The story of Israel's kings and prophets in biblical times.",
      image: "👑",
      category: "Biblical History",
      rating: 4.6,
      readTime: "4 hours"
    },
    {
      id: 6,
      title: "Education",
      author: "Ellen G. White",
      description: "Principles of true education for character development.",
      image: "🎓",
      category: "Education",
      rating: 4.8,
      readTime: "3 hours"
    }
  ]

  // Filter books based on search term and category
  const filteredBooks = featuredBooks.filter(book => {
    const matchesSearch = searchTerm === '' || 
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.description.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesCategory = activeCategory === 'All' || book.category === activeCategory
    
    return matchesSearch && matchesCategory
  })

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
          key={book.id} 
          className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 transform hover:scale-105 transition-all duration-300 hover:shadow-xl"
        >
          <div className="p-6">
            <div className="text-4xl mb-4 text-center">{book.image}</div>
            <h3 className="text-xl font-bold text-blue-900 mb-2 line-clamp-2">{book.title}</h3>
            <p className="text-gray-600 mb-3 font-medium">{book.author}</p>
            <p className="text-gray-600 mb-4 leading-relaxed text-sm line-clamp-3">{book.description}</p>
            
            {/* Book Meta Info */}
            <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
              <div className="flex items-center">
                <span className="text-yellow-500 mr-1">⭐</span>
                <span>{book.rating}</span>
              </div>
              <span>📖 {book.readTime}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">
                {book.category}
              </span>
              <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg">
                Read Now
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default FeaturedBooks
