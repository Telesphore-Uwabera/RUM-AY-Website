import React from 'react'

const Announcements = () => {
  const announcements = [
    {
      id: 1,
      title: "Youth Leadership Training",
      date: "January 20, 2025",
      content: "Join us for an intensive leadership development workshop designed specifically for young people.",
      priority: "high"
    },
    {
      id: 2,
      title: "Community Service Day",
      date: "January 25, 2025",
      content: "Let's serve our community together! We'll be visiting local schools and hospitals.",
      priority: "medium"
    },
    {
      id: 3,
      title: "Bible Study Group",
      date: "Every Wednesday",
      content: "Weekly Bible study sessions for young people. All are welcome to join!",
      priority: "low"
    }
  ]

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'from-red-500 to-pink-500'
      case 'medium':
        return 'from-yellow-500 to-orange-500'
      case 'low':
        return 'from-green-500 to-blue-500'
      default:
        return 'from-gray-500 to-gray-600'
    }
  }

  const getPriorityText = (priority) => {
    switch (priority) {
      case 'high':
        return 'High Priority'
      case 'medium':
        return 'Medium Priority'
      case 'low':
        return 'Low Priority'
      default:
        return 'Priority'
    }
  }

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-pink-800 mb-2 animate-pulse">Announcements</h2>
        <p className="text-pink-600 text-sm">Stay updated with latest news</p>
      </div>
      
      <div className="space-y-4">
        {announcements.map((announcement) => (
          <div 
            key={announcement.id}
            className="bg-white rounded-xl p-4 shadow-md border border-pink-200 transform hover:scale-105 transition-all duration-300 hover:shadow-lg"
          >
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-pink-800 text-sm leading-tight">
                {announcement.title}
              </h3>
              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full text-white bg-gradient-to-r ${getPriorityColor(announcement.priority)}`}>
                {getPriorityText(announcement.priority)}
              </span>
            </div>
            
            <p className="text-pink-700 text-xs mb-2 leading-relaxed text-justify">
              {announcement.content}
            </p>
            
            <div className="flex items-center justify-between">
              <span className="text-pink-500 text-xs font-medium">
                {announcement.date}
              </span>
              <button className="text-pink-600 hover:text-pink-800 text-xs font-medium transition-colors duration-300">
                Read More →
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="text-center mt-6">
        <button className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:from-pink-600 hover:to-rose-600 transform hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg">
          View All Announcements
        </button>
      </div>
    </div>
  )
}

export default Announcements