// src/App.jsx
import React, { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { lazyLoadImages } from './utils/performance'

// Shared components
import Header from './components/Header'
import Footer from './components/Footer'
import Sidebar from './components/Sidebar'
import RightContent from './components/RightContent'
import BackToTop from './components/BackToTop'
import SEO from './components/SEO'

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
import DevotionDetail from './components/DevotionDetail'
import EventDetail from './components/EventDetail'

// Club and PCM pages
import PCM from './pages/PCM'
import AdventurersClub from './pages/AdventurersClub'
import PathfindersClub from './pages/PathfindersClub'
import AmbassadorsClub from './pages/AmbassadorsClub'
import MasterGuideClub from './pages/MasterGuideClub'

// Legal pages
import TermsAndConditions from './pages/TermsAndConditions'
import PrivacyPolicy from './pages/PrivacyPolicy'
import CookiesPolicy from './pages/CookiesPolicy'

// Admin panel
import Admin from './pages/Admin'

// Layout wrapper component for ALL pages with sidebar
function PageLayout({ children, showRightContent = false }) {
  return (
    <div className="relative">
      {/* Blue sidebar with only logo - positioned absolutely, extends full height behind navbar on ALL pages */}
      <Sidebar />
      
      {/* Main content area - right padding only when showRightContent is true (home page) */}
      <div className={`flex flex-col lg:flex-row gap-6 p-4 pr-8 sm:pr-10 md:pr-12 ${showRightContent ? 'lg:pr-[300px]' : 'lg:pr-16'}`}>
        <main className="flex-1 transition-all duration-300">
          {children}
        </main>
        {/* RightContent is now fixed positioned, so we don't need it in the flex layout */}
      </div>
    </div>
  )
}

function Home() {
  return (
    <>
      <SEO
        title="Adventist Youth Rwanda – Youth Ministry Hub"
        description="Connect with Adventist Youth Rwanda: discover upcoming events, daily devotions, leadership messages, and youth programs across the Rwanda Union Mission."
        url="/"
        keywords={[
          'Adventist Youth Rwanda events',
          'RUM AY devotions',
          'Rwanda Union Mission youth ministry',
          'Seventh-day Adventist youth Rwanda',
          'Christian youth events Rwanda',
        ]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Adventist Youth Rwanda Union Mission',
          url: 'https://rum-ay-website.vercel.app/',
          logo: 'https://rum-ay-website.vercel.app/Bible.webp',
          sameAs: [
            'https://www.facebook.com',
            'https://www.youtube.com',
          ],
          description:
            'Official digital platform for Adventist Youth Rwanda Union Mission delivering events, devotions, resources, and leadership updates.',
          contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'Customer Support',
            email: 'info@ayrwanda.org',
            areaServed: 'RW',
          },
        }}
      />
      <Hero />
      <Welcome />
      
      {/* RightContent as Cards - Visible on small/medium screens (hidden on lg where sidebar is shown) */}
      <div className="lg:hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <RightContent variant="cards" />
      </div>
      
      <YouthDevotions />
      <UpcomingEvents />
      <LeaderMessage />
    </>
  )
}

function App() {
  const location = useLocation()
  const isHomePage = location.pathname === '/'

  // Performance optimizations
  useEffect(() => {
    // Lazy load images
    lazyLoadImages()
    
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth'
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto'
    }
  }, [])

  // Admin route should not have Header/Footer/Sidebar
  if (location.pathname.startsWith('/admin')) {
    return <Admin />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      {/* RightContent as Sidebar - Fixed and appears in front of navigation - only on home page and lg+ screens */}
      {isHomePage && <RightContent variant="sidebar" />}
      <main className="min-h-[500px] pt-16 sm:pt-20 md:pt-24">
        <Routes>
          <Route path="/" element={<PageLayout showRightContent={true}><Home /></PageLayout>} />
          <Route path="/about" element={<PageLayout><About /></PageLayout>} />
          <Route path="/library" element={<PageLayout><Library /></PageLayout>} />
          <Route path="/clubs" element={<PageLayout><Clubs /></PageLayout>} />
          <Route path="/events" element={<PageLayout><Events /></PageLayout>} />
          <Route path="/events/:id" element={<EventDetail />} />
          <Route path="/news" element={<PageLayout><News /></PageLayout>} />
          <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/devotions/:id" element={<DevotionDetail />} />
          <Route path="/contact" element={<PageLayout><Contact /></PageLayout>} />
          
          {/* Legal Routes */}
          <Route path="/terms-and-conditions" element={<PageLayout><TermsAndConditions /></PageLayout>} />
          <Route path="/privacy-policy" element={<PageLayout><PrivacyPolicy /></PageLayout>} />
          <Route path="/cookies-policy" element={<PageLayout><CookiesPolicy /></PageLayout>} />
          
          {/* Club and PCM Routes */}
          <Route path="/pcm" element={<PageLayout><PCM /></PageLayout>} />
          <Route path="/clubs/adventurers" element={<PageLayout><AdventurersClub /></PageLayout>} />
          <Route path="/clubs/pathfinders" element={<PageLayout><PathfindersClub /></PageLayout>} />
          <Route path="/clubs/ambassadors" element={<PageLayout><AmbassadorsClub /></PageLayout>} />
          <Route path="/clubs/master-guide" element={<PageLayout><MasterGuideClub /></PageLayout>} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}

export default App
