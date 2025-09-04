import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Zap, Sparkles } from 'lucide-react';

const PageHeader = ({ variant = 'centered' }) => {
  const isSticky = variant === 'sticky';
  const isCentered = variant === 'centered';

  return (
    <header className={`${isSticky ? 'sticky top-0 z-50 bg-surface/80 backdrop-blur-md' : ''}`}>
      <div className={`${isCentered ? 'text-center' : 'flex justify-between items-center'} p-4 sm:p-6`}>
        <div className={`${isCentered ? 'mb-4 sm:mb-6' : ''}`}>
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2 sm:mb-4">
            <div className="relative">
              <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-surface" />
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-accent absolute -top-1 -right-1" />
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-surface">
              AdRemix
            </h1>
          </div>
          
          {isCentered && (
            <p className="text-sm sm:text-base lg:text-xl text-surface/90 max-w-2xl mx-auto leading-relaxed">
              Spin up ad variations and auto-post them to your test social accounts in minutes.
            </p>
          )}
        </div>
        
        <div className={`${isCentered ? 'flex justify-center' : ''}`}>
          <ConnectButton />
        </div>
      </div>
    </header>
  );
};

export default PageHeader;