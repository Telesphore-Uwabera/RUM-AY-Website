import React, { useState, useEffect } from 'react'
import apiService from '../services/api'
import { canRegisterForEvent, getEventStatus, getEventStatusColor } from '../utils/eventUtils'

const UpcomingEvents = () => {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch events from API
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true)
        console.log('UpcomingEvents: Fetching events from API...')
        const response = await apiService.getAllEvents()
        console.log('UpcomingEvents: API response:', response)
        
        if (response.success) {
          console.log('UpcomingEvents: All events:', response.data)
          const now = new Date()
          console.log('UpcomingEvents: Current date:', now)
          
          // Get all events and sort by start date (upcoming first, then recent)
          const allEvents = response.data
            .map(event => ({
              ...event,
              eventDate: new Date(event.startDate),
              date: {
                day: new Date(event.startDate).getDate().toString(),
                month: new Date(event.startDate).toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
                dayName: new Date(event.startDate).toLocaleDateString('en-US', { weekday: 'short' })
              }
            }))
            .sort((a, b) => {
              // Sort upcoming events first (by start date ascending)
              // Then recent events (by start date descending)
              const aIsUpcoming = a.eventDate > now
              const bIsUpcoming = b.eventDate > now
              
              if (aIsUpcoming && !bIsUpcoming) return -1
              if (!aIsUpcoming && bIsUpcoming) return 1
              
              if (aIsUpcoming && bIsUpcoming) {
                return a.eventDate - b.eventDate // Upcoming: earliest first
              } else {
                return b.eventDate - a.eventDate // Past: most recent first
              }
            })
          
          // Take exactly 3 events
          const upcomingEvents = allEvents.slice(0, 3)
          
          console.log('UpcomingEvents: All events sorted:', allEvents.map(e => ({ title: e.title, date: e.eventDate, isUpcoming: e.eventDate > now })))
          console.log('UpcomingEvents: Selected 3 events:', upcomingEvents.map(e => ({ title: e.title, date: e.eventDate })))
          
          console.log('UpcomingEvents: Filtered upcoming events:', upcomingEvents)
          setEvents(upcomingEvents)
        } else {
          console.error('UpcomingEvents: API returned success: false', response)
          setError('Failed to fetch events')
        }
      } catch (err) {
        console.error('UpcomingEvents: Error fetching events:', err)
        setError('Failed to load events')
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()

    // Auto-refresh every 10 minutes
    const interval = setInterval(fetchEvents, 10 * 60 * 1000)

    return () => clearInterval(interval)
  }, [])

  // Fallback events if API fails
  const fallbackEvents = [
    {
      _id: 'fallback-1',
      date: { day: "24", month: "Fri" },
      title: "AY Summer Camp",
      description: "A transformative week of adventure, worship, and friendship at the stunning Lake Kivu. Connect with nature and discover life-changing spiritual experiences.",
      location: { name: "Gisenyi-Rubavu" },
      tags: ["Swimming", "Worship", "Camp-Fires"],
      image: "/20221227_175624.jpg"
    },
    {
      _id: 'fallback-2',
      date: { day: "02", month: "Sun" },
      title: "AY Awarding Ceremony", 
      description: "A transformative week of adventure, worship, and friendship at the stunning Lake Kivu. Connect with nature and discover life-changing spiritual experiences.",
      location: { name: "Kigali-Rwanda" },
      tags: ["Swimming", "Worship", "Camp-Fires"],
      image: "/20221230_123722.jpg"
    },
    {
      _id: 'fallback-3',
      date: { day: "21", month: "Fri" },
      title: "AY Music Class",
      description: "A transformative week of adventure, worship, and friendship at the stunning Lake Kivu. Connect with nature and discover life-changing spiritual experiences.",
      location: { name: "Kigali-Rwanda" },
      tags: ["Swimming", "Worship", "Camp-Fires"],
      image: "/DSC_0649.JPG"
    }
  ]

  // Use API events or fallback
  const displayEvents = events.length > 0 ? events : fallbackEvents

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-orange-800 mb-3 sm:mb-4 animate-pulse">Upcoming Events</h2>
          <p className="text-base sm:text-lg text-orange-600 max-w-2xl mx-auto px-4">
            Join us for exciting adventures and spiritual growth
          </p>
          {loading && <p className="text-orange-500 mt-2 text-sm">Loading events...</p>}
          {error && <p className="text-red-500 mt-2 text-sm">Using sample events</p>}
        </div>
        
        {displayEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {displayEvents.map((event, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-orange-200 transform hover:scale-110 transition-all duration-500 hover:shadow-2xl"
            >
              <div className="relative">
                <img
                  src={event.images?.[0]?.url || event.image || "/20221227_175624.jpg"}
                  alt={event.title}
                  className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                />
                
                {/* Date Badge */}
                <div className="absolute top-4 left-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-t-lg px-3 py-1 text-center min-w-[50px]">
                    <span className="text-xs font-medium text-orange-800">
                      {event.date?.dayName || new Date(event.startDate).toLocaleDateString('en-US', { weekday: 'short' })}
                    </span>
                  </div>
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-2 rounded-b-lg text-center min-w-[50px]">
                    <div className="text-xs font-light">
                      {event.date?.month || new Date(event.startDate).toLocaleDateString('en-US', { month: 'short' })}
                    </div>
                    <div className="text-lg font-bold">
                      {event.date?.day || new Date(event.startDate).getDate()}
                    </div>
                  </div>
                </div>
                
                {/* Event Status Badge */}
                <div className="absolute top-4 right-4">
                  <span className={`${getEventStatusColor(event)} text-white px-2 py-1 rounded-full text-xs font-semibold`}>
                    {getEventStatus(event)}
                  </span>
                </div>
                
                {/* Title Overlay */}
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-lg sm:text-xl font-bold text-black drop-shadow-lg bg-white/80 px-2 py-1 rounded">{event.title}</h3>
                </div>
              </div>
              
              <div className="p-4 sm:p-6">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {(event.tags || []).map((tag, tagIndex) => (
                    <span 
                      key={tagIndex} 
                      className="bg-orange-100 text-orange-700 text-xs px-3 py-1 rounded-full border border-orange-200 hover:bg-orange-200 transition-colors duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                {/* Description */}
                <p className="text-orange-700 mb-4 text-sm leading-relaxed text-justify">
                  {event.shortDescription || event.description}
                </p>
                
                {/* Location */}
                <div className="flex items-center mb-4 p-2 border border-orange-300 rounded-lg bg-orange-50">
                  <svg className="w-4 h-4 text-orange-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-orange-800 font-medium text-sm">
                    {event.location?.name || event.location}
                  </span>
                </div>
                
                {/* Event Status Button */}
                {canRegisterForEvent(event) ? (
                  <a
                    href={`/events/register/${event._id || event.id}`}
                    className="block w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 px-4 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transform hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg text-center"
                  >
                    Register Now
                  </a>
                ) : (
                  <div className={`block w-full ${getEventStatusColor(event)} text-white py-2 px-4 rounded-lg font-semibold text-center cursor-not-allowed`}>
                    {event.requiresRegistration === false ? 'Open Event' : getEventStatus(event)}
                  </div>
                )}
              </div>
            </div>
          ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-lg p-12 border border-orange-200">
              <div className="text-6xl mb-4">📅</div>
              <h3 className="text-2xl font-bold text-orange-800 mb-4">No Upcoming Events</h3>
              <p className="text-orange-600 text-lg">
                We don't have any upcoming events at the moment. Check back soon for exciting new activities!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default UpcomingEvents