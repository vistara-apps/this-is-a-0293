import React, { useState } from 'react';
import { Instagram, Video, Check, ExternalLink, AlertCircle } from 'lucide-react';
import { useSocialMedia } from '../hooks/useSocialMedia.js';

const AccountLinker = ({ platform, variant, onLink, isLinked = false }) => {
  const [error, setError] = useState(null);
  const { 
    isConnecting, 
    connectedAccounts, 
    connectInstagram, 
    connectTikTok, 
    disconnectAccount,
    mockConnect 
  } = useSocialMedia();
  
  const getIcon = () => {
    switch (variant) {
      case 'tiktok':
        return Video;
      case 'instagram':
        return Instagram;
      default:
        return ExternalLink;
    }
  };

  const getPlatformColor = () => {
    switch (variant) {
      case 'tiktok':
        return 'from-black to-gray-800';
      case 'instagram':
        return 'from-purple-500 via-pink-500 to-orange-500';
      default:
        return 'from-gray-500 to-gray-700';
    }
  };

  const handleLink = async () => {
    setError(null);
    
    try {
      let accountInfo;
      
      if (platform === 'instagram') {
        // Use mock connection for development
        accountInfo = await mockConnect('instagram');
        // For production, use: accountInfo = await connectInstagram();
      } else if (platform === 'tiktok') {
        // Use mock connection for development
        accountInfo = await mockConnect('tiktok');
        // For production, use: accountInfo = await connectTikTok();
      }
      
      if (accountInfo) {
        onLink(platform, accountInfo);
      }
    } catch (err) {
      setError(err.message);
      console.error(`Failed to connect ${platform}:`, err);
    }
  };

  const handleDisconnect = () => {
    disconnectAccount(platform);
    onLink(platform, { connected: false });
  };

  const Icon = getIcon();
  const accountConnected = isLinked || connectedAccounts[platform]?.connected;
  const accountData = connectedAccounts[platform];

  return (
    <div className={`p-4 sm:p-6 rounded-lg border-2 transition-all duration-200 ${
      accountConnected
        ? 'border-green-300 bg-green-50'
        : 'border-gray-200 hover:border-primary/50'
    }`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <div className={`p-3 rounded-lg bg-gradient-to-r ${getPlatformColor()} mr-4`}>
            <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-text capitalize">
              {platform}
            </h3>
            <p className="text-xs sm:text-sm text-muted">
              {accountConnected ? 'Connected' : 'Connect your test account'}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {accountConnected ? (
            <>
              <div className="flex items-center text-green-600">
                <Check className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <button
                onClick={handleDisconnect}
                className="px-3 py-1 text-xs text-red-600 hover:bg-red-50 rounded transition-colors"
              >
                Disconnect
              </button>
            </>
          ) : (
            <button
              onClick={handleLink}
              disabled={isConnecting}
              className="px-4 py-2 bg-primary hover:bg-primary/90 disabled:bg-muted text-surface text-sm font-medium rounded-lg transition-all duration-200 disabled:cursor-not-allowed"
            >
              {isConnecting ? 'Connecting...' : 'Connect'}
            </button>
          )}
        </div>
      </div>
      
      {error && (
        <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-500" />
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}
      
      {accountConnected && accountData && (
        <div className="mt-4 p-3 bg-white rounded-lg border">
          <div className="text-xs sm:text-sm text-muted">
            <div className="flex justify-between items-center">
              <span>Account:</span>
              <span className="font-medium">{accountData.username}</span>
            </div>
            <div className="flex justify-between items-center mt-1">
              <span>Status:</span>
              <span className="text-green-600 font-medium">Active</span>
            </div>
            {accountData.profilePicture && (
              <div className="flex items-center gap-2 mt-2">
                <img 
                  src={accountData.profilePicture} 
                  alt="Profile" 
                  className="w-6 h-6 rounded-full"
                />
                <span className="text-xs">Profile connected</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountLinker;
