import React, { useState, useEffect } from 'react'

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [imageErrors, setImageErrors] = useState(new Set())
  
  const slides = [
    {
      image: "/20221227_175624.jpg",
      title: "Pathfinder Day 2025",
      subtitle: "Making a difference in our communities through service and love."
    },
    {
      image: "/20221227_175934.jpg",
      title: "Youth Leadership Camp",
      subtitle: "Developing young leaders for tomorrow's church."
    },
    {
      image: "/20221230_123722.jpg",
      title: "Youth Leaders Examination",
      subtitle: "Equipping young leaders with knowledge and skills for ministry."
    },
    {
      image: "/DSC_0649.JPG",
      title: "Community Service Day",
      subtitle: "Serving our communities with love and compassion."
    }
  ]

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(interval)
  }, []) // Empty dependency array since slides is a constant

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="relative h-64 sm:h-80 md:h-96 lg:h-[450px] overflow-hidden">
        <img
          src={imageErrors.has(slides[currentSlide].image) ? '/Bible.webp' : slides[currentSlide].image}
          alt={slides[currentSlide].title}
          className="w-full h-full object-cover transition-all duration-500"
          onError={(e) => {
            const currentImage = slides[currentSlide].image;
            console.error('Image failed to load:', currentImage);
            setImageErrors(prev => new Set([...prev, currentImage]));
          }}
          onLoad={() => {
            console.log('Image loaded successfully:', slides[currentSlide].image);
          }}
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        {/* Content */}
        <div className="absolute bottom-0 left-0 p-4 sm:p-6 text-white">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2 text-yellow-400">
            {slides[currentSlide].title}
          </h1>
          <p className="text-sm sm:text-base md:text-lg">
            {slides[currentSlide].subtitle}
          </p>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-opacity-70 transition-all"
        >
          ‹
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-opacity-70 transition-all"
        >
          ›
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 right-4 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentSlide === index ? 'bg-white' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Hero