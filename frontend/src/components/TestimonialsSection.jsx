import React, { useState } from 'react'
import ScrollReveal from './ScrollReveal'
import { StarIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid'

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      name: 'Jean Paul Uwimana',
      role: 'Pathfinder Leader',
      image: '/Bible.webp',
      text: 'Adventist Youth has transformed my life. Through the programs and community, I\'ve grown spiritually and developed leadership skills that I use every day.',
      rating: 5
    },
    {
      name: 'Marie Claire Mukamana',
      role: 'Youth Member',
      image: '/Bible.webp',
      text: 'The daily devotions and events have been a source of inspiration and strength. I\'m grateful for this community that supports my faith journey.',
      rating: 5
    },
    {
      name: 'David Nkurunziza',
      role: 'Master Guide',
      image: '/Bible.webp',
      text: 'Being part of AY has given me opportunities to serve and make a real impact in my community. The leadership training is exceptional.',
      rating: 5
    },
    {
      name: 'Grace Ingabire',
      role: 'Ambassador Club Member',
      image: '/Bible.webp',
      text: 'The friendships I\'ve made here are lifelong. We support each other, grow together, and serve our communities with love and compassion.',
      rating: 5
    }
  ]

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToTestimonial = (index) => {
    setCurrentIndex(index)
  }

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-900 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal direction="up" delay={0}>
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              What Our Members Say
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real stories from our youth community
            </p>
          </div>
        </ScrollReveal>

        <div className="relative">
          {/* Testimonial Card */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl shadow-2xl p-8 sm:p-12 max-w-4xl mx-auto">
            <div className="flex flex-col items-center text-center">
              {/* Stars */}
              <div className="flex mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <StarIcon key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-xl sm:text-2xl text-gray-700 mb-8 leading-relaxed italic">
                "{testimonials[currentIndex].text}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-800 to-purple-400 p-1 mr-4">
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                    <span className="text-2xl font-bold text-blue-900">
                      {testimonials[currentIndex].name.charAt(0)}
                    </span>
                  </div>
                </div>
                <div className="text-left">
                  <div className="font-bold text-gray-900 text-lg">
                    {testimonials[currentIndex].name}
                  </div>
                  <div className="text-gray-600">
                    {testimonials[currentIndex].role}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center mt-8 space-x-4">
            <button
              onClick={prevTestimonial}
              className="p-3 rounded-full bg-white shadow-lg hover:bg-blue-50 transition-colors hover-lift"
              aria-label="Previous testimonial"
            >
              <ChevronLeftIcon className="w-6 h-6 text-gray-700" />
            </button>

            {/* Indicators */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    currentIndex === index
                      ? 'bg-blue-900 w-8'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-3 rounded-full bg-white shadow-lg hover:bg-blue-50 transition-colors hover-lift"
              aria-label="Next testimonial"
            >
              <ChevronRightIcon className="w-6 h-6 text-gray-700" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
