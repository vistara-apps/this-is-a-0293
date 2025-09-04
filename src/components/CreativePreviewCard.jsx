import React from 'react';
import { Image as ImageIcon, Video, FileText, Download, Eye } from 'lucide-react';

const CreativePreviewCard = ({ creative, variant = 'image' }) => {
  const getIcon = () => {
    switch (variant) {
      case 'video':
        return Video;
      case 'textOnly':
        return FileText;
      default:
        return ImageIcon;
    }
  };

  const Icon = getIcon();

  return (
    <div className="bg-surface rounded-lg border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-200">
      {/* Preview Area */}
      <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 relative">
        {creative.imageUrl ? (
          <img
            src={creative.imageUrl}
            alt={`Creative ${creative.id}`}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Icon className="w-12 h-12 sm:w-16 sm:h-16 text-muted" />
          </div>
        )}
        
        {/* Platform Badge */}
        <div className="absolute top-2 right-2">
          <span className="px-2 py-1 bg-primary text-surface text-xs font-medium rounded-full">
            {creative.platform}
          </span>
        </div>
        
        {/* Type Badge */}
        <div className="absolute top-2 left-2">
          <span className="px-2 py-1 bg-surface/90 text-text text-xs font-medium rounded-full">
            {variant === 'video' ? 'Video' : variant === 'textOnly' ? 'Text' : 'Image'}
          </span>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-3 sm:p-4">
        <div className="mb-3">
          <h4 className="text-sm sm:text-base font-semibold text-text mb-1">
            {creative.title || `Creative ${creative.id}`}
          </h4>
          <p className="text-xs sm:text-sm text-muted line-clamp-2">
            {creative.adCopy || 'AI-generated copy will appear here'}
          </p>
        </div>
        
        {/* Platform-specific features */}
        {creative.platformFeatures && (
          <div className="mb-3">
            <div className="flex flex-wrap gap-1">
              {creative.platformFeatures.map((feature, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-gray-100 text-text text-xs rounded-full"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>
        )}
        
        {/* Actions */}
        <div className="flex justify-between items-center">
          <div className="flex space-x-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200">
              <Eye className="w-4 h-4 text-muted" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200">
              <Download className="w-4 h-4 text-muted" />
            </button>
          </div>
          
          <div className="text-xs text-muted">
            {creative.format || '1080x1080'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreativePreviewCard;