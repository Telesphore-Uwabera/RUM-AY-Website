import React, { useState, useEffect } from 'react'
import apiService from '../services/api'

const Footer = () => {
  const [dailyVerse, setDailyVerse] = useState(null)
  const [loading, setLoading] = useState(true)

  // Fetch daily verse
  useEffect(() => {
    const fetchDailyVerse = async () => {
      try {
        setLoading(true)
        const response = await apiService.getDailyVerse()
        if (response.success) {
          setDailyVerse(response.data)
        }
      } catch (error) {
        console.error('Error fetching daily verse:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchDailyVerse()
    
    // Auto-refresh every hour
    const interval = setInterval(fetchDailyVerse, 60 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <footer className="bg-blue-900 text-white pr-4 sm:pr-8 md:pr-16 lg:pr-24 xl:pr-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-8">
          {/* Verse of the Day */}
          <div className="space-y-4 sm:space-y-6">
            <h3 className="text-ayGold text-lg sm:text-xl md:text-2xl font-bold">Verse of the Day</h3>
            {loading ? (
              <div className="text-blue-100 text-sm sm:text-base">Loading verse...</div>
            ) : dailyVerse ? (
              <>
                <blockquote className="text-sm sm:text-base md:text-lg leading-relaxed text-blue-100">
                  "{dailyVerse.text}"
                </blockquote>
                <cite className="text-base sm:text-lg md:text-xl font-semibold text-white">{dailyVerse.reference}</cite>
              </>
            ) : (
              <div className="text-blue-100">
                <p className="text-sm sm:text-base md:text-lg">Unable to load verse of the day</p>
                <p className="text-xs sm:text-sm text-blue-200">Please check your connection and try again</p>
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="space-y-4 sm:space-y-6">
            <h3 className="text-ayGold text-lg sm:text-xl md:text-2xl font-bold">Quick Links</h3>
            <nav className="space-y-3 sm:space-y-4">
              <a href="/" className="block text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-blue-100 hover:text-ayGold transition-colors">Home</a>
              <a href="/library" className="block text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-blue-100 hover:text-ayGold transition-colors">Library</a>
              <a href="/clubs" className="block text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-blue-100 hover:text-ayGold transition-colors">AY Clubs</a>
              <a href="/contact" className="block text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-blue-100 hover:text-ayGold transition-colors">About Us</a>
              <a href="/events" className="block text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-blue-100 hover:text-ayGold transition-colors">Events</a>
              <a href="/events" className="block text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-blue-100 hover:text-ayGold transition-colors">Announcement</a>
            </nav>
          </div>

          {/* Contact Us */}
          <div className="space-y-4 sm:space-y-6">
            <h3 className="text-ayGold text-lg sm:text-xl md:text-2xl font-bold">Contact Us</h3>
            <div className="space-y-3 sm:space-y-4 text-sm sm:text-base md:text-lg text-blue-100">
              <p className="font-semibold">📍 KN 15 Ave, Kigali, Rwanda</p>
              <p className="font-semibold">📞 +250 788 123 456</p>
              <p className="font-semibold">✉️ info@ayrwandaunion.org</p>
              <p className="font-semibold">🌐 www.ayrwandaunion.org</p>
            </div>
          </div>

          {/* Development Team */}
          <div className="space-y-4 sm:space-y-6">
            <h3 className="text-ayGold text-lg sm:text-xl md:text-2xl font-bold">Development Team</h3>
            <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm md:text-base text-blue-100">
              <div className="space-y-1">
                <p className="font-semibold">👨‍💻 Telesphore Uwabera</p>
                <a href="https://uwaberatelesphore.netlify.app/" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-ayGold transition-colors underline">
                  uwaberatelesphore.netlify.app
                </a>
              </div>
              <div className="space-y-1">
                <p className="font-semibold">👩‍💻 UMUHOZA Blandine</p>
                <a href="https://www.linkedin.com/in/umuhoza-blandine-838447217/" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-ayGold transition-colors underline">
                  LinkedIn Profile
                </a>
              </div>
              <div className="space-y-1">
                <p className="font-semibold">👨‍💻 Musoni Flavier</p>
                <p className="text-blue-200">Team Member</p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold">👨‍💻 Akiri Olivier</p>
                <a href="https://www.linkedin.com/in/akiri-olivier-5a4259251/" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-ayGold transition-colors underline">
                  LinkedIn Profile
                </a>
              </div>
              <div className="space-y-1">
                <p className="font-semibold">👨‍💻 Ashimwe Rushinga Cedrick</p>
                <a href="https://rw.linkedin.com/in/ashimwe-cedrick" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-ayGold transition-colors underline">
                  LinkedIn Profile
                </a>
              </div>
              <div className="space-y-1">
                <p className="font-semibold">👩‍💻 Izere Ineza Promise</p>
                <a href="https://www.linkedin.com/in/promise-ineza-izere-794286285/" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-ayGold transition-colors underline">
                  LinkedIn Profile
                </a>
              </div>
              <div className="space-y-1">
                <p className="font-semibold">👩‍💻 Patience Manizabayo</p>
                <a href="https://www.linkedin.com/in/patience-m" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-ayGold transition-colors underline">
                  LinkedIn Profile
                </a>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-blue-700 my-6 sm:my-8" />
        
        <div className="text-center">
          <p className="text-xs sm:text-sm md:text-base lg:text-lg font-semibold text-blue-100 leading-relaxed">
            © 2025 Adventist Youth Rwanda Union Mission - Seventh-day Adventist Church. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
