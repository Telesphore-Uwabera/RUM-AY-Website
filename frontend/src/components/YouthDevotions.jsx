import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import apiService from '../services/api'

const YouthDevotions = () => {
  const navigate = useNavigate()
  const [devotions, setDevotions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch devotions from API
  useEffect(() => {
    const fetchDevotions = async () => {
      try {
        setLoading(true)
        const response = await apiService.getFeaturedDevotions()
        
        if (response.success) {
          setDevotions(response.data)
        } else {
          setError('Failed to fetch devotions')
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
      // Navigate to devotion detail page
      navigate(`/devotions/${devotion._id}`)
    }
  }

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-green-800 mb-4 animate-pulse">Youth Devotions</h2>
          <p className="text-lg text-green-600 max-w-2xl mx-auto">
            Daily spiritual nourishment for young hearts and minds
          </p>
          {loading && <p className="text-green-500 mt-2">Loading devotions...</p>}
          {error && <p className="text-red-500 mt-2">Using sample devotions</p>}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayDevotions.map((devotion, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-green-200 transform hover:scale-110 transition-all duration-500 hover:shadow-2xl"
            >
              <div className="relative">
                <img
                  src={devotion.image}
                  alt={devotion.title}
                  className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-900/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-xl font-bold text-white drop-shadow-lg">{devotion.title}</h3>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-green-700 text-sm leading-relaxed text-justify mb-4">
                  {devotion.description}
                </p>
                <button 
                  onClick={() => handleReadMore(devotion)}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-2 px-4 rounded-lg font-semibold hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default YouthDevotions