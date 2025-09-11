import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import apiService from '../services/api'

const YouthDevotions = () => {
  const navigate = useNavigate()
  const [devotions, setDevotions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [expandedDevotion, setExpandedDevotion] = useState(null)

  // Fetch devotions from API
  useEffect(() => {
    const fetchDevotions = async () => {
      try {
        setLoading(true)
        setError(null)
        
        // Try to get featured devotions first
        let response = await apiService.getFeaturedDevotions()
        
        // If no featured devotions, get recent devotions
        if (!response.success || !response.data || response.data.length === 0) {
          response = await apiService.getAllDevotions({ limit: 3 })
        }
        
        if (response.success && response.data) {
          setDevotions(response.data)
        } else {
          setError('No devotions available')
        }
      } catch (err) {
        console.error('Error fetching devotions:', err)
        setError('Failed to load devotions')
      } finally {
        setLoading(false)
      }
    }

    fetchDevotions()

    // Auto-refresh every 10 minutes
    const interval = setInterval(fetchDevotions, 10 * 60 * 1000)

    return () => clearInterval(interval)
  }, [])

  // Fallback devotions if API fails
  const fallbackDevotions = [
    {
      _id: 'fallback-1',
      title: "Faith on Fire",
      description: "Ignite your relationship with Jesus through powerful daily devotions designed specifically for young Adventists. Explore life's challenges and opportunities.",
      image: "/src/assets/20221227_175934.jpg"
    },
    {
      _id: 'fallback-2',
      title: "Walking with God", 
      description: "Discover the joy of walking daily with God through practical spiritual disciplines and meaningful reflections.",
      image: "/src/assets/DSC_0649.JPG"
    },
    {
      _id: 'fallback-3',
      title: "Youth in Mission",
      description: "Be inspired to live out your faith in practical ways that make a difference in your community and beyond.",
      image: "/src/assets/DSC_0677.JPG"
    }
  ]

  // Use API devotions or fallback
  const displayDevotions = devotions.length > 0 ? devotions : fallbackDevotions

  const handleReadMore = (devotion) => {
    if (devotion._id && devotion._id.startsWith('fallback')) {
      // For fallback devotions, show a message
      alert('This is a sample devotion. Real devotions will be available when the admin uploads content.')
    } else {
      // Toggle expanded state
      setExpandedDevotion(expandedDevotion === devotion._id ? null : devotion._id)
    }
  }

  // Get devotion image
  const getDevotionImage = (devotion) => {
    if (devotion.images && devotion.images.length > 0) {
      return devotion.images[0].url
    }
    if (devotion.image) {
      return devotion.image
    }
    // Fallback to default images
    return devotion.image || "/src/assets/20221227_175934.jpg"
  }

  // Get devotion description
  const getDevotionDescription = (devotion) => {
    if (devotion.content) {
      // Extract first paragraph or first 150 characters
      const firstParagraph = devotion.content.split('\n')[0]
      return firstParagraph.length > 150 
        ? firstParagraph.substring(0, 150) + '...'
        : firstParagraph
    }
    return devotion.description || 'A meaningful devotion to strengthen your faith journey.'
  }

  return (
    <div className="py-16">
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-green-800 mb-3 sm:mb-4 animate-pulse">Youth Devotions</h2>
          <p className="text-base sm:text-lg text-green-600 max-w-2xl mx-auto px-4">
            Daily spiritual nourishment for young hearts and minds
          </p>
          {loading && <p className="text-green-500 mt-2 text-sm">Loading devotions...</p>}
          {error && <p className="text-red-500 mt-2 text-sm">Using sample devotions</p>}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayDevotions.map((devotion, index) => (
            <div key={index} className="space-y-4">
              {/* Main Devotion Card */}
              <div 
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-green-200 transform hover:scale-110 transition-all duration-500 hover:shadow-2xl"
              >
                <div className="relative">
                  <img
                    src={getDevotionImage(devotion)}
                    alt={devotion.title}
                    className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-900/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-lg sm:text-xl font-bold text-white drop-shadow-lg">{devotion.title}</h3>
                  </div>
                  {devotion.category && (
                    <div className="absolute top-4 right-4">
                      <span className="bg-green-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                        {devotion.category}
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="p-4 sm:p-6">
                  <p className="text-green-700 text-xs sm:text-sm leading-relaxed text-justify mb-3 sm:mb-4">
                    {getDevotionDescription(devotion)}
                  </p>
                  {devotion.scripture && devotion.scripture.reference && (
                    <div className="mb-3">
                      <p className="text-green-600 text-xs font-medium">
                        📖 {devotion.scripture.reference}
                      </p>
                    </div>
                  )}
                  <button 
                    onClick={() => handleReadMore(devotion)}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-2 px-4 rounded-lg font-semibold hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    {expandedDevotion === devotion._id ? 'Read Less' : 'Read More'}
                  </button>
                </div>
              </div>

              {/* Expanded Content */}
              {expandedDevotion === devotion._id && (
                <div className="bg-green-50 rounded-2xl p-6 border border-green-200 shadow-lg animate-fadeIn">
                  <div className="space-y-4">
                    {/* Full Content */}
                    <div>
                      <h4 className="text-lg font-semibold text-green-800 mb-3">Devotion Content</h4>
                      <div className="text-green-700 leading-relaxed whitespace-pre-wrap">
                        {devotion.content || 'Content not available'}
                      </div>
                    </div>

                    {/* Scripture */}
                    {devotion.scripture && (
                      <div className="bg-white p-4 rounded-lg border border-green-200">
                        <h4 className="text-lg font-semibold text-green-800 mb-2">Scripture</h4>
                        <p className="text-green-600 font-medium mb-2">
                          {devotion.scripture.reference}
                        </p>
                        <p className="text-green-700 italic">
                          "{devotion.scripture.text}"
                        </p>
                        <p className="text-green-500 text-sm mt-1">
                          - {devotion.scripture.version}
                        </p>
                      </div>
                    )}

                    {/* Theme */}
                    {devotion.theme && (
                      <div className="bg-white p-4 rounded-lg border border-green-200">
                        <h4 className="text-lg font-semibold text-green-800 mb-2">Theme</h4>
                        <p className="text-green-700">{devotion.theme}</p>
                      </div>
                    )}

                    {/* Author Info */}
                    {devotion.author && (
                      <div className="bg-white p-4 rounded-lg border border-green-200">
                        <h4 className="text-lg font-semibold text-green-800 mb-2">Author</h4>
                        <p className="text-green-700 font-medium">{devotion.author.name}</p>
                        {devotion.author.title && (
                          <p className="text-green-600 text-sm">{devotion.author.title}</p>
                        )}
                        {devotion.author.bio && (
                          <p className="text-green-600 text-sm mt-1">{devotion.author.bio}</p>
                        )}
                      </div>
                    )}

                    {/* Prayer Points */}
                    {devotion.prayerPoints && devotion.prayerPoints.length > 0 && (
                      <div className="bg-white p-4 rounded-lg border border-green-200">
                        <h4 className="text-lg font-semibold text-green-800 mb-2">Prayer Points</h4>
                        <ul className="space-y-1">
                          {devotion.prayerPoints.map((point, idx) => (
                            <li key={idx} className="text-green-700 flex items-start">
                              <span className="text-green-500 mr-2">•</span>
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Reflection Questions */}
                    {devotion.reflectionQuestions && devotion.reflectionQuestions.length > 0 && (
                      <div className="bg-white p-4 rounded-lg border border-green-200">
                        <h4 className="text-lg font-semibold text-green-800 mb-2">Reflection Questions</h4>
                        <ul className="space-y-2">
                          {devotion.reflectionQuestions.map((question, idx) => (
                            <li key={idx} className="text-green-700">
                              <span className="text-green-500 mr-2">{idx + 1}.</span>
                              {question}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Action Steps */}
                    {devotion.actionSteps && devotion.actionSteps.length > 0 && (
                      <div className="bg-white p-4 rounded-lg border border-green-200">
                        <h4 className="text-lg font-semibold text-green-800 mb-2">Action Steps</h4>
                        <ul className="space-y-1">
                          {devotion.actionSteps.map((step, idx) => (
                            <li key={idx} className="text-green-700 flex items-start">
                              <span className="text-green-500 mr-2">→</span>
                              {step}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Tags */}
                    {devotion.tags && devotion.tags.length > 0 && (
                      <div className="bg-white p-4 rounded-lg border border-green-200">
                        <h4 className="text-lg font-semibold text-green-800 mb-2">Tags</h4>
                        <div className="flex flex-wrap gap-2">
                          {devotion.tags.map((tag, idx) => (
                            <span key={idx} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default YouthDevotions