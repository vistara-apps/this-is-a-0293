import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Eye, 
  Heart, 
  Share, 
  MessageCircle,
  Download,
  Calendar,
  Filter,
  RefreshCw
} from 'lucide-react';
import { useAnalytics } from '../hooks/useAnalytics.js';

const CampaignDashboard = ({ userId }) => {
  const [dateRange, setDateRange] = useState('30d');
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  
  const {
    dashboardData,
    isLoading,
    error,
    metrics,
    topCreatives,
    platformBreakdown,
    fetchDashboardAnalytics,
    exportAnalytics,
    generateMockData
  } = useAnalytics(userId);

  // Generate mock data for demo purposes
  useEffect(() => {
    if (!dashboardData && userId) {
      generateMockData();
    }
  }, [userId, dashboardData, generateMockData]);

  const handleRefresh = () => {
    fetchDashboardAnalytics(dateRange);
  };

  const handleExport = async (format) => {
    try {
      await exportAnalytics(format, dateRange);
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <RefreshCw className="w-8 h-8 animate-spin text-primary" />
        <span className="ml-2 text-muted">Loading analytics...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <h3 className="text-red-800 font-semibold mb-2">Error Loading Analytics</h3>
        <p className="text-red-600 text-sm">{error}</p>
        <button
          onClick={handleRefresh}
          className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-text">Campaign Dashboard</h2>
          <p className="text-muted">Track your ad performance across platforms</p>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Date Range Selector */}
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          
          {/* Platform Filter */}
          <select
            value={selectedPlatform}
            onChange={(e) => setSelectedPlatform(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="all">All Platforms</option>
            <option value="instagram">Instagram</option>
            <option value="tiktok">TikTok</option>
          </select>
          
          {/* Refresh Button */}
          <button
            onClick={handleRefresh}
            className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          
          {/* Export Button */}
          <div className="relative group">
            <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export
            </button>
            <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
              <button
                onClick={() => handleExport('csv')}
                className="block w-full px-4 py-2 text-left hover:bg-gray-50 text-sm"
              >
                Export as CSV
              </button>
              <button
                onClick={() => handleExport('json')}
                className="block w-full px-4 py-2 text-left hover:bg-gray-50 text-sm"
              >
                Export as JSON
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      {metrics && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted">Total Impressions</p>
                <p className="text-2xl font-bold text-text">
                  {metrics.totalImpressions.toLocaleString()}
                </p>
              </div>
              <Eye className="w-8 h-8 text-blue-500" />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted">Engagement Rate</p>
                <p className="text-2xl font-bold text-text">{metrics.engagementRate}%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-500" />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted">Total Spent</p>
                <p className="text-2xl font-bold text-text">${metrics.totalSpent}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-purple-500" />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted">Active Campaigns</p>
                <p className="text-2xl font-bold text-text">{metrics.activeCampaigns}</p>
              </div>
              <Calendar className="w-8 h-8 text-orange-500" />
            </div>
          </div>
        </div>
      )}

      {/* Platform Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-text mb-4">Platform Performance</h3>
          <div className="space-y-4">
            {Object.entries(platformBreakdown).map(([platform, stats]) => (
              <div key={platform} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${
                    platform === 'instagram' ? 'bg-pink-500' : 'bg-black'
                  }`}></div>
                  <div>
                    <p className="font-medium text-text capitalize">{platform}</p>
                    <p className="text-sm text-muted">{stats.creatives} creatives</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-text">{stats.impressions.toLocaleString()}</p>
                  <p className="text-sm text-muted">{stats.engagementRate.toFixed(1)}% engagement</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performing Creatives */}
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-text mb-4">Top Performing Creatives</h3>
          <div className="space-y-3">
            {topCreatives.slice(0, 5).map((creative, index) => (
              <div key={creative.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-text capitalize">{creative.platform}</p>
                  <p className="text-sm text-muted">{creative.type}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-text">{creative.metrics?.impressions?.toLocaleString()}</p>
                  <p className="text-sm text-muted">{creative.engagementRate.toFixed(1)}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Campaigns */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-text">Recent Campaigns</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {dashboardData?.campaigns?.map((campaign) => (
              <div key={campaign.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-medium text-text">{campaign.name}</h4>
                    <p className="text-sm text-muted">
                      {campaign.creatives?.length || 0} creatives • ${campaign.spent} spent
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    campaign.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {campaign.status}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {campaign.creatives?.map((creative) => (
                    <div key={creative.id} className="text-center p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm font-medium text-text capitalize">{creative.platform}</p>
                      <div className="mt-2 space-y-1">
                        <div className="flex items-center justify-center gap-1 text-xs text-muted">
                          <Eye className="w-3 h-3" />
                          {creative.metrics?.impressions?.toLocaleString()}
                        </div>
                        <div className="flex items-center justify-center gap-1 text-xs text-muted">
                          <Heart className="w-3 h-3" />
                          {creative.metrics?.likes}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignDashboard;
