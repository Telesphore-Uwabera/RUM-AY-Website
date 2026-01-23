import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeftIcon, CalendarIcon, UserIcon, HeartIcon, ShareIcon, BookOpenIcon, AdjustmentsHorizontalIcon, EyeIcon, HandRaisedIcon } from '@heroicons/react/24/outline';
import apiService from '../services/api';
import SEO from './SEO';

const DevotionDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [devotion, setDevotion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [liked, setLiked] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchDevotion();
  }, [id]);

  const fetchDevotion = async () => {
    try {
      setLoading(true);
      const response = await apiService.getDevotionById(id);
      
      if (response.success) {
        setDevotion(response.data);
      } else {
        setError('Devotion not found');
      }
    } catch (err) {
      console.error('Error fetching devotion:', err);
      setError('Failed to load devotion');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (actionLoading) return;
    
    try {
      setActionLoading(true);
      const response = await apiService.likeDevotion(devotion._id);
      
      if (response.success) {
        setLiked(true);
        setDevotion(prev => ({
          ...prev,
          likes: prev.likes + 1
        }));
      }
    } catch (error) {
      console.error('Error liking devotion:', error);
    } finally {
      setActionLoading(false);
    }
  };

  const handleShare = async () => {
    try {
      // First, increment share count
      await apiService.shareDevotion(devotion._id);
      
      if (navigator.share) {
        navigator.share({
          title: devotion.title,
          text: devotion.content.substring(0, 100) + '...',
          url: window.location.href
        });
      } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard!');
      }
      
      // Update share count
      setDevotion(prev => ({
        ...prev,
        shares: prev.shares + 1
      }));
    } catch (error) {
      console.error('Error sharing devotion:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (error || !devotion) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Devotion Not Found</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => navigate('/')}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const description =
    devotion.shortDescription ||
    devotion.content?.substring(0, 160) ||
    'Read this Adventist Youth Rwanda devotion for encouragement and spiritual growth.';
  const heroImage =
    devotion.images && devotion.images.length > 0
      ? devotion.images[0].url
      : 'https://rum-ay-website.vercel.app/20221227_175934.webp';
  const canonicalPath = `/devotions/${devotion.slug || devotion._id}`;

  return (
    <>
      <SEO
        title={devotion.title}
        description={description}
        url={canonicalPath}
        type="article"
        image={heroImage}
        keywords={[
          devotion.title,
          devotion.category,
          devotion.targetAudience,
          'Adventist Youth devotion',
          'Rwanda Union Mission devotion',
        ].filter(Boolean)}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: devotion.title,
          image: heroImage,
          datePublished: devotion.date || devotion.createdAt,
          dateModified: devotion.updatedAt || devotion.createdAt,
          description,
          author: devotion.author
            ? {
                '@type': 'Person',
                name: devotion.author.name || devotion.author,
              }
            : {
                '@type': 'Organization',
                name: 'Adventist Youth Rwanda Union Mission',
              },
          articleSection: devotion.category || 'Devotions',
          mainEntityOfPage: `https://rum-ay-website.vercel.app${canonicalPath}`,
        }}
      />
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-purple-600 hover:text-purple-800 mb-6 transition-colors"
        >
          <ArrowLeftIcon className="h-5 w-5 mr-2" />
          Back to Devotions
        </button>

        {/* Devotion Content */}
        <article className="bg-white rounded-2xl shadow-xl overflow-hidden border border-purple-100">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-8 text-white">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className="bg-white/20 p-3 rounded-full">
                  <HeartIcon className="h-8 w-8" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold mb-2">{devotion.title}</h1>
                  <div className="flex items-center space-x-6 text-purple-100">
                    <div className="flex items-center">
                      <UserIcon className="h-5 w-5 mr-2" />
                      <span>{devotion.author || 'AY Rwanda'}</span>
                    </div>
                    <div className="flex items-center">
                      <CalendarIcon className="h-5 w-5 mr-2" />
                      <span>{new Date(devotion.date || devotion.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>
              <button
                onClick={handleShare}
                className="bg-white/20 hover:bg-white/30 p-3 rounded-full transition-colors"
              >
                <ShareIcon className="h-6 w-6" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Scripture Section */}
            {devotion.scripture && devotion.scripture.reference && (
              <div className="mb-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border-l-4 border-purple-500">
                <h3 className="text-lg font-semibold text-purple-800 mb-3 flex items-center">
                  <BookOpenIcon className="w-5 h-5 mr-2" />
                  Scripture Reading
                </h3>
                <p className="text-purple-700 font-medium mb-3">{devotion.scripture.reference}</p>
                <blockquote className="text-gray-700 italic text-lg leading-relaxed">
                  "{devotion.scripture.text}"
                </blockquote>
                {devotion.scripture.version && (
                  <p className="text-sm text-purple-600 mt-2">— {devotion.scripture.version}</p>
                )}
              </div>
            )}

            {/* Theme */}
            {devotion.theme && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Theme</h3>
                <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{devotion.theme}</p>
              </div>
            )}

            {/* Main Content */}
            <div className="prose prose-lg max-w-none">
              <div 
                className="text-gray-800 leading-relaxed text-justify"
                style={{ 
                  lineHeight: '1.8',
                  fontSize: '18px',
                  fontFamily: 'Georgia, serif'
                }}
                dangerouslySetInnerHTML={{ 
                  __html: devotion.content.replace(/\n/g, '<br><br>') 
                }}
              />
            </div>

            {/* Prayer Points */}
            {devotion.prayerPoints && devotion.prayerPoints.length > 0 && (
              <div className="mt-8 p-6 bg-blue-50 rounded-xl">
                <h3 className="text-lg font-semibold text-blue-800 mb-4 flex items-center">
                  <HandRaisedIcon className="w-5 h-5 mr-2 text-blue-600" />
                  Prayer Points
                </h3>
                <ul className="space-y-2">
                  {devotion.prayerPoints.map((point, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span className="text-blue-700">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Reflection Questions */}
            {devotion.reflectionQuestions && devotion.reflectionQuestions.length > 0 && (
              <div className="mt-8 p-6 bg-green-50 rounded-xl">
                <h3 className="text-lg font-semibold text-green-800 mb-4 flex items-center">
                  <span className="mr-2">💭</span>
                  Reflection Questions
                </h3>
                <ol className="space-y-3">
                  {devotion.reflectionQuestions.map((question, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-green-600 mr-3 font-medium">{index + 1}.</span>
                      <span className="text-green-700">{question}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Action Steps */}
            {devotion.actionSteps && devotion.actionSteps.length > 0 && (
              <div className="mt-8 p-6 bg-orange-50 rounded-xl">
                <h3 className="text-lg font-semibold text-orange-800 mb-4 flex items-center">
                  <AdjustmentsHorizontalIcon className="w-5 h-5 mr-2" />
                  Action Steps
                </h3>
                <ul className="space-y-2">
                  {devotion.actionSteps.map((step, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-orange-600 mr-2">✓</span>
                      <span className="text-orange-700">{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tags */}
            {devotion.tags && devotion.tags.length > 0 && (
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-medium text-gray-500 mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {devotion.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-6">
                  <button 
                    onClick={handleLike}
                    disabled={actionLoading || liked}
                    className={`flex items-center transition-colors ${
                      liked 
                        ? 'text-red-500' 
                        : 'text-purple-600 hover:text-purple-800'
                    } ${actionLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <HeartIcon className={`h-5 w-5 mr-2 ${liked ? 'fill-current' : ''}`} />
                    <span>{liked ? 'Liked' : 'Like'}</span>
                    {devotion.likes > 0 && (
                      <span className="ml-1 text-sm">({devotion.likes})</span>
                    )}
                  </button>
                  <button 
                    onClick={handleShare}
                    className="flex items-center text-purple-600 hover:text-purple-800 transition-colors"
                  >
                    <ShareIcon className="h-5 w-5 mr-2" />
                    <span>Share</span>
                    {devotion.shares > 0 && (
                      <span className="ml-1 text-sm">({devotion.shares})</span>
                    )}
                  </button>
                </div>
                <div className="text-sm text-gray-500">
                  {devotion.views > 0 && (
                    <span className="mr-4 flex items-center"><EyeIcon className="w-4 h-4 mr-1" /> {devotion.views} views</span>
                  )}
                  Published on {new Date(devotion.date || devotion.createdAt).toLocaleDateString()}
                </div>
              </div>
              
              {/* Author Information */}
              {devotion.author && devotion.author.name && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">About the Author</h4>
                  <div className="flex items-start space-x-3">
                    {devotion.author.image && (
                      <img 
                        src={devotion.author.image} 
                        alt={devotion.author.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    )}
                    <div>
                      <p className="font-medium text-gray-900">{devotion.author.name}</p>
                      {devotion.author.title && (
                        <p className="text-sm text-gray-600">{devotion.author.title}</p>
                      )}
                      {devotion.author.bio && (
                        <p className="text-sm text-gray-700 mt-1">{devotion.author.bio}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </article>

        {/* Related Devotions */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">More Devotions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* This would typically show related devotions */}
            <div className="bg-white rounded-lg shadow-md p-6 border border-purple-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Daily Inspiration</h3>
              <p className="text-gray-600 text-sm">Find more inspiring devotions to strengthen your faith journey.</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 border border-purple-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Weekly Study</h3>
              <p className="text-gray-600 text-sm">Join our weekly Bible study groups for deeper understanding.</p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default DevotionDetail;
