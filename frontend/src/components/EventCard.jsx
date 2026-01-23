import React from 'react'
import { Link } from 'react-router-dom'
import { getEventStatus, getEventStatusColor } from '../utils/eventUtils'

const EventCard = ({ event }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200 h-full flex flex-col hover-lift hover-glow transition-all duration-300 gpu-accelerated group">
      <div className="relative">
        {event.images?.[0]?.url || event.image ? (
          <div className="relative overflow-hidden">
            <img
              src={event.images?.[0]?.url || event.image}
              alt={event.title}
              className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        ) : (
          <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
            <div className="text-center">
              <svg className="w-12 h-12 text-blue-800 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-blue-900 text-sm font-medium">Event</p>
            </div>
          </div>
        )}
        
        {/* Date Badge */}
        <div className="absolute top-4 left-4">
          <div className="bg-white rounded-t-lg px-3 py-1 text-center min-w-[50px]">
            <span className="text-xs font-medium text-gray-800">{event.date.dayName}</span>
          </div>
          <div className={`${event.buttonColor} text-white px-3 py-2 rounded-b-lg text-center min-w-[50px]`}>
            <div className="text-xs font-light">{event.date.month}</div>
            <div className="text-lg font-bold">{event.date.day}</div>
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
          <h3 className="text-xl font-bold text-black drop-shadow-lg bg-white/80 px-2 py-1 rounded">{event.title}</h3>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {event.tags.map((tag, tagIndex) => (
            <span 
              key={tagIndex} 
              className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full border"
            >
              {tag}
            </span>
          ))}
        </div>
        
        {/* Description */}
        <p className="text-gray-600 mb-4 text-sm leading-relaxed flex-grow">
          {event.description}
        </p>
        
        {/* Location */}
        <div className="flex items-center mb-4 p-2 border border-gray-300 rounded-lg">
          <svg className="w-4 h-4 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          <span className="text-gray-800 font-medium text-sm">
            {typeof event.location === 'string' 
              ? event.location 
              : (event.location?.name || event.location?.city || event.location?.address || 'Location TBD')}
          </span>
        </div>
        
        
        {/* View More Button */}
        <Link 
          to={`/events/${event.id}`}
          className={`block w-full ${event.buttonColor} text-white py-2 px-4 rounded-lg font-semibold hover:opacity-90 transition-all duration-300 text-center mt-auto hover-scale transform hover:shadow-lg`}
        >
          View More
        </Link>
      </div>
    </div>
  )
}

export default EventCard