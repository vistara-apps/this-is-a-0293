import express from 'express';

const router = express.Router();

// Create payment intent
router.post('/create-intent', (req, res) => {
  res.json({ message: 'Payment processing not implemented yet' });
});

// Get payment history
router.get('/history', (req, res) => {
  res.json([]);
});

export default router;
