import React, { useState } from 'react';
import { Instagram, Video, Check, ExternalLink } from 'lucide-react';

const AccountLinker = ({ platform, variant, onLink, isLinked = false }) => {
  const [isLinking, setIsLinking] = useState(false);
  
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
    setIsLinking(true);
    
    // Simulate OAuth flow
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockAccountInfo = {
      platform,
      accountId: `test_${platform}_${Date.now()}`,
      username: `test_${platform}_account`,
      connected: true
    };
    
    onLink(platform, mockAccountInfo);
    setIsLinking(false);
  };

  const Icon = getIcon();

  return (
    <div className={`p-4 sm:p-6 rounded-lg border-2 transition-all duration-200 ${
      isLinked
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
              {isLinked ? 'Connected' : 'Connect your test account'}
            </p>
          </div>
        </div>
        
        <div>
          {isLinked ? (
            <div className="flex items-center text-green-600">
              <Check className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
          ) : (
            <button
              onClick={handleLink}
              disabled={isLinking}
              className="px-4 py-2 bg-primary hover:bg-primary/90 disabled:bg-muted text-surface text-sm font-medium rounded-lg transition-all duration-200 disabled:cursor-not-allowed"
            >
              {isLinking ? 'Linking...' : 'Connect'}
            </button>
          )}
        </div>
      </div>
      
      {isLinked && (
        <div className="mt-4 p-3 bg-white rounded-lg border">
          <div className="text-xs sm:text-sm text-muted">
            <div className="flex justify-between items-center">
              <span>Account:</span>
              <span className="font-medium">test_{platform}_account</span>
            </div>
            <div className="flex justify-between items-center mt-1">
              <span>Status:</span>
              <span className="text-green-600 font-medium">Active</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountLinker;