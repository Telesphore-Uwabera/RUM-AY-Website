import React from 'react'

const VerseOfTheDay = () => {
  return (
    <div className="bg-blue-900 rounded-3xl p-6 text-white">
      <h3 className="text-2xl font-bold text-white mb-4">Verse of the Day</h3>
      <blockquote className="text-lg leading-relaxed text-blue-100 mb-4">
        "For I know the plans I have for you," declares the Lord, "plans to prosper 
        you and not to harm you, to give you hope and a future."
      </blockquote>
      <cite className="text-xl font-semibold text-white">Jeremiah 29:11</cite>
    </div>
  )
}

export default VerseOfTheDay
