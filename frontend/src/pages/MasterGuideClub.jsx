import React from 'react';
import { useNavigate } from 'react-router-dom';
import masterGuideImage from '../assets/Master-guide.webp';
import SEO from '../components/SEO';
import { 
  AcademicCapIcon, 
  AdjustmentsHorizontalIcon, 
  UserGroupIcon, 
  BookOpenIcon, 
  UserIcon, 
  SparklesIcon, 
  MusicalNoteIcon, 
  BoltIcon, 
  GlobeAltIcon, 
  RocketLaunchIcon, 
  TrophyIcon, 
  FireIcon
} from '@heroicons/react/24/solid';

const MasterGuideClub = () => {
  const navigate = useNavigate();

  const handleContactLeaders = () => {
    navigate('/contact');
  };

  return (
    <>
      <SEO
        title="Master Guide Club Rwanda"
        description="Advance your ministry calling with Adventist Youth Rwanda Master Guide Club—leadership certification, mentorship, and youth ministry impact for ages 16+."
        url="/clubs/master-guide"
        keywords={[
          'Master Guide Rwanda',
          'Adventist Master Guide',
          'Youth mentor Rwanda',
          'Christian leadership training Rwanda',
        ]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'EducationalOrganization',
          name: 'Adventist Youth Rwanda Master Guide Club',
          url: 'https://rum-ay-website.vercel.app/clubs/master-guide',
          description:
            'Master Guide Club equips young adults in Rwanda Union Mission to mentor Adventist youth through advanced leadership and ministry training.',
          areaServed: 'RW',
          parentOrganization: {
            '@type': 'Organization',
            name: 'Adventist Youth Rwanda Union Mission',
          },
          audience: {
            '@type': 'PeopleAudience',
            suggestedMinAge: 16,
          },
        }}
      />
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20 animate-fade-in">
          <div className="w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 mx-auto mb-6 sm:mb-8 flex items-center justify-center animate-bounce">
            <img 
              src={masterGuideImage} 
              alt="Master Guide Club" 
              className="w-full h-full object-contain bg-transparent"
            />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 mb-4 sm:mb-6 animate-slide-up">
            Master Guide Club
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed animate-fade-in-delay font-medium px-4 text-justify">
            An elite mentorship program for young adults aged 16+ who are committed to guiding the next generation. 
            Through advanced training and spiritual development, they become master guides and mentors for youth ministry.
          </p>
          <div className="mt-8 flex justify-center space-x-4">
            <span className="inline-flex items-center px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-semibold">
              <span className="w-2 h-2 bg-indigo-600 rounded-full mr-2"></span>
              Ages 16+
            </span>
            <span className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-semibold">
              <span className="w-2 h-2 bg-purple-600 rounded-full mr-2"></span>
              Weekly Meetings
            </span>
            <span className="inline-flex items-center px-4 py-2 bg-pink-100 text-pink-800 rounded-full text-sm font-semibold">
              <span className="w-2 h-2 bg-pink-600 rounded-full mr-2"></span>
              Mentorship & Guidance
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
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center mr-4">
                  <AcademicCapIcon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">About Our Club</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed mb-8 text-justify">
                The Master Guide Club is the highest level of youth leadership development for young adults aged 16 and above. This prestigious program focuses on developing master mentors who can guide and inspire the next generation of youth. Our members become certified leaders, spiritual mentors, and role models who are equipped to lead youth ministry programs and mentor young people.
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="animate-slide-in-up-delay p-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl border border-indigo-100">
                  <h3 className="text-xl font-bold text-indigo-700 mb-3">Age Group</h3>
                  <p className="text-gray-700 font-medium">16+ years old</p>
                </div>
                <div className="animate-slide-in-up-delay p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-100">
                  <h3 className="text-xl font-bold text-purple-700 mb-3">Meeting Frequency</h3>
                  <p className="text-gray-700 font-medium">Weekly meetings</p>
                </div>
                <div className="animate-slide-in-up-delay p-6 bg-gradient-to-br from-pink-50 to-indigo-50 rounded-2xl border border-pink-100">
                  <h3 className="text-xl font-bold text-pink-700 mb-3">Focus Areas</h3>
                  <p className="text-gray-700 font-medium">Mentorship, leadership, ministry</p>
                </div>
                <div className="animate-slide-in-up-delay p-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl border border-indigo-100">
                  <h3 className="text-xl font-bold text-indigo-700 mb-3">Activities</h3>
                  <p className="text-gray-700 font-medium">Training, mentoring, ministry</p>
                </div>
              </div>
            </div>

            {/* Activities Section */}
            <div className="animate-fade-in-up">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-4">
                  <AdjustmentsHorizontalIcon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">What We Do</h2>
              </div>
              <div className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4 animate-slide-in-left p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <UserGroupIcon className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Leadership Training</h4>
                        <p className="text-gray-600 leading-relaxed">Advanced leadership and ministry skills</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4 animate-slide-in-left p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <UserGroupIcon className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Mentorship Programs</h4>
                        <p className="text-gray-600 leading-relaxed">Guiding and mentoring younger youth</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4 animate-slide-in-left p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <BookOpenIcon className="w-5 h-5 text-pink-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Bible Study</h4>
                        <p className="text-gray-600 leading-relaxed">Deep theological study and spiritual growth</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4 animate-slide-in-right p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <UserIcon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Youth Ministry</h4>
                        <p className="text-gray-600 leading-relaxed">Leading youth programs and activities</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4 animate-slide-in-right p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <SparklesIcon className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Personal Development</h4>
                        <p className="text-gray-600 leading-relaxed">Life skills, character building, growth</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4 animate-slide-in-right p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <MusicalNoteIcon className="w-5 h-5 text-yellow-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Worship Leadership</h4>
                        <p className="text-gray-600 leading-relaxed">Leading worship and spiritual programs</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Leadership Development */}
          <div className="space-y-16 animate-slide-in-right">
            <div className="animate-fade-in-up">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-indigo-500 rounded-full flex items-center justify-center mr-4">
                  <BoltIcon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">Leadership Development</h2>
              </div>
              <div className="space-y-8">
                <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-pink-50 to-indigo-50 rounded-3xl border border-pink-200">
                  <div className="w-24 h-24 bg-gradient-to-br from-pink-400 to-indigo-400 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse shadow-lg">
                    <AcademicCapIcon className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Master Leadership</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Developing advanced leadership skills, strategic thinking, and organizational management for ministry success.
                  </p>
                </div>
                <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl border border-indigo-200">
                  <div className="w-24 h-24 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse shadow-lg">
                    <UserGroupIcon className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Mentorship Excellence</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Becoming master mentors who can guide, inspire, and develop the next generation of youth leaders.
                  </p>
                </div>
                <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl border border-purple-200">
                  <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse shadow-lg">
                    <GlobeAltIcon className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Ministry Impact</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Leading transformative youth ministry programs that create lasting positive change in communities.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Master Guide Excellence Section - Full Width */}
        <div className="mb-20 animate-fade-in-up">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full flex items-center justify-center mr-6">
                <RocketLaunchIcon className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">
                Master Guide Excellence Program
              </h2>
            </div>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Our comprehensive program develops master guides who are equipped to lead youth ministry and mentor future leaders.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-blue-50 to-teal-50 rounded-3xl border border-blue-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrophyIcon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Master Guide Certification</h3>
              <p className="text-gray-700 leading-relaxed">
                Earn prestigious certification as a Master Guide through comprehensive training and assessment.
              </p>
            </div>
            
            <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-teal-50 to-green-50 rounded-3xl border border-teal-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="w-20 h-20 bg-gradient-to-br from-teal-400 to-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <GlobeAltIcon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Global Ministry</h3>
              <p className="text-gray-700 leading-relaxed">
                Connect with Master Guides worldwide and participate in international ministry programs and conferences.
              </p>
            </div>
            
            <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-green-50 to-blue-50 rounded-3xl border border-green-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-blue-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <FireIcon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Character Excellence</h3>
              <p className="text-gray-700 leading-relaxed">
                Developing the highest standards of integrity, wisdom, and spiritual maturity for effective ministry.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-12 rounded-3xl shadow-2xl animate-fade-in-up">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">Become a Master Guide!</h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-3xl mx-auto leading-relaxed text-justify">
            Join an elite group of master mentors who are shaping the future of youth ministry and developing the next generation of leaders through wisdom, guidance, and spiritual excellence.
          </p>
          <div className="flex justify-center">
            <button 
              onClick={handleContactLeaders}
              className="border-3 border-white text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-indigo-600 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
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

export default MasterGuideClub;
