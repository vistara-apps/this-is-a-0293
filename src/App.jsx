import React, { useState } from 'react';
import PageHeader from './components/PageHeader';
import ImageUpload from './components/ImageUpload';
import PlatformSelector from './components/PlatformSelector';
import CreativePreviewCard from './components/CreativePreviewCard';
import AccountLinker from './components/AccountLinker';
import AdsSpinner from './components/AdsSpinner';
import PerformanceTracker from './components/PerformanceTracker';
import { useOpenAI } from './hooks/useOpenAI';
import { usePaymentContext } from './hooks/usePaymentContext';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [generatedCreatives, setGeneratedCreatives] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [linkedAccounts, setLinkedAccounts] = useState({});
  const [postedAds, setPostedAds] = useState([]);
  const [paid, setPaid] = useState(false);

  const { generateCreatives } = useOpenAI();
  const { createSession } = usePaymentContext();

  const handleImageUpload = (file) => {
    setUploadedImage(file);
    setCurrentStep(2);
  };

  const handlePlatformSelection = (platforms) => {
    setSelectedPlatforms(platforms);
    setCurrentStep(3);
  };

  const handleGenerateCreatives = async () => {
    if (!paid) {
      try {
        await createSession();
        setPaid(true);
      } catch (error) {
        console.error('Payment failed:', error);
        return;
      }
    }

    setIsGenerating(true);
    try {
      const creatives = await generateCreatives(uploadedImage, selectedPlatforms);
      setGeneratedCreatives(creatives);
      setCurrentStep(4);
    } catch (error) {
      console.error('Generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAccountLink = (platform, accountInfo) => {
    setLinkedAccounts(prev => ({
      ...prev,
      [platform]: accountInfo
    }));
  };

  const handlePostAds = async () => {
    // Simulate posting ads to social platforms
    const mockPostedAds = generatedCreatives.map(creative => ({
      ...creative,
      postId: `post_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      postStatus: 'posted',
      performanceMetrics: {
        impressions: Math.floor(Math.random() * 1000) + 100,
        likes: Math.floor(Math.random() * 50) + 5,
        shares: Math.floor(Math.random() * 20) + 1,
        comments: Math.floor(Math.random() * 15) + 1
      }
    }));
    
    setPostedAds(mockPostedAds);
    setCurrentStep(5);
  };

  const handleStartOver = () => {
    setCurrentStep(1);
    setUploadedImage(null);
    setSelectedPlatforms([]);
    setGeneratedCreatives([]);
    setPostedAds([]);
    setPaid(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent to-primary">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-12">
        <PageHeader variant="centered" />
        
        <div className="mt-8 sm:mt-12">
          {/* Step Indicator */}
          <div className="flex justify-center mb-8 sm:mb-12">
            <div className="flex items-center space-x-2 sm:space-x-4 bg-surface/20 backdrop-blur-sm rounded-xl p-2 sm:p-4">
              {[1, 2, 3, 4, 5].map((step) => (
                <div
                  key={step}
                  className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    currentStep >= step
                      ? 'bg-surface text-primary'
                      : 'bg-surface/30 text-surface'
                  }`}
                >
                  {step}
                </div>
              ))}
            </div>
          </div>

          {/* Step Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Main Content */}
            <div className="lg:col-span-8">
              <div className="bg-surface/95 backdrop-blur-sm rounded-xl p-4 sm:p-6 lg:p-8 shadow-lg">
                {currentStep === 1 && (
                  <div>
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-text mb-4 sm:mb-6">
                      Upload Your Product Image
                    </h2>
                    <ImageUpload onImageUpload={handleImageUpload} variant="withPreview" />
                  </div>
                )}

                {currentStep === 2 && (
                  <div>
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-text mb-4 sm:mb-6">
                      Select Target Platforms
                    </h2>
                    <PlatformSelector
                      onPlatformSelect={handlePlatformSelection}
                      variant="checkbox"
                    />
                  </div>
                )}

                {currentStep === 3 && (
                  <div>
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-text mb-4 sm:mb-6">
                      Generate AI Creatives
                    </h2>
                    <div className="text-center">
                      <p className="text-muted mb-6 text-sm sm:text-base">
                        Ready to generate {selectedPlatforms.length > 0 ? '3-5' : '0'} ad variations for{' '}
                        {selectedPlatforms.join(', ')}
                      </p>
                      <button
                        onClick={handleGenerateCreatives}
                        disabled={isGenerating || selectedPlatforms.length === 0}
                        className="bg-primary hover:bg-primary/90 disabled:bg-muted text-surface px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-sm sm:text-base transition-all duration-200 disabled:cursor-not-allowed"
                      >
                        {isGenerating ? 'Generating...' : `Generate Creatives - $0.001`}
                      </button>
                    </div>
                    
                    {isGenerating && (
                      <div className="mt-8">
                        <AdsSpinner variant="loading" />
                      </div>
                    )}
                  </div>
                )}

                {currentStep === 4 && (
                  <div>
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-text mb-4 sm:mb-6">
                      Review & Post Creatives
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
                      {generatedCreatives.map((creative, index) => (
                        <CreativePreviewCard
                          key={index}
                          creative={creative}
                          variant={creative.type}
                        />
                      ))}
                    </div>
                    
                    <div className="border-t pt-6">
                      <h3 className="text-lg sm:text-xl font-semibold text-text mb-4">
                        Link Social Accounts
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                        {selectedPlatforms.map(platform => (
                          <AccountLinker
                            key={platform}
                            platform={platform}
                            variant={platform}
                            onLink={handleAccountLink}
                            isLinked={!!linkedAccounts[platform]}
                          />
                        ))}
                      </div>
                      
                      <button
                        onClick={handlePostAds}
                        disabled={Object.keys(linkedAccounts).length === 0}
                        className="w-full bg-accent hover:bg-accent/90 disabled:bg-muted text-surface py-3 sm:py-4 rounded-lg font-semibold text-sm sm:text-base transition-all duration-200 disabled:cursor-not-allowed"
                      >
                        Post to Test Accounts
                      </button>
                    </div>
                  </div>
                )}

                {currentStep === 5 && (
                  <div>
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-text mb-4 sm:mb-6">
                      Performance Tracking
                    </h2>
                    <PerformanceTracker ads={postedAds} />
                    
                    <div className="mt-8 text-center">
                      <button
                        onClick={handleStartOver}
                        className="bg-primary hover:bg-primary/90 text-surface px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-sm sm:text-base transition-all duration-200"
                      >
                        Create New Campaign
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="bg-surface/95 backdrop-blur-sm rounded-xl p-4 sm:p-6 shadow-lg">
                <h3 className="text-lg sm:text-xl font-semibold text-text mb-4">
                  Campaign Progress
                </h3>
                
                <div className="space-y-3 sm:space-y-4">
                  <div className={`p-3 sm:p-4 rounded-lg ${uploadedImage ? 'bg-primary/10 border-2 border-primary/20' : 'bg-gray-50'}`}>
                    <div className="text-xs sm:text-sm font-medium text-muted mb-1">Image Uploaded</div>
                    <div className="text-sm sm:text-base text-text">
                      {uploadedImage ? '✓ Ready' : 'Pending'}
                    </div>
                  </div>
                  
                  <div className={`p-3 sm:p-4 rounded-lg ${selectedPlatforms.length > 0 ? 'bg-primary/10 border-2 border-primary/20' : 'bg-gray-50'}`}>
                    <div className="text-xs sm:text-sm font-medium text-muted mb-1">Platforms Selected</div>
                    <div className="text-sm sm:text-base text-text">
                      {selectedPlatforms.length > 0 ? `${selectedPlatforms.length} platforms` : 'None'}
                    </div>
                  </div>
                  
                  <div className={`p-3 sm:p-4 rounded-lg ${generatedCreatives.length > 0 ? 'bg-primary/10 border-2 border-primary/20' : 'bg-gray-50'}`}>
                    <div className="text-xs sm:text-sm font-medium text-muted mb-1">Creatives Generated</div>
                    <div className="text-sm sm:text-base text-text">
                      {generatedCreatives.length > 0 ? `${generatedCreatives.length} variations` : 'None'}
                    </div>
                  </div>
                  
                  <div className={`p-3 sm:p-4 rounded-lg ${postedAds.length > 0 ? 'bg-primary/10 border-2 border-primary/20' : 'bg-gray-50'}`}>
                    <div className="text-xs sm:text-sm font-medium text-muted mb-1">Ads Posted</div>
                    <div className="text-sm sm:text-base text-text">
                      {postedAds.length > 0 ? `${postedAds.length} posted` : 'None'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;