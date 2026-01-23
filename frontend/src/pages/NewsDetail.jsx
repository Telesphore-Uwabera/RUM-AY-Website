import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { 
  ArrowLeftIcon,
  CalendarIcon,
  UserIcon,
  TagIcon,
  EyeIcon,
  HeartIcon,
  ShareIcon,
  NewspaperIcon
} from '@heroicons/react/24/outline'
import apiService from '../services/api'
import SEO from '../components/SEO'

const NewsDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [newsItem, setNewsItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [liked, setLiked] = useState(false)
  const [actionLoading, setActionLoading] = useState(false)

  useEffect(() => {
    const fetchNewsItem = async () => {
      try {
        setLoading(true)
        setError(null)
        console.log('Fetching news item with ID:', id)
        
        const response = await apiService.getNewsById(id)
        console.log('News API response:', response)
        
        if (response && response.success) {
          setNewsItem(response.data)
          // Increment views (don't wait for this to complete)
          apiService.incrementNewsViews(id).catch(err => 
            console.warn('Failed to increment views:', err)
          )
        } else {
          setError('News article not found')
        }
      } catch (err) {
        console.error('Error fetching news item:', err)
        console.error('Error details:', {
          message: err.message,
          stack: err.stack,
          name: err.name
        })
        setError(`Failed to load news article: ${err.message}`)
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchNewsItem()
    } else {
      setError('Invalid news ID')
    }
  }, [id])

  const handleLike = async () => {
    if (!newsItem || actionLoading) return
    
    try {
      setActionLoading(true)
      const response = await apiService.likeNews(newsItem._id)
      
      if (response.success) {
        setLiked(!liked)
        setNewsItem(prev => ({
          ...prev,
          likes: liked ? prev.likes - 1 : prev.likes + 1
        }))
      }
    } catch (err) {
      console.error('Error liking news:', err)
    } finally {
      setActionLoading(false)
    }
  }

  const handleShare = async () => {
    if (!newsItem || actionLoading) return
    
    try {
      setActionLoading(true)
      const response = await apiService.shareNews(newsItem._id)
      
      if (response.success) {
        setNewsItem(prev => ({
          ...prev,
          shares: prev.shares + 1
        }))
        
        // Try to use native sharing if available
        if (navigator.share) {
          await navigator.share({
            title: newsItem.title,
            text: newsItem.shortContent || newsItem.content?.substring(0, 100),
            url: window.location.href
          })
        } else {
          // Fallback to clipboard
          await navigator.clipboard.writeText(window.location.href)
          alert('Link copied to clipboard!')
        }
      }
    } catch (err) {
      console.error('Error sharing news:', err)
    } finally {
      setActionLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900 mx-auto"></div>
          <p className="text-gray-600 mt-4">Loading article...</p>
        </div>
      </div>
    )
  }

  if (error || !newsItem) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 mb-4">
            <svg className="h-12 w-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Article Not Found</h3>
          <p className="text-gray-500 mb-4">{error}</p>
          <button
            onClick={() => navigate('/news')}
            className="inline-flex items-center px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-900 transition-colors"
          >
            <ArrowLeftIcon className="w-4 h-4 mr-2" />
            Back to News
          </button>
        </div>
      </div>
    )
  }

  const pageDescription =
    newsItem.shortContent ||
    (newsItem.content ? newsItem.content.substring(0, 160) : 'Read the latest Adventist Youth Rwanda news update.')

  const featuredImage =
    newsItem.images && newsItem.images.length > 0
      ? newsItem.images[0].url
      : 'https://rum-ay-website.vercel.app/Bible.webp'

  const canonicalPath = `/news/${newsItem.slug || newsItem._id}`

  return (
    <>
      <SEO
        title={newsItem.title}
        description={pageDescription}
        url={canonicalPath}
        type="article"
        image={featuredImage}
        keywords={[
          newsItem.category,
          `${newsItem.title} Adventist Youth Rwanda`,
          'RUM AY news article',
          'Seventh-day Adventist youth Rwanda news',
        ].filter(Boolean)}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'NewsArticle',
          headline: newsItem.title,
          datePublished: newsItem.publishDate,
          dateModified: newsItem.updatedAt || newsItem.publishDate,
          description: pageDescription,
          image: featuredImage,
          author: {
            '@type': 'Person',
            name: newsItem.author?.name || 'Adventist Youth Rwanda',
          },
          publisher: {
            '@type': 'Organization',
            name: 'Adventist Youth Rwanda Union Mission',
            logo: {
              '@type': 'ImageObject',
              url: 'https://rum-ay-website.vercel.app/Bible.webp',
            },
          },
          mainEntityOfPage: `https://rum-ay-website.vercel.app${canonicalPath}`,
        }}
      />
      <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={() => navigate('/news')}
            className="inline-flex items-center text-blue-900 hover:text-blue-900 font-medium mb-4"
          >
            <ArrowLeftIcon className="w-4 h-4 mr-2" />
            Back to News
          </button>
          
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center">
              <NewspaperIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">News Article</h1>
              <p className="text-gray-600">Detailed view of the article</p>
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <article className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          {/* Featured Image */}
          {newsItem.images && newsItem.images.length > 0 && (
            <div className="relative h-64 md:h-96">
              <img
                src={newsItem.images[0].url}
                alt={newsItem.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              
              {/* Category and Priority Badges */}
              <div className="absolute top-4 left-4 flex space-x-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-blue-900 text-white">
                  {newsItem.category}
                </span>
                {newsItem.priority && (
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                    newsItem.priority === 'Breaking' ? 'bg-red-500 text-white' :
                    newsItem.priority === 'High' ? 'bg-orange-500 text-white' :
                    newsItem.priority === 'Medium' ? 'bg-blue-900 text-white' :
                    'bg-gray-500 text-white'
                  }`}>
                    {newsItem.priority}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Article Header */}
          <div className="p-6 md:p-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
              {newsItem.title}
            </h1>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <UserIcon className="w-4 h-4" />
                <span>By {newsItem.author?.name || 'AY Rwanda'}</span>
              </div>
              <div className="flex items-center space-x-2">
                <CalendarIcon className="w-4 h-4" />
                <span>{new Date(newsItem.publishDate).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center space-x-2">
                <EyeIcon className="w-4 h-4" />
                <span>{newsItem.views || 0} views</span>
              </div>
            </div>

            {/* Short Content */}
            {newsItem.shortContent && (
              <div className="bg-blue-50 border-l-4 border-blue-800 p-4 mb-6">
                <p className="text-blue-800 font-medium">{newsItem.shortContent}</p>
              </div>
            )}

            {/* Main Content */}
            <div className="prose prose-lg max-w-none mb-8">
              <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {newsItem.content}
              </div>
            </div>

            {/* Tags */}
            {newsItem.tags && newsItem.tags.length > 0 && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <TagIcon className="w-5 h-5 mr-2" />
                  Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {newsItem.tags.map((tag, idx) => (
                    <span key={idx} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Author Information */}
            {newsItem.author && (
              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">About the Author</h3>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <UserIcon className="w-6 h-6 text-blue-900" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{newsItem.author.name || 'Unknown Author'}</p>
                    {newsItem.author.title && (
                      <p className="text-gray-600 text-sm">{newsItem.author.title}</p>
                    )}
                    {newsItem.author.email && (
                      <p className="text-gray-500 text-sm">{newsItem.author.email}</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Source */}
            {newsItem.source && (
              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Source</h3>
                <p className="text-gray-700">{newsItem.source}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-6 border-t border-gray-200">
              <div className="flex items-center space-x-4">
                <button
                  onClick={handleLike}
                  disabled={actionLoading}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    liked 
                      ? 'bg-red-100 text-red-700 hover:bg-red-200' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  } ${actionLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <HeartIcon className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                  <span>{newsItem.likes || 0} Likes</span>
                </button>
                
                <button
                  onClick={handleShare}
                  disabled={actionLoading}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    actionLoading 
                      ? 'opacity-50 cursor-not-allowed' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <ShareIcon className="w-4 h-4" />
                  <span>{newsItem.shares || 0} Shares</span>
                </button>
              </div>

              <div className="text-sm text-gray-500">
                Last updated: {new Date(newsItem.updatedAt).toLocaleDateString()}
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </>
  )
}

export default NewsDetail
