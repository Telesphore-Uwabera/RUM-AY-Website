import React from 'react'
import { Link } from 'react-router-dom'
import { HomeIcon, ExclamationTriangleIcon } from '@heroicons/react/24/solid'
import SEO from '../components/SEO'

const NotFound = () => {
  return (
    <>
      <SEO
        title="404 - Page Not Found"
        description="The page you are looking for could not be found."
        url="/404"
      />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8 animate-bounce-in">
            <div className="relative inline-block">
              <ExclamationTriangleIcon className="w-32 h-32 text-blue-600 mx-auto animate-pulse" />
              <div className="absolute inset-0 bg-blue-600 rounded-full opacity-20 animate-ping"></div>
            </div>
          </div>
          
          <h1 className="text-6xl sm:text-7xl md:text-8xl font-black text-blue-900 mb-4 animate-fade-in">
            404
          </h1>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4 animate-fade-in-delay">
            Page Not Found
          </h2>
          
          <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-md mx-auto leading-relaxed animate-fade-in-delay">
            Oops! The page you're looking for doesn't exist. It might have been moved, deleted, or the URL might be incorrect.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-delay">
            <Link
              to="/"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-full hover:from-blue-700 hover:to-indigo-700 transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl hover-lift"
            >
              <HomeIcon className="w-5 h-5 mr-2" />
              Go Back Home
            </Link>
            
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-full hover:bg-blue-600 hover:text-white transform hover:scale-110 transition-all duration-300"
            >
              Go Back
            </button>
          </div>
          
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-md mx-auto animate-fade-in-delay">
            <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium transition-colors">Home</Link>
            <Link to="/events" className="text-blue-600 hover:text-blue-800 font-medium transition-colors">Events</Link>
            <Link to="/news" className="text-blue-600 hover:text-blue-800 font-medium transition-colors">News</Link>
            <Link to="/contact" className="text-blue-600 hover:text-blue-800 font-medium transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default NotFound
