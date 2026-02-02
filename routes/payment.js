const express = require('express');

const router = express.Router();

// Demo payment processing
router.post('/create-payment-intent', (req, res) => {
  const { amount, orderId } = req.body;
  
  // Simulate payment processing
  res.json({
    success: true,
    paymentIntent: {
      id: 'pi_' + Date.now(),
      client_secret: 'demo_client_secret_' + Date.now(),
      status: 'succeeded'
    },
    message: 'Payment processed successfully'
  });
});

router.post('/confirm', (req, res) => {
  const { paymentIntentId } = req.body;
  
  res.json({
    success: true,
    message: 'Payment confirmed successfully'
  });
});

module.exports = router;