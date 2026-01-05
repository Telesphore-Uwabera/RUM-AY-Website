import React, { useState } from 'react'
import Hero from '../components/Hero.jsx'
import Welcome from '../components/Welcome'
import Announcements from '../components/Announcements'
import YouthDevotions from '../components/YouthDevotions'
import UpcomingEvents from '../components/UpcomingEvents'
import LeaderMessage from '../components/LeaderMessage'
import StatsSection from '../components/StatsSection'
import TestimonialsSection from '../components/TestimonialsSection'
import { useFadeIn } from '../hooks/useFadeIn'

const Home = () => {
  const [heroRef, heroVisible] = useFadeIn(0.3)
  const [welcomeRef, welcomeVisible] = useFadeIn(0.2)
  const [quickActionsRef, quickActionsVisible] = useFadeIn(0.2)
  const [youthDevotionsRef, youthDevotionsVisible] = useFadeIn(0.2)
  const [upcomingEventsRef, upcomingEventsVisible] = useFadeIn(0.2)
  const [leaderMessageRef, leaderMessageVisible] = useFadeIn(0.2)
  const [announcementsRef, announcementsVisible] = useFadeIn(0.2)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section - Full Width Impact */}
      <div 
        ref={heroRef}
        className={`transform transition-all duration-1000 ease-out ${
          heroVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-12'
        }`}
      >
        <Hero />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome & Quick Actions Section */}
        <div className="py-16">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Welcome Message - Left Column */}
            <div className="lg:col-span-2">
              <div 
                ref={welcomeRef}
                className={`transform transition-all duration-1000 ease-out delay-300 ${
                  welcomeVisible 
                    ? 'opacity-100 translate-x-0' 
                    : 'opacity-0 -translate-x-8'
                }`}
              >
                <Welcome />
              </div>
            </div>
            
            {/* Quick Actions - Right Column */}
            <div className="lg:col-span-1">
              <div 
                ref={quickActionsRef}
                className={`transform transition-all duration-1000 ease-out delay-500 ${
                  quickActionsVisible 
                    ? 'opacity-100 translate-x-0' 
                    : 'opacity-0 translate-x-8'
                }`}
              >
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-blue-100">
                  <h3 className="text-xl font-bold text-blue-900 mb-4">Quick Actions</h3>
                  <div className="space-y-3">
                    <a href="/events" className="block w-full bg-blue-600 text-white py-3 px-4 rounded-lg text-center font-semibold hover:bg-blue-700 transition-colors">
                      View Events
                    </a>
                    <a href="/library" className="block w-full bg-green-600 text-white py-3 px-4 rounded-lg text-center font-semibold hover:bg-green-700 transition-colors">
                      Browse Library
                    </a>
                    <a href="/clubs" className="block w-full bg-purple-600 text-white py-3 px-4 rounded-lg text-center font-semibold hover:bg-purple-700 transition-colors">
                      Join a Club
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-4 gap-8 pb-16">
          {/* Main Content - Left Side */}
          <div className="lg:col-span-3 space-y-8">
            {/* Youth Devotions - Enhanced with better flow */}
            <div 
              ref={youthDevotionsRef}
              className={`transform transition-all duration-1000 ease-out delay-700 ${
                youthDevotionsVisible 
                  ? 'opacity-100 translate-y-0 scale-100' 
                  : 'opacity-0 translate-y-8 scale-95'
              }`}
            >
              <YouthDevotions />
            </div>
            
            {/* Upcoming Events - Better positioned */}
            <div 
              ref={upcomingEventsRef}
              className={`transform transition-all duration-1000 ease-out delay-900 ${
                upcomingEventsVisible 
                  ? 'opacity-100 translate-x-0' 
                  : 'opacity-0 translate-x-8'
              }`}
            >
              <UpcomingEvents />
            </div>
            
            {/* Leader Message - Climax section */}
            <div 
              ref={leaderMessageRef}
              className={`transform transition-all duration-1200 ease-out delay-1100 ${
                leaderMessageVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-16'
              }`}
            >
              <LeaderMessage />
            </div>
          </div>
          
          {/* Sidebar - Right Side */}
          <div className="lg:col-span-1 space-y-6">
            {/* Announcements - Sticky positioning */}
            <div 
              ref={announcementsRef}
              className={`transform transition-all duration-1000 ease-out delay-800 ${
                announcementsVisible 
                  ? 'opacity-100 translate-x-0' 
                  : 'opacity-0 translate-x-12'
              }`}
            >
              <div className="sticky top-6">
                <Announcements />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <StatsSection />

      {/* Testimonials Section */}
      <TestimonialsSection />
    </div>
  )
}

export default Home