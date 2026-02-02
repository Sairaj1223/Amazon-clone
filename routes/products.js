const express = require('express');

const router = express.Router();

// Get all products
router.get('/', (req, res) => {
  const products = [
    {
      id: 1,
      name: 'Apple iPhone 15 Pro Max (256GB) - Natural Titanium',
      price: 1199.99,
      category: 'Electronics',
      rating: 4.8,
      reviews: 2847,
      image: 'https://tse4.mm.bing.net/th/id/OIP.rm3dOKpO94Uc7NdU-y-t5wHaHa?pid=Api&P=0&h=180',
      prime: true
    },
    // ... include all 12 products from your frontend
  ];
  
  res.json({
    success: true,
    products,
    total: products.length
  });
});

module.exports = router;