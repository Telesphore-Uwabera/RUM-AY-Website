import React, { useState, useEffect } from 'react'
import { 
  NewspaperIcon, 
  MagnifyingGlassIcon, 
  FunnelIcon,
  CalendarIcon,
  TagIcon,
  EyeIcon,
  HeartIcon,
  ShareIcon
} from '@heroicons/react/24/outline'
import apiService from '../services/api'
import SEO from '../components/SEO'

const News = () => {
  const [newsItems, setNewsItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedPriority, setSelectedPriority] = useState('All')
  const [expandedNews, setExpandedNews] = useState(null)

  const categories = [
    'All', 'General', 'Events', 'Ministry', 'Youth', 
    'Leadership', 'Community', 'International'
  ]

  const priorities = ['All', 'Low', 'Medium', 'High', 'Breaking']

  // Fetch news from API
  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true)
        const response = await apiService.getAllNews({ limit: 20 })
        
        if (response.success) {
          setNewsItems(response.data)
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
  }, [])

  // Handle read more/less toggle
  const handleReadMore = (newsItem) => {
    setExpandedNews(expandedNews === newsItem._id ? null : newsItem._id)
  }

  // Filter news based on search and filters
  const filteredNews = newsItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (item.tags && item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())))
    
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory
    const matchesPriority = selectedPriority === 'All' || item.priority === selectedPriority
    
    return matchesSearch && matchesCategory && matchesPriority
  })

  const structuredNews = filteredNews
    .filter((item) => item && item._id)
    .slice(0, 10)
    .map((item) => ({
    '@type': 'NewsArticle',
    headline: item.title,
    datePublished: item.publishDate,
    dateModified: item.updatedAt || item.publishDate,
    author: {
      '@type': 'Person',
      name: item.author?.name || 'Adventist Youth Rwanda',
    },
    image:
      item.images && item.images.length > 0
        ? item.images[0].url
        : 'https://rum-ay-website.vercel.app/Bible.webp',
    description: item.shortContent || item.content?.substring(0, 160),
    mainEntityOfPage: `https://rum-ay-website.vercel.app/news/${item._id}`,
  }))

  return (
    <>
      <SEO
        title="Adventist Youth Rwanda News"
        description="Catch up on Adventist Youth Rwanda news stories, ministry updates, leadership messages, and testimonies from across the Rwanda Union Mission."
        url="/news"
        type="article"
        keywords={[
          'Adventist Youth Rwanda news',
          'RUM AY updates',
          'Seventh-day Adventist news Rwanda',
          'Youth ministry stories Rwanda',
        ]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'NewsMediaOrganization',
          name: 'Adventist Youth Rwanda Newsroom',
          url: 'https://rum-ay-website.vercel.app/news',
          description:
            'Latest news and ministry updates from Adventist Youth Rwanda Union Mission.',
          publisher: {
            '@type': 'Organization',
            name: 'Adventist Youth Rwanda Union Mission',
          },
          hasPart: structuredNews,
        }}
      />
      <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="inline-flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <NewspaperIcon className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900">Latest News</h1>
            </div>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Stay updated with the latest happenings in our Adventist Youth community
            </p>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search news..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Priority Filter */}
            <div>
              <select
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {priorities.map(priority => (
                  <option key={priority} value={priority}>{priority}</option>
                ))}
              </select>
            </div>

            {/* Results Count */}
            <div className="flex items-center justify-center">
              <span className="text-sm text-gray-600">
                {filteredNews.length} article{filteredNews.length !== 1 ? 's' : ''} found
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Breaking News Banner */}
      {filteredNews.some(item => item.priority === 'Breaking') && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
          <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-lg">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Breaking News</h3>
                <div className="mt-2 text-sm text-red-700">
                  <p>Important updates are available. Check the articles below for breaking news items.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* News Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* Loading State */}
        {loading && (
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-600 mt-4">Loading news...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-16">
            <div className="text-red-500 mb-4">
              <svg className="h-12 w-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading News</h3>
            <p className="text-gray-500">{error}</p>
          </div>
        )}

        {/* No News State */}
        {!loading && !error && filteredNews.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <NewspaperIcon className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No News Found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
          </div>
        )}

        {/* News Grid */}
        {!loading && !error && filteredNews.length > 0 && (
          <div className="space-y-6">
            {filteredNews.map((item, index) => (
              <div key={item._id || index} className="space-y-4">
                {/* Main News Card */}
                <article className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group">
                  <div className="flex flex-col sm:flex-row">
                    {/* Image Section */}
                    <div className="w-full sm:w-64 h-48 sm:h-64 flex-shrink-0">
                      <div className="relative w-full h-full">
                        {item.images && item.images.length > 0 ? (
                          <img 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                            src={item.images[0].url} 
                            alt={item.title}
                          />
                        ) : (
                          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                            <NewspaperIcon className="h-8 w-8 sm:h-12 sm:w-12 text-gray-400" />
                          </div>
                        )}
                        {/* Category Badge Overlay */}
                        <div className="absolute top-2 sm:top-3 left-2 sm:left-3">
                          <span className="inline-flex items-center px-2 sm:px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-600 text-white shadow-lg">
                            {item.category}
                          </span>
                        </div>
                        {/* Priority Badge Overlay */}
                        {item.priority && (
                          <div className="absolute top-2 sm:top-3 right-2 sm:right-3">
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              item.priority === 'Breaking' ? 'bg-red-500 text-white' :
                              item.priority === 'High' ? 'bg-orange-500 text-white' :
                              item.priority === 'Medium' ? 'bg-blue-500 text-white' :
                              'bg-gray-500 text-white'
                            }`}>
                              {item.priority}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Content Section */}
                    <div className="flex-1 p-4 sm:p-6 flex flex-col">
                      {/* Main Content */}
                      <div className="flex-1">
                        {/* Title */}
                        <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight group-hover:text-blue-600 transition-colors">
                          {item.title}
                        </h3>
                        
                        {/* Meta Information Row */}
                        <div className="flex items-center space-x-4 mb-3 sm:mb-4 text-xs sm:text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            <span>By {item.author?.name || 'AY Rwanda'}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span>{new Date(item.publishDate).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            <span>{item.views || 0} views</span>
                          </div>
                        </div>
                        
                        {/* Highlighted Excerpt */}
                        <div className="bg-blue-50 border-l-4 border-blue-500 p-3 mb-3 sm:mb-4">
                          <p className="text-gray-700 text-xs sm:text-sm leading-relaxed italic">
                            "{item.shortContent || item.content?.substring(0, 120) + '...'}"
                          </p>
                        </div>
                        
                        {/* Tags */}
                        {item.tags && item.tags.length > 0 && (
                          <div className="flex items-center space-x-2 mb-3 sm:mb-4">
                            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                            </svg>
                            <span className="text-xs text-gray-600">Tags:</span>
                            <div className="flex flex-wrap gap-1">
                              {item.tags.slice(0, 2).map((tag, index) => (
                                <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                  #{tag}
                                </span>
                              ))}
                              {item.tags.length > 2 && (
                                <span className="text-xs text-gray-500">+{item.tags.length - 2} more</span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Bottom Actions */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <button 
                          onClick={() => handleReadMore(item)}
                          className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm px-4 py-2 rounded-lg transition-all duration-200 group/btn shadow-sm hover:shadow-md"
                        >
                          {expandedNews === item._id ? 'Read Less' : 'Read More'}
                          <svg className="ml-2 w-3 h-3 sm:w-4 sm:h-4 group-hover/btn:translate-x-1 transition-transform duration-200" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </button>
                        
                        {/* Social Actions */}
                        <div className="flex items-center space-x-2">
                          <button className="p-2 text-gray-400 hover:text-red-500 transition-colors" title="Like">
                            <HeartIcon className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors" title="Share">
                            <ShareIcon className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>

                {/* Expanded Content */}
                {expandedNews === item._id && (
                  <div className="bg-blue-50 rounded-lg p-6 border border-blue-200 shadow-lg animate-fadeIn">
                    <div className="space-y-4">
                      {/* Full Content */}
                      <div>
                        <h4 className="text-lg font-semibold text-blue-800 mb-3">Full Article</h4>
                        <div className="text-blue-700 leading-relaxed whitespace-pre-wrap">
                          {item.content || 'Content not available'}
                        </div>
                      </div>

                      {/* Author Information */}
                      {item.author && (
                        <div className="bg-white p-4 rounded-lg border border-blue-200">
                          <h4 className="text-lg font-semibold text-blue-800 mb-2">Author</h4>
                          <p className="text-blue-700 font-medium">{item.author.name || 'Unknown Author'}</p>
                          {item.author.title && (
                            <p className="text-blue-600 text-sm">{item.author.title}</p>
                          )}
                          {item.author.email && (
                            <p className="text-blue-600 text-sm">{item.author.email}</p>
                          )}
                        </div>
                      )}

                      {/* Source */}
                      {item.source && (
                        <div className="bg-white p-4 rounded-lg border border-blue-200">
                          <h4 className="text-lg font-semibold text-blue-800 mb-2">Source</h4>
                          <p className="text-blue-700">{item.source}</p>
                        </div>
                      )}

                      {/* Tags */}
                      {item.tags && item.tags.length > 0 && (
                        <div className="bg-white p-4 rounded-lg border border-blue-200">
                          <h4 className="text-lg font-semibold text-blue-800 mb-2">Tags</h4>
                          <div className="flex flex-wrap gap-2">
                            {item.tags.map((tag, idx) => (
                              <span key={idx} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Statistics */}
                      <div className="bg-white p-4 rounded-lg border border-blue-200">
                        <h4 className="text-lg font-semibold text-blue-800 mb-2">Article Stats</h4>
                        <div className="flex items-center space-x-6">
                          <div className="flex items-center space-x-2">
                            <EyeIcon className="w-4 h-4 text-blue-600" />
                            <span className="text-blue-700 text-sm">{item.views || 0} views</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <HeartIcon className="w-4 h-4 text-blue-600" />
                            <span className="text-blue-700 text-sm">{item.likes || 0} likes</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <ShareIcon className="w-4 h-4 text-blue-600" />
                            <span className="text-blue-700 text-sm">{item.shares || 0} shares</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </>
  )
}

export default News
