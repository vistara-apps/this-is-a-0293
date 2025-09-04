import express from 'express';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// Generate ad creatives
router.post('/generate', (req, res) => {
  const userId = req.user?.id;
  const { prompt, platforms, imageFile } = req.body;
  
  if (!userId) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  // Mock response for now
  const creatives = [
    {
      id: uuidv4(),
      platform: 'instagram',
      content: `Generated ad for Instagram: ${prompt}`,
      imageUrl: '/api/files/mock-image.jpg',
      status: 'generated',
      createdAt: new Date().toISOString()
    },
    {
      id: uuidv4(),
      platform: 'tiktok',
      content: `Generated ad for TikTok: ${prompt}`,
      imageUrl: '/api/files/mock-image.jpg',
      status: 'generated',
      createdAt: new Date().toISOString()
    }
  ];

  res.json({ creatives });
});

// Get ad creatives for an ad set
router.get('/:adSetId', (req, res) => {
  const userId = req.user?.id;
  const { adSetId } = req.params;
  
  if (!userId) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  // Mock response for now
  res.json([]);
});

export default router;
