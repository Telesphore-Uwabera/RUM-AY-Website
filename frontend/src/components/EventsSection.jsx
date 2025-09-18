import React from 'react'
import { canRegisterForEvent, getEventStatus, getEventStatusColor } from '../utils/eventUtils'

const EventsSection = () => {
  const upcomingEvents = [
    {
      id: 1,
      title: "Youth Leadership Camp",
      date: "August 15-20, 2025",
      startDate: "2025-08-15T09:00:00Z",
      endDate: "2025-08-20T17:00:00Z",
      location: "Kigali Convention Center",
      description: "An intensive leadership development program for young Adventist leaders.",
      image: "🏕️"
    },
    {
      id: 2,
      title: "Community Service Day",
      date: "August 25, 2025",
      startDate: "2025-08-25T08:00:00Z",
      endDate: "2025-08-25T16:00:00Z",
      location: "Various Locations",
      description: "Join us in serving our communities through various outreach activities.",
      image: "🤝"
    },
    {
      id: 3,
      title: "Worship Night",
      date: "September 5, 2025",
      startDate: "2025-09-05T18:00:00Z",
      endDate: "2025-09-05T21:00:00Z",
      location: "RUM-AY Headquarters",
      description: "An evening of praise, worship, and spiritual fellowship.",
      image: "🎵"
    }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-blue-900 mb-2">Upcoming AY Events</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join us for exciting events that will strengthen your faith and build community
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="p-6">
                <div className="text-4xl mb-4 text-center">{event.image}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                <div className="text-blue-900 font-semibold mb-2">{event.date}</div>
                <div className="text-blue-900 font-semibold mb-3">{event.location}</div>
                <p className="text-gray-600 mb-4 leading-relaxed">{event.description}</p>
                {canRegisterForEvent(event) ? (
                  <button className="w-full bg-blue-900 text-white py-3 rounded-full font-semibold hover:bg-blue-800 transition-colors">
                    Register Now
                  </button>
                ) : (
                  <div className={`w-full ${getEventStatusColor(event)} text-white py-3 rounded-full font-semibold text-center cursor-not-allowed`}>
                    {event.requiresRegistration === false ? 'Open Event' : getEventStatus(event)}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a 
            href="/events" 
            className="text-blue-900 font-semibold text-lg hover:underline"
          >
            View All Events →
          </a>
        </div>
      </div>
    </section>
  )
}

export default EventsSection
