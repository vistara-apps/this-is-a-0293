import express from 'express';

const router = express.Router();

// Instagram routes
router.get('/instagram/auth', (req, res) => {
  res.json({ message: 'Instagram OAuth not implemented yet' });
});

router.post('/instagram/post', (req, res) => {
  res.json({ message: 'Instagram posting not implemented yet' });
});

// TikTok routes
router.get('/tiktok/auth', (req, res) => {
  res.json({ message: 'TikTok OAuth not implemented yet' });
});

router.post('/tiktok/post', (req, res) => {
  res.json({ message: 'TikTok posting not implemented yet' });
});

export default router;
