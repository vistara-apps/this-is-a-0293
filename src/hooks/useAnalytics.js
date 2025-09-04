import { useState, useCallback, useEffect } from 'react';
import { analyticsAPI } from '../api/endpoints.js';

export function useAnalytics(userId) {
  const [dashboardData, setDashboardData] = useState(null);
  const [platformComparison, setPlatformComparison] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch dashboard analytics
  const fetchDashboardAnalytics = useCallback(async (dateRange = '30d') => {
    if (!userId) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const { data } = await analyticsAPI.getDashboardAnalytics(userId, dateRange);
      setDashboardData(data);
    } catch (err) {
      setError(err.message);
      console.error('Failed to fetch dashboard analytics:', err);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  // Fetch platform comparison data
  const fetchPlatformComparison = useCallback(async (dateRange = '30d') => {
    if (!userId) return;
    
    try {
      const { data } = await analyticsAPI.getPlatformComparison(userId, dateRange);
      setPlatformComparison(data);
    } catch (err) {
      console.error('Failed to fetch platform comparison:', err);
    }
  }, [userId]);

  // Get campaign performance
  const getCampaignPerformance = useCallback(async (adSetId, dateRange = '30d') => {
    try {
      const { data } = await analyticsAPI.getCampaignPerformance(adSetId, dateRange);
      return data;
    } catch (err) {
      console.error('Failed to fetch campaign performance:', err);
      throw err;
    }
  }, []);

  // Export analytics data
  const exportAnalytics = useCallback(async (format = 'csv', dateRange = '30d') => {
    if (!userId) return;
    
    try {
      const response = await analyticsAPI.exportAnalytics(userId, format, dateRange);
      
      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `adremix-analytics-${dateRange}.${format}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to export analytics:', err);
      throw err;
    }
  }, [userId]);

  // Calculate performance metrics
  const calculateMetrics = useCallback((data) => {
    if (!data || !data.campaigns) return null;

    const totalImpressions = data.campaigns.reduce((sum, campaign) => 
      sum + (campaign.metrics?.impressions || 0), 0);
    
    const totalEngagements = data.campaigns.reduce((sum, campaign) => 
      sum + (campaign.metrics?.likes || 0) + (campaign.metrics?.comments || 0) + (campaign.metrics?.shares || 0), 0);
    
    const engagementRate = totalImpressions > 0 ? (totalEngagements / totalImpressions) * 100 : 0;
    
    const totalSpent = data.campaigns.reduce((sum, campaign) => 
      sum + (campaign.spent || 0), 0);
    
    const costPerEngagement = totalEngagements > 0 ? totalSpent / totalEngagements : 0;

    return {
      totalImpressions,
      totalEngagements,
      engagementRate: parseFloat(engagementRate.toFixed(2)),
      totalSpent: parseFloat(totalSpent.toFixed(2)),
      costPerEngagement: parseFloat(costPerEngagement.toFixed(4)),
      totalCampaigns: data.campaigns.length,
      activeCampaigns: data.campaigns.filter(c => c.status === 'active').length,
    };
  }, []);

  // Get top performing creatives
  const getTopPerformingCreatives = useCallback((data, limit = 5) => {
    if (!data || !data.campaigns) return [];

    const allCreatives = data.campaigns.flatMap(campaign => 
      campaign.creatives || []
    );

    return allCreatives
      .sort((a, b) => (b.metrics?.impressions || 0) - (a.metrics?.impressions || 0))
      .slice(0, limit)
      .map(creative => ({
        ...creative,
        engagementRate: creative.metrics?.impressions > 0 
          ? ((creative.metrics?.likes || 0) + (creative.metrics?.comments || 0) + (creative.metrics?.shares || 0)) / creative.metrics.impressions * 100
          : 0
      }));
  }, []);

  // Get platform performance breakdown
  const getPlatformBreakdown = useCallback((data) => {
    if (!data || !data.campaigns) return {};

    const platformStats = {};

    data.campaigns.forEach(campaign => {
      campaign.creatives?.forEach(creative => {
        const platform = creative.platform;
        if (!platformStats[platform]) {
          platformStats[platform] = {
            impressions: 0,
            likes: 0,
            comments: 0,
            shares: 0,
            creatives: 0,
            spent: 0,
          };
        }

        platformStats[platform].impressions += creative.metrics?.impressions || 0;
        platformStats[platform].likes += creative.metrics?.likes || 0;
        platformStats[platform].comments += creative.metrics?.comments || 0;
        platformStats[platform].shares += creative.metrics?.shares || 0;
        platformStats[platform].creatives += 1;
        platformStats[platform].spent += creative.spent || 0;
      });
    });

    // Calculate engagement rates
    Object.keys(platformStats).forEach(platform => {
      const stats = platformStats[platform];
      const totalEngagements = stats.likes + stats.comments + stats.shares;
      stats.engagementRate = stats.impressions > 0 
        ? (totalEngagements / stats.impressions) * 100 
        : 0;
      stats.costPerEngagement = totalEngagements > 0 
        ? stats.spent / totalEngagements 
        : 0;
    });

    return platformStats;
  }, []);

  // Generate mock analytics data for development
  const generateMockData = useCallback(() => {
    const mockData = {
      campaigns: [
        {
          id: 1,
          name: 'Summer Collection Campaign',
          status: 'active',
          spent: 25.50,
          creatives: [
            {
              id: 1,
              platform: 'instagram',
              type: 'image',
              spent: 12.75,
              metrics: {
                impressions: 1250,
                likes: 89,
                comments: 23,
                shares: 12,
              }
            },
            {
              id: 2,
              platform: 'tiktok',
              type: 'video',
              spent: 12.75,
              metrics: {
                impressions: 2100,
                likes: 156,
                comments: 34,
                shares: 28,
              }
            }
          ]
        },
        {
          id: 2,
          name: 'Product Launch Campaign',
          status: 'completed',
          spent: 45.00,
          creatives: [
            {
              id: 3,
              platform: 'instagram',
              type: 'image',
              spent: 22.50,
              metrics: {
                impressions: 1800,
                likes: 134,
                comments: 45,
                shares: 19,
              }
            },
            {
              id: 4,
              platform: 'tiktok',
              type: 'video',
              spent: 22.50,
              metrics: {
                impressions: 3200,
                likes: 245,
                comments: 67,
                shares: 41,
              }
            }
          ]
        }
      ],
      dateRange: '30d',
      lastUpdated: new Date().toISOString(),
    };

    setDashboardData(mockData);
    return mockData;
  }, []);

  // Auto-fetch data when userId changes
  useEffect(() => {
    if (userId) {
      fetchDashboardAnalytics();
      fetchPlatformComparison();
    }
  }, [userId, fetchDashboardAnalytics, fetchPlatformComparison]);

  return {
    // State
    dashboardData,
    platformComparison,
    isLoading,
    error,
    
    // Actions
    fetchDashboardAnalytics,
    fetchPlatformComparison,
    getCampaignPerformance,
    exportAnalytics,
    
    // Computed data
    metrics: dashboardData ? calculateMetrics(dashboardData) : null,
    topCreatives: dashboardData ? getTopPerformingCreatives(dashboardData) : [],
    platformBreakdown: dashboardData ? getPlatformBreakdown(dashboardData) : {},
    
    // Development helpers
    generateMockData,
  };
}
