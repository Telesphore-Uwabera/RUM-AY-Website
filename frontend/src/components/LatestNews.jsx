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
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-blue-800 mb-4 animate-pulse">Latest News</h2>
          <p className="text-lg text-blue-600 max-w-2xl mx-auto">
            Stay updated with the latest news and updates from AY Rwanda
          </p>
          {loading && <p className="text-blue-500 mt-2">Loading news...</p>}
          {error && <p className="text-red-500 mt-2">Using sample news</p>}
        </div>
        
        {displayNews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {displayNews.map((newsItem, index) => (
              <div 
                key={newsItem._id || index} 
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-blue-200 transform hover:scale-105 transition-all duration-500 hover:shadow-2xl"
              >
                <div className="p-6">
                  {/* Category and Priority */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">{getCategoryIcon(newsItem.category)}</span>
                      <span className="text-sm font-medium text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                        {newsItem.category}
                      </span>
                    </div>
                    <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full text-white bg-gradient-to-r ${getPriorityColor(newsItem.priority)}`}>
                      {newsItem.priority}
                    </span>
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold text-blue-900 mb-3 leading-tight">
                    {newsItem.title}
                  </h3>
                  
                  {/* Content */}
                  <p className="text-blue-700 mb-4 text-sm leading-relaxed text-justify">
                    {newsItem.shortContent || newsItem.content?.substring(0, 150) + '...'}
                  </p>
                  
                  {/* Date and Read More */}
                  <div className="flex items-center justify-between">
                    <span className="text-blue-500 text-sm font-medium">
                      {new Date(newsItem.publishDate).toLocaleDateString()}
                    </span>
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors duration-300">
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
