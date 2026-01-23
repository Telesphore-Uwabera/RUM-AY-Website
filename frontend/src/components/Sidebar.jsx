import React, { useState, useEffect } from 'react'
import ayLogo from '../assets/AY-Logo.webp'

const Sidebar = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <aside 
      className={`fixed top-0 right-0 w-8 sm:w-10 md:w-12 lg:w-16 xl:w-20 bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900 text-white shadow-2xl h-screen z-[55] ${
        scrolled ? 'shadow-blue-500/20' : 'shadow-blue-500/30'
      }`}
      style={{
        background: scrolled
          ? 'linear-gradient(180deg, rgba(30, 58, 138, 0.95) 0%, rgba(29, 78, 216, 0.95) 50%, rgba(30, 58, 138, 0.95) 100%)'
          : 'linear-gradient(180deg, rgba(30, 58, 138, 1) 0%, rgba(29, 78, 216, 1) 50%, rgba(30, 58, 138, 1) 100%)',
        backdropFilter: 'blur(10px)'
      }}
    >
      {/* Logo Section - no animations, no background, fits width */}
      <div className="w-full pt-4 sm:pt-6 md:pt-8 lg:pt-10 xl:pt-12 px-0.5 sm:px-1">
          <img 
            src={ayLogo} 
            alt="Adventist Youth Logo" 
          className="w-full h-auto object-contain" 
          />
      </div>
    </aside>
  )
}

export default Sidebar
