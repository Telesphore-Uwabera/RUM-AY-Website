import React from 'react'

const LeaderMessage = () => {
  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center transform hover:scale-105 transition-all duration-500">
          <div className="w-40 h-40 mx-auto mb-6">
            <img 
              src="/src/assets/Pr.jpeg" 
              alt="Pastor Rukundo Isaie" 
              className="w-full h-full object-cover rounded-full shadow-lg border-4 border-purple-200"
            />
          </div>
          <h2 className="text-3xl font-bold text-purple-800 mb-4">Message from Our Leader</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto rounded-full"></div>
          
          <div className="text-center mt-8">
            <blockquote className="text-lg text-purple-700 italic mb-6 leading-relaxed text-center max-w-4xl mx-auto">
              "Dear young people, you are the future of our church and the hope of our world. 
              Your energy, creativity, and passion for Christ inspire us all. 
              Remember that you are called to be light in the darkness and salt of the earth. 
              Let your faith shine brightly in everything you do."
            </blockquote>
            
            <div className="text-center">
              <p className="text-purple-800 font-semibold text-lg">Pastor Rukundo Isaie</p>
              <p className="text-purple-600 text-sm">Youth Ministry Director</p>
              <p className="text-purple-500 text-sm">Rwanda Union Mission</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LeaderMessage
