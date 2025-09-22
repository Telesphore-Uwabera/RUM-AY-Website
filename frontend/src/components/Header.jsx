import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import youthLogo from '../assets/Youth-logos.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isClubsDropdownOpen, setIsClubsDropdownOpen] = useState(false)
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  const clubs = [
    {
      name: "Adventurers",
      path: "/clubs/adventurers",
      color: "text-blue-600"
    },
    {
      name: "Pathfinders", 
      path: "/clubs/pathfinders",
      color: "text-green-600"
    },
    {
      name: "Ambassadors",
      path: "/clubs/ambassadors", 
      color: "text-red-600"
    },
    {
      name: "Master Guide",
      path: "/clubs/master-guide",
      color: "text-green-600"
    },
    {
      name: "PCM",
      path: "/pcm",
      color: "text-emerald-600"
    }
  ]

  return (
    <header className="bg-white sticky top-0 z-40 shadow-lg border-b-2 border-blue-900 pr-16 sm:pr-20 md:pr-24 lg:pr-32 xl:pr-80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center space-x-1 sm:space-x-2 md:space-x-3 group">
              <img
                src={youthLogo}
                alt="Adventist Youth Logo"
                className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-32 lg:h-32 xl:w-36 xl:h-36 object-contain shadow-lg transition-transform duration-300 group-hover:scale-105"
              />
              <div className="text-left">
                <span className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-blue-900 leading-tight">Adventist Youth</span>
                <br />
                <span className="text-xs sm:text-sm text-blue-900 leading-tight">Rwanda Union Mission</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-2 lg:space-x-3">
            <Link
              to="/"
              className={`nav-link px-4 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                isActive('/') 
                  ? 'bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg' 
                  : 'text-blue-900 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 hover:text-blue-900 hover:shadow-md'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`nav-link px-4 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                isActive('/about') 
                  ? 'bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg' 
                  : 'text-blue-900 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 hover:text-blue-900 hover:shadow-md'
              }`}
            >
              About
            </Link>
            <Link
              to="/events"
              className={`nav-link px-4 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                isActive('/events') 
                  ? 'bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg' 
                  : 'text-blue-900 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 hover:text-blue-900 hover:shadow-md'
              }`}
            >
              Events
            </Link>
            <Link
              to="/news"
              className={`nav-link px-4 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                isActive('/news') 
                  ? 'bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg' 
                  : 'text-blue-900 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 hover:text-blue-900 hover:shadow-md'
              }`}
            >
              News
            </Link>
            
            {/* Clubs Dropdown */}
            <div className="relative group">
              <button
                className={`nav-link px-4 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center space-x-2 ${
                  isActive('/clubs') || location.pathname.includes('/clubs/') || location.pathname.includes('/pcm')
                    ? 'bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg' 
                    : 'text-blue-900 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 hover:text-blue-900 hover:shadow-md'
                }`}
                onMouseEnter={() => setIsClubsDropdownOpen(true)}
                onMouseLeave={() => setIsClubsDropdownOpen(false)}
              >
                <span>Clubs</span>
                <svg className={`w-4 h-4 ml-1 transition-transform duration-300 ${isClubsDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {/* Clubs Dropdown Menu */}
              <div 
                className={`absolute top-full left-0 mt-2 w-72 bg-white rounded-xl shadow-2xl border border-gray-200 py-3 z-50 transition-all duration-300 transform ${
                  isClubsDropdownOpen ? 'opacity-100 visible translate-y-0 scale-100' : 'opacity-0 invisible -translate-y-2 scale-95'
                }`}
                onMouseEnter={() => setIsClubsDropdownOpen(true)}
                onMouseLeave={() => setIsClubsDropdownOpen(false)}
              >
                <div className="px-4 py-3 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-blue-100 rounded-t-xl">
                  <h3 className="text-sm font-bold text-blue-900">AY Clubs & PCM</h3>
                  <p className="text-xs text-blue-700">Choose your club or ministry</p>
                </div>
                {clubs.map((club, index) => (
                  <Link
                    key={index}
                    to={club.path}
                    className="block px-4 py-3 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 transition-all duration-200 transform hover:translate-x-1"
                    onClick={() => setIsClubsDropdownOpen(false)}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${club.color.replace('text-', 'bg-')} shadow-sm`}></div>
                      <span className="text-sm font-medium text-gray-900">{club.name}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/library"
              className={`nav-link px-4 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                isActive('/library') 
                  ? 'bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg' 
                  : 'text-blue-900 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 hover:text-blue-900 hover:shadow-md'
              }`}
            >
              Library
            </Link>
            <Link
              to="/contact"
              className={`nav-link px-4 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                isActive('/contact') 
                  ? 'bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg' 
                  : 'text-blue-900 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 hover:text-blue-900 hover:shadow-md'
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* Mobile menu button - Three toggle lines */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-blue-900 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 p-2 rounded-lg hover:bg-blue-50 transition-all duration-200"
              aria-label="Toggle mobile menu"
            >
              <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                <span className={`h-0.5 w-6 bg-current transform transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : 'translate-y-0'}`}></span>
                <span className={`h-0.5 w-6 bg-current transform transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                <span className={`h-0.5 w-6 bg-current transform transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : 'translate-y-0'}`}></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation with Scroll */}
        <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="px-2 pt-2 pb-3 space-y-1.5 sm:px-3 bg-gradient-to-b from-white to-blue-50 shadow-xl rounded-xl mt-2 border border-blue-200 max-h-96 overflow-y-auto">
            <Link
              to="/"
              className={`block px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                isActive('/') 
                  ? 'bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg' 
                  : 'text-blue-900 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 hover:text-blue-900 hover:shadow-md'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`block px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                isActive('/about') 
                  ? 'bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg' 
                  : 'text-blue-900 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 hover:text-blue-900 hover:shadow-md'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/events"
              className={`block px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                isActive('/events') 
                  ? 'bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg' 
                  : 'text-blue-900 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 hover:text-blue-900 hover:shadow-md'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Events
            </Link>
            <Link
              to="/news"
              className={`block px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                isActive('/news') 
                  ? 'bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg' 
                  : 'text-blue-900 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 hover:text-blue-900 hover:shadow-md'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              News
            </Link>
            
            {/* Mobile Clubs Section */}
            <div className="px-3 py-2 bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg border border-blue-300">
              <div className="text-xs font-bold text-blue-900 mb-2 flex items-center">
                Clubs & PCM
              </div>
              <div className="space-y-1">
                {clubs.map((club, index) => (
                  <Link
                    key={index}
                    to={club.path}
                    className="block px-3 py-1.5 text-xs text-gray-800 hover:bg-white hover:text-blue-900 rounded-lg transition-all duration-200 transform hover:translate-x-1 hover:shadow-md border border-transparent hover:border-blue-300"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <div className="flex items-center space-x-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${club.color.replace('text-', 'bg-')} shadow-sm`}></div>
                      <span className="font-medium">{club.name}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/library"
              className={`block px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                isActive('/library') 
                  ? 'bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg' 
                  : 'text-blue-900 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 hover:text-blue-900 hover:shadow-md'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Library
            </Link>
            <Link
              to="/contact"
              className={`block px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                isActive('/contact') 
                  ? 'bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg' 
                  : 'text-blue-900 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 hover:text-blue-900 hover:shadow-md'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
