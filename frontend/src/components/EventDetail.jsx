import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { CalendarIcon } from '@heroicons/react/24/solid'
import apiService from '../services/api'
import { getEventStatus, getEventStatusColor } from '../utils/eventUtils'
import SEO from './SEO'

const EventDetail = () => {
  const { id } = useParams()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true)
        const response = await apiService.getEventById(id)
        
        if (response.success) {
          setEvent(response.data)
        } else {
          setError('Event not found')
        }
      } catch (err) {
        console.error('Error fetching event:', err)
        setError('Failed to load event')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchEvent()
    }
  }, [id])

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatTime = (timeString) => {
    if (!timeString) return ''
    return timeString
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-orange-600">Loading event details...</p>
        </div>
      </div>
    )
  }

  if (error || !event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <CalendarIcon className="w-16 h-16 mx-auto mb-4 text-orange-500" />
          <h2 className="text-2xl font-bold text-orange-800 mb-4">Event Not Found</h2>
          <p className="text-orange-600 mb-6">The event you're looking for doesn't exist or has been removed.</p>
          <Link 
            to="/events" 
            className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors"
          >
            Back to Events
          </Link>
        </div>
      </div>
    )
  }

  const description =
    event.description?.substring(0, 160) ||
    'Discover details about this Adventist Youth Rwanda Union Mission event.'
  const headline = event.title || 'Adventist Youth Rwanda Event'
  const image =
    event.images && event.images.length > 0
      ? event.images[0].url
      : 'https://rum-ay-website.vercel.app/Bible.webp'
  const canonicalPath = `/events/${event.slug || event._id}`
  const statusLabel = getEventStatus(event)
  const statusSchemaMap = {
    Upcoming: 'EventScheduled',
    Ongoing: 'EventInProgress',
    Past: 'EventCompleted',
    Unknown: 'EventScheduled',
  }

  return (
    <>
      <SEO
        title={headline}
        description={description}
        url={canonicalPath}
        type="event"
        image={image}
        keywords={[
          event.title,
          event.eventType,
          event.targetAudience,
          statusLabel && `${statusLabel} Adventist Youth event`,
          'Adventist Youth Rwanda event',
        ].filter(Boolean)}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Event',
          name: headline,
          startDate: event.startDate,
          endDate: event.endDate || event.startDate,
          eventStatus: `https://schema.org/${statusSchemaMap[statusLabel] || 'EventScheduled'}`,
          eventAttendanceMode: event.isOnline
            ? 'https://schema.org/OnlineEventAttendanceMode'
            : 'https://schema.org/OfflineEventAttendanceMode',
          description,
          image,
          location: event.location
            ? {
                '@type': 'Place',
                name: event.location.name || 'Rwanda Union Mission',
                address: event.location.address || event.location.city || 'Rwanda',
              }
            : {
                '@type': 'VirtualLocation',
                url: event.onlineLink || 'https://rum-ay-website.vercel.app/events',
              },
          organizer: event.organizer
            ? {
                '@type': 'Organization',
                name: event.organizer.name,
                email: event.organizer.email,
                telephone: event.organizer.phone,
              }
            : {
                '@type': 'Organization',
                name: 'Adventist Youth Rwanda Union Mission',
              },
          offers: {
            '@type': 'Offer',
            price: event.price || 0,
            priceCurrency: 'RWF',
            availability: 'https://schema.org/InStock',
            url: `https://rum-ay-website.vercel.app${canonicalPath}`,
          },
        }}
      />
      <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-4">
            <Link 
              to="/events" 
              className="text-white hover:text-orange-200 transition-colors flex items-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Events
            </Link>
          </div>
          
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="lg:w-2/3">
              <div className="flex items-center gap-3 mb-4">
                <span className={`${getEventStatusColor(event)} text-white px-4 py-2 rounded-full text-sm font-semibold`}>
                  {getEventStatus(event)}
                </span>
                {event.isFeatured && (
                  <span className="bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full text-sm font-semibold mx-2">
                    Featured
                  </span>
                )}
              </div>
              
              <h1 className="text-3xl lg:text-4xl font-bold mb-4">{event.title}</h1>
              
              <div className="flex flex-wrap items-center gap-6 text-lg">
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                  </svg>
                  {formatDate(event.startDate)}
                  {event.endDate && event.endDate !== event.startDate && (
                    <span> - {formatDate(event.endDate)}</span>
                  )}
                </div>
                
                {event.startTime && (
                  <div className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    {formatTime(event.startTime)}
                    {event.endTime && ` - ${formatTime(event.endTime)}`}
                  </div>
                )}
                
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  {event.location?.name || event.location?.city || 'Location TBD'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">About This Event</h2>
              <div className="prose prose-lg max-w-none text-gray-600">
                {event.description?.split('\n').map((paragraph, index) => (
                  <p key={index} className="mb-4">{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Images Gallery */}
            {event.images && event.images.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Event Photos</h2>
                
                {/* Main Image */}
                <div className="mb-4">
                  <img
                    src={event.images[selectedImageIndex]?.url}
                    alt={`${event.title} - Image ${selectedImageIndex + 1}`}
                    className="w-full h-96 object-cover rounded-lg"
                  />
                </div>
                
                {/* Thumbnail Images */}
                {event.images.length > 1 && (
                  <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
                    {event.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImageIndex(index)}
                        className={`relative overflow-hidden rounded-lg aspect-square ${
                          selectedImageIndex === index ? 'ring-2 ring-orange-500' : ''
                        }`}
                      >
                        <img
                          src={image.url}
                          alt={`${event.title} - Thumbnail ${index + 1}`}
                          className="w-full h-full object-cover hover:scale-105 transition-transform"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Agenda */}
            {event.agenda && event.agenda.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Event Agenda</h2>
                <div className="space-y-4">
                  {event.agenda.map((item, index) => (
                    <div key={index} className="border-l-4 border-orange-500 pl-4">
                      <div className="flex items-center mb-2">
                        <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-semibold">
                          {item.time}
                        </span>
                      </div>
                      <h3 className="font-semibold text-gray-800 mb-1">{item.activity}</h3>
                      {item.description && (
                        <p className="text-gray-600 text-sm">{item.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Speakers */}
            {event.speakers && event.speakers.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Speakers</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {event.speakers.map((speaker, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      {speaker.image && (
                        <img
                          src={speaker.image}
                          alt={speaker.name}
                          className="w-16 h-16 rounded-full object-cover"
                        />
                      )}
                      <div>
                        <h3 className="font-semibold text-gray-800">{speaker.name}</h3>
                        {speaker.title && (
                          <p className="text-orange-600 font-medium text-sm">{speaker.title}</p>
                        )}
                        {speaker.bio && (
                          <p className="text-gray-600 text-sm mt-2">{speaker.bio}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Event Info Card */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Event Information</h3>
              
              <div className="space-y-4">
                <div>
                  <span className="font-semibold text-gray-700">Event Type:</span>
                  <p className="text-gray-600">{event.eventType || 'General Event'}</p>
                </div>
                
                <div>
                  <span className="font-semibold text-gray-700">Target Audience:</span>
                  <p className="text-gray-600">{event.targetAudience || 'All Youth'}</p>
                </div>
                
                {event.capacity && (
                  <div>
                    <span className="font-semibold text-gray-700">Capacity:</span>
                    <p className="text-gray-600">{event.capacity} participants</p>
                  </div>
                )}
                
                {event.organizer && (
                  <div>
                    <span className="font-semibold text-gray-700">Organized by:</span>
                    <p className="text-gray-600">{event.organizer.name}</p>
                    {event.organizer.email && (
                      <p className="text-sm text-blue-900">{event.organizer.email}</p>
                    )}
                    {event.organizer.phone && (
                      <p className="text-sm text-gray-500">{event.organizer.phone}</p>
                    )}
                  </div>
                )}
                
                {event.isOnline && event.onlineLink && (
                  <div>
                    <span className="font-semibold text-gray-700">Online Event:</span>
                    <a 
                      href={event.onlineLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-900 hover:text-blue-800 text-sm break-all"
                    >
                      Join Online
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Tags */}
            {event.tags && event.tags.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {event.tags.map((tag, index) => (
                    <span 
                      key={index}
                      className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm border border-orange-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Requirements */}
            {event.requirements && event.requirements.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">What to Bring</h3>
                <ul className="space-y-2">
                  {event.requirements.map((requirement, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="w-5 h-5 text-orange-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-600">{requirement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Share Event */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Share This Event</h3>
              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: event.title,
                        text: event.description,
                        url: window.location.href
                      })
                    } else {
                      navigator.clipboard.writeText(window.location.href)
                      alert('Event link copied to clipboard!')
                    }
                  }}
                  className="bg-blue-900 text-white px-4 py-2 rounded-lg hover:bg-blue-900 transition-colors flex items-center"
                >
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
                  </svg>
                  Share
                </button>
                
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href)
                    alert('Event link copied to clipboard!')
                  }}
                  className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors flex items-center"
                >
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
                    <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" />
                  </svg>
                  Copy Link
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  )
}

export default EventDetail
