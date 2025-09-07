import React from 'react'
import { Link } from 'react-router-dom' 

const Welcome = () => {
  return (
    <div className="text-center">
      <h2 className="text-4xl font-bold text-blue-900 mb-6">Welcome to Adventist Youth Rwanda!</h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
        We are young Adventists passionate about Jesus Christ, committed to service, and excited about making a difference. 
        Join our community of faith, friendship, and fun!
      </p>
      <Link to="/about"> 
        <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-full font-semibold text-lg hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
          Join Our Mission
        </button>
      </Link>
    </div>
  )
}

export default Welcome