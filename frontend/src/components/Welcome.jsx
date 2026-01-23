import React from 'react'
import { Link } from 'react-router-dom' 

const Welcome = () => {
  return (
    <div className="text-center">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-900 mb-4 sm:mb-6 animate-fade-in">
        Welcome to Adventist Youth Rwanda!
      </h2>
      <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-6 sm:mb-8 leading-relaxed px-4 animate-fade-in-delay">
        We are young Adventists passionate about Jesus Christ, committed to service, and excited about making a difference. 
        Join our community of faith, friendship, and fun!
      </p>
      <Link to="/about"> 
        <button className="bg-gradient-to-r from-blue-900 to-indigo-600 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full font-semibold text-base sm:text-lg hover:from-blue-900 hover:to-indigo-700 transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-2xl hover-lift animate-bounce-in relative overflow-hidden group">
          <span className="relative z-10">Join Our Mission</span>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-indigo-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>
      </Link>
    </div>
  )
}

export default Welcome