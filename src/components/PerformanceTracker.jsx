import React from 'react';
import { TrendingUp, Eye, Heart, Share, MessageCircle, BarChart3 } from 'lucide-react';

const PerformanceTracker = ({ ads }) => {
  const totalMetrics = ads.reduce((acc, ad) => ({
    impressions: acc.impressions + ad.performanceMetrics.impressions,
    likes: acc.likes + ad.performanceMetrics.likes,
    shares: acc.shares + ad.performanceMetrics.shares,
    comments: acc.comments + ad.performanceMetrics.comments,
  }), { impressions: 0, likes: 0, shares: 0, comments: 0 });

  const bestPerforming = ads.reduce((best, current) => 
    current.performanceMetrics.impressions > best.performanceMetrics.impressions ? current : best
  , ads[0]);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Overview Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-blue-50 p-4 sm:p-6 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-blue-600">Total Impressions</p>
              <p className="text-lg sm:text-2xl font-bold text-blue-900">
                {totalMetrics.impressions.toLocaleString()}
              </p>
            </div>
            <Eye className="w-5 h-5 sm:w-8 sm:h-8 text-blue-500" />
          </div>
        </div>
        
        <div className="bg-red-50 p-4 sm:p-6 rounded-lg border border-red-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-red-600">Total Likes</p>
              <p className="text-lg sm:text-2xl font-bold text-red-900">
                {totalMetrics.likes.toLocaleString()}
              </p>
            </div>
            <Heart className="w-5 h-5 sm:w-8 sm:h-8 text-red-500" />
          </div>
        </div>
        
        <div className="bg-green-50 p-4 sm:p-6 rounded-lg border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-green-600">Total Shares</p>
              <p className="text-lg sm:text-2xl font-bold text-green-900">
                {totalMetrics.shares.toLocaleString()}
              </p>
            </div>
            <Share className="w-5 h-5 sm:w-8 sm:h-8 text-green-500" />
          </div>
        </div>
        
        <div className="bg-purple-50 p-4 sm:p-6 rounded-lg border border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-purple-600">Total Comments</p>
              <p className="text-lg sm:text-2xl font-bold text-purple-900">
                {totalMetrics.comments.toLocaleString()}
              </p>
            </div>
            <MessageCircle className="w-5 h-5 sm:w-8 sm:h-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Best Performing Ad */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-4 sm:p-6 rounded-lg border-2 border-primary/20">
        <div className="flex items-center mb-4">
          <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-primary mr-2" />
          <h3 className="text-lg sm:text-xl font-semibold text-text">Best Performing Creative</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div>
            <h4 className="font-medium text-text mb-2">
              {bestPerforming.title || `Creative ${bestPerforming.id}`}
            </h4>
            <p className="text-sm text-muted mb-4">
              Platform: <span className="font-medium capitalize">{bestPerforming.platform}</span>
            </p>
            <p className="text-sm text-muted line-clamp-3">
              {bestPerforming.adCopy}
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="text-center p-3 bg-surface rounded-lg">
              <p className="text-lg sm:text-xl font-bold text-primary">
                {bestPerforming.performanceMetrics.impressions.toLocaleString()}
              </p>
              <p className="text-xs sm:text-sm text-muted">Impressions</p>
            </div>
            <div className="text-center p-3 bg-surface rounded-lg">
              <p className="text-lg sm:text-xl font-bold text-accent">
                {((bestPerforming.performanceMetrics.likes / bestPerforming.performanceMetrics.impressions) * 100).toFixed(1)}%
              </p>
              <p className="text-xs sm:text-sm text-muted">Engagement</p>
            </div>
          </div>
        </div>
      </div>

      {/* Individual Ad Performance */}
      <div>
        <div className="flex items-center mb-4 sm:mb-6">
          <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-text mr-2" />
          <h3 className="text-lg sm:text-xl font-semibold text-text">Individual Performance</h3>
        </div>
        
        <div className="space-y-3 sm:space-y-4">
          {ads.map((ad, index) => (
            <div key={index} className="bg-surface p-4 sm:p-6 rounded-lg border border-gray-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                <div>
                  <h4 className="font-medium text-text">
                    {ad.title || `Creative ${ad.id}`}
                  </h4>
                  <p className="text-sm text-muted capitalize">
                    {ad.platform} • Posted {new Date().toLocaleDateString()}
                  </p>
                </div>
                <div className="mt-2 sm:mt-0">
                  <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                    Active
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                <div className="text-center p-2 sm:p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm sm:text-base font-semibold text-text">
                    {ad.performanceMetrics.impressions.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted">Impressions</p>
                </div>
                <div className="text-center p-2 sm:p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm sm:text-base font-semibold text-text">
                    {ad.performanceMetrics.likes}
                  </p>
                  <p className="text-xs text-muted">Likes</p>
                </div>
                <div className="text-center p-2 sm:p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm sm:text-base font-semibold text-text">
                    {ad.performanceMetrics.shares}
                  </p>
                  <p className="text-xs text-muted">Shares</p>
                </div>
                <div className="text-center p-2 sm:p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm sm:text-base font-semibold text-text">
                    {ad.performanceMetrics.comments}
                  </p>
                  <p className="text-xs text-muted">Comments</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PerformanceTracker;