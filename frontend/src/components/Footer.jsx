import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MapPinIcon, PhoneIcon, EnvelopeIcon, GlobeAltIcon } from '@heroicons/react/24/solid'
import apiService from '../services/api'
import youthLogo from '../assets/Youth-logos.webp'

// Custom Social Media Icon Components
const FacebookIcon = ({ className = "w-6 h-6" }) => (
  <svg 
    className={className} 
    fill="currentColor" 
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
)

const YoutubeIcon = ({ className = "w-6 h-6" }) => (
  <svg 
    className={className} 
    fill="currentColor" 
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
)

const InstagramIcon = ({ className = "w-6 h-6" }) => (
  <svg 
    className={className} 
    fill="currentColor" 
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
)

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
          {/* Logo, Mission Statement, and Verse of the Day */}
          <div className="space-y-3 sm:space-y-4">
            {/* Logo and Mission Statement */}
            <div className="flex flex-col items-center sm:items-start mb-4 sm:mb-6">
              <div className="flex items-center space-x-3 mb-3">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-white to-white rounded-full opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 animate-pulse"></div>
                  <img 
                    src={youthLogo} 
                    alt="Adventist Youth Logo" 
                    className="relative w-12 h-12 sm:w-16 sm:h-16 object-contain transition-all duration-500 group-hover:scale-110 group-hover:rotate-3"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="text-sm sm:text-base md:text-lg font-bold text-white mb-0.5">Adventist Youth</h3>
                  <p className="text-[10px] sm:text-xs text-blue-100">Rwanda Union Mission</p>
                </div>
              </div>
              <p className="text-[10px] sm:text-xs md:text-sm text-blue-100 italic font-semibold text-center sm:text-left">
                "For the love of Christ impels us."
              </p>
            </div>
            
            <h3 className="text-ayGold text-[10px] sm:text-xs md:text-sm font-bold">Verse of the Day</h3>
            {loading ? (
              <div className="text-blue-100 text-[10px] sm:text-xs md:text-sm">Loading verse...</div>
            ) : dailyVerse ? (
              <>
                <blockquote className="text-[10px] sm:text-xs md:text-sm leading-relaxed text-blue-100">
                  "{dailyVerse.text}"
                </blockquote>
                <cite className="text-[10px] sm:text-xs md:text-sm font-semibold text-white">{dailyVerse.reference}</cite>
              </>
            ) : (
              <div className="text-blue-100">
                <p className="text-[10px] sm:text-xs md:text-sm">Unable to load verse of the day</p>
                <p className="text-[10px] sm:text-xs md:text-sm text-blue-200">Please check your connection and try again</p>
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-ayGold text-[10px] sm:text-xs md:text-sm font-bold">Quick Links</h3>
            <nav className="space-y-2.5 sm:space-y-3">
              <Link to="/" className="block text-[10px] sm:text-xs md:text-sm font-semibold text-blue-100 hover:text-ayGold transition-colors">Home</Link>
              <Link to="/library" className="block text-[10px] sm:text-xs md:text-sm font-semibold text-blue-100 hover:text-ayGold transition-colors">Library</Link>
              <Link to="/events" className="block text-[10px] sm:text-xs md:text-sm font-semibold text-blue-100 hover:text-ayGold transition-colors">Events</Link>
              <Link to="/clubs" className="block text-[10px] sm:text-xs md:text-sm font-semibold text-blue-100 hover:text-ayGold transition-colors">AY Clubs</Link>
              <Link to="/news" className="block text-[10px] sm:text-xs md:text-sm font-semibold text-blue-100 hover:text-ayGold transition-colors">News</Link>
              <Link to="/contact" className="block text-[10px] sm:text-xs md:text-sm font-semibold text-blue-100 hover:text-ayGold transition-colors">Contact Us</Link>
              <Link to="/about" className="block text-[10px] sm:text-xs md:text-sm font-semibold text-blue-100 hover:text-ayGold transition-colors">About Us</Link>
            </nav>
          </div>

          {/* Contact Us */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-ayGold text-[10px] sm:text-xs md:text-sm font-bold">Contact Us</h3>
            <div className="space-y-2.5 sm:space-y-3 text-[10px] sm:text-xs md:text-sm text-blue-100">
              <p className="font-semibold flex items-center"><MapPinIcon className="w-4 h-4 mr-2" /> KN 15 Ave, Kigali, Rwanda</p>
              <p className="font-semibold flex items-center"><PhoneIcon className="w-4 h-4 mr-2" /> +250 788 842 405</p>
              <p className="font-semibold flex items-center"><EnvelopeIcon className="w-4 h-4 mr-2" /> info@ayrwandaunion.org</p>
              <p className="font-semibold flex items-center"><GlobeAltIcon className="w-4 h-4 mr-2" /> www.ayrwandaunion.org</p>
            </div>
          </div>

          {/* Development Team */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-ayGold text-[10px] sm:text-xs md:text-sm font-bold">Development Team</h3>
            <div className="space-y-1.5 sm:space-y-2 text-[10px] sm:text-xs md:text-sm text-blue-100">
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

        <hr className="border-blue-900 my-5 sm:my-6" />
        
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
          <span className="text-blue-900">|</span>
          <Link to="/privacy-policy" className="text-[10px] sm:text-xs text-blue-100 hover:text-ayGold transition-colors">
            Privacy Policy
          </Link>
          <span className="text-blue-900">|</span>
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
