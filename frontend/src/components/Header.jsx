import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import youthLogo from '../assets/Youth-logos.webp';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isClubsDropdownOpen, setIsClubsDropdownOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const location = useLocation()
  const headerRef = useRef(null)
  const dropdownRef = useRef(null)

  const isActive = (path) => location.pathname === path

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Handle mouse position for interactive effects
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (headerRef.current) {
        const rect = headerRef.current.getBoundingClientRect()
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        })
      }
    }
    if (headerRef.current) {
      headerRef.current.addEventListener('mousemove', handleMouseMove)
    }
    return () => {
      if (headerRef.current) {
        headerRef.current.removeEventListener('mousemove', handleMouseMove)
      }
    }
  }, [])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsClubsDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const clubs = [
    {
      name: "Adventurers",
      path: "/clubs/adventurers",
      color: "text-blue-900",
      gradient: "from-blue-900 to-blue-900"
    },
    {
      name: "Pathfinders", 
      path: "/clubs/pathfinders",
      color: "text-green-600",
      gradient: "from-green-500 to-green-600"
    },
    {
      name: "Ambassadors",
      path: "/clubs/ambassadors", 
      color: "text-red-600",
      gradient: "from-red-500 to-red-600"
    },
    {
      name: "Master Guide",
      path: "/clubs/master-guide",
      color: "text-purple-600",
      gradient: "from-purple-500 to-purple-600"
    },
    {
      name: "PCM",
      path: "/pcm",
      color: "text-emerald-600",
      gradient: "from-emerald-500 to-emerald-600"
    }
  ]

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" }
  ]

  return (
    <header 
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-xl shadow-2xl border-b border-blue-900/20 py-2' 
          : 'bg-white/80 backdrop-blur-md shadow-lg border-b border-blue-900/10 py-3'
      }`}
      style={{
        background: scrolled 
          ? 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(249,250,251,0.95) 100%)' 
          : 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(239,246,255,0.9) 100%)'
      }}
    >
      {/* Animated background gradient overlay */}
      <div 
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.15), transparent 40%)`,
          transition: 'background 0.3s ease-out'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center">
          {/* Logo with enhanced animations */}
          <div className="flex-shrink-0">
            <Link 
              to="/" 
              className="flex items-center space-x-2 sm:space-x-3 group relative"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-blue-900 rounded-full opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 animate-pulse"></div>
              <img
                src={youthLogo}
                alt="Adventist Youth Logo"
                  className={`relative w-14 h-14 sm:w-18 sm:h-18 md:w-20 md:h-20 lg:w-24 lg:h-24 object-contain transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 ${
                    scrolled ? 'scale-95' : 'scale-100'
                  }`}
              />
              </div>
              <div className="text-left">
                <div className="relative">
                  <span className={`text-sm sm:text-base md:text-lg lg:text-xl font-black bg-gradient-to-r from-blue-900 via-blue-900 to-blue-900 bg-clip-text text-transparent leading-tight transition-all duration-300 group-hover:scale-105 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:via-blue-600 group-hover:to-blue-600 inline-block ${
                    scrolled ? 'text-sm' : ''
                  }`}
                  style={{
                    backgroundSize: '200% auto',
                    animation: 'gradient 3s ease infinite'
                  }}>
                    Adventist Youth
                  </span>
                  <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-blue-600 group-hover:w-full transition-all duration-500"></div>
                </div>
                <span className={`text-xs sm:text-sm text-blue-900/80 font-semibold leading-tight transition-all duration-300 group-hover:text-blue-600 ${
                  scrolled ? 'text-xs' : ''
                }`}>
                  Rwanda Union Mission
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation with stagger animations */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item, index) => (
            <Link
                key={item.path}
                to={item.path}
                className="relative group"
                style={{
                  animation: `fadeInDown 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                <div className={`relative px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 transform ${
                  isActive(item.path)
                    ? 'text-white scale-105' 
                    : 'text-blue-900 hover:text-blue-900 scale-100'
                }`}>
                  {/* Active state background */}
                  {isActive(item.path) && (
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-900 to-blue-900 rounded-xl shadow-lg shadow-blue-900/50 animate-pulse-slow"></div>
                  )}
                  
                  {/* Hover effect background */}
                  <div className={`absolute inset-0 bg-gradient-to-r from-blue-100 to-blue-200 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                    isActive(item.path) ? 'hidden' : ''
                  }`}></div>
                  
                  {/* Content */}
                  <span className="relative">
                    <span>{item.name}</span>
                  </span>
                  
                  {/* Animated underline */}
                  <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-gradient-to-r from-blue-900 to-blue-900 rounded-full transition-all duration-500 ${
                    isActive(item.path) ? 'w-3/4' : 'w-0 group-hover:w-3/4'
                  }`}></div>
                  
                  {/* Ripple effect on click */}
                  <div className="absolute inset-0 rounded-xl opacity-0 group-active:opacity-30 group-active:bg-blue-800 transition-opacity duration-200"></div>
                </div>
            </Link>
            ))}
            
            {/* Clubs Dropdown with enhanced animations */}
            <div 
              ref={dropdownRef}
              className="relative group"
              style={{
                animation: `fadeInDown 0.6s ease-out ${navItems.length * 0.1}s both`
              }}
            >
              <button
                className={`relative px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 transform flex items-center space-x-2 ${
                  isActive('/clubs') || location.pathname.includes('/clubs/') || location.pathname.includes('/pcm')
                    ? 'text-white scale-105' 
                    : 'text-blue-900 hover:text-blue-900 scale-100'
                }`}
                onMouseEnter={() => setIsClubsDropdownOpen(true)}
                onClick={() => setIsClubsDropdownOpen(!isClubsDropdownOpen)}
              >
                {/* Active state background */}
                {(isActive('/clubs') || location.pathname.includes('/clubs/') || location.pathname.includes('/pcm')) && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-900 to-blue-900 rounded-xl shadow-lg shadow-blue-900/50"></div>
                )}
                
                {/* Hover effect background */}
                <div className={`absolute inset-0 bg-gradient-to-r from-blue-100 to-blue-200 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  (isActive('/clubs') || location.pathname.includes('/clubs/') || location.pathname.includes('/pcm')) ? 'hidden' : ''
                }`}></div>
                
                <span className="relative">
                <span>Clubs</span>
                </span>
                
                <svg 
                  className={`relative w-4 h-4 transition-all duration-500 ${
                    isClubsDropdownOpen ? 'rotate-180' : ''
                  }`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {/* Enhanced Dropdown Menu */}
              <div 
                className={`absolute top-full left-0 mt-3 w-80 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-blue-900/20 overflow-hidden z-50 transition-all duration-500 ${
                  isClubsDropdownOpen 
                    ? 'opacity-100 visible translate-y-0 scale-100' 
                    : 'opacity-0 invisible -translate-y-4 scale-95 pointer-events-none'
                }`}
                onMouseEnter={() => setIsClubsDropdownOpen(true)}
                onMouseLeave={() => setIsClubsDropdownOpen(false)}
              >
                {/* Gradient header */}
                <div className="px-6 py-4 bg-gradient-to-r from-blue-900 via-blue-900 to-blue-900 text-white relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"></div>
                  <h3 className="text-base font-bold relative z-10">AY Clubs & PCM</h3>
                  <p className="text-xs text-blue-100 relative z-10 mt-0.5">Choose your club or ministry</p>
                </div>
                
                {/* Clubs list with stagger animation */}
                <div className="py-2">
                {clubs.map((club, index) => (
                  <Link
                    key={index}
                    to={club.path}
                      className="block px-6 py-3.5 group relative overflow-hidden transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-100 hover:to-blue-200"
                    onClick={() => setIsClubsDropdownOpen(false)}
                      style={{
                        animation: isClubsDropdownOpen ? `slideInLeft 0.4s ease-out ${index * 0.1 + 0.2}s both` : 'none'
                      }}
                    >
                      {/* Hover gradient effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-50/50 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                      
                      <div className="relative flex items-center space-x-3">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-br ${club.gradient} shadow-md transform group-hover:scale-125 transition-all duration-300`}></div>
                        <div className="flex-1">
                          <span className="text-sm font-semibold text-gray-900 group-hover:text-blue-900 transition-colors duration-300">
                            {club.name}
                          </span>
                          <div className={`h-0.5 w-0 bg-gradient-to-r ${club.gradient} group-hover:w-full transition-all duration-500 mt-1`}></div>
                        </div>
                        <svg className="w-5 h-5 text-gray-400 transform -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </div>
                  </Link>
                ))}
                </div>
              </div>
            </div>

            {/* Events Link */}
            <Link
              to="/events"
              className="relative group"
              style={{
                animation: `fadeInDown 0.6s ease-out ${(navItems.length + 1) * 0.1}s both`
              }}
            >
              <div className={`relative px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 transform ${
                isActive('/events')
                  ? 'text-white scale-105' 
                  : 'text-blue-900 hover:text-blue-900 scale-100'
              }`}>
                {/* Active state background */}
                {isActive('/events') && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-900 to-blue-900 rounded-xl shadow-lg shadow-blue-900/50 animate-pulse-slow"></div>
                )}
                
                {/* Hover effect background */}
                <div className={`absolute inset-0 bg-gradient-to-r from-blue-100 to-blue-200 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  isActive('/events') ? 'hidden' : ''
                }`}></div>
                
                {/* Content */}
                <span className="relative">
                  <span>Events</span>
                </span>
                
                {/* Animated underline */}
                <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-gradient-to-r from-blue-800 to-blue-900 rounded-full transition-all duration-500 ${
                  isActive('/events') ? 'w-3/4' : 'w-0 group-hover:w-3/4'
                }`}></div>
                
                {/* Ripple effect on click */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-active:opacity-30 group-active:bg-blue-800 transition-opacity duration-200"></div>
              </div>
            </Link>

            {/* Library Link */}
            <Link
              to="/library"
              className="relative group"
              style={{
                animation: `fadeInDown 0.6s ease-out ${(navItems.length + 2) * 0.1}s both`
              }}
            >
              <div className={`relative px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 transform ${
                isActive('/library')
                  ? 'text-white scale-105' 
                  : 'text-blue-900 hover:text-blue-900 scale-100'
              }`}>
                {/* Active state background */}
                {isActive('/library') && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-900 to-blue-900 rounded-xl shadow-lg shadow-blue-900/50 animate-pulse-slow"></div>
                )}
                
                {/* Hover effect background */}
                <div className={`absolute inset-0 bg-gradient-to-r from-blue-100 to-blue-200 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  isActive('/library') ? 'hidden' : ''
                }`}></div>
                
                {/* Content */}
                <span className="relative">
                  <span>Library</span>
                </span>
                
                {/* Animated underline */}
                <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-gradient-to-r from-blue-800 to-blue-900 rounded-full transition-all duration-500 ${
                  isActive('/library') ? 'w-3/4' : 'w-0 group-hover:w-3/4'
                }`}></div>
                
                {/* Ripple effect on click */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-active:opacity-30 group-active:bg-blue-800 transition-opacity duration-200"></div>
              </div>
            </Link>

            {/* News Link */}
            <Link
              to="/news"
              className="relative group"
              style={{
                animation: `fadeInDown 0.6s ease-out ${(navItems.length + 3) * 0.1}s both`
              }}
            >
              <div className={`relative px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 transform ${
                isActive('/news')
                  ? 'text-white scale-105' 
                  : 'text-blue-900 hover:text-blue-900 scale-100'
              }`}>
                {/* Active state background */}
                {isActive('/news') && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-900 to-blue-900 rounded-xl shadow-lg shadow-blue-900/50 animate-pulse-slow"></div>
                )}
                
                {/* Hover effect background */}
                <div className={`absolute inset-0 bg-gradient-to-r from-blue-100 to-blue-200 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  isActive('/news') ? 'hidden' : ''
                }`}></div>
                
                {/* Content */}
                <span className="relative">
                  <span>News</span>
                </span>
                
                {/* Animated underline */}
                <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-gradient-to-r from-blue-800 to-blue-900 rounded-full transition-all duration-500 ${
                  isActive('/news') ? 'w-3/4' : 'w-0 group-hover:w-3/4'
                }`}></div>
                
                {/* Ripple effect on click */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-active:opacity-30 group-active:bg-blue-800 transition-opacity duration-200"></div>
              </div>
            </Link>

            {/* Contact Us Link */}
            <Link
              to="/contact"
              className="relative group"
              style={{
                animation: `fadeInDown 0.6s ease-out ${(navItems.length + 4) * 0.1}s both`
              }}
            >
              <div className={`relative px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 transform ${
                isActive('/contact')
                  ? 'text-white scale-105' 
                  : 'text-blue-900 hover:text-blue-900 scale-100'
              }`}>
                {/* Active state background */}
                {isActive('/contact') && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-900 to-blue-900 rounded-xl shadow-lg shadow-blue-900/50 animate-pulse-slow"></div>
                )}
                
                {/* Hover effect background */}
                <div className={`absolute inset-0 bg-gradient-to-r from-blue-100 to-blue-200 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  isActive('/contact') ? 'hidden' : ''
                }`}></div>
                
                {/* Content */}
                <span className="relative">
                  <span>Contact Us</span>
                </span>
                
                {/* Animated underline */}
                <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-gradient-to-r from-blue-800 to-blue-900 rounded-full transition-all duration-500 ${
                  isActive('/contact') ? 'w-3/4' : 'w-0 group-hover:w-3/4'
                }`}></div>
                
                {/* Ripple effect on click */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-active:opacity-30 group-active:bg-blue-800 transition-opacity duration-200"></div>
              </div>
            </Link>
          </nav>

          {/* Mobile menu button with enhanced animation and MENU text */}
          <div className="lg:hidden mr-16 sm:mr-20 md:mr-24">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="relative flex items-center space-x-2 px-3 py-2 rounded-xl text-blue-900 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:ring-offset-2 transition-all duration-300 transform hover:scale-105 active:scale-95 border border-blue-200"
              aria-label="Toggle mobile menu"
            >
              <div className="w-5 h-5 flex flex-col justify-center space-y-1 relative">
                <span className={`h-0.5 w-full bg-gradient-to-r from-blue-900 to-blue-800 rounded-full transform transition-all duration-500 origin-center ${
                  isMenuOpen ? 'rotate-45 translate-y-1.5' : 'translate-y-0'
                }`}></span>
                <span className={`h-0.5 w-full bg-gradient-to-r from-blue-900 to-blue-800 rounded-full transform transition-all duration-300 ${
                  isMenuOpen ? 'opacity-0 scale-0' : 'opacity-100 scale-100'
                }`}></span>
                <span className={`h-0.5 w-full bg-gradient-to-r from-blue-900 to-blue-800 rounded-full transform transition-all duration-500 origin-center ${
                  isMenuOpen ? '-rotate-45 -translate-y-1.5' : 'translate-y-0'
                }`}></span>
              </div>
              <span className="text-xs sm:text-sm font-bold text-blue-800 uppercase tracking-wider">Menu</span>
            </button>
          </div>
        </div>

        {/* Enhanced Mobile Navigation */}
        <div className={`lg:hidden transition-all duration-500 ease-in-out overflow-hidden ${
          isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="px-3 pt-4 pb-6 space-y-2 bg-white/95 backdrop-blur-xl shadow-2xl rounded-2xl mt-3 border border-blue-200/50 max-h-[85vh] overflow-y-auto custom-scrollbar w-3/4 lg:w-full">
            {navItems.map((item, index) => (
            <Link
                key={item.path}
                to={item.path}
                className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 transform ${
                  isActive(item.path) 
                    ? 'bg-gradient-to-r from-blue-900 to-blue-900 text-white shadow-lg scale-105' 
                    : 'text-blue-900 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 hover:text-blue-900 hover:scale-102 hover:shadow-md'
              }`}
              onClick={() => setIsMenuOpen(false)}
                style={{
                  animation: isMenuOpen ? `slideInRight 0.4s ease-out ${index * 0.1}s both` : 'none'
                }}
            >
                <span>{item.name}</span>
            </Link>
            ))}
            
            {/* Mobile Clubs Section */}
            <div className="px-4 py-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border border-blue-200 mt-2">
              <div className="text-xs font-bold text-blue-900 mb-3">
                Clubs & PCM
              </div>
              <div className="space-y-2">
                {clubs.map((club, index) => (
                  <Link
                    key={index}
                    to={club.path}
                    className="block px-4 py-2.5 text-sm text-gray-800 hover:bg-white hover:text-blue-900 rounded-lg transition-all duration-300 transform hover:translate-x-2 hover:shadow-md border border-transparent hover:border-blue-800"
                    onClick={() => setIsMenuOpen(false)}
                    style={{
                      animation: isMenuOpen ? `slideInLeft 0.4s ease-out ${(navItems.length * 0.1) + (index * 0.1) + 0.2}s both` : 'none'
                    }}
                  >
                    <div className="flex items-center space-x-2">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${club.gradient} shadow-sm`}></div>
                      <span className="font-semibold">{club.name}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Mobile Events Link */}
            <Link
              to="/events"
              className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 transform ${
                isActive('/events') 
                  ? 'bg-gradient-to-r from-blue-900 to-blue-900 text-white shadow-lg scale-105' 
                  : 'text-blue-900 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 hover:text-blue-900 hover:scale-102 hover:shadow-md'
              }`}
              onClick={() => setIsMenuOpen(false)}
              style={{
                animation: isMenuOpen ? `slideInRight 0.4s ease-out ${(navItems.length * 0.1) + (clubs.length * 0.1) + 0.3}s both` : 'none'
              }}
            >
              <span>Events</span>
            </Link>

            {/* Mobile Library Link */}
            <Link
              to="/library"
              className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 transform ${
                isActive('/library') 
                  ? 'bg-gradient-to-r from-blue-900 to-blue-900 text-white shadow-lg scale-105' 
                  : 'text-blue-900 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 hover:text-blue-900 hover:scale-102 hover:shadow-md'
              }`}
              onClick={() => setIsMenuOpen(false)}
              style={{
                animation: isMenuOpen ? `slideInRight 0.4s ease-out ${(navItems.length * 0.1) + (clubs.length * 0.1) + 0.4}s both` : 'none'
              }}
            >
              <span>Library</span>
            </Link>

            {/* Mobile News Link */}
            <Link
              to="/news"
              className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 transform ${
                isActive('/news') 
                  ? 'bg-gradient-to-r from-blue-900 to-blue-900 text-white shadow-lg scale-105' 
                  : 'text-blue-900 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 hover:text-blue-900 hover:scale-102 hover:shadow-md'
              }`}
              onClick={() => setIsMenuOpen(false)}
              style={{
                animation: isMenuOpen ? `slideInRight 0.4s ease-out ${(navItems.length * 0.1) + (clubs.length * 0.1) + 0.5}s both` : 'none'
              }}
            >
              <span>News</span>
            </Link>

            {/* Mobile Contact Us Link */}
            <Link
              to="/contact"
              className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 transform ${
                isActive('/contact') 
                  ? 'bg-gradient-to-r from-blue-900 to-blue-900 text-white shadow-lg scale-105' 
                  : 'text-blue-900 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 hover:text-blue-900 hover:scale-102 hover:shadow-md'
              }`}
              onClick={() => setIsMenuOpen(false)}
              style={{
                animation: isMenuOpen ? `slideInRight 0.4s ease-out ${(navItems.length * 0.1) + (clubs.length * 0.1) + 0.6}s both` : 'none'
              }}
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Add CSS animations */}
      <style>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes gradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        
        @keyframes pulse-slow {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
        
        .animate-shimmer {
          animation: shimmer 3s linear infinite;
        }
        
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 10px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #2563eb);
          border-radius: 10px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #2563eb, #1d4ed8);
        }
      `}</style>
    </header>
  )
}

export default Header
