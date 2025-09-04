import React from 'react';
import { Loader2, Sparkles, Zap, Image, Video } from 'lucide-react';

const AdsSpinner = ({ variant = 'loading' }) => {
  if (variant === 'results') {
    return (
      <div className="text-center py-8">
        <div className="flex justify-center items-center mb-6">
          <div className="bg-green-100 rounded-full p-4">
            <Sparkles className="w-8 h-8 text-green-600" />
          </div>
        </div>
        <h3 className="text-xl font-semibold text-text mb-2">
          Creatives Generated Successfully!
        </h3>
        <p className="text-muted">
          Your AI-powered ad variations are ready for review.
        </p>
      </div>
    );
  }

  return (
    <div className="text-center py-8 sm:py-12">
      <div className="flex justify-center items-center mb-6 sm:mb-8">
        <div className="relative">
          <Loader2 className="w-8 h-8 sm:w-12 sm:h-12 text-primary animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Zap className="w-4 h-4 sm:w-6 sm:h-6 text-accent animate-pulse" />
          </div>
        </div>
      </div>
      
      <h3 className="text-lg sm:text-xl font-semibold text-text mb-2 sm:mb-4">
        Generating Your Ad Creatives
      </h3>
      
      <div className="max-w-md mx-auto">
        <div className="space-y-2 sm:space-y-3 text-sm sm:text-base text-muted">
          <div className="flex items-center justify-center">
            <Image className="w-4 h-4 mr-2" />
            Analyzing your product image...
          </div>
          <div className="flex items-center justify-center">
            <Sparkles className="w-4 h-4 mr-2" />
            Creating platform-optimized variations...
          </div>
          <div className="flex items-center justify-center">
            <Video className="w-4 h-4 mr-2" />
            Generating engaging copy...
          </div>
        </div>
      </div>
      
      <div className="mt-6 sm:mt-8">
        <div className="flex justify-center space-x-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 bg-primary rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.1}s` }}
            ></div>
          ))}
        </div>
      </div>
      
      <p className="text-xs sm:text-sm text-muted mt-4 sm:mt-6">
        This usually takes 30-60 seconds
      </p>
    </div>
  );
};

export default AdsSpinner;