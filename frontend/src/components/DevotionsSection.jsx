import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BookOpenIcon } from '@heroicons/react/24/solid'
import apiService from '../services/api'

const DevotionsSection = () => {
  const [devotions, setDevotions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchDevotions = async () => {
      try {
        setLoading(true)
        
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
        setError('Unable to load devotions')
      } finally {
        setLoading(false)
      }
    }

    fetchDevotions()
  }, [])

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-blue-900 mb-2">Youth Devotions</h2>
          <div className="w-36 h-1 bg-blue-900 mx-auto"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mt-4">
            Daily spiritual practices to strengthen your faith and relationship with Christ
          </p>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900 mx-auto"></div>
            <p className="text-gray-600 mt-4">Loading devotions...</p>
          </div>
        ) : error ? (
          <div className="text-center py-8">
            <p className="text-red-500">{error}</p>
          </div>
        ) : devotions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {devotions.map((devotion, index) => (
              <div 
                key={devotion._id} 
                className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300 h-full flex flex-col hover-lift hover-glow gpu-accelerated scroll-reveal-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <BookOpenIcon className="w-10 h-10 mx-auto mb-4 text-blue-900" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{devotion.title}</h3>
                <p className="text-blue-900 font-semibold mb-3">
                  {devotion.createdAt ? new Date(devotion.createdAt).toLocaleDateString() : 'Recent'}
                </p>
                <p className="text-gray-600 leading-relaxed flex-grow">
                  {devotion.description || devotion.content?.substring(0, 100) + '...' || 'A meaningful devotion to strengthen your faith journey.'}
                </p>
                <div className="mt-4">
                  <Link 
                    to={`/devotions/${devotion._id}`}
                    className="inline-block bg-blue-900 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-800 transition-colors"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500">No devotions available at this time</p>
          </div>
        )}

        <div className="text-center mt-12">
          <Link 
            to="/devotions" 
            className="text-blue-900 font-semibold text-lg hover:underline"
          >
            View All Devotions →
          </Link>
        </div>
      </div>
    </section>
  )
}

export default DevotionsSection
