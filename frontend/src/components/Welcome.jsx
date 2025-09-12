import React from 'react'
import { Link } from 'react-router-dom' 

const Welcome = () => {
  return (
    <div className="text-center">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-900 mb-4 sm:mb-6">Welcome to Adventist Youth Rwanda!</h2>
      <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-6 sm:mb-8 leading-relaxed px-4">
        We are young Adventists passionate about Jesus Christ, committed to service, and excited about making a difference. 
        Join our community of faith, friendship, and fun!
      </p>
      <Link to="/about"> 
        <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full font-semibold text-base sm:text-lg hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
          Join Our Mission
        </button>
      </Link>
    </div>
  )
}

export default Welcome