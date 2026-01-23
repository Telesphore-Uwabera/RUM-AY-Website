import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import apiService from '../services/api'

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        setLoading(true)
        const response = await apiService.getAllNews({ limit: 3 })
        
        if (response.success && response.data) {
          setAnnouncements(response.data)
        } else {
          setError('No announcements available')
        }
      } catch (err) {
        console.error('Error fetching announcements:', err)
        setError('Unable to load announcements')
      } finally {
        setLoading(false)
      }
    }

    fetchAnnouncements()
  }, [])

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'from-red-500 to-pink-500'
      case 'medium':
        return 'from-yellow-500 to-orange-500'
      case 'low':
        return 'from-green-500 to-blue-900'
      default:
        return 'from-gray-500 to-gray-600'
    }
  }

  const getPriorityText = (priority) => {
    switch (priority) {
      case 'high':
        return 'High Priority'
      case 'medium':
        return 'Medium Priority'
      case 'low':
        return 'Low Priority'
      default:
        return 'Priority'
    }
  }

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-pink-800 mb-2 animate-pulse">Announcements</h2>
        <p className="text-pink-600 text-sm">Stay updated with latest news</p>
      </div>
      
      {loading ? (
        <div className="text-center py-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-600 mx-auto"></div>
          <p className="text-gray-600 mt-2 text-sm">Loading announcements...</p>
        </div>
      ) : error ? (
        <div className="text-center py-4">
          <p className="text-red-500 text-sm">{error}</p>
        </div>
      ) : announcements.length > 0 ? (
        <div className="space-y-4">
          {announcements.map((announcement) => (
            <div 
              key={announcement._id}
              className="bg-white rounded-xl p-4 shadow-md border border-pink-200 transform hover:scale-105 transition-all duration-300 hover:shadow-lg"
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-pink-800 text-sm leading-tight">
                  {announcement.title}
                </h3>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full text-white bg-gradient-to-r ${getPriorityColor(announcement.priority || 'medium')}`}>
                  {getPriorityText(announcement.priority || 'medium')}
                </span>
              </div>
              
              <p className="text-pink-700 text-xs mb-2 leading-relaxed text-justify">
                {announcement.content || announcement.description || 'Check back for updates!'}
              </p>
              
              <div className="flex items-center justify-between">
                <span className="text-pink-500 text-xs font-medium">
                  {announcement.createdAt ? new Date(announcement.createdAt).toLocaleDateString() : 'Recent'}
                </span>
                <Link 
                  to={`/news/${announcement._id}`}
                  className="text-pink-600 hover:text-pink-800 text-xs font-medium transition-colors duration-300"
                >
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-4">
          <p className="text-gray-500 text-sm">No announcements at this time</p>
        </div>
      )}
      
      <div className="text-center mt-6">
        <Link 
          to="/news"
          className="inline-block bg-gradient-to-r from-pink-500 to-rose-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:from-pink-600 hover:to-rose-600 transform hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg"
        >
          View All Announcements
        </Link>
      </div>
    </div>
  )
}

export default Announcements