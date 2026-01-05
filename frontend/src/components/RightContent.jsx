import React, { useState, useEffect } from 'react'
import { BookOpenIcon } from '@heroicons/react/24/solid'
import apiService from '../services/api'
import { XMarkIcon } from '@heroicons/react/24/outline'

const RightContent = ({ variant = 'sidebar' }) => {
  const [announcements, setAnnouncements] = useState([])
  const [dailyVerse, setDailyVerse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null)
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false)

  // Fetch announcements and daily verse
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        
        // Fetch announcements and daily verse in parallel
        const [announcementsResponse, verseResponse] = await Promise.all([
          apiService.getAllAnnouncements(),
          apiService.getDailyVerse()
        ])

        if (announcementsResponse.success) {
          setAnnouncements(announcementsResponse.data.slice(0, 4)) // Show only first 4
        }

        if (verseResponse.success) {
          setDailyVerse(verseResponse.data)
        }
      } catch (err) {
        console.error('Error fetching data:', err)
        setError('Failed to load content')
      } finally {
        setLoading(false)
      }
    }

    fetchData()

    // Auto-refresh every 5 minutes
    const interval = setInterval(fetchData, 5 * 60 * 1000)

    return () => clearInterval(interval)
  }, [])

  const handleReadMore = (announcement) => {
    setSelectedAnnouncement(announcement)
    setShowAnnouncementModal(true)
  }

  // Card variant for mobile/tablet
  if (variant === 'cards') {
    return (
      <div className="space-y-6">
        {/* Verse of the Day Card */}
        <div className="bg-gradient-to-br from-blue-900 to-blue-800 p-6 rounded-2xl shadow-xl text-white">
          <div className="flex items-center mb-4">
            <BookOpenIcon className="w-6 h-6 text-blue-200 mr-3" />
            <h3 className="text-lg font-bold text-white">Youth Verse of the Day</h3>
          </div>
          {loading ? (
            <div className="text-sm text-blue-100">Loading verse...</div>
          ) : error ? (
            <div className="text-sm text-blue-100">Failed to load verse</div>
          ) : dailyVerse ? (
            <>
              <blockquote className="text-base text-blue-100 italic mb-3 leading-relaxed">
                "{dailyVerse.text}"
              </blockquote>
              <div className="text-base font-semibold text-white">{dailyVerse.reference}</div>
            </>
          ) : (
            <>
              <blockquote className="text-base text-blue-100 italic mb-3 leading-relaxed">
                "For I know the plans I have for you," declares the Lord, "plans to prosper you and not to harm you, to give you hope and a future."
              </blockquote>
              <div className="text-base font-semibold text-white">Jeremiah 29:11</div>
            </>
          )}
        </div>

        {/* Announcements Card */}
        <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200">
          <h2 className="text-xl font-bold text-blue-900 text-center mb-6 border-b border-blue-200 pb-3">
            Announcements
          </h2>
          <div className="space-y-6">
            {loading ? (
              <div className="text-center text-gray-500">Loading announcements...</div>
            ) : error ? (
              <div className="text-center text-red-500">Failed to load announcements</div>
            ) : announcements.length > 0 ? (
              announcements.map((announcement) => (
                <article key={announcement._id} className="border-b border-gray-200 pb-6 last:border-0 last:pb-0">
                  <h4 className="font-bold text-gray-900 mb-2 text-lg">{announcement.title}</h4>
                  <div className="text-sm text-gray-500 mb-3">
                    {new Date(announcement.publishDate).toLocaleDateString()}
                  </div>
                  <p className="text-base text-gray-600 mb-3 leading-relaxed">
                    {announcement.shortContent || announcement.content.substring(0, 150) + '...'}
                  </p>
                  <button 
                    onClick={() => handleReadMore(announcement)}
                    className="text-blue-600 text-sm font-semibold hover:text-blue-800 transition-colors"
                  >
                    Read More →
                  </button>
                </article>
              ))
            ) : (
              <div className="text-center text-gray-500">No announcements available</div>
            )}
          </div>
        </div>

        {/* Announcement Detail Modal */}
        {showAnnouncementModal && selectedAnnouncement && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[70] p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">
                    {selectedAnnouncement.title}
                  </h3>
                  <button
                    onClick={() => setShowAnnouncementModal(false)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <XMarkIcon className="h-6 w-6" />
                  </button>
                </div>
                <div className="text-sm text-gray-500 mb-4">
                  {new Date(selectedAnnouncement.publishDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
                <div className="prose prose-sm max-w-none">
                  <div 
                    className="text-gray-700 leading-relaxed whitespace-pre-wrap"
                    dangerouslySetInnerHTML={{ __html: selectedAnnouncement.content }}
                  />
                </div>
                <div className="mt-6 flex justify-end">
                  <button
                    onClick={() => setShowAnnouncementModal(false)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  // Sidebar variant for desktop (lg and above)
  return (
    <div className="hidden lg:block fixed top-20 right-8 sm:right-10 md:right-12 lg:right-16 xl:right-20 w-64 h-[calc(100vh-5rem)] overflow-y-auto bg-white shadow-2xl z-[60] px-6 py-6 rounded-tl-2xl" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Verse of the Day Box */}
      <div className="mb-8 bg-blue-900 p-4 rounded-lg text-white">
        <div className="flex items-center mb-2">
          <BookOpenIcon className="w-5 h-5 text-blue-200 mr-2" />
          <h3 className="font-semibold text-white text-sm">Youth Verse of the Day</h3>
        </div>
        {loading ? (
          <div className="text-xs text-blue-100">Loading verse...</div>
        ) : error ? (
          <div className="text-xs text-blue-100">Failed to load verse</div>
        ) : dailyVerse ? (
          <>
            <blockquote className="text-xs text-blue-100 italic mb-2 leading-relaxed">
              "{dailyVerse.text}"
            </blockquote>
            <div className="text-xs font-semibold text-white">{dailyVerse.reference}</div>
          </>
        ) : (
          <>
            <blockquote className="text-xs text-blue-100 italic mb-2 leading-relaxed">
              "For I know the plans I have for you," declares the Lord, "plans to prosper you and not to harm you, to give you hope and a future."
            </blockquote>
            <div className="text-xs font-semibold text-white">Jeremiah 29:11</div>
          </>
        )}
      </div>

      {/* Announcements Header */}
      <h2 className="text-base font-bold text-blue-900 text-center mb-4 border-b border-blue-900 pb-2">Announcements</h2>

      {/* List of Announcements */}
      <div className="space-y-6">
        {loading ? (
          <div className="text-center text-gray-500 text-xs">Loading announcements...</div>
        ) : error ? (
          <div className="text-center text-red-500 text-xs">Failed to load announcements</div>
        ) : announcements.length > 0 ? (
          announcements.map((announcement) => (
            <article key={announcement._id} className="border-b border-blue-900 pb-4">
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">{announcement.title}</h4>
              <div className="text-xs text-gray-500 mb-2">
                {new Date(announcement.publishDate).toLocaleDateString()}
              </div>
              <p className="text-xs text-gray-600 mb-2 leading-relaxed">
                {announcement.shortContent || announcement.content.substring(0, 100) + '...'}
              </p>
              <button 
                onClick={() => handleReadMore(announcement)}
                className="text-blue-900 text-xs font-medium hover:text-blue-700 transition-colors"
              >
                Read More
              </button>
            </article>
          ))
        ) : (
          <div className="text-center text-gray-500 text-xs">No announcements available</div>
        )}
      </div>

      {/* Announcement Detail Modal */}
      {showAnnouncementModal && selectedAnnouncement && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[70] p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Modal Header */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900">
                  {selectedAnnouncement.title}
                </h3>
                <button
                  onClick={() => setShowAnnouncementModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>

              {/* Announcement Date */}
              <div className="text-sm text-gray-500 mb-4">
                {new Date(selectedAnnouncement.publishDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>

              {/* Announcement Content */}
              <div className="prose prose-sm max-w-none">
                <div 
                  className="text-gray-700 leading-relaxed whitespace-pre-wrap"
                  dangerouslySetInnerHTML={{ __html: selectedAnnouncement.content }}
                />
              </div>

              {/* Modal Footer */}
              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setShowAnnouncementModal(false)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <style>{`
        div[style*="scrollbarWidth"]::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  )
}

export default RightContent
