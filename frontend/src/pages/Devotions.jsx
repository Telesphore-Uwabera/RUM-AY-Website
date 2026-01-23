import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MagnifyingGlassIcon, 
  FunnelIcon, 
  HeartIcon, 
  ShareIcon,
  EyeIcon,
  CalendarIcon,
  UserIcon,
  BookOpenIcon
} from '@heroicons/react/24/outline';
import apiService from '../services/api';
import SEO from '../components/SEO';

const Devotions = () => {
  const navigate = useNavigate();
  const [devotions, setDevotions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedAudience, setSelectedAudience] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    'all', 'Daily', 'Weekly', 'Special', 'Seasonal', 'Youth', 'Leadership', 'Family'
  ];

  const audiences = [
    'all', 'All', 'Adventurers', 'Pathfinders', 'Ambassadors', 'Master Guide', 'PCM', 'Leaders', 'Parents'
  ];

  const sortOptions = [
    { value: 'date', label: 'Date (Newest)' },
    { value: 'title', label: 'Title (A-Z)' },
    { value: 'likes', label: 'Most Liked' },
    { value: 'views', label: 'Most Viewed' }
  ];

  useEffect(() => {
    fetchDevotions();
  }, [selectedCategory, selectedAudience, sortBy]);

  const fetchDevotions = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const params = {
        limit: 20,
        ...(selectedCategory !== 'all' && { category: selectedCategory }),
        ...(selectedAudience !== 'all' && { targetAudience: selectedAudience }),
        ...(searchTerm && { search: searchTerm }),
        sortBy
      };

      const response = await apiService.getAllDevotions(params);
      
      if (response.success) {
        setDevotions(response.data);
      } else {
        setError('Failed to fetch devotions');
      }
    } catch (err) {
      console.error('Error fetching devotions:', err);
      setError('Failed to load devotions');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchDevotions();
  };

  const handleLike = async (devotionId) => {
    try {
      const response = await apiService.likeDevotion(devotionId);
      if (response.success) {
        setDevotions(prev => 
          prev.map(devotion => 
            devotion._id === devotionId 
              ? { ...devotion, likes: devotion.likes + 1 }
              : devotion
          )
        );
      }
    } catch (error) {
      console.error('Error liking devotion:', error);
    }
  };

  const handleShare = async (devotionId) => {
    try {
      await apiService.shareDevotion(devotionId);
      setDevotions(prev => 
        prev.map(devotion => 
          devotion._id === devotionId 
            ? { ...devotion, shares: devotion.shares + 1 }
            : devotion
        )
      );
    } catch (error) {
      console.error('Error sharing devotion:', error);
    }
  };

  const getDevotionImage = (devotion) => {
    if (devotion.images && devotion.images.length > 0) {
      return devotion.images[0].url;
    }
    return '/20221227_175934.webp';
  };

  const getDevotionExcerpt = (devotion) => {
    if (devotion.content) {
      const firstParagraph = devotion.content.split('\n')[0];
      return firstParagraph.length > 150 
        ? firstParagraph.substring(0, 150) + '...'
        : firstParagraph;
    }
    return 'A meaningful devotion to strengthen your faith journey.';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  const structuredDevotions = devotions
    .filter((devotion) => devotion && devotion._id)
    .slice(0, 10)
    .map((devotion) => ({
    '@type': 'Article',
    headline: devotion.title,
    datePublished: devotion.date || devotion.createdAt,
    author: devotion.author
      ? {
          '@type': 'Person',
          name: devotion.author.name || 'Adventist Youth Rwanda',
        }
      : {
          '@type': 'Organization',
          name: 'Adventist Youth Rwanda Union Mission',
        },
    image:
      devotion.images && devotion.images.length > 0
        ? devotion.images[0].url
        : 'https://rum-ay-website.vercel.app/20221227_175934.webp',
    description: getDevotionExcerpt(devotion),
    url: `https://rum-ay-website.vercel.app/devotions/${devotion._id}`,
  }));

  return (
    <>
      <SEO
        title="Youth Devotions – Daily Inspiration"
        description="Read Adventist Youth Rwanda daily devotions tailored for Adventurers, Pathfinders, Ambassadors, Master Guides, and PCM leaders."
        url="/devotions"
        type="article"
        keywords={[
          'Adventist Youth devotions',
          'RUM AY daily devotion',
          'Christian youth devotion Rwanda',
          'Seventh-day Adventist devotionals',
        ]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Adventist Youth Rwanda Devotions',
          description:
            'Daily and weekly devotionals for Adventist Youth Rwanda Union Mission members and leaders.',
          url: 'https://rum-ay-website.vercel.app/devotions',
          hasPart: structuredDevotions,
        }}
      />
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Youth Devotions</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Daily spiritual nourishment for young hearts and minds. Find inspiration, guidance, and strength in God's word.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <form onSubmit={handleSearch} className="flex-1">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search devotions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </form>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              <FunnelIcon className="h-5 w-5 mr-2" />
              Filters
            </button>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>
                        {category === 'all' ? 'All Categories' : category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Target Audience</label>
                  <select
                    value={selectedAudience}
                    onChange={(e) => setSelectedAudience(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    {audiences.map(audience => (
                      <option key={audience} value={audience}>
                        {audience === 'all' ? 'All Audiences' : audience}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    {sortOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        {error ? (
          <div className="text-center py-12">
            <div className="text-red-500 text-lg mb-4">{error}</div>
            <button
              onClick={fetchDevotions}
              className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : devotions.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg mb-4">No devotions found</div>
            <p className="text-gray-400">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {devotions.map((devotion) => (
              <div
                key={devotion._id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full flex flex-col"
              >
                {/* Image */}
                <div className="relative h-48">
                  <img
                    src={getDevotionImage(devotion)}
                    alt={devotion.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    {devotion.category && (
                      <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {devotion.category}
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white mb-2">{devotion.title}</h3>
                    <div className="flex items-center text-purple-200 text-sm">
                      <CalendarIcon className="h-4 w-4 mr-2" />
                      {new Date(devotion.date || devotion.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <p className="text-gray-600 mb-4 line-clamp-3 flex-grow">
                    {getDevotionExcerpt(devotion)}
                  </p>

                  {devotion.scripture && devotion.scripture.reference && (
                    <div className="mb-4 p-3 bg-purple-50 rounded-lg">
                      <p className="text-purple-700 text-sm font-medium flex items-center">
                        <BookOpenIcon className="w-4 h-4 mr-1" /> {devotion.scripture.reference}
                      </p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => handleLike(devotion._id)}
                        className="flex items-center text-gray-500 hover:text-red-500 transition-colors"
                      >
                        <HeartIcon className="h-5 w-5 mr-1" />
                        <span className="text-sm">{devotion.likes || 0}</span>
                      </button>
                      <button
                        onClick={() => handleShare(devotion._id)}
                        className="flex items-center text-gray-500 hover:text-blue-900 transition-colors"
                      >
                        <ShareIcon className="h-5 w-5 mr-1" />
                        <span className="text-sm">{devotion.shares || 0}</span>
                      </button>
                      <div className="flex items-center text-gray-500">
                        <EyeIcon className="h-5 w-5 mr-1" />
                        <span className="text-sm">{devotion.views || 0}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => navigate(`/devotions/${devotion._id}`)}
                      className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium"
                    >
                      Read More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      </div>
    </>
  );
};

export default Devotions;
