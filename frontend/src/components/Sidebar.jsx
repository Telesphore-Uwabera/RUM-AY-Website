import React from 'react'
import ayLogo from '../assets/AY-Logo.png'

const Sidebar = () => {
  return (
    <aside className="fixed top-0 right-0 w-8 sm:w-10 md:w-12 lg:w-16 xl:w-40 bg-blue-900 text-white shadow-xl h-screen z-50">
      {/* Logo Section - Only logo, no text */}
      <div className="text-center pt-1 sm:pt-2 md:pt-3 lg:pt-4">
        <div className="w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 xl:w-24 xl:h-24 mx-auto flex items-center justify-center bg-transparent">
          <img 
            src={ayLogo} 
            alt="Adventist Youth Logo" 
            className="w-full h-full object-contain shadow-lg" 
          />
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
