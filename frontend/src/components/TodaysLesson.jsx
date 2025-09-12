import React from 'react'

const TodaysLesson = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Today's Lesson</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Daily spiritual nourishment for young Adventists
          </p>
        </div>

        <div className="bg-blue-900 rounded-lg p-6 mb-6 text-white">
          <h3 className="text-2xl font-bold text-white mb-4">Walking in Faith</h3>
          <p className="text-blue-100 text-lg leading-relaxed mb-6">
            Today we explore how faith guides our daily decisions and strengthens our relationship with Christ. 
            Through prayer, study, and community, we grow deeper in our walk with God.
          </p>
          <button className="w-full bg-blue-900 text-white py-3 rounded-full font-semibold hover:bg-blue-800 transition-colors border border-white">
            Read Full Lesson
          </button>
        </div>
      </div>
    </section>
  )
}

export default TodaysLesson
