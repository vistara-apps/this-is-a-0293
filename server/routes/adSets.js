import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { dbUtils } from '../database/init.js';

const router = express.Router();

// Get user's ad sets
router.get('/', (req, res) => {
  const userId = req.user?.id;
  
  if (!userId) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  dbUtils.getUserAdSets(userId, (err, adSets) => {
    if (err) {
      console.error('Error fetching ad sets:', err);
      return res.status(500).json({ error: 'Internal server error' });
    }
    
    res.json(adSets || []);
  });
});

// Create new ad set
router.post('/', (req, res) => {
  const userId = req.user?.id;
  const { name, description, targetPlatforms } = req.body;
  
  if (!userId) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (!name) {
    return res.status(400).json({ error: 'Ad set name is required' });
  }

  const adSetId = uuidv4();
  
  // For now, just return success - full implementation would insert into database
  res.status(201).json({ 
    id: adSetId, 
    name, 
    description, 
    targetPlatforms,
    userId,
    createdAt: new Date().toISOString()
  });
});

export default router;
