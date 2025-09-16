import React, { useState } from 'react'

const LeaderMessage = () => {
  const [imageError, setImageError] = useState(false)
  
  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center transform hover:scale-105 transition-all duration-500">
          <div className="w-32 h-32 sm:w-40 sm:h-40 mx-auto mb-4 sm:mb-6">
            {!imageError ? (
              <img 
                src="/Pr.jpeg" 
                alt="Pastor Rukundo Isaie" 
                className="w-full h-full object-cover rounded-full shadow-lg border-4 border-purple-200"
                onError={() => {
                  console.error('Failed to load Pr.jpeg in LeaderMessage');
                  setImageError(true);
                }}
                onLoad={() => console.log('Successfully loaded Pr.jpeg in LeaderMessage')}
              />
            ) : (
              <div className="w-full h-full bg-purple-200 rounded-full shadow-lg border-4 border-purple-200 flex items-center justify-center">
                <span className="text-purple-600 font-semibold text-sm">Pastor Rukundo Isaie</span>
              </div>
            )}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-purple-800 mb-3 sm:mb-4">Message from Our Leader</h2>
          <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto rounded-full"></div>
          
          <div className="text-center mt-6 sm:mt-8">
            <blockquote className="text-base sm:text-lg text-purple-700 italic mb-4 sm:mb-6 leading-relaxed text-center max-w-4xl mx-auto px-4">
              "Dear young people, you are the future of our church and the hope of our world. 
              Your energy, creativity, and passion for Christ inspire us all. 
              Remember that you are called to be light in the darkness and salt of the earth. 
              Let your faith shine brightly in everything you do."
            </blockquote>
            
            <div className="text-center">
              <p className="text-purple-800 font-semibold text-base sm:text-lg">Pastor Rukundo Isaie</p>
              <p className="text-purple-600 text-xs sm:text-sm">Youth Ministry Director</p>
              <p className="text-purple-500 text-xs sm:text-sm">Rwanda Union Mission</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LeaderMessage
