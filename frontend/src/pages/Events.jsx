import React, { useState, useEffect } from 'react'
import EventCard from '../components/EventCard'
import apiService from '../services/api'

const Events = () => {
  const [currentPage, setCurrentPage] = useState(0)
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [newsItems, setNewsItems] = useState([])
  const [newsLoading, setNewsLoading] = useState(true)
  const [newsError, setNewsError] = useState(null)

  // Fetch events from API
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true)
        const response = await apiService.getAllEvents()
        
        if (response.success) {
          setEvents(response.data)
        } else {
          setError('Failed to fetch events')
        }
      } catch (err) {
        console.error('Error fetching events:', err)
        setError('Failed to load events')
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  // Fetch news from API
  useEffect(() => {
    const fetchNews = async () => {
      try {
        setNewsLoading(true)
        const response = await apiService.getLatestNews()
        
        if (response.success) {
          setNewsItems(response.data)
        } else {
          setNewsError('Failed to fetch news')
        }
      } catch (err) {
        console.error('Error fetching news:', err)
        setNewsError('Failed to load news')
      } finally {
        setNewsLoading(false)
      }
    }

    fetchNews()
  }, [])

  // Group events by time period
  const now = new Date()
  const currentMonth = now.getMonth()
  const currentYear = now.getFullYear()
  
  const upcomingEvents = events.filter(event => {
    const eventDate = new Date(event.startDate)
    return eventDate > now
  })
  
  const thisMonthEvents = events.filter(event => {
    const eventDate = new Date(event.startDate)
    return eventDate.getMonth() === currentMonth && eventDate.getFullYear() === currentYear
  })
  
  const pastEvents = events.filter(event => {
    const eventDate = new Date(event.startDate)
    return eventDate < now
  })

  const eventPages = [
    {
      title: "Upcoming Events",
      color: "text-green-600",
      events: upcomingEvents.map(event => ({
        id: event._id,
        image: event.images && event.images.length > 0 ? event.images[0].url : '/src/assets/20221227_175624.jpg',
        title: event.title,
        date: {
          day: new Date(event.startDate).getDate().toString(),
          month: new Date(event.startDate).toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
          dayName: new Date(event.startDate).toLocaleDateString('en-US', { weekday: 'short' })
        },
        location: event.location?.name || event.location?.city || event.location?.address || event.location || 'TBA',
        tags: event.tags || [],
        description: event.description,
        buttonColor: "bg-green-600"
      }))
    },
    {
      title: "This Month",
      color: "text-blue-600",
      events: thisMonthEvents.map(event => ({
        id: event._id,
        image: event.images && event.images.length > 0 ? event.images[0].url : '/src/assets/20221230_123722.jpg',
        title: event.title,
        date: {
          day: new Date(event.startDate).getDate().toString(),
          month: new Date(event.startDate).toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
          dayName: new Date(event.startDate).toLocaleDateString('en-US', { weekday: 'short' })
        },
        location: event.location?.name || event.location?.city || event.location?.address || event.location || 'TBA',
        tags: event.tags || [],
        description: event.description,
        buttonColor: "bg-blue-600"
      }))
    },
    {
      title: "Past Events",
      color: "text-gray-600",
      events: pastEvents.slice(0, 2).map(event => ({
        id: event._id,
        image: event.images && event.images.length > 0 ? event.images[0].url : '/src/assets/20221227_175934.jpg',
        title: event.title,
        date: {
          day: new Date(event.startDate).getDate().toString(),
          month: new Date(event.startDate).toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
          dayName: new Date(event.startDate).toLocaleDateString('en-US', { weekday: 'short' })
        },
        location: event.location?.name || event.location?.city || event.location?.address || event.location || 'TBA',
        tags: event.tags || [],
        description: event.description,
        buttonColor: "bg-gray-600"
      }))
    }
  ]

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % eventPages.length)
  }

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + eventPages.length) % eventPages.length)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-blue-900 mb-4">News & Events</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Stay updated with upcoming events and announcements from the AY movement across Rwanda.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Events Section - Left Side */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {eventPages[currentPage].title}
                </h2>
                <div className="flex space-x-2">
                  <button
                    onClick={prevPage}
                    className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={nextPage}
                    className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Loading State */}
              {loading && (
                <div className="text-center py-16">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                  <p className="text-gray-600 mt-4">Loading events...</p>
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
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading Events</h3>
                  <p className="text-gray-500 mb-4">{error}</p>
                  <button 
                    onClick={() => window.location.reload()} 
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Try Again
                  </button>
                </div>
              )}

              {/* No Events State */}
              {!loading && !error && eventPages[currentPage].events.length === 0 && (
                <div className="text-center py-16">
                  <div className="text-gray-400 mb-4">
                    <svg className="h-12 w-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Events Available</h3>
                  <p className="text-gray-500">Check back soon for upcoming events!</p>
                </div>
              )}

              {/* Events Grid */}
              {!loading && !error && eventPages[currentPage].events.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {eventPages[currentPage].events.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* News Sidebar - Right Side */}
          <div className="lg:col-span-1">
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-blue-900 mb-4">Latest News</h3>
              
              {/* Loading State */}
              {newsLoading && (
                <div className="text-center py-4">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto"></div>
                  <p className="text-gray-600 text-sm mt-2">Loading news...</p>
                </div>
              )}

              {/* Error State */}
              {newsError && (
                <div className="text-center py-4">
                  <p className="text-red-500 text-sm">{newsError}</p>
                </div>
              )}

              {/* No News State */}
              {!newsLoading && !newsError && newsItems.length === 0 && (
                <div className="text-center py-4">
                  <p className="text-gray-500 text-sm">No news available</p>
                </div>
              )}

              {/* News Items */}
              {!newsLoading && !newsError && newsItems.length > 0 && (
                <div className="space-y-4">
                  {newsItems.map((item) => (
                    <article key={item._id} className="border-b border-blue-200 pb-4 last:border-b-0">
                      <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                      <div className="text-xs text-gray-500 mb-2">
                        {new Date(item.publishDate).toLocaleDateString()}
                      </div>
                      <p className="text-sm text-gray-600 mb-2 leading-relaxed">
                        {item.shortContent || item.content?.substring(0, 100) + '...'}
                      </p>
                      <div className="text-xs text-gray-500 mb-2">
                        Author: {item.author?.name || 'AY Rwanda'}
                      </div>
                      <a 
                        href={`/news/${item._id}`} 
                        className="text-blue-900 text-sm font-medium hover:text-blue-700 transition-colors"
                      >
                        Read More
                      </a>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Events