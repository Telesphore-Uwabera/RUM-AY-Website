import React, { useState, useEffect, useRef } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import AnimatedCounter from './AnimatedCounter'
import { 
  UserGroupIcon, 
  CalendarIcon, 
  BookOpenIcon,
  HeartIcon 
} from '@heroicons/react/24/solid'

const StatsSection = () => {
  const [ref, isVisible] = useScrollAnimation({ type: 'fadeUp', delay: 200 })

  const stats = [
    { 
      icon: UserGroupIcon, 
      value: 5000, 
      label: 'Active Members',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    { 
      icon: CalendarIcon, 
      value: 120, 
      label: 'Events Annually',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    { 
      icon: BookOpenIcon, 
      value: 365, 
      label: 'Daily Devotions',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    { 
      icon: HeartIcon, 
      value: 250, 
      label: 'Volunteers',
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    }
  ]


  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Our Impact in Numbers
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Together, we're making a difference in our communities and beyond
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            const countKey = Object.keys(counts)[index]
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-8 text-center hover-lift hover-glow transform transition-all duration-300 gpu-accelerated"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`${stat.bgColor} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transform hover:scale-110 transition-transform duration-300 animate-float`} style={{ animationDelay: `${index * 0.2}s` }}>
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                <div className="text-5xl font-bold text-gray-900 mb-2">
                  <AnimatedCounter 
                    target={stat.value} 
                    duration={2000}
                    suffix={stat.value >= 1000 ? '+' : ''}
                  />
                </div>
                <div className="text-lg text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default StatsSection
