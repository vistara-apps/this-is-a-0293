import React, { useState } from 'react';
import { MessageCircle, Instagram, Video } from 'lucide-react';

const PlatformSelector = ({ onPlatformSelect, variant = 'checkbox' }) => {
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  
  const platforms = [
    {
      id: 'tiktok',
      name: 'TikTok',
      icon: Video,
      description: 'Short-form vertical videos, trending sounds',
      features: ['Vertical 9:16 format', 'Trending audio', 'Quick hooks', 'Gen Z audience']
    },
    {
      id: 'instagram',
      name: 'Instagram',
      icon: Instagram,
      description: 'Stories, Reels, and feed posts',
      features: ['Multiple formats', 'Story templates', 'Hashtag optimization', 'Visual storytelling']
    }
  ];

  const handlePlatformToggle = (platformId) => {
    const newSelection = selectedPlatforms.includes(platformId)
      ? selectedPlatforms.filter(p => p !== platformId)
      : [...selectedPlatforms, platformId];
    
    setSelectedPlatforms(newSelection);
  };

  const handleContinue = () => {
    if (selectedPlatforms.length > 0) {
      onPlatformSelect(selectedPlatforms);
    }
  };

  if (variant === 'tabs') {
    return (
      <div className="w-full">
        <div className="flex border-b border-gray-200 mb-6">
          {platforms.map((platform) => {
            const Icon = platform.icon;
            const isSelected = selectedPlatforms.includes(platform.id);
            
            return (
              <button
                key={platform.id}
                onClick={() => handlePlatformToggle(platform.id)}
                className={`flex items-center px-4 sm:px-6 py-3 sm:py-4 font-medium text-sm sm:text-base border-b-2 transition-colors duration-200 ${
                  isSelected
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted hover:text-text'
                }`}
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                {platform.name}
              </button>
            );
          })}
        </div>
        
        {selectedPlatforms.length > 0 && (
          <button
            onClick={handleContinue}
            className="w-full bg-primary hover:bg-primary/90 text-surface py-3 sm:py-4 rounded-lg font-semibold text-sm sm:text-base transition-all duration-200"
          >
            Continue with {selectedPlatforms.length} platform{selectedPlatforms.length > 1 ? 's' : ''}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
        {platforms.map((platform) => {
          const Icon = platform.icon;
          const isSelected = selectedPlatforms.includes(platform.id);
          
          return (
            <div
              key={platform.id}
              onClick={() => handlePlatformToggle(platform.id)}
              className={`p-4 sm:p-6 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                isSelected
                  ? 'border-primary bg-primary/10'
                  : 'border-gray-200 hover:border-primary/50 hover:bg-primary/5'
              }`}
            >
              <div className="flex items-start justify-between mb-3 sm:mb-4">
                <div className="flex items-center">
                  <div className={`p-2 sm:p-3 rounded-lg mr-3 sm:mr-4 ${
                    isSelected ? 'bg-primary text-surface' : 'bg-gray-100 text-muted'
                  }`}>
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-text">
                      {platform.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted">
                      {platform.description}
                    </p>
                  </div>
                </div>
                
                <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                  isSelected
                    ? 'border-primary bg-primary'
                    : 'border-gray-300'
                }`}>
                  {isSelected && (
                    <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-surface"></div>
                  )}
                </div>
              </div>
              
              <div className="space-y-1 sm:space-y-2">
                {platform.features.map((feature, index) => (
                  <div key={index} className="flex items-center text-xs sm:text-sm text-muted">
                    <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-primary mr-2 sm:mr-3"></div>
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      
      {selectedPlatforms.length > 0 && (
        <button
          onClick={handleContinue}
          className="w-full bg-primary hover:bg-primary/90 text-surface py-3 sm:py-4 rounded-lg font-semibold text-sm sm:text-base transition-all duration-200"
        >
          Continue with {selectedPlatforms.length} platform{selectedPlatforms.length > 1 ? 's' : ''}
        </button>
      )}
    </div>
  );
};

export default PlatformSelector;