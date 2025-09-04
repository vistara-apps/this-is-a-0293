import apiClient from './client.js';

// User Management API
export const userAPI = {
  // Create or get user profile
  createUser: (userData) => apiClient.post('/users', userData),
  getUser: (userId) => apiClient.get(`/users/${userId}`),
  updateUser: (userId, userData) => apiClient.put(`/users/${userId}`, userData),
  
  // Link social media accounts
  linkSocialAccount: (userId, platform, accountData) => 
    apiClient.post(`/users/${userId}/social-accounts`, { platform, ...accountData }),
  
  getSocialAccounts: (userId) => apiClient.get(`/users/${userId}/social-accounts`),
  
  unlinkSocialAccount: (userId, platform) => 
    apiClient.delete(`/users/${userId}/social-accounts/${platform}`),
};

// Ad Set Management API
export const adSetAPI = {
  // Create new ad set
  createAdSet: (adSetData) => apiClient.post('/ad-sets', adSetData),
  
  // Get user's ad sets
  getUserAdSets: (userId, params = {}) => 
    apiClient.get(`/users/${userId}/ad-sets`, { params }),
  
  // Get specific ad set
  getAdSet: (adSetId) => apiClient.get(`/ad-sets/${adSetId}`),
  
  // Update ad set
  updateAdSet: (adSetId, adSetData) => apiClient.put(`/ad-sets/${adSetId}`, adSetData),
  
  // Delete ad set
  deleteAdSet: (adSetId) => apiClient.delete(`/ad-sets/${adSetId}`),
};

// Ad Creative Management API
export const adCreativeAPI = {
  // Create new creative
  createCreative: (creativeData) => apiClient.post('/ad-creatives', creativeData),
  
  // Get creatives for ad set
  getAdSetCreatives: (adSetId) => apiClient.get(`/ad-sets/${adSetId}/creatives`),
  
  // Get specific creative
  getCreative: (creativeId) => apiClient.get(`/ad-creatives/${creativeId}`),
  
  // Update creative
  updateCreative: (creativeId, creativeData) => 
    apiClient.put(`/ad-creatives/${creativeId}`, creativeData),
  
  // Delete creative
  deleteCreative: (creativeId) => apiClient.delete(`/ad-creatives/${creativeId}`),
  
  // Generate creatives using AI
  generateCreatives: (imageFile, platforms, options = {}) => {
    const formData = new FormData();
    formData.append('image', imageFile);
    formData.append('platforms', JSON.stringify(platforms));
    formData.append('options', JSON.stringify(options));
    
    return apiClient.post('/ad-creatives/generate', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

// Social Media Posting API
export const socialMediaAPI = {
  // Post creative to social media
  postCreative: (creativeId, platforms) => 
    apiClient.post(`/ad-creatives/${creativeId}/post`, { platforms }),
  
  // Get posting status
  getPostingStatus: (creativeId) => 
    apiClient.get(`/ad-creatives/${creativeId}/posting-status`),
  
  // Get performance metrics
  getPerformanceMetrics: (creativeId) => 
    apiClient.get(`/ad-creatives/${creativeId}/metrics`),
  
  // Refresh metrics from platforms
  refreshMetrics: (creativeId) => 
    apiClient.post(`/ad-creatives/${creativeId}/refresh-metrics`),
  
  // Instagram specific endpoints
  instagram: {
    getAuthUrl: () => apiClient.get('/social/instagram/auth-url'),
    handleCallback: (code) => apiClient.post('/social/instagram/callback', { code }),
    getUserInfo: () => apiClient.get('/social/instagram/user'),
    postImage: (imageUrl, caption) => 
      apiClient.post('/social/instagram/post', { imageUrl, caption }),
    getInsights: (postId) => apiClient.get(`/social/instagram/insights/${postId}`),
  },
  
  // TikTok specific endpoints
  tiktok: {
    getAuthUrl: () => apiClient.get('/social/tiktok/auth-url'),
    handleCallback: (code) => apiClient.post('/social/tiktok/callback', { code }),
    getUserInfo: () => apiClient.get('/social/tiktok/user'),
    postVideo: (videoUrl, caption) => 
      apiClient.post('/social/tiktok/post', { videoUrl, caption }),
    getAnalytics: (postId) => apiClient.get(`/social/tiktok/analytics/${postId}`),
  },
};

// Payment API
export const paymentAPI = {
  // Create payment session
  createPaymentSession: (amount, currency = 'USD') => 
    apiClient.post('/payments/create-session', { amount, currency }),
  
  // Verify payment
  verifyPayment: (sessionId) => apiClient.post('/payments/verify', { sessionId }),
  
  // Get payment history
  getPaymentHistory: (userId) => apiClient.get(`/users/${userId}/payments`),
  
  // Get current subscription
  getSubscription: (userId) => apiClient.get(`/users/${userId}/subscription`),
  
  // Update subscription
  updateSubscription: (userId, planId) => 
    apiClient.put(`/users/${userId}/subscription`, { planId }),
};

// Analytics API
export const analyticsAPI = {
  // Get dashboard analytics
  getDashboardAnalytics: (userId, dateRange = '30d') => 
    apiClient.get(`/users/${userId}/analytics/dashboard`, { 
      params: { dateRange } 
    }),
  
  // Get campaign performance
  getCampaignPerformance: (adSetId, dateRange = '30d') => 
    apiClient.get(`/ad-sets/${adSetId}/analytics`, { 
      params: { dateRange } 
    }),
  
  // Get platform comparison
  getPlatformComparison: (userId, dateRange = '30d') => 
    apiClient.get(`/users/${userId}/analytics/platforms`, { 
      params: { dateRange } 
    }),
  
  // Export analytics data
  exportAnalytics: (userId, format = 'csv', dateRange = '30d') => 
    apiClient.get(`/users/${userId}/analytics/export`, { 
      params: { format, dateRange },
      responseType: 'blob'
    }),
};

// File Upload API
export const fileAPI = {
  // Upload image
  uploadImage: (file, options = {}) => {
    const formData = new FormData();
    formData.append('image', file);
    formData.append('options', JSON.stringify(options));
    
    return apiClient.post('/files/upload/image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: options.onProgress,
    });
  },
  
  // Upload video
  uploadVideo: (file, options = {}) => {
    const formData = new FormData();
    formData.append('video', file);
    formData.append('options', JSON.stringify(options));
    
    return apiClient.post('/files/upload/video', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: options.onProgress,
    });
  },
  
  // Delete file
  deleteFile: (fileId) => apiClient.delete(`/files/${fileId}`),
  
  // Get file info
  getFileInfo: (fileId) => apiClient.get(`/files/${fileId}`),
};
