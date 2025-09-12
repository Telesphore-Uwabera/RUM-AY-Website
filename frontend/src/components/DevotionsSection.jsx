import React from 'react'

const DevotionsSection = () => {
  const devotions = [
    {
      id: 1,
      title: "Morning Prayer",
      time: "6:00 AM",
      description: "Start your day with prayer and reflection on God's word.",
      icon: "🙏"
    },
    {
      id: 2,
      title: "Bible Study",
      time: "7:00 PM",
      description: "Evening Bible study and discussion with fellow youth.",
      icon: "📖"
    },
    {
      id: 3,
      title: "Worship Time",
      time: "8:00 PM",
      description: "Praise and worship session with contemporary Christian music.",
      icon: "🎵"
    }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-blue-900 mb-2">Youth Devotions</h2>
          <div className="w-36 h-1 bg-blue-900 mx-auto"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mt-4">
            Daily spiritual practices to strengthen your faith and relationship with Christ
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {devotions.map((devotion) => (
            <div key={devotion.id} className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl mb-4">{devotion.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{devotion.title}</h3>
              <p className="text-blue-900 font-semibold mb-3">{devotion.time}</p>
              <p className="text-gray-600 leading-relaxed">{devotion.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a 
            href="/devotions" 
            className="text-blue-900 font-semibold text-lg hover:underline"
          >
            View All Devotions →
          </a>
        </div>
      </div>
    </section>
  )
}

export default DevotionsSection
