import React, { useState, useEffect } from 'react'

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [imageErrors, setImageErrors] = useState(new Set())
  const [isTransitioning, setIsTransitioning] = useState(false)
  
  const slides = [
    {
      image: "/20221227_175624.webp",
      title: "Pathfinder Day 2025",
      subtitle: "Making a difference in our communities through service and love."
    },
    {
      image: "/20221227_175934.webp",
      title: "Youth Leadership Camp",
      subtitle: "Developing young leaders for tomorrow's church."
    },
    {
      image: "/20221230_123722.webp",
      title: "Youth Leaders Examination",
      subtitle: "Equipping young leaders with knowledge and skills for ministry."
    },
    {
      image: "/DSC_0649.webp",
      title: "Community Service Day",
      subtitle: "Serving our communities with love and compassion."
    }
  ]

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide()
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(interval)
  }, [currentSlide])

  const nextSlide = () => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
      setIsTransitioning(false)
    }, 1200) // 4x slower (0.25x speed) - was 300ms, now 1200ms
  }

  const prevSlide = () => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
      setIsTransitioning(false)
    }, 1200) // 4x slower (0.25x speed)
  }

  const goToSlide = (index) => {
    if (index !== currentSlide) {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentSlide(index)
        setIsTransitioning(false)
      }, 1200) // 4x slower (0.25x speed)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-xl overflow-hidden relative group">
      <div className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] overflow-hidden">
        {/* Image with enhanced slow fade transitions (0.25x speed = 4x duration) */}
        <div className="relative w-full h-full">
          {slides.map((slide, index) => (
            <img
              key={index}
              src={imageErrors.has(slide.image) ? '/Bible.webp' : slide.image}
              alt={slide.title}
              className={`absolute inset-0 w-full h-full object-cover gpu-accelerated ${
                index === currentSlide
                  ? 'opacity-100 scale-100'
                  : 'opacity-0 scale-105'
              }`}
              style={{
                transition: 'opacity 2.8s ease-in-out, transform 3s ease-in-out, filter 2s ease-in-out',
                transform: index === currentSlide ? 'scale(1)' : 'scale(1.05)',
                filter: index === currentSlide ? 'brightness(1)' : 'brightness(0.7)'
              }}
              onError={(e) => {
                const currentImage = slide.image;
                console.error('Image failed to load:', currentImage);
                setImageErrors(prev => new Set([...prev, currentImage]));
              }}
              loading="lazy"
            />
          ))}
        </div>
        
        {/* Gradient Overlay with animation */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20 transition-opacity duration-500"></div>
        
        {/* Animated Content with slow fade */}
        <div className="absolute bottom-0 left-0 p-6 sm:p-8 md:p-12 text-white w-full">
          <div 
            className={`transform ${
              isTransitioning ? 'opacity-0 translate-y-6' : 'opacity-100 translate-y-0'
            }`}
            style={{
              transition: 'opacity 1.5s ease-out, transform 1.8s ease-out'
            }}
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 text-yellow-400 drop-shadow-lg">
              {slides[currentSlide].title}
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl max-w-3xl leading-relaxed drop-shadow-md">
              {slides[currentSlide].subtitle}
            </p>
          </div>
        </div>

        {/* Enhanced Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/60 backdrop-blur-sm text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-black/80 hover:scale-110 transition-all duration-300 shadow-lg hover-lift z-10"
          aria-label="Previous slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/60 backdrop-blur-sm text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-black/80 hover:scale-110 transition-all duration-300 shadow-lg hover-lift z-10"
          aria-label="Next slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Enhanced Slide Indicators */}
        <div className="absolute bottom-6 right-6 flex space-x-2 bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                currentSlide === index 
                  ? 'w-8 h-3 bg-white shadow-lg' 
                  : 'w-3 h-3 bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
          <div 
            className="h-full bg-yellow-400 transition-all duration-5000 ease-linear"
            style={{
              width: isTransitioning ? '0%' : '100%',
              animation: isTransitioning ? 'none' : 'progress 5s linear'
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  )
}

export default Hero