import React from 'react';
import { useNavigate } from 'react-router-dom';
import pathfindersImage from '../assets/Pathfinder-Club.webp';
import SEO from '../components/SEO';
import { 
  HomeIcon, 
  MusicalNoteIcon, 
  BookOpenIcon, 
  UserIcon, 
  SparklesIcon, 
  UserGroupIcon, 
  BoltIcon, 
  WrenchScrewdriverIcon, 
  AdjustmentsHorizontalIcon, 
  GlobeAltIcon, 
  RocketLaunchIcon, 
  TrophyIcon, 
  FireIcon
} from '@heroicons/react/24/solid';

const PathfindersClub = () => {
  const navigate = useNavigate();

  const handleContactLeaders = () => {
    navigate('/contact');
  };

  return (
    <>
      <SEO
        title="Pathfinders Club Rwanda"
        description="Empower youth aged 10–15 with Adventist Youth Rwanda Pathfinders—leadership training, outdoor skills, service projects, and spiritual growth."
        url="/clubs/pathfinders"
        keywords={[
          'Pathfinders Rwanda',
          'Adventist Pathfinders',
          'Youth leadership Rwanda',
          'Christian scouting Rwanda',
        ]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'EducationalOrganization',
          name: 'Adventist Youth Rwanda Pathfinders Club',
          url: 'https://rum-ay-website.vercel.app/clubs/pathfinders',
          description:
            'Pathfinders in Rwanda Union Mission develop leadership, outdoor skills, and a closer walk with Christ for youth aged 10–15.',
          areaServed: 'RW',
          parentOrganization: {
            '@type': 'Organization',
            name: 'Adventist Youth Rwanda Union Mission',
          },
          audience: {
            '@type': 'PeopleAudience',
            suggestedMinAge: 10,
            suggestedMaxAge: 15,
          },
        }}
      />
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20 animate-fade-in">
          <div className="w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 mx-auto mb-6 sm:mb-8 flex items-center justify-center animate-bounce">
            <img 
              src={pathfindersImage} 
              alt="Pathfinders Club" 
              className="w-full h-full object-contain bg-transparent"
              style={{ 
                filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))'
              }}
              onError={(e) => {
                console.error('Failed to load Pathfinders Club image:', pathfindersImage);
                e.target.style.display = 'none';
              }}
              onLoad={() => console.log('Successfully loaded Pathfinders Club image')}
            />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-blue-600 to-teal-600 mb-4 sm:mb-6 animate-slide-up">
            Pathfinders Club
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed animate-fade-in-delay font-medium px-4 text-justify">
            An exciting adventure for youth aged 10-15 that develops leadership, outdoor skills, and spiritual growth. 
            Through hands-on experiences, they discover their potential and build lasting friendships.
          </p>
          <div className="mt-8 flex justify-center space-x-4">
            <span className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
              <span className="w-2 h-2 bg-green-600 rounded-full mr-2"></span>
              Ages 10-15
            </span>
            <span className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
              <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
              Weekly Meetings
            </span>
            <span className="inline-flex items-center px-4 py-2 bg-teal-100 text-teal-800 rounded-full text-sm font-semibold">
              <span className="w-2 h-2 bg-teal-600 rounded-full mr-2"></span>
              Adventure & Growth
            </span>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* Left Column - Club Info */}
          <div className="space-y-16 animate-slide-in-left">
            {/* About Section */}
            <div className="animate-fade-in-up">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mr-4">
                  <HomeIcon className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">About Our Club</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed mb-8 text-justify">
                The Pathfinders Club is designed for youth aged 10-15 who are ready for more challenging adventures and deeper spiritual growth. This is a transformative age where young people develop independence, leadership skills, and a stronger sense of identity. Our club provides exciting outdoor experiences, skill development, and opportunities to serve others.
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="animate-slide-in-up-delay p-6 bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl border border-green-100">
                  <h3 className="text-xl font-bold text-green-700 mb-3">Age Group</h3>
                  <p className="text-gray-700 font-medium">10-15 years old</p>
                </div>
                <div className="animate-slide-in-up-delay p-6 bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl border border-blue-100">
                  <h3 className="text-xl font-bold text-blue-700 mb-3">Meeting Frequency</h3>
                  <p className="text-gray-700 font-medium">Weekly meetings</p>
                </div>
                <div className="animate-slide-in-up-delay p-6 bg-gradient-to-br from-teal-50 to-green-50 rounded-2xl border border-teal-100">
                  <h3 className="text-xl font-bold text-teal-700 mb-3">Focus Areas</h3>
                  <p className="text-gray-700 font-medium">Leadership, outdoor skills, service</p>
                </div>
                <div className="animate-slide-in-up-delay p-6 bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl border border-green-100">
                  <h3 className="text-xl font-bold text-green-700 mb-3">Activities</h3>
                  <p className="text-gray-700 font-medium">Adventure, learning, growth</p>
                </div>
              </div>
            </div>

            {/* Activities Section */}
            <div className="animate-fade-in-up">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mr-4">
                  <AdjustmentsHorizontalIcon className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">What We Do</h2>
              </div>
              <div className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4 animate-slide-in-left p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                        <HomeIcon className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Camping & Outdoor</h4>
                        <p className="text-gray-600 leading-relaxed">Tent camping, hiking, nature exploration</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4 animate-slide-in-left p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                        <MusicalNoteIcon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Music & Worship</h4>
                        <p className="text-gray-600 leading-relaxed">Christian music, worship leading, instruments</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4 animate-slide-in-left p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                        <BookOpenIcon className="w-5 h-5 text-yellow-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Bible Study</h4>
                        <p className="text-gray-600 leading-relaxed">Deep Bible learning and spiritual growth</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4 animate-slide-in-right p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                        <UserIcon className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Sports & Games</h4>
                        <p className="text-gray-600 leading-relaxed">Team sports, fitness activities, challenges</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4 animate-slide-in-right p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                        <SparklesIcon className="w-5 h-5 text-red-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Nature & Science</h4>
                        <p className="text-gray-600 leading-relaxed">Environmental awareness, scientific discovery</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4 animate-slide-in-right p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                        <UserGroupIcon className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Leadership Training</h4>
                        <p className="text-gray-600 leading-relaxed">Developing leadership and teamwork skills</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Skills Development */}
          <div className="space-y-16 animate-slide-in-right">
            <div className="animate-fade-in-up">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mr-4">
                  <BoltIcon className="w-6 h-6 text-teal-600" />
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">Skills Development</h2>
              </div>
              <div className="space-y-8">
                <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-teal-50 to-green-50 rounded-3xl border border-teal-200">
                  <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                    <WrenchScrewdriverIcon className="w-12 h-12 text-teal-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Practical Skills</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Learning camping, first aid, navigation, and survival skills that build confidence and independence.
                  </p>
                </div>
                <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-green-50 to-blue-50 rounded-3xl border border-green-200">
                  <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                    <AdjustmentsHorizontalIcon className="w-12 h-12 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Leadership Skills</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Developing communication, decision-making, and team management abilities through hands-on experience.
                  </p>
                </div>
                <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-blue-50 to-teal-50 rounded-3xl border border-blue-200">
                  <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                    <GlobeAltIcon className="w-12 h-12 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Environmental Awareness</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Understanding nature conservation and responsible stewardship of God's creation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Development Center Section - Full Width */}
        <div className="mb-20 animate-fade-in-up">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mr-6">
                <RocketLaunchIcon className="w-8 h-8 text-purple-600" />
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                Advanced Skills Development
              </h2>
            </div>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Our comprehensive program focuses on developing well-rounded individuals with practical, leadership, and spiritual skills.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl border border-purple-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrophyIcon className="w-10 h-10 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Achievement Awards</h3>
              <p className="text-gray-700 leading-relaxed">
                Earn badges and recognition for mastering various skills and completing challenges.
              </p>
            </div>
            
            <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-blue-50 to-teal-50 rounded-3xl border border-blue-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <GlobeAltIcon className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Global Connections</h3>
              <p className="text-gray-700 leading-relaxed">
                Connect with Pathfinders worldwide and participate in international events and camps.
              </p>
            </div>
            
            <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-green-50 to-blue-50 rounded-3xl border border-green-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <FireIcon className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Character Building</h3>
              <p className="text-gray-700 leading-relaxed">
                Develop integrity, responsibility, and service-oriented values through practical experiences.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-green-600 via-blue-600 to-teal-600 text-white p-12 rounded-3xl shadow-2xl animate-fade-in-up">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">Begin Your Pathfinding Journey!</h2>
          <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto leading-relaxed text-justify">
            Join a community of adventurous youth who are discovering their potential, building lasting friendships, and growing in faith through exciting outdoor experiences.
          </p>
          <div className="flex justify-center">
            <button 
              onClick={handleContactLeaders}
              className="border-3 border-white text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-green-600 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
            >
              Contact Leaders
            </button>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default PathfindersClub;
