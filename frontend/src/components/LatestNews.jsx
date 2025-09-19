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
          {error && <p className="text-red-500 mt-2 text-sm sm:text-base">Unable to load news at this time</p>}
        </div>
        
        {displayNews.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {displayNews.map((newsItem, index) => (
              <div 
                key={newsItem._id || index} 
                className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group"
              >
                <div className="p-4 sm:p-6 flex flex-col h-full">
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
                  
                  {/* Main Content */}
                  <div className="flex-1">
                  {/* Title */}
                    <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight group-hover:text-blue-600 transition-colors">
                    {newsItem.title}
                  </h3>
                  
                    {/* Meta Information Row */}
                    <div className="flex items-center space-x-4 mb-3 sm:mb-4 text-xs sm:text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span>By {newsItem.author?.name || 'AY Rwanda'}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>{new Date(newsItem.publishDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        <span>{newsItem.views || 0} views</span>
                      </div>
                    </div>
                    
                    {/* Highlighted Excerpt */}
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-3 mb-3 sm:mb-4">
                      <p className="text-gray-700 text-xs sm:text-sm leading-relaxed italic">
                        "{newsItem.shortContent || newsItem.content?.substring(0, 120) + '...'}"
                      </p>
                    </div>
                    
                    {/* Tags */}
                    {newsItem.tags && newsItem.tags.length > 0 && (
                      <div className="flex items-center space-x-2 mb-3 sm:mb-4">
                        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                        </svg>
                        <span className="text-xs text-gray-600">Tags:</span>
                        <div className="flex flex-wrap gap-1">
                          {newsItem.tags.slice(0, 2).map((tag, index) => (
                            <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              #{tag}
                            </span>
                          ))}
                          {newsItem.tags.length > 2 && (
                            <span className="text-xs text-gray-500">+{newsItem.tags.length - 2} more</span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Bottom Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm px-4 py-2 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md">
                      Read More →
                    </button>
                    
                    {/* Social Actions */}
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-400 hover:text-red-500 transition-colors" title="Like">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                        </svg>
                      </button>
                      <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors" title="Share">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"/>
                        </svg>
                      </button>
                    </div>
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
