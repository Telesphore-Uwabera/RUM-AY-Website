import React from 'react'

const BookCategories = () => {
  const categories = [
    "Bible Study",
    "Devotionals",
    "Leadership",
    "Youth Ministry",
    "Adventist Heritage",
    "Christian Living",
    "Family & Relationships",
    "Health & Wellness",
    "Mission & Service",
    "Worship & Music"
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-blue-900 mb-6">Browse Categories</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our library by category to find the perfect resources for your spiritual journey
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((category, index) => (
            <div key={index} className="text-center">
              <span className="bg-blue-900 text-white px-3 py-1 rounded-full text-sm font-semibold">
                {category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BookCategories
