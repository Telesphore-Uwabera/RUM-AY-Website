import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  HeartIcon, 
  ShareIcon, 
  EyeIcon, 
  BookOpenIcon, 
  CalendarIcon,
  BookOpenIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';
import apiService from '../services/api';

const DailyDevotion = () => {
  const navigate = useNavigate();
  const [devotion, setDevotion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [liked, setLiked] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchTodaysDevotion();
  }, []);

  const fetchTodaysDevotion = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await apiService.getTodaysDevotion();
      
      if (response.success && response.data) {
        setDevotion(response.data);
      } else {
        // If no today's devotion, get the latest devotion
        const latestResponse = await apiService.getAllDevotions({ limit: 1 });
        if (latestResponse.success && latestResponse.data.length > 0) {
          setDevotion(latestResponse.data[0]);
        } else {
          setError('No devotion available');
        }
      }
    } catch (err) {
      console.error('Error fetching today\'s devotion:', err);
      setError('Failed to load devotion');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (actionLoading || !devotion) return;
    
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
    if (!devotion) return;
    
    try {
      await apiService.shareDevotion(devotion._id);
      setDevotion(prev => ({
        ...prev,
        shares: prev.shares + 1
      }));
    } catch (error) {
      console.error('Error sharing devotion:', error);
    }
  };

  const getDevotionImage = () => {
    if (devotion?.images && devotion.images.length > 0) {
      return devotion.images[0].url;
    }
    return '/20221227_175934.webp';
  };

  const getDevotionExcerpt = () => {
    if (devotion?.content) {
      const firstParagraph = devotion.content.split('\n')[0];
      return firstParagraph.length > 200 
        ? firstParagraph.substring(0, 200) + '...'
        : firstParagraph;
    }
    return 'A meaningful devotion to strengthen your faith journey.';
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
          <span className="ml-3">Loading today's devotion...</span>
        </div>
      </div>
    );
  }

  if (error || !devotion) {
    return (
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white">
        <div className="text-center">
          <BookOpenIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-semibold mb-2">No Devotion Available</h3>
          <p className="text-purple-100 mb-4">Check back later for today's spiritual inspiration.</p>
          <button
            onClick={() => navigate('/devotions')}
            className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors"
          >
            Browse All Devotions
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl overflow-hidden shadow-xl">
      {/* Header */}
      <div className="p-8 text-white">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 p-3 rounded-full">
              <BookOpenIcon className="h-8 w-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Today's Devotion</h2>
              <div className="flex items-center text-purple-100 text-sm">
                <CalendarIcon className="h-4 w-4 mr-2" />
                {new Date(devotion.date || devotion.createdAt).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </div>
          </div>
          
          <button
            onClick={() => navigate('/devotions')}
            className="flex items-center text-white/80 hover:text-white transition-colors"
          >
            <span className="mr-2">View All</span>
            <ArrowRightIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Devotion Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image */}
          <div className="relative">
            <img
              src={getDevotionImage()}
              alt={devotion.title}
              className="w-full h-64 object-cover rounded-xl shadow-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-xl"></div>
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-xl font-bold text-white mb-2">{devotion.title}</h3>
              {devotion.category && (
                <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {devotion.category}
                </span>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="space-y-4">
            {/* Scripture */}
            {devotion.scripture && devotion.scripture.reference && (
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <h4 className="text-lg font-semibold mb-2 flex items-center"><BookOpenIcon className="w-5 h-5 mr-2" /> Scripture</h4>
                <p className="text-purple-100 font-medium mb-2">{devotion.scripture.reference}</p>
                <blockquote className="text-white italic text-sm">
                  "{devotion.scripture.text}"
                </blockquote>
              </div>
            )}

            {/* Theme */}
            {devotion.theme && (
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <h4 className="text-lg font-semibold mb-2">Theme</h4>
                <p className="text-purple-100">{devotion.theme}</p>
              </div>
            )}

            {/* Excerpt */}
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <h4 className="text-lg font-semibold mb-2">Reflection</h4>
              <p className="text-purple-100 leading-relaxed">
                {getDevotionExcerpt()}
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-4">
              <div className="flex items-center space-x-6">
                <button
                  onClick={handleLike}
                  disabled={actionLoading || liked}
                  className={`flex items-center transition-colors ${
                    liked 
                      ? 'text-red-200' 
                      : 'text-purple-100 hover:text-white'
                  } ${actionLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <HeartIcon className={`h-5 w-5 mr-2 ${liked ? 'fill-current' : ''}`} />
                  <span className="text-sm">{liked ? 'Liked' : 'Like'}</span>
                  {devotion.likes > 0 && (
                    <span className="ml-1 text-sm">({devotion.likes})</span>
                  )}
                </button>
                <button
                  onClick={handleShare}
                  className="flex items-center text-purple-100 hover:text-white transition-colors"
                >
                  <ShareIcon className="h-5 w-5 mr-2" />
                  <span className="text-sm">Share</span>
                  {devotion.shares > 0 && (
                    <span className="ml-1 text-sm">({devotion.shares})</span>
                  )}
                </button>
                <div className="flex items-center text-purple-100">
                  <EyeIcon className="h-5 w-5 mr-2" />
                  <span className="text-sm">{devotion.views || 0} views</span>
                </div>
              </div>
              
              <button
                onClick={() => navigate(`/devotions/${devotion._id}`)}
                className="bg-white/20 hover:bg-white/30 px-6 py-3 rounded-lg transition-colors font-medium"
              >
                Read Full Devotion
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyDevotion;
