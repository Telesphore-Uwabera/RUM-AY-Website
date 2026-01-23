import React from 'react';
import { useNavigate } from 'react-router-dom';
import adventurersImage from '../assets/Adventurer-Club.webp';
import SEO from '../components/SEO';
import { 
  StarIcon, 
  PaintBrushIcon, 
  MusicalNoteIcon, 
  BookOpenIcon, 
  UserIcon, 
  SparklesIcon, 
  UserGroupIcon, 
  HeartIcon, 
  HomeIcon,
  RocketLaunchIcon
} from '@heroicons/react/24/solid';

const AdventurersClub = () => {
  const navigate = useNavigate();

  const handleContactLeaders = () => {
    navigate('/contact');
  };

  return (
    <>
      <SEO
        title="Adventurers Club Rwanda"
        description="Join the Adventurers Club in Rwanda Union Mission—fun, faith-filled experiences for children aged 4–9 to grow spiritually, socially, and physically."
        url="/clubs/adventurers"
        keywords={[
          'Adventurers Club Rwanda',
          'Adventist Adventurers Rwanda',
          'Children ministry Rwanda',
          'Seventh-day Adventist Adventurers',
        ]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'EducationalOrganization',
          name: 'Adventist Youth Rwanda Adventurers Club',
          url: 'https://rum-ay-website.vercel.app/clubs/adventurers',
          description:
            'Adventurers Club provides faith-based activities for children aged 4–9 within Adventist Youth Rwanda Union Mission.',
          areaServed: 'RW',
          parentOrganization: {
            '@type': 'Organization',
            name: 'Adventist Youth Rwanda Union Mission',
          },
          audience: {
            '@type': 'PeopleAudience',
            suggestedMinAge: 4,
            suggestedMaxAge: 9,
          },
        }}
      />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20 animate-fade-in">
          <div className="w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 mx-auto mb-6 sm:mb-8 flex items-center justify-center animate-bounce">
            <img 
              src={adventurersImage} 
              alt="Adventurers Club" 
              className="w-full h-full object-contain bg-transparent"
              style={{ 
                filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))'
              }}
              onError={(e) => {
                console.error('Failed to load Adventurers Club image:', adventurersImage);
                e.target.style.display = 'none';
              }}
              onLoad={() => console.log('Successfully loaded Adventurers Club image')}
            />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 mb-4 sm:mb-6 animate-slide-up">
            Adventurers Club
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed animate-fade-in-delay font-medium px-4 text-justify">
            A magical journey for children aged 4–9 that builds faith, character, and family values. 
            Through fun activities, they learn about Jesus and healthy living in a safe, nurturing environment.
          </p>
          <div className="mt-8 flex justify-center space-x-4">
            <span className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
              <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
              Ages 4-9
            </span>
            <span className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-semibold">
              <span className="w-2 h-2 bg-purple-600 rounded-full mr-2"></span>
              Weekly Meetings
            </span>
            <span className="inline-flex items-center px-4 py-2 bg-pink-100 text-pink-800 rounded-full text-sm font-semibold">
              <span className="w-2 h-2 bg-pink-600 rounded-full mr-2"></span>
              Faith & Fun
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
                  <StarIcon className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">About Our Club</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed mb-8 text-justify">
                The Adventurers Club is designed specifically for children aged 4-9 years old. This is a crucial age where children are developing their understanding of the world, building friendships, and forming their character. Our club provides a safe, fun, and nurturing environment where children can grow spiritually, socially, and emotionally.
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="animate-slide-in-up-delay p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl border border-blue-100">
                  <h3 className="text-xl font-bold text-blue-700 mb-3">Age Group</h3>
                  <p className="text-gray-700 font-medium">4-9 years old</p>
                </div>
                <div className="animate-slide-in-up-delay p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-100">
                  <h3 className="text-xl font-bold text-purple-700 mb-3">Meeting Frequency</h3>
                  <p className="text-gray-700 font-medium">Weekly meetings</p>
                </div>
                <div className="animate-slide-in-up-delay p-6 bg-gradient-to-br from-pink-50 to-blue-50 rounded-2xl border border-pink-100">
                  <h3 className="text-xl font-bold text-pink-700 mb-3">Focus Areas</h3>
                  <p className="text-gray-700 font-medium">Faith, character, family values</p>
                </div>
                <div className="animate-slide-in-up-delay p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl border border-blue-100">
                  <h3 className="text-xl font-bold text-blue-700 mb-3">Activities</h3>
                  <p className="text-gray-700 font-medium">Fun, interactive learning</p>
                </div>
              </div>
            </div>

            {/* Activities Section */}
            <div className="animate-fade-in-up">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mr-4">
                  <PaintBrushIcon className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">What We Do</h2>
              </div>
              <div className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4 animate-slide-in-left p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                        <PaintBrushIcon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Creative Arts & Crafts</h4>
                        <p className="text-gray-600 leading-relaxed">Bible story crafts, nature projects, and creative expression</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4 animate-slide-in-left p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                        <MusicalNoteIcon className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Music & Singing</h4>
                        <p className="text-gray-600 leading-relaxed">Christian songs, musical games, and rhythm activities</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4 animate-slide-in-left p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                        <BookOpenIcon className="w-5 h-5 text-yellow-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Bible Stories</h4>
                        <p className="text-gray-600 leading-relaxed">Interactive Bible lessons and character-building stories</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4 animate-slide-in-right p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                        <UserIcon className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Games & Activities</h4>
                        <p className="text-gray-600 leading-relaxed">Team games, outdoor activities, and fun challenges</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4 animate-slide-in-right p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                        <SparklesIcon className="w-5 h-5 text-red-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Nature & Health</h4>
                        <p className="text-gray-600 leading-relaxed">Learning about God's creation and healthy living</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4 animate-slide-in-right p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                        <UserGroupIcon className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">Friendship Building</h4>
                        <p className="text-gray-600 leading-relaxed">Developing social skills and building lasting friendships</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Values Section */}
          <div className="space-y-16 animate-slide-in-right">
            <div className="animate-fade-in-up">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mr-4">
                  <SparklesIcon className="w-6 h-6 text-pink-600" />
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">Our Core Values</h2>
              </div>
              <div className="space-y-8">
                <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-pink-50 to-red-50 rounded-3xl border border-pink-200">
                  <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                    <HeartIcon className="w-12 h-12 text-pink-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Faith in Christ</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Building a strong foundation of faith through age-appropriate Bible learning and prayer.
                  </p>
                </div>
                <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl border border-blue-200">
                  <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                    <StarIcon className="w-12 h-12 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Character Development</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Teaching values like honesty, kindness, respect, and responsibility through stories and activities.
                  </p>
                </div>
                <div className="text-center animate-slide-in-up-delay p-8 bg-gradient-to-br from-green-50 to-blue-50 rounded-3xl border border-green-200">
                  <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                    <HomeIcon className="w-12 h-12 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Family Values</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Strengthening family bonds and teaching the importance of love, unity, and support.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white p-12 rounded-3xl shadow-2xl animate-fade-in-up">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">Start Your Child's Adventure Today!</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed text-justify">
            Give your child the gift of faith, friendship, and fun in a safe, nurturing environment where they can discover, learn, and grow.
          </p>
          <div className="flex justify-center">
            <button 
              onClick={handleContactLeaders}
              className="border-3 border-white text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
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

export default AdventurersClub;
