import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MapPinIcon, PhoneIcon, EnvelopeIcon, GlobeAltIcon } from '@heroicons/react/24/solid'
import { 
  FacebookIcon, 
  YoutubeIcon, 
  InstagramIcon
} from '@heroicons/react/24/outline'
import apiService from '../services/api'

// Custom X (formerly Twitter) Icon Component
const XIcon = ({ className = "w-6 h-6" }) => (
  <svg 
    className={className} 
    fill="none" 
    stroke="currentColor" 
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      strokeWidth={2} 
      d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
    />
  </svg>
)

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 sm:gap-6">
          {/* Verse of the Day */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-ayGold text-base sm:text-lg md:text-xl font-bold">Verse of the Day</h3>
            {loading ? (
              <div className="text-blue-100 text-xs sm:text-sm">Loading verse...</div>
            ) : dailyVerse ? (
              <>
                <blockquote className="text-xs sm:text-sm md:text-base leading-relaxed text-blue-100">
                  "{dailyVerse.text}"
                </blockquote>
                <cite className="text-sm sm:text-base md:text-lg font-semibold text-white">{dailyVerse.reference}</cite>
              </>
            ) : (
              <div className="text-blue-100">
                <p className="text-xs sm:text-sm md:text-base">Unable to load verse of the day</p>
                <p className="text-[10px] sm:text-xs text-blue-200">Please check your connection and try again</p>
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-ayGold text-base sm:text-lg md:text-xl font-bold">Quick Links</h3>
            <nav className="space-y-2.5 sm:space-y-3">
              <Link to="/" className="block text-xs sm:text-sm md:text-base font-semibold text-blue-100 hover:text-ayGold transition-colors">Home</Link>
              <Link to="/library" className="block text-xs sm:text-sm md:text-base font-semibold text-blue-100 hover:text-ayGold transition-colors">Library</Link>
              <Link to="/events" className="block text-xs sm:text-sm md:text-base font-semibold text-blue-100 hover:text-ayGold transition-colors">Events</Link>
              <Link to="/clubs" className="block text-xs sm:text-sm md:text-base font-semibold text-blue-100 hover:text-ayGold transition-colors">AY Clubs</Link>
              <Link to="/news" className="block text-xs sm:text-sm md:text-base font-semibold text-blue-100 hover:text-ayGold transition-colors">News</Link>
              <Link to="/contact" className="block text-xs sm:text-sm md:text-base font-semibold text-blue-100 hover:text-ayGold transition-colors">Contact Us</Link>
              <Link to="/about" className="block text-xs sm:text-sm md:text-base font-semibold text-blue-100 hover:text-ayGold transition-colors">About Us</Link>
            </nav>
          </div>

          {/* Contact Us */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-ayGold text-base sm:text-lg md:text-xl font-bold">Contact Us</h3>
            <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm md:text-base text-blue-100">
              <p className="font-semibold flex items-center"><MapPinIcon className="w-4 h-4 mr-2" /> KN 15 Ave, Kigali, Rwanda</p>
              <p className="font-semibold flex items-center"><PhoneIcon className="w-4 h-4 mr-2" /> +250 788 842 405</p>
              <p className="font-semibold flex items-center"><EnvelopeIcon className="w-4 h-4 mr-2" /> info@ayrwandaunion.org</p>
              <p className="font-semibold flex items-center"><GlobeAltIcon className="w-4 h-4 mr-2" /> www.ayrwandaunion.org</p>
            </div>
          </div>

          {/* Development Team */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-ayGold text-base sm:text-lg md:text-xl font-bold">Development Team</h3>
            <div className="space-y-1.5 sm:space-y-2 text-[11px] sm:text-xs md:text-sm text-blue-100">
              <div>
                <a href="https://uwaberatelesphore.netlify.app/" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-100 hover:text-ayGold transition-colors">
                  MG Telesphore Uwabera
                </a>
              </div>
              <div>
                <a href="https://www.linkedin.com/in/umuhoza-blandine-838447217/" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-100 hover:text-ayGold transition-colors">
                  UMUHOZA Blandine
                </a>
              </div>
              <div>
                <a href="#" className="font-semibold text-blue-100 hover:text-ayGold transition-colors">
                  MG Musoni Flavier
                </a>
              </div>
              <div>
                <a href="https://www.linkedin.com/in/akiri-olivier-5a4259251/" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-100 hover:text-ayGold transition-colors">
                  MG Akiri Olivier
                </a>
              </div>
              <div>
                <a href="https://rw.linkedin.com/in/ashimwe-cedrick" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-100 hover:text-ayGold transition-colors">
                  MG Ashimwe Rushinga Cedrick
                </a>
              </div>
              <div>
                <a href="https://www.linkedin.com/in/promise-ineza-izere-794286285/" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-100 hover:text-ayGold transition-colors">
                  MG Izere Ineza Promise
                </a>
              </div>
              <div>
                <a href="https://www.linkedin.com/in/patience-m" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-100 hover:text-ayGold transition-colors">
                  MG Patience Manizabayo
                </a>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-blue-700 my-5 sm:my-6" />
        
        {/* Social Media Links */}
        <div className="flex justify-center items-center gap-4 sm:gap-6 mb-4">
          <a 
            href="https://www.facebook.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-100 hover:text-ayGold transition-colors transform hover:scale-110 transition-transform duration-300"
            aria-label="Facebook"
          >
            <FacebookIcon className="w-6 h-6" />
          </a>
          <a 
            href="https://www.youtube.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-100 hover:text-ayGold transition-colors transform hover:scale-110 transition-transform duration-300"
            aria-label="YouTube"
          >
            <YoutubeIcon className="w-6 h-6" />
          </a>
          <a 
            href="https://www.instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-100 hover:text-ayGold transition-colors transform hover:scale-110 transition-transform duration-300"
            aria-label="Instagram"
          >
            <InstagramIcon className="w-6 h-6" />
          </a>
          <a 
            href="https://x.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-100 hover:text-ayGold transition-colors transform hover:scale-110 transition-transform duration-300"
            aria-label="X (formerly Twitter)"
          >
            <XIcon className="w-6 h-6" />
          </a>
        </div>
        
        {/* Legal Links */}
        <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 mb-4">
          <Link to="/terms-and-conditions" className="text-[10px] sm:text-xs text-blue-100 hover:text-ayGold transition-colors">
            Terms and Conditions
          </Link>
          <span className="text-blue-700">|</span>
          <Link to="/privacy-policy" className="text-[10px] sm:text-xs text-blue-100 hover:text-ayGold transition-colors">
            Privacy Policy
          </Link>
          <span className="text-blue-700">|</span>
          <Link to="/cookies-policy" className="text-[10px] sm:text-xs text-blue-100 hover:text-ayGold transition-colors">
            Cookies Policy
          </Link>
        </div>
        
        {/* Developer Contact */}
        <div className="text-center mb-4">
          <p className="text-[10px] sm:text-xs md:text-sm font-medium text-blue-100 leading-relaxed">
            Feel free to{' '}
            <a 
              href="https://uwaberatelesphore.netlify.app/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-yellow-400 hover:text-yellow-300 font-semibold transition-colors underline"
            >
              contact developer
            </a>
          </p>
        </div>
        
        <div className="text-center">
          <p className="text-[10px] sm:text-xs md:text-sm font-medium text-blue-100 leading-relaxed">
            © 2025 Adventist Youth Rwanda Union Mission - Seventh-day Adventist Church. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
