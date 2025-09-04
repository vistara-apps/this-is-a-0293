import { useState, useCallback } from 'react';
import { socialMediaAPI } from '../api/endpoints.js';

export function useSocialMedia() {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const [connectedAccounts, setConnectedAccounts] = useState({});
  const [postingStatus, setPostingStatus] = useState({});

  // Instagram OAuth flow
  const connectInstagram = useCallback(async () => {
    setIsConnecting(true);
    try {
      const { data } = await socialMediaAPI.instagram.getAuthUrl();
      
      // Open Instagram OAuth in popup
      const popup = window.open(
        data.authUrl,
        'instagram-auth',
        'width=600,height=600,scrollbars=yes,resizable=yes'
      );

      // Listen for OAuth callback
      return new Promise((resolve, reject) => {
        const checkClosed = setInterval(() => {
          if (popup.closed) {
            clearInterval(checkClosed);
            reject(new Error('OAuth cancelled by user'));
          }
        }, 1000);

        // Listen for message from popup
        const messageListener = async (event) => {
          if (event.origin !== window.location.origin) return;
          
          if (event.data.type === 'INSTAGRAM_AUTH_SUCCESS') {
            clearInterval(checkClosed);
            popup.close();
            window.removeEventListener('message', messageListener);
            
            try {
              const { data: userInfo } = await socialMediaAPI.instagram.getUserInfo();
              setConnectedAccounts(prev => ({
                ...prev,
                instagram: {
                  connected: true,
                  username: userInfo.username,
                  accountId: userInfo.id,
                  profilePicture: userInfo.profile_picture_url,
                }
              }));
              resolve(userInfo);
            } catch (error) {
              reject(error);
            }
          } else if (event.data.type === 'INSTAGRAM_AUTH_ERROR') {
            clearInterval(checkClosed);
            popup.close();
            window.removeEventListener('message', messageListener);
            reject(new Error(event.data.error));
          }
        };

        window.addEventListener('message', messageListener);
      });
    } catch (error) {
      console.error('Instagram connection failed:', error);
      throw error;
    } finally {
      setIsConnecting(false);
    }
  }, []);

  // TikTok OAuth flow
  const connectTikTok = useCallback(async () => {
    setIsConnecting(true);
    try {
      const { data } = await socialMediaAPI.tiktok.getAuthUrl();
      
      // Open TikTok OAuth in popup
      const popup = window.open(
        data.authUrl,
        'tiktok-auth',
        'width=600,height=600,scrollbars=yes,resizable=yes'
      );

      // Listen for OAuth callback
      return new Promise((resolve, reject) => {
        const checkClosed = setInterval(() => {
          if (popup.closed) {
            clearInterval(checkClosed);
            reject(new Error('OAuth cancelled by user'));
          }
        }, 1000);

        // Listen for message from popup
        const messageListener = async (event) => {
          if (event.origin !== window.location.origin) return;
          
          if (event.data.type === 'TIKTOK_AUTH_SUCCESS') {
            clearInterval(checkClosed);
            popup.close();
            window.removeEventListener('message', messageListener);
            
            try {
              const { data: userInfo } = await socialMediaAPI.tiktok.getUserInfo();
              setConnectedAccounts(prev => ({
                ...prev,
                tiktok: {
                  connected: true,
                  username: userInfo.display_name,
                  accountId: userInfo.open_id,
                  profilePicture: userInfo.avatar_url,
                }
              }));
              resolve(userInfo);
            } catch (error) {
              reject(error);
            }
          } else if (event.data.type === 'TIKTOK_AUTH_ERROR') {
            clearInterval(checkClosed);
            popup.close();
            window.removeEventListener('message', messageListener);
            reject(new Error(event.data.error));
          }
        };

        window.addEventListener('message', messageListener);
      });
    } catch (error) {
      console.error('TikTok connection failed:', error);
      throw error;
    } finally {
      setIsConnecting(false);
    }
  }, []);

  // Post creative to social media platforms
  const postCreative = useCallback(async (creative, platforms) => {
    setIsPosting(true);
    const results = {};

    try {
      for (const platform of platforms) {
        if (!connectedAccounts[platform]?.connected) {
          results[platform] = {
            success: false,
            error: `${platform} account not connected`
          };
          continue;
        }

        try {
          setPostingStatus(prev => ({
            ...prev,
            [platform]: 'posting'
          }));

          let postResult;
          
          if (platform === 'instagram') {
            postResult = await socialMediaAPI.instagram.postImage(
              creative.imageUrl,
              creative.adCopy
            );
          } else if (platform === 'tiktok') {
            // For TikTok, we'd need to convert image to video or use existing video
            postResult = await socialMediaAPI.tiktok.postVideo(
              creative.videoUrl || creative.imageUrl,
              creative.adCopy
            );
          }

          results[platform] = {
            success: true,
            postId: postResult.data.id,
            postUrl: postResult.data.permalink,
            platform
          };

          setPostingStatus(prev => ({
            ...prev,
            [platform]: 'posted'
          }));

        } catch (error) {
          console.error(`Failed to post to ${platform}:`, error);
          results[platform] = {
            success: false,
            error: error.message
          };

          setPostingStatus(prev => ({
            ...prev,
            [platform]: 'failed'
          }));
        }
      }

      return results;
    } finally {
      setIsPosting(false);
    }
  }, [connectedAccounts]);

  // Get performance metrics for posted content
  const getPerformanceMetrics = useCallback(async (postId, platform) => {
    try {
      let metrics;
      
      if (platform === 'instagram') {
        const { data } = await socialMediaAPI.instagram.getInsights(postId);
        metrics = {
          impressions: data.impressions || 0,
          reach: data.reach || 0,
          likes: data.likes || 0,
          comments: data.comments || 0,
          shares: data.shares || 0,
          saves: data.saves || 0,
        };
      } else if (platform === 'tiktok') {
        const { data } = await socialMediaAPI.tiktok.getAnalytics(postId);
        metrics = {
          views: data.video_views || 0,
          likes: data.likes || 0,
          comments: data.comments || 0,
          shares: data.shares || 0,
          profileViews: data.profile_views || 0,
        };
      }

      return metrics;
    } catch (error) {
      console.error(`Failed to get metrics for ${platform}:`, error);
      return null;
    }
  }, []);

  // Disconnect social media account
  const disconnectAccount = useCallback((platform) => {
    setConnectedAccounts(prev => ({
      ...prev,
      [platform]: { connected: false }
    }));
  }, []);

  // Mock connection for development/testing
  const mockConnect = useCallback((platform) => {
    const mockAccountData = {
      instagram: {
        connected: true,
        username: 'test_instagram_account',
        accountId: 'ig_test_123',
        profilePicture: 'https://via.placeholder.com/150',
      },
      tiktok: {
        connected: true,
        username: 'test_tiktok_account',
        accountId: 'tt_test_123',
        profilePicture: 'https://via.placeholder.com/150',
      }
    };

    setConnectedAccounts(prev => ({
      ...prev,
      [platform]: mockAccountData[platform]
    }));

    return Promise.resolve(mockAccountData[platform]);
  }, []);

  return {
    // State
    isConnecting,
    isPosting,
    connectedAccounts,
    postingStatus,
    
    // Actions
    connectInstagram,
    connectTikTok,
    postCreative,
    getPerformanceMetrics,
    disconnectAccount,
    mockConnect, // For development/testing
  };
}
