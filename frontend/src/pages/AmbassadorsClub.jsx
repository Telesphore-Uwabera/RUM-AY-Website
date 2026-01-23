import React from 'react';
import { useNavigate } from 'react-router-dom';
import ambassadorsImage from '../assets/Ambassadors.webp';
import SEO from '../components/SEO';
import { 
  SparklesIcon, 
  AdjustmentsHorizontalIcon, 
  UserGroupIcon, 
  BookOpenIcon, 
  UserIcon, 
  MusicalNoteIcon, 
  BoltIcon, 
  GlobeAltIcon, 
  RocketLaunchIcon, 
  TrophyIcon, 
  FireIcon
} from '@heroicons/react/24/solid';

const AmbassadorsClub = () => {
  const navigate = useNavigate();

  const handleContactLeaders = () => {
    navigate('/contact');
  };

  return (
    <>
      <SEO
        title="Ambassadors Club Rwanda"
        description="Step into Adventist Youth Rwanda's Ambassadors Club—mentorship, leadership, and service opportunities for youth aged 16–21."
        url="/clubs/ambassadors"
        keywords={[
          'Ambassadors Club Rwanda',
          'Adventist Ambassadors',
          'Youth leadership program Rwanda',
          'Christian youth mentorship Rwanda',
        ]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'EducationalOrganization',
          name: 'Adventist Youth Rwanda Ambassadors Club',
          url: 'https://rum-ay-website.vercel.app/clubs/ambassadors',
          description:
            'Ambassadors Club equips young adults aged 16–21 with leadership, mentorship, and community service skills across Rwanda Union Mission.',
          areaServed: 'RW',
          parentOrganization: {
            '@type': 'Organization',
            name: 'Adventist Youth Rwanda Union Mission',
          },
          audience: {
            '@type': 'PeopleAudience',
            suggestedMinAge: 16,
            suggestedMaxAge: 21,
          },
        }}
      />
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20 animate-fade-in">
          <div className="w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 mx-auto mb-6 sm:mb-8 flex items-center justify-center animate-bounce">
            <img 
              src={ambassadorsImage} 
              alt="Ambassadors Club" 
              className="w-full h-full object-contain bg-transparent"
            />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-orange-600 to-yellow-600 mb-4 sm:mb-6 animate-slide-up">
            Ambassadors Club
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed animate-fade-in-delay font-medium px-4 text-justify">
            A prestigious leadership program for youth aged 16-21 that develops character, service, and spiritual maturity. 
            Through mentorship and leadership opportunities, they become role models and change-makers in their communities.
          </p>
          <div className="mt-8 flex justify-center space-x-4">
            <span className="inline-flex items-center px-4 py-2 bg-red-100 text-red-800 rounded-full text-sm font-semibold">
              <span className="w-2 h-2 bg-red-600 rounded-full mr-2"></span>
              Ages 16-21
            </span>
            <span className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-800 rounded-full text-sm font-semibold">
              <span className="w-2 h-2 bg-orange-600 rounded-full mr-2"></span>
              Weekly Meetings
            </span>
            <span className="inline-flex items-center px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold">
              <span className="w-2 h-2 bg-yellow-600 rounded-full mr-2"></span>
              Leadership & Service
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
                <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center mr-4">
                  <SparklesIcon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">About Our Club</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed mb-8 text-justify">
                The Ambassadors Club is the pinnacle of youth development for ages 16-21, focusing on advanced leadership, spiritual maturity, and community service. This is a critical age where young people are preparing for adulthood and developing their life mission. Our club provides mentorship, leadership opportunities, and a platform to make a positive impact in society.
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="animate-slide-in-up-delay p-6 bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl border border-red-100">
                  <h3 className="text-xl font-bold text-red-700 mb-3">Age Group</h3>
                  <p className="text-gray-700 font-medium">16-21 years old</p>
                </div>
                <div className="animate-slide-in-up-delay p-6 bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl border border-orange-100">
                  <h3 className="text-xl font-bold text-orange-700 mb-3">Meeting Frequency</h3>
                  <p className="text-gray-700 font-medium">Weekly meetings</p>
                </div>
                <div className="animate-slide-in-up-delay p-6 bg-gradient-to-br from-yellow-50 to-red-50 rounded-2xl border border-yellow-100">
                  <h3 className="text-xl font-bold text-yellow-700 mb-3">Focus Areas</h3>
                  <p className="text-gray-700 font-medium">Leadership, service, mentorship</p>
                </div>
                <div className="animate-slide-in-up-delay p-6 bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl border border-red-100">
                  <h3 className="text-xl font-bold text-red-700 mb-3">Activities</h3>
                  <p className="text-gray-700 font-medium">Leadership, community service</p>
                </div>
              </div>
            </div>

            {/* Activities Section */}
            <div className="animate-fade-in-up">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full flex items-center justify-center mr-4">
                  <AdjustmentsHorizontalIcon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">What We Do</h2>
              </div>
              <div className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4 animate-slide-in-left p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <UserGroupIcon className="w-5 h-5 text-red-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Leadership Training</h4>
                        <p className="text-gray-600 leading-relaxed">Advanced leadership skills and team management</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4 animate-slide-in-left p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <UserGroupIcon className="w-5 h-5 text-orange-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Mentorship Programs</h4>
                        <p className="text-gray-600 leading-relaxed">Guiding younger youth and peer mentoring</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4 animate-slide-in-left p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <BookOpenIcon className="w-5 h-5 text-yellow-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Bible Study</h4>
                        <p className="text-gray-600 leading-relaxed">Deep spiritual growth and theological study</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4 animate-slide-in-right p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <UserIcon className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Community Service</h4>
                        <p className="text-gray-600 leading-relaxed">Leading service projects and initiatives</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4 animate-slide-in-right p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <SparklesIcon className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Personal Development</h4>
                        <p className="text-gray-600 leading-relaxed">Life skills, career planning, goal setting</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4 animate-slide-in-right p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <MusicalNoteIcon className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Worship Leadership</h4>
                        <p className="text-gray-600 leading-relaxed">Leading worship services and spiritual programs</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Leadership Focus */}
          <div className="space-y-16 animate-slide-in-right">
            <div className="animate-fade-in-up">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-red-500 rounded-full flex items-center justify-center mr-4">
                  <BoltIcon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">Leadership Focus</h2>
              </div>
              <div className="space-y-8">
                <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-yellow-50 to-red-50 rounded-3xl border border-yellow-200">
                  <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-red-400 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse shadow-lg">
                    <SparklesIcon className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Advanced Leadership</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Developing strategic thinking, decision-making, and organizational leadership skills for future success.
                  </p>
                </div>
                <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-red-50 to-orange-50 rounded-3xl border border-red-200">
                  <div className="w-24 h-24 bg-gradient-to-br from-red-400 to-orange-400 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse shadow-lg">
                    <UserGroupIcon className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Mentorship</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Becoming role models and mentors for younger youth while developing coaching and guidance abilities.
                  </p>
                </div>
                <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl border border-orange-200">
                  <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse shadow-lg">
                    <GlobeAltIcon className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Community Impact</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Leading initiatives that create positive change and serve the community with compassion and integrity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Leadership Development Center Section - Full Width */}
        <div className="mb-20 animate-fade-in-up">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-6">
                <RocketLaunchIcon className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                Leadership Excellence Program
              </h2>
            </div>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Our comprehensive leadership program prepares young adults for future success in all areas of life.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl border border-purple-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrophyIcon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Leadership Awards</h3>
              <p className="text-gray-700 leading-relaxed">
                Recognition for outstanding leadership, service, and character development achievements.
              </p>
            </div>
            
            <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-blue-50 to-teal-50 rounded-3xl border border-blue-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <GlobeAltIcon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Global Leadership</h3>
              <p className="text-gray-700 leading-relaxed">
                Opportunities to connect with youth leaders worldwide and participate in international programs.
              </p>
            </div>
            
            <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-green-50 to-blue-50 rounded-3xl border border-green-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-blue-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <FireIcon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Character Excellence</h3>
              <p className="text-gray-700 leading-relaxed">
                Developing integrity, responsibility, and ethical leadership principles for lifelong success.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-red-600 via-orange-600 to-yellow-600 text-white p-12 rounded-3xl shadow-2xl animate-fade-in-up">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">Become a Leader of Tomorrow!</h2>
          <p className="text-xl text-red-100 mb-8 max-w-3xl mx-auto leading-relaxed text-justify">
            Join an elite group of young leaders who are developing the skills, character, and vision to make a positive impact in their communities and the world.
          </p>
          <div className="flex justify-center">
            <button 
              onClick={handleContactLeaders}
              className="border-3 border-white text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-red-600 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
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

export default AmbassadorsClub;
