const express = require('express');

const router = express.Router();

// Demo orders storage
let demoOrders = [
  {
    id: 'ORD-12345',
    userId: 1,
    date: '2025-01-15',
    total: 1199.99,
    status: 'delivered',
    shippingAddress: '123 Main St, New York, NY 10001',
    items: [
      {
        id: 1,
        name: 'Apple iPhone 15 Pro Max (256GB) - Natural Titanium',
        price: 1199.99,
        quantity: 1,
        image: 'https://tse4.mm.bing.net/th/id/OIP.rm3dOKpO94Uc7NdU-y-t5wHaHa?pid=Api&P=0&h=180'
      }
    ]
  },
  {
    id: 'ORD-12346',
    userId: 1,
    date: '2025-01-10',
    total: 349.99,
    status: 'shipped',
    shippingAddress: '123 Main St, New York, NY 10001',
    items: [
      {
        id: 2,
        name: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
        price: 349.99,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400'
      }
    ]
  }
];

// Get user orders
router.get('/', (req, res) => {
  const userId = parseInt(req.query.userId) || 1; // Default to demo user
  
  const userOrders = demoOrders.filter(order => order.userId === userId);
  
  res.json({
    success: true,
    orders: userOrders
  });
});

// Create new order
router.post('/', (req, res) => {
  const { userId, items, total, shippingAddress } = req.body;
  
  const newOrder = {
    id: 'ORD-' + Date.now(),
    userId: userId || 1,
    date: new Date().toISOString().split('T')[0],
    total,
    status: 'processing',
    shippingAddress,
    items
  };
  
  demoOrders.unshift(newOrder); // Add to beginning
  
  res.status(201).json({
    success: true,
    order: newOrder
  });
});

// Get single order
router.get('/:id', (req, res) => {
  const order = demoOrders.find(o => o.id === req.params.id);
  
  if (!order) {
    return res.status(404).json({
      success: false,
      message: 'Order not found'
    });
  }
  
  res.json({
    success: true,
    order
  });
});

module.exports = router;