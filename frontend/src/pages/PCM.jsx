import React from 'react';
import { useNavigate } from 'react-router-dom';
import pcmImage from '../assets/PCM.webp';
import SEO from '../components/SEO';
import {
  BuildingOfficeIcon,
  AdjustmentsHorizontalIcon,
  UserGroupIcon,
  BookOpenIcon,
  PaintBrushIcon,
  BoltIcon,
  SparklesIcon,
  EyeIcon,
  RocketLaunchIcon,
  TrophyIcon,
  GlobeAltIcon,
  FireIcon
} from '@heroicons/react/24/solid';

const PCM = () => {
  const navigate = useNavigate();

  const handleContactLeaders = () => {
    navigate('/contact');
  };

  return (
    <>
      <SEO
        title="Public Campus Ministries (PCM) Rwanda"
        description="Discover Adventist Youth Rwanda's Public Campus Ministries—supporting students and professionals on public campuses through evangelism, mentorship, and community engagement."
        url="/pcm"
        keywords={[
          'Public Campus Ministries Rwanda',
          'PCM Rwanda',
          'Adventist PCM',
          'Campus ministry Rwanda',
          'Christian student ministry Rwanda',
        ]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Adventist Youth Rwanda Public Campus Ministries',
          url: 'https://rum-ay-website.vercel.app/pcm',
          description:
            'Adventist Youth Rwanda PCM equips students and professionals to share Christ on public campuses and workplaces.',
          areaServed: 'RW',
          memberOf: {
            '@type': 'Organization',
            name: 'Adventist Youth Rwanda Union Mission',
          },
          contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'Ministry Inquiries',
            email: 'info@ayrwandaunion.org',
          },
        }}
      />
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20 animate-fade-in">
          <div className="w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 mx-auto mb-6 sm:mb-8 flex items-center justify-center animate-bounce">
            <img 
              src={pcmImage} 
              alt="Public Campus Ministry" 
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-cyan-600 to-blue-600 mb-4 sm:mb-6 animate-slide-up">
            Public Campus Ministry
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed animate-fade-in-delay font-medium px-4 text-justify">
            A dynamic ministry reaching out to students and young professionals in public campuses and workplaces. 
            Through innovative approaches, we share the gospel and build meaningful relationships in secular environments.
          </p>
          <div className="mt-8 flex justify-center space-x-4">
            <span className="inline-flex items-center px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-sm font-semibold">
              <span className="w-2 h-2 bg-emerald-600 rounded-full mr-2"></span>
              All Ages
            </span>
            <span className="inline-flex items-center px-4 py-2 bg-cyan-100 text-cyan-800 rounded-full text-sm font-semibold">
              <span className="w-2 h-2 bg-cyan-600 rounded-full mr-2"></span>
              Campus & Workplace
            </span>
            <span className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
              <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
              Gospel Outreach
            </span>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* Left Column - About PCM */}
          <div className="space-y-16 animate-slide-in-left">
            <div className="animate-fade-in-up">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full flex items-center justify-center mr-4">
                  <BuildingOfficeIcon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">About PCM</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed mb-8 text-justify">
                Public Campus Ministry (PCM) is a specialized outreach program designed to reach students and young professionals in secular environments. We understand the unique challenges and opportunities of sharing faith in public campuses, workplaces, and other secular settings. Our ministry focuses on building genuine relationships, demonstrating Christ's love through actions, and creating safe spaces for spiritual conversations.
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="animate-slide-in-up-delay p-6 bg-gradient-to-br from-emerald-50 to-cyan-50 rounded-2xl border border-emerald-100">
                  <h3 className="text-xl font-bold text-emerald-700 mb-3">Target Audience</h3>
                  <p className="text-gray-700 font-medium">Students & professionals</p>
                </div>
                <div className="animate-slide-in-up-delay p-6 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl border border-cyan-100">
                  <h3 className="text-xl font-bold text-cyan-700 mb-3">Environment</h3>
                  <p className="text-gray-700 font-medium">Public campuses & workplaces</p>
                </div>
                <div className="animate-slide-in-up-delay p-6 bg-gradient-to-br from-blue-50 to-emerald-50 rounded-2xl border border-blue-100">
                  <h3 className="text-xl font-bold text-blue-700 mb-3">Focus Areas</h3>
                  <p className="text-gray-700 font-medium">Outreach, relationships, evangelism</p>
                </div>
                <div className="animate-slide-in-up-delay p-6 bg-gradient-to-br from-emerald-50 to-cyan-50 rounded-2xl border border-emerald-100">
                  <h3 className="text-xl font-bold text-emerald-700 mb-3">Approach</h3>
                  <p className="text-gray-700 font-medium">Innovative & relational</p>
                </div>
              </div>
            </div>

            {/* Core Areas Section */}
            <div className="animate-fade-in-up">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mr-4">
                  <AdjustmentsHorizontalIcon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">Core Ministry Areas</h2>
              </div>
              <div className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4 animate-slide-in-left p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <UserGroupIcon className="w-5 h-5 text-emerald-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Relationship Building</h4>
                        <p className="text-gray-600 leading-relaxed">Building genuine friendships and trust</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4 animate-slide-in-left p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <BookOpenIcon className="w-5 h-5 text-cyan-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Bible Study Groups</h4>
                        <p className="text-gray-600 leading-relaxed">Creating safe spaces for spiritual discussion</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4 animate-slide-in-left p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <PaintBrushIcon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Creative Outreach</h4>
                        <p className="text-gray-600 leading-relaxed">Innovative ways to share the gospel</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4 animate-slide-in-right p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <BoltIcon className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Campus Events</h4>
                        <p className="text-gray-600 leading-relaxed">Organizing engaging campus activities</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4 animate-slide-in-right p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <SparklesIcon className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Spiritual Growth</h4>
                        <p className="text-gray-600 leading-relaxed">Supporting personal faith development</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4 animate-slide-in-right p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <UserGroupIcon className="w-5 h-5 text-yellow-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Community Support</h4>
                        <p className="text-gray-600 leading-relaxed">Providing practical help and support</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Vision & Mission */}
          <div className="space-y-16 animate-slide-in-right">
            <div className="animate-fade-in-up">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full flex items-center justify-center mr-4">
                  <SparklesIcon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">Our Vision & Mission</h2>
              </div>
              <div className="space-y-8">
                <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-blue-50 to-emerald-50 rounded-3xl border border-blue-200">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse shadow-lg">
                    <EyeIcon className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    To see every campus and workplace transformed by the love of Christ, where students and professionals discover hope, purpose, and eternal life through meaningful relationships and authentic faith.
                  </p>
                </div>
                <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-emerald-50 to-cyan-50 rounded-3xl border border-emerald-200">
                  <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse shadow-lg">
                    <AdjustmentsHorizontalIcon className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    To reach students and professionals in secular environments through innovative outreach, genuine relationships, and creative ministry approaches that demonstrate Christ's love and share the gospel message.
                  </p>
                </div>
                <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-3xl border border-cyan-200">
                  <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-400 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse shadow-lg">
                    <FireIcon className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Values</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Authenticity, innovation, compassion, excellence, and faithfulness in sharing the gospel and building meaningful relationships in secular environments.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ministry Excellence Section - Full Width */}
        <div className="mb-20 animate-fade-in-up">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-6">
                <RocketLaunchIcon className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                Ministry Excellence Program
              </h2>
            </div>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Our comprehensive approach to effective campus and workplace ministry through innovative strategies and authentic relationships.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl border border-purple-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrophyIcon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Innovation Awards</h3>
              <p className="text-gray-700 leading-relaxed">
                Recognition for creative and effective ministry approaches in secular environments.
              </p>
            </div>
            
            <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-blue-50 to-teal-50 rounded-3xl border border-blue-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <GlobeAltIcon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Global Impact</h3>
              <p className="text-gray-700 leading-relaxed">
                Connecting with PCM ministries worldwide and sharing best practices for effective outreach.
              </p>
            </div>
            
            <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-green-50 to-blue-50 rounded-3xl border border-green-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-blue-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <FireIcon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Ministry Excellence</h3>
              <p className="text-gray-700 leading-relaxed">
                Developing the highest standards of effectiveness, authenticity, and impact in secular ministry.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-emerald-600 via-cyan-600 to-blue-600 text-white p-12 rounded-3xl shadow-2xl animate-fade-in-up">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">Join Our Campus Ministry!</h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-3xl mx-auto leading-relaxed text-justify">
            Be part of a dynamic ministry that's reaching students and professionals in secular environments with the love of Christ and the hope of the gospel.
          </p>
          <div className="flex justify-center">
            <button
              onClick={handleContactLeaders}
              className="border-3 border-white text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-emerald-600 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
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

export default PCM;
