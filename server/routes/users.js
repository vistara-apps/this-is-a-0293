import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { dbUtils } from '../database/init.js';

const router = express.Router();

// Get user profile
router.get('/profile', (req, res) => {
  const userId = req.user?.id;
  
  if (!userId) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  dbUtils.getUserById(userId, (err, user) => {
    if (err) {
      console.error('Error fetching user:', err);
      return res.status(500).json({ error: 'Internal server error' });
    }
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(user);
  });
});

// Create or update user
router.post('/profile', (req, res) => {
  const { email, walletAddress } = req.body;
  
  if (!email && !walletAddress) {
    return res.status(400).json({ error: 'Email or wallet address required' });
  }

  const userId = uuidv4();
  
  dbUtils.createUser(userId, email, walletAddress, (err) => {
    if (err) {
      console.error('Error creating user:', err);
      return res.status(500).json({ error: 'Internal server error' });
    }
    
    res.status(201).json({ id: userId, email, walletAddress });
  });
});

export default router;
