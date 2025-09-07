import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeftIcon, CalendarIcon, UserIcon, HeartIcon, ShareIcon } from '@heroicons/react/24/outline';
import apiService from '../services/api';

const DevotionDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [devotion, setDevotion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  const handleShare = () => {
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

  return (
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
            <div className="mt-8 pt-6 border-t border-gray-200 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button className="flex items-center text-purple-600 hover:text-purple-800 transition-colors">
                  <HeartIcon className="h-5 w-5 mr-2" />
                  <span>Like</span>
                </button>
                <button 
                  onClick={handleShare}
                  className="flex items-center text-purple-600 hover:text-purple-800 transition-colors"
                >
                  <ShareIcon className="h-5 w-5 mr-2" />
                  <span>Share</span>
                </button>
              </div>
              <div className="text-sm text-gray-500">
                Published on {new Date(devotion.date || devotion.createdAt).toLocaleDateString()}
              </div>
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
  );
};

export default DevotionDetail;
