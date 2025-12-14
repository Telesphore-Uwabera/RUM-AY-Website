import React, { useState, useEffect } from 'react'
import ayLogo from '../assets/AY-Logo.png'

const Sidebar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <aside 
      className={`fixed top-0 right-0 w-8 sm:w-10 md:w-12 lg:w-16 xl:w-20 bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900 text-white shadow-2xl h-screen z-40 transition-all duration-500 ${
        scrolled ? 'shadow-blue-500/20' : 'shadow-blue-500/30'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: scrolled
          ? 'linear-gradient(180deg, rgba(30, 58, 138, 0.95) 0%, rgba(29, 78, 216, 0.95) 50%, rgba(30, 58, 138, 0.95) 100%)'
          : 'linear-gradient(180deg, rgba(30, 58, 138, 1) 0%, rgba(29, 78, 216, 1) 50%, rgba(30, 58, 138, 1) 100%)',
        backdropFilter: 'blur(10px)'
      }}
    >
      {/* Animated gradient overlay on hover */}
      <div 
        className={`absolute inset-0 bg-gradient-to-br from-blue-400/20 via-transparent to-blue-600/20 transition-opacity duration-500 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Decorative top accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent"></div>

      {/* Logo Section with enhanced animations */}
      <div className="relative text-center pt-4 sm:pt-6 md:pt-8 lg:pt-10 xl:pt-12">
        {/* Glow effect */}
        <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 xl:w-32 xl:h-32 bg-blue-400/20 rounded-full blur-2xl animate-pulse"></div>
        </div>

        <div className={`relative w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 xl:w-24 xl:h-24 mx-auto flex items-center justify-center transition-all duration-500 ${
          isHovered ? 'scale-110 rotate-6' : 'scale-100 rotate-0'
        }`}>
          {/* Rotating ring effect */}
          <div className={`absolute inset-0 border-2 border-blue-400/30 rounded-full transition-all duration-700 ${
            isHovered ? 'rotate-180 scale-110' : 'rotate-0 scale-100'
          }`}></div>
          
          <img 
            src={ayLogo} 
            alt="Adventist Youth Logo" 
            className="w-full h-full object-contain drop-shadow-2xl filter brightness-110" 
          />
        </div>

        {/* Bottom accent line */}
        <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent transition-all duration-500 ${
          isHovered ? 'w-16 opacity-100' : 'w-8 opacity-50'
        }`} style={{ bottom: '-20px' }}></div>
      </div>

      {/* Animated decorative elements */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 space-y-3 opacity-30">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-1 h-8 bg-gradient-to-b from-blue-400 to-transparent rounded-full mx-auto"
            style={{
              animation: `pulse 2s ease-in-out ${i * 0.3}s infinite`
            }}
          ></div>
        ))}
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-blue-900 to-transparent pointer-events-none"></div>
    </aside>
  )
}

export default Sidebar
