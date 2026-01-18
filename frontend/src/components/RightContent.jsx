import React, { useState, useEffect } from 'react'
import { BookOpenIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid'
import apiService from '../services/api'
import { XMarkIcon } from '@heroicons/react/24/outline'

const RightContent = ({ variant = 'sidebar' }) => {
  const [announcements, setAnnouncements] = useState([])
  const [dailyVerse, setDailyVerse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null)
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)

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

  // Sidebar variant for desktop (xl and above only)
  return (
    <>
      {/* Toggle Button - Moved down below the logo, with white background and blue icon */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className={`hidden xl:flex fixed top-48 z-[61] items-center justify-center w-10 h-12 bg-white text-blue-600 rounded-l-xl shadow-lg hover:bg-gray-50 hover:shadow-xl transition-all duration-300 border border-r-0 border-gray-200 ${
          isCollapsed ? 'right-0' : 'right-[260px]'
        }`}
        aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {isCollapsed ? (
          <ChevronLeftIcon className="w-6 h-6 text-blue-600 font-bold stroke-2" />
        ) : (
          <ChevronRightIcon className="w-6 h-6 text-blue-600 font-bold stroke-2" />
        )}
      </button>

      {/* Sidebar Panel - Only visible on xl screens and above */}
      <div 
        className={`hidden xl:block fixed top-20 right-0 w-[260px] h-[calc(100vh-5rem)] overflow-y-auto bg-white/95 backdrop-blur-sm shadow-2xl z-[60] rounded-tl-2xl border-l border-gray-200 transition-transform duration-300 ease-in-out ${
          isCollapsed ? 'translate-x-full' : 'translate-x-0'
        }`} 
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <div className="px-5 py-5">
          {/* Verse of the Day Box */}
          <div className="mb-6 bg-gradient-to-br from-blue-800 to-blue-900 p-4 rounded-xl text-white shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center mb-3">
              <div className="w-8 h-8 bg-blue-700/50 rounded-lg flex items-center justify-center mr-2">
                <BookOpenIcon className="w-4 h-4 text-blue-200" />
              </div>
              <h3 className="font-bold text-white text-sm">Youth Verse of the Day</h3>
            </div>
            {loading ? (
              <div className="text-xs text-blue-100 animate-pulse">Loading verse...</div>
            ) : error ? (
              <div className="text-xs text-blue-100">Failed to load verse</div>
            ) : dailyVerse ? (
              <>
                <blockquote className="text-xs text-blue-100 italic mb-2 leading-relaxed border-l-2 border-blue-400 pl-3">
                  "{dailyVerse.text}"
                </blockquote>
                <div className="text-xs font-bold text-yellow-300">{dailyVerse.reference}</div>
              </>
            ) : (
              <>
                <blockquote className="text-xs text-blue-100 italic mb-2 leading-relaxed border-l-2 border-blue-400 pl-3">
                  "For I know the plans I have for you," declares the Lord, "plans to prosper you and not to harm you, to give you hope and a future."
                </blockquote>
                <div className="text-xs font-bold text-yellow-300">Jeremiah 29:11</div>
              </>
            )}
          </div>

          {/* Announcements Header */}
          <div className="flex items-center justify-center mb-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-blue-300 to-transparent"></div>
            <h2 className="text-sm font-bold text-blue-900 px-3">Announcements</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-blue-300 to-transparent"></div>
          </div>

          {/* List of Announcements */}
          <div className="space-y-4">
            {loading ? (
              <div className="text-center text-gray-500 text-xs animate-pulse">Loading announcements...</div>
            ) : error ? (
              <div className="text-center text-red-500 text-xs">Failed to load announcements</div>
            ) : announcements.length > 0 ? (
              announcements.map((announcement, index) => (
                <article 
                  key={announcement._id} 
                  className="bg-gray-50 hover:bg-blue-50 rounded-xl p-3 transition-all duration-300 hover:shadow-md border border-gray-100 hover:border-blue-200 group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <h4 className="font-semibold text-gray-900 mb-1 text-sm group-hover:text-blue-800 transition-colors line-clamp-2">
                    {announcement.title}
                  </h4>
                  <div className="text-[10px] text-gray-400 mb-2 flex items-center">
                    <span className="inline-block w-1.5 h-1.5 bg-blue-400 rounded-full mr-1.5"></span>
                    {new Date(announcement.publishDate).toLocaleDateString()}
                  </div>
                  <p className="text-[11px] text-gray-600 mb-2 leading-relaxed line-clamp-2">
                    {announcement.shortContent || announcement.content.substring(0, 80) + '...'}
                  </p>
                  <button 
                    onClick={() => handleReadMore(announcement)}
                    className="text-blue-600 text-[11px] font-semibold hover:text-blue-800 transition-colors flex items-center group-hover:translate-x-1 transition-transform duration-300"
                  >
                    Read More
                    <ChevronRightIcon className="w-3 h-3 ml-1" />
                  </button>
                </article>
              ))
            ) : (
              <div className="text-center text-gray-500 text-xs py-4">No announcements available</div>
            )}
          </div>
        </div>
      </div>

      {/* Announcement Detail Modal */}
      {showAnnouncementModal && selectedAnnouncement && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[70] p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-in">
            <div className="p-6">
              {/* Modal Header */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900">
                  {selectedAnnouncement.title}
                </h3>
                <button
                  onClick={() => setShowAnnouncementModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-full"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>

              {/* Announcement Date */}
              <div className="text-sm text-gray-500 mb-4 flex items-center">
                <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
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
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2.5 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-md hover:shadow-lg font-medium"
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
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </>
  )
}

export default RightContent
