// src/App.jsx
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

// Shared components
import Header from './components/Header'
import Footer from './components/Footer'
import Sidebar from './components/Sidebar'
import RightContent from './components/RightContent'

// Home layout components
import Hero from './components/Hero'
import Welcome from './components/Welcome'
import YouthDevotions from './components/YouthDevotions'
import UpcomingEvents from './components/UpcomingEvents'
import LeaderMessage from './components/LeaderMessage'

// Other pages
import Library from './pages/Library'
import Clubs from './pages/Clubs'
import Events from './pages/Events'
import News from './pages/News'
import NewsDetail from './pages/NewsDetail'
import Contact from './pages/Contact'
import About from './pages/About'
import EventRegistrationForm from './components/EventRegistrationForm'
import DevotionDetail from './components/DevotionDetail'

// Club and PCM pages
import PCM from './pages/PCM'
import AdventurersClub from './pages/AdventurersClub'
import PathfindersClub from './pages/PathfindersClub'
import AmbassadorsClub from './pages/AmbassadorsClub'
import MasterGuideClub from './pages/MasterGuideClub'

// Layout wrapper component for ALL pages with sidebar
function PageLayout({ children, showRightContent = false }) {
  return (
    <div className="relative">
      {/* Blue sidebar with only logo - positioned absolutely, extends full height behind navbar on ALL pages */}
      <Sidebar />
      
      {/* Main content area - positioned on the left side with responsive right margin for sidebar */}
      <div className="flex flex-col lg:flex-row gap-6 p-4 pr-8 sm:pr-10 md:pr-12 lg:pr-16 xl:pr-40">
        <main className="flex-1">
          {children}
        </main>
        {/* Show RightContent only on home page */}
        {showRightContent && (
          <div className="lg:w-64">
            <RightContent />
          </div>
        )}
      </div>
    </div>
  )
}

function Home() {
  return (
    <>
      <Hero />
      <Welcome />
      <YouthDevotions />
      <UpcomingEvents />
      <LeaderMessage />
    </>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="min-h-[500px]">
        <Routes>
          <Route path="/" element={<PageLayout showRightContent={true}><Home /></PageLayout>} />
          <Route path="/about" element={<PageLayout><About /></PageLayout>} />
          <Route path="/library" element={<PageLayout><Library /></PageLayout>} />
          <Route path="/clubs" element={<PageLayout><Clubs /></PageLayout>} />
          <Route path="/events" element={<PageLayout><Events /></PageLayout>} />
          <Route path="/events/register/:eventId" element={<EventRegistrationForm />} />
          <Route path="/news" element={<PageLayout><News /></PageLayout>} />
          <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/devotions/:id" element={<DevotionDetail />} />
          <Route path="/contact" element={<PageLayout><Contact /></PageLayout>} />
          
          {/* Club and PCM Routes */}
          <Route path="/pcm" element={<PageLayout><PCM /></PageLayout>} />
          <Route path="/clubs/adventurers" element={<PageLayout><AdventurersClub /></PageLayout>} />
          <Route path="/clubs/pathfinders" element={<PageLayout><PathfindersClub /></PageLayout>} />
          <Route path="/clubs/ambassadors" element={<PageLayout><AmbassadorsClub /></PageLayout>} />
          <Route path="/clubs/master-guide" element={<PageLayout><MasterGuideClub /></PageLayout>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
