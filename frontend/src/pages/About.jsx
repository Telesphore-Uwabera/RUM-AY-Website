import React from 'react'
import SEO from '../components/SEO'

const About = () => {
  return (
    <>
      <SEO
        title="About Adventist Youth Rwanda"
        description="Learn about the mission, vision, and leadership behind Adventist Youth Rwanda Union Mission. Discover our history and commitment to empowering young people."
        url="/about"
        type="article"
        keywords={[
          'About Adventist Youth Rwanda',
          'AY Rwanda mission and vision',
          'Rwanda Union Mission youth leadership',
          'Seventh-day Adventist youth history Rwanda',
        ]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About Adventist Youth Rwanda',
          description:
            'Adventist Youth Rwanda Union Mission empowers young people through spiritual growth, leadership training, and community service.',
          url: 'https://rum-ay-website.vercel.app/about',
          breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://rum-ay-website.vercel.app/',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'About',
                item: 'https://rum-ay-website.vercel.app/about',
              },
            ],
          },
        }}
      />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section - Bouncy and Energetic */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6 animate-bounce">
            About Adventist Youth
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-pulse">
            Empowering young people to grow in Christ, serve their communities, and prepare for eternity.
          </p>
        </div>

        {/* Mission Statement - Fun Bounce Effect */}
        <div className="text-center mb-20">
          <div className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-12 py-8 rounded-3xl shadow-2xl transform hover:scale-110 hover:rotate-1 transition-all duration-500 animate-pulse">
            <h2 className="text-4xl font-bold mb-4">Our Mission</h2>
            <p className="text-2xl italic text-blue-100">
              "For the love of Christ impels us."
            </p>
          </div>
        </div>

        {/* Core Values - Fun Grid Layout with Hover Effects */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center animate-bounce">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            <div className="text-center group transform hover:scale-105 transition-all duration-300">
              <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 mx-auto mb-4 sm:mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                <img 
                  src="/Bible.webp" 
                  alt="Bible - Spiritual Growth" 
                  className="w-full h-full object-cover rounded-full shadow-xl border-2 sm:border-4 border-green-200 group-hover:border-green-400 transition-all duration-300"
                  onError={(e) => {
                    console.error('Failed to load Bible.webp:', e.target.src);
                    e.target.style.display = 'none';
                  }}
                  onLoad={() => console.log('Successfully loaded Bible.webp')}
                />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-green-800 mb-3 sm:mb-4 group-hover:text-green-600 transition-colors duration-300">Spiritual Growth</h3>
              <p className="text-sm sm:text-base text-green-700 leading-relaxed group-hover:text-green-800 transition-colors duration-300 px-2">
                Fostering deep, personal relationships with Christ through prayer, Bible study, and worship.
              </p>
            </div>
            
            <div className="text-center group transform hover:scale-105 transition-all duration-300">
              <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 mx-auto mb-4 sm:mb-6 transform group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500">
                <img 
                  src="/20221227_175624.jpg" 
                  alt="Community Service - Youth Activities" 
                  className="w-full h-full object-cover rounded-full shadow-xl border-2 sm:border-4 border-orange-200 group-hover:border-orange-400 transition-all duration-300"
                  onError={(e) => {
                    console.error('Failed to load 20221227_175624.jpg:', e.target.src);
                    e.target.style.display = 'none';
                  }}
                  onLoad={() => console.log('Successfully loaded 20221227_175624.jpg')}
                />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-orange-800 mb-3 sm:mb-4 group-hover:text-orange-600 transition-colors duration-300">Community Service</h3>
              <p className="text-sm sm:text-base text-orange-700 leading-relaxed group-hover:text-orange-800 transition-colors duration-300 px-2">
                Actively serving our communities through outreach programs and volunteer initiatives.
              </p>
            </div>
            
            <div className="text-center group transform hover:scale-105 transition-all duration-300">
              <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 mx-auto mb-4 sm:mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                <img 
                  src="/Pr.jpeg" 
                  alt="Pastor Rukundo Isaie - Leadership Development" 
                  className="w-full h-full object-cover rounded-full shadow-xl border-2 sm:border-4 border-purple-200 group-hover:border-purple-400 transition-all duration-300"
                  onError={(e) => {
                    console.error('Failed to load Pr.jpeg:', e.target.src);
                    e.target.style.display = 'none';
                  }}
                  onLoad={() => console.log('Successfully loaded Pr.jpeg')}
                />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-purple-800 mb-3 sm:mb-4 group-hover:text-purple-600 transition-colors duration-300">Leadership Development</h3>
              <p className="text-sm sm:text-base text-purple-700 leading-relaxed group-hover:text-purple-800 transition-colors duration-300 px-2">
                Equipping young people with skills and confidence to become effective leaders in their communities.
              </p>
            </div>
          </div>
        </div>

        {/* What We Believe & Purpose - Fun Side by Side with Bounce */}
        <div className="mb-20">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="text-center transform hover:scale-105 transition-all duration-300">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg animate-bounce">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-blue-800 mb-4 hover:text-blue-600 transition-colors duration-300">What We Believe</h3>
              <p className="text-blue-700 leading-relaxed text-justify hover:text-blue-800 transition-colors duration-300">
                Adventist Youth is committed to helping young people develop a personal relationship with Jesus Christ, 
                grow in their faith, and become active participants in the mission of the Seventh-day Adventist Church.
              </p>
              <p className="text-blue-700 leading-relaxed text-justify mt-4 hover:text-blue-800 transition-colors duration-300">
                We believe that every young person has unique gifts and talents that can be used to serve God and 
                make a positive impact in their communities and the world.
              </p>
            </div>
            
            <div className="text-center transform hover:scale-105 transition-all duration-300">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg animate-bounce" style={{animationDelay: '0.2s'}}>
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-green-800 mb-4 hover:text-green-600 transition-colors duration-300">Our Purpose</h3>
              <p className="text-green-700 leading-relaxed text-justify hover:text-green-800 transition-colors duration-300">
                To provide opportunities for spiritual growth, leadership development, community service, and 
                meaningful fellowship among young people.
              </p>
              <p className="text-green-700 leading-relaxed text-justify mt-4 hover:text-green-800 transition-colors duration-300">
                We strive to create an environment where young people can explore their faith, ask questions, 
                and develop a strong foundation for their spiritual journey.
              </p>
            </div>
          </div>
        </div>

        {/* History Section - Fun and Interactive */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center animate-bounce">Our History</h2>
          <div className="bg-white rounded-3xl shadow-xl p-12 border border-gray-100 transform hover:scale-105 transition-all duration-500">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-gray-700 leading-relaxed mb-6 text-justify text-lg hover:text-gray-900 transition-colors duration-300">
                  The Adventist Youth movement has been a vital part of the Seventh-day Adventist Church for over a century, 
                  providing young people with opportunities to grow spiritually, develop leadership skills, and serve their communities.
                </p>
                <p className="text-gray-700 leading-relaxed mb-6 text-justify text-lg hover:text-gray-900 transition-colors duration-300">
                  In Rwanda, our youth ministry has been actively involved in various community development projects, 
                  educational initiatives, and spiritual growth programs that have touched countless lives.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify text-lg hover:text-gray-900 transition-colors duration-300">
                  Today, we continue to build on this rich heritage, adapting our programs to meet the unique needs 
                  of young people in the 21st century while staying true to our core mission and values.
                </p>
              </div>
              
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-blue-900 mb-6">Key Milestones</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 group transform hover:scale-105 transition-all duration-300">
                    <div className="w-4 h-4 bg-blue-600 rounded-full group-hover:bg-blue-800 group-hover:scale-125 transition-all duration-300 animate-pulse"></div>
                    <span className="text-blue-800 group-hover:text-blue-900 transition-colors duration-300 text-lg">Establishment of youth ministry programs</span>
                  </div>
                  <div className="flex items-center space-x-4 group transform hover:scale-105 transition-all duration-300">
                    <div className="w-4 h-4 bg-blue-600 rounded-full group-hover:bg-blue-800 group-hover:scale-125 transition-all duration-300 animate-pulse" style={{animationDelay: '0.2s'}}></div>
                    <span className="text-blue-800 group-hover:text-blue-900 transition-colors duration-300 text-lg">Community outreach initiatives</span>
                  </div>
                  <div className="flex items-center space-x-4 group transform hover:scale-105 transition-all duration-300">
                    <div className="w-4 h-4 bg-blue-600 rounded-full group-hover:bg-blue-800 group-hover:scale-125 transition-all duration-300 animate-pulse" style={{animationDelay: '0.4s'}}></div>
                    <span className="text-blue-800 group-hover:text-blue-900 transition-colors duration-300 text-lg">Leadership training workshops</span>
                  </div>
                  <div className="flex items-center space-x-4 group transform hover:scale-105 transition-all duration-300">
                    <div className="w-4 h-4 bg-blue-600 rounded-full group-hover:bg-blue-800 group-hover:scale-125 transition-all duration-300 animate-pulse" style={{animationDelay: '0.6s'}}></div>
                    <span className="text-blue-800 group-hover:text-blue-900 transition-colors duration-300 text-lg">International youth conferences</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Leadership Team Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center animate-bounce">Our Leadership Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Pastor Joseph Sebahire */}
            <div className="text-center group transform hover:scale-105 transition-all duration-300">
              <div className="w-48 h-48 mx-auto mb-6 transform group-hover:scale-110 group-hover:rotate-2 transition-all duration-500">
                <div className="w-full h-full bg-gradient-to-br from-purple-100 to-violet-200 rounded-full shadow-xl border-4 border-purple-200 group-hover:border-purple-400 transition-all duration-300 flex items-center justify-center">
                  <div className="text-6xl text-purple-600 group-hover:text-purple-800 transition-colors duration-300">
                    👨‍💼
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-purple-800 mb-2 group-hover:text-purple-600 transition-colors duration-300">
                Pastor Joseph Sebahire
              </h3>
              <p className="text-purple-600 font-semibold mb-2 group-hover:text-purple-700 transition-colors duration-300">
                Union Treasurer
              </p>
              <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
                Managing the financial resources to support youth ministry initiatives and ensure sustainable growth.
              </p>
            </div>

            {/* Pastor Hesron Byilingiro - Now in the middle */}
            <div className="text-center group transform hover:scale-105 transition-all duration-300">
              <div className="w-48 h-48 mx-auto mb-6 transform group-hover:scale-110 group-hover:rotate-2 transition-all duration-500">
                <div className="w-full h-full bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full shadow-xl border-4 border-blue-200 group-hover:border-blue-400 transition-all duration-300 flex items-center justify-center">
                  <div className="text-6xl text-blue-600 group-hover:text-blue-800 transition-colors duration-300">
                    👨‍💼
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-blue-800 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                Pastor Hesron Byilingiro
              </h3>
              <p className="text-blue-600 font-semibold mb-2 group-hover:text-blue-700 transition-colors duration-300">
                Rwanda Union Mission President
              </p>
              <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
                Leading the Rwanda Union Mission with vision and dedication to youth ministry and spiritual growth.
              </p>
            </div>

            {/* Pastor Samuel Ngirinshuti */}
            <div className="text-center group transform hover:scale-105 transition-all duration-300">
              <div className="w-48 h-48 mx-auto mb-6 transform group-hover:scale-110 group-hover:-rotate-2 transition-all duration-500">
                <div className="w-full h-full bg-gradient-to-br from-green-100 to-emerald-200 rounded-full shadow-xl border-4 border-green-200 group-hover:border-green-400 transition-all duration-300 flex items-center justify-center">
                  <div className="text-6xl text-green-600 group-hover:text-green-800 transition-colors duration-300">
                    👨‍💼
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-green-800 mb-2 group-hover:text-green-600 transition-colors duration-300">
                Pastor Samuel Ngirinshuti
              </h3>
              <p className="text-green-600 font-semibold mb-2 group-hover:text-green-700 transition-colors duration-300">
                Executive Secretary of Union
              </p>
              <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
                Supporting the administrative functions and ensuring effective coordination of youth programs across the union.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action - Fun and Energetic */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-6 animate-bounce">Join Our Mission</h2>
          <p className="text-gray-700 text-lg mb-8 max-w-2xl mx-auto animate-pulse">
            Whether you're a young person looking to grow in your faith, a parent wanting to support youth ministry, 
            or someone interested in volunteering, there's a place for you in Adventist Youth.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a 
              href="/contact" 
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 transform hover:scale-110 hover:rotate-1 transition-all duration-300 shadow-lg hover:shadow-xl animate-pulse"
            >
              Get Involved
            </a>
            <a 
              href="/events" 
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-xl hover:bg-blue-600 hover:text-white transform hover:scale-110 hover:-rotate-1 transition-all duration-300 animate-pulse"
            >
              View Events
            </a>
          </div>
        </div>
      </div>
      </div>
    </>
  )
}

export default About
