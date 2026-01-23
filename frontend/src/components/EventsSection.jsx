import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CalendarIcon } from '@heroicons/react/24/solid'
import apiService from '../services/api'

const EventsSection = () => {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true)
        const response = await apiService.getAllEvents()
        
        if (response.success) {
          const now = new Date()
          // Get upcoming events (next 3)
          const upcomingEvents = response.data
            .filter(event => new Date(event.startDate) > now)
            .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
            .slice(0, 3)
          
          setEvents(upcomingEvents)
        } else {
          setError('Failed to load events')
        }
      } catch (err) {
        console.error('Error fetching events:', err)
        setError('Unable to load events')
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-blue-900 mb-2">Upcoming AY Events</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join us for exciting events that will strengthen your faith and build community
          </p>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900 mx-auto"></div>
            <p className="text-gray-600 mt-4">Loading events...</p>
          </div>
        ) : error ? (
          <div className="text-center py-8">
            <p className="text-red-500">{error}</p>
          </div>
        ) : events.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <div 
                key={event._id} 
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col hover-lift hover-glow gpu-accelerated scroll-reveal-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-6 flex flex-col flex-grow">
                  <CalendarIcon className="w-10 h-10 mx-auto mb-4 text-blue-900" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                  <div className="text-blue-900 font-semibold mb-2">
                    {new Date(event.startDate).toLocaleDateString()}
                  </div>
                  <div className="text-blue-900 font-semibold mb-3">
                    {typeof event.location === 'string' ? event.location : event.location?.name || event.location?.address || 'TBA'}
                  </div>
                  <p className="text-gray-600 mb-4 leading-relaxed flex-grow">
                    {event.description || event.shortDescription || 'Join us for this exciting event!'}
                  </p>
                  <Link 
                    to={`/events/${event._id}`}
                    className="w-full bg-blue-900 text-white py-3 rounded-full font-semibold hover:bg-blue-800 transition-all duration-300 block text-center mt-auto hover-scale transform hover:shadow-lg"
                  >
                    View More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500">No upcoming events at this time</p>
          </div>
        )}

        <div className="text-center mt-12">
          <Link 
            to="/events" 
            className="text-blue-900 font-semibold text-lg hover:underline"
          >
            View All Events →
          </Link>
        </div>
      </div>
    </section>
  )
}

export default EventsSection
