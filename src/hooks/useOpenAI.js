import { useCallback } from 'react';
import OpenAI from 'openai';

export function useOpenAI() {
  const generateCreatives = useCallback(async (imageFile, platforms) => {
    try {
      // Initialize OpenAI client
      const openai = new OpenAI({
        apiKey: import.meta.env.VITE_OPENROUTER_API_KEY || import.meta.env.VITE_OPENAI_API_KEY,
        baseURL: "https://openrouter.ai/api/v1",
        dangerouslyAllowBrowser: true,
      });

      // Convert image to base64 for analysis
      const imageBase64 = await fileToBase64(imageFile);
      
      // Generate creative variations for each platform
      const creatives = [];
      let creativeId = 1;

      for (const platform of platforms) {
        // Generate 2-3 variations per platform
        const variationsCount = platform === 'tiktok' ? 3 : 2;
        
        for (let i = 0; i < variationsCount; i++) {
          try {
            const completion = await openai.chat.completions.create({
              model: 'google/gemini-2.0-flash-001',
              messages: [
                {
                  role: 'user',
                  content: [
                    {
                      type: 'text',
                      text: `Create an engaging ad copy for ${platform} based on this product image. Make it platform-specific, catchy, and include relevant hashtags. Keep it under 150 characters for ${platform === 'tiktok' ? 'TikTok' : 'Instagram'}.`
                    },
                    {
                      type: 'image_url',
                      image_url: {
                        url: imageBase64
                      }
                    }
                  ]
                }
              ],
              max_tokens: 200
            });

            const adCopy = completion.choices[0]?.message?.content || `Amazing product perfect for ${platform}! #ad #trending`;
            
            creatives.push({
              id: creativeId++,
              platform,
              type: platform === 'tiktok' ? 'video' : 'image',
              adCopy: adCopy.substring(0, 150),
              imageUrl: imageBase64,
              format: platform === 'tiktok' ? '9:16' : '1:1',
              platformFeatures: getPlatformFeatures(platform),
              title: `${platform.charAt(0).toUpperCase() + platform.slice(1)} Creative ${i + 1}`
            });
          } catch (error) {
            console.error(`Error generating creative for ${platform}:`, error);
            // Fallback creative
            creatives.push({
              id: creativeId++,
              platform,
              type: platform === 'tiktok' ? 'video' : 'image',
              adCopy: `Check out this amazing product! Perfect for your ${platform} feed 🔥 #trending #mustHave`,
              imageUrl: imageBase64,
              format: platform === 'tiktok' ? '9:16' : '1:1',
              platformFeatures: getPlatformFeatures(platform),
              title: `${platform.charAt(0).toUpperCase() + platform.slice(1)} Creative ${i + 1}`
            });
          }
        }
      }

      return creatives;
    } catch (error) {
      console.error('Error in generateCreatives:', error);
      // Return mock creatives as fallback
      return generateMockCreatives(platforms);
    }
  }, []);

  return { generateCreatives };
}

// Helper function to convert file to base64
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// Helper function to get platform-specific features
function getPlatformFeatures(platform) {
  const features = {
    tiktok: ['Vertical Video', 'Trending Audio', 'Quick Hook', 'Gen Z Appeal'],
    instagram: ['Visual Story', 'Hashtag Optimized', 'Story Ready', 'Feed Optimized']
  };
  return features[platform] || [];
}

// Fallback mock data generator
function generateMockCreatives(platforms) {
  const mockCreatives = [];
  let creativeId = 1;

  platforms.forEach(platform => {
    const count = platform === 'tiktok' ? 3 : 2;
    for (let i = 0; i < count; i++) {
      mockCreatives.push({
        id: creativeId++,
        platform,
        type: platform === 'tiktok' ? 'video' : 'image',
        adCopy: `Amazing product perfect for ${platform}! Don't miss out on this trending item 🔥 #${platform} #trending #mustHave`,
        imageUrl: null,
        format: platform === 'tiktok' ? '9:16' : '1:1',
        platformFeatures: getPlatformFeatures(platform),
        title: `${platform.charAt(0).toUpperCase() + platform.slice(1)} Creative ${i + 1}`
      });
    }
  });

  return mockCreatives;
}