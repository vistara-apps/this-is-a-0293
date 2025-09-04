import express from 'express';

const router = express.Router();

// Get analytics dashboard data
router.get('/dashboard', (req, res) => {
  const mockData = {
    totalImpressions: 0,
    engagementRate: 0,
    totalSpend: 0,
    campaigns: [],
    topPerformers: []
  };
  
  res.json(mockData);
});

// Export analytics data
router.get('/export', (req, res) => {
  res.json({ message: 'Analytics export not implemented yet' });
});

export default router;
