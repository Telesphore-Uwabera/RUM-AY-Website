import React, { useState, useEffect } from 'react'
import apiService from '../services/api'

const LatestNews = () => {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch latest news from API
  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true)
        const response = await apiService.getLatestNews()
        
        if (response.success) {
          setNews(response.data)
        } else {
          setError('Failed to fetch news')
        }
      } catch (err) {
        console.error('Error fetching news:', err)
        setError('Failed to load news')
      } finally {
        setLoading(false)
      }
    }

    fetchNews()

    // Auto-refresh every 10 minutes
    const interval = setInterval(fetchNews, 10 * 60 * 1000)

    return () => clearInterval(interval)
  }, [])

  // Use only API news - no fallback mock data
  const displayNews = news

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Breaking':
        return 'from-red-500 to-red-600'
      case 'High':
        return 'from-orange-500 to-orange-600'
      case 'Medium':
        return 'from-blue-500 to-blue-600'
      case 'Low':
        return 'from-gray-500 to-gray-600'
      default:
        return 'from-blue-500 to-blue-600'
    }
  }

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Events':
        return '🎉'
      case 'Ministry':
        return '⛪'
      case 'Community':
        return '🤝'
      case 'Youth':
        return '👥'
      case 'Leadership':
        return '👑'
      default:
        return '📰'
    }
  }

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-blue-800 mb-3 sm:mb-4 animate-pulse">Latest News</h2>
          <p className="text-sm sm:text-base lg:text-lg text-blue-600 max-w-2xl mx-auto px-4">
            Stay updated with the latest news and updates from AY Rwanda
          </p>
          {loading && <p className="text-blue-500 mt-2 text-sm sm:text-base">Loading news...</p>}
          {error && <p className="text-red-500 mt-2 text-sm sm:text-base">Using sample news</p>}
        </div>
        
        {displayNews.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {displayNews.map((newsItem, index) => (
              <div 
                key={newsItem._id || index} 
                className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group"
              >
                <div className="p-4 sm:p-6">
                  {/* Category and Priority */}
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg sm:text-2xl">{getCategoryIcon(newsItem.category)}</span>
                      <span className="text-xs sm:text-sm font-medium text-blue-600 bg-blue-100 px-2 sm:px-3 py-1 rounded-full">
                        {newsItem.category}
                      </span>
                    </div>
                    <span className={`inline-flex px-2 sm:px-3 py-1 text-xs font-semibold rounded-full text-white bg-gradient-to-r ${getPriorityColor(newsItem.priority)}`}>
                      {newsItem.priority}
                    </span>
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-2 sm:mb-3 leading-tight group-hover:text-blue-600 transition-colors">
                    {newsItem.title}
                  </h3>
                  
                  {/* Content */}
                  <p className="text-gray-600 mb-3 sm:mb-4 text-xs sm:text-sm leading-relaxed">
                    {newsItem.shortContent || newsItem.content?.substring(0, 150) + '...'}
                  </p>
                  
                  {/* Date and Read More */}
                  <div className="flex items-center justify-between">
                    <span className="text-blue-600 text-xs sm:text-sm font-semibold bg-blue-50 px-2 py-1 rounded-md">
                      {new Date(newsItem.publishDate).toLocaleDateString()}
                    </span>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm px-3 py-1.5 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md">
                      Read More →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-lg p-12 border border-blue-200">
              <div className="text-6xl mb-4">📰</div>
              <h3 className="text-2xl font-bold text-blue-800 mb-4">No News Available</h3>
              <p className="text-blue-600 text-lg">
                We don't have any news at the moment. Check back soon for updates!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default LatestNews
