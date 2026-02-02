const express = require('express');

const router = express.Router();

// Demo cart storage
let demoCart = {
  userId: 1,
  items: [],
  total: 0
};

// Get cart
router.get('/', (req, res) => {
  res.json({
    success: true,
    cart: demoCart
  });
});

// Add to cart
router.post('/add', (req, res) => {
  const { productId, quantity = 1 } = req.body;
  
  // Find product (in real app, get from database)
  const products = [
    { id: 1, name: 'Apple iPhone 15 Pro Max', price: 1199.99, image: 'https://tse4.mm.bing.net/th/id/OIP.rm3dOKpO94Uc7NdU-y-t5wHaHa?pid=Api&P=0&h=180' },
    { id: 2, name: 'Sony Headphones', price: 349.99, image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400' }
  ];
  
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }

  // Check if item already in cart
  const existingItem = demoCart.items.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    demoCart.items.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity
    });
  }

  // Calculate total
  demoCart.total = demoCart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  res.json({
    success: true,
    cart: demoCart
  });
});

// Clear cart
router.delete('/clear', (req, res) => {
  demoCart.items = [];
  demoCart.total = 0;
  
  res.json({
    success: true,
    cart: demoCart
  });
});

module.exports = router;