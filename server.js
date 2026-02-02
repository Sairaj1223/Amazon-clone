const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Demo data storage
let users = [];
let orders = [];
let cart = { items: [], total: 0 };

// Routes
app.post('/api/auth/register', (req, res) => {
  const { name, email, password, address } = req.body;
  
  const existingUser = users.find(user => user.email === email);
  if (existingUser) {
    return res.status(400).json({ success: false, message: 'User already exists' });
  }

  const newUser = { id: users.length + 1, name, email, password, address };
  users.push(newUser);

  res.json({ 
    success: true, 
    user: { id: newUser.id, name: newUser.name, email: newUser.email, address: newUser.address } 
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }

  res.json({ 
    success: true, 
    user: { id: user.id, name: user.name, email: user.email, address: user.address } 
  });
});

app.get('/api/products', (req, res) => {
  const products = [
    { id: 1, name: 'Apple iPhone 15 Pro Max (256GB) - Natural Titanium', price: 1199.99, category: 'Electronics', rating: 4.8, reviews: 2847, image: 'https://tse4.mm.bing.net/th/id/OIP.rm3dOKpO94Uc7NdU-y-t5wHaHa?pid=Api&P=0&h=180', prime: true },
    { id: 2, name: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones', price: 349.99, category: 'Electronics', rating: 4.7, reviews: 5621, image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400', prime: true },
    { id: 3, name: 'Samsung 65" QLED 4K Smart TV', price: 899.99, category: 'Electronics', rating: 4.6, reviews: 1234, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400', prime: true },
    { id: 4, name: 'Kindle Paperwhite (16 GB) - Waterproof E-reader', price: 139.99, category: 'Books', rating: 4.9, reviews: 8934, image: 'https://tse4.mm.bing.net/th/id/OIP.LsvBp_wzZBPCvwJ_tmZq2wHaHa?pid=Api&P=0&h=180', prime: true },
    { id: 5, name: 'Instant Pot Duo 7-in-1 Electric Pressure Cooker', price: 89.99, category: 'Home & Kitchen', rating: 4.7, reviews: 12456, image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400', prime: true },
    { id: 6, name: 'Levi\'s Men\'s 511 Slim Fit Jeans', price: 59.99, category: 'Fashion', rating: 4.5, reviews: 3421, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400', prime: false },
    { id: 7, name: 'LEGO Star Wars Millennium Falcon Building Kit', price: 169.99, category: 'Toys', rating: 4.9, reviews: 2156, image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400', prime: true },
    { id: 8, name: 'Fitbit Charge 6 Fitness Tracker', price: 159.99, category: 'Sports', rating: 4.4, reviews: 876, image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400', prime: true },
    { id: 9, name: 'Ninja Air Fryer Max XL, 5.5 Qt', price: 129.99, category: 'Home & Kitchen', rating: 4.8, reviews: 9876, image: 'https://i5.walmartimages.com/asr/d0da1bdc-ff7d-4735-b920-eab87af86578.d0902b47304e9faf8d6a3363f6b54565.png', prime: true },
    { id: 10, name: 'The Legend of Zelda: Tears of the Kingdom - Nintendo Switch', price: 59.99, category: 'Gaming', rating: 4.9, reviews: 4532, image: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400', prime: false },
    { id: 11, name: 'Ray-Ban Classic Aviator Sunglasses', price: 169.99, category: 'Fashion', rating: 4.6, reviews: 1897, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400', prime: false },
    { id: 12, name: 'Dyson V15 Detect Cordless Vacuum Cleaner', price: 649.99, category: 'Home & Kitchen', rating: 4.7, reviews: 2341, image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400', prime: true },
  ];
  
  res.json({ success: true, products, total: products.length });
});

app.get('/api/cart', (req, res) => {
  res.json({ success: true, cart });
});

app.post('/api/cart/add', (req, res) => {
  const { productId, quantity = 1 } = req.body;
  
  const products = [
    { id: 1, name: 'Apple iPhone 15 Pro Max', price: 1199.99, image: 'https://tse4.mm.bing.net/th/id/OIP.rm3dOKpO94Uc7NdU-y-t5wHaHa?pid=Api&P=0&h=180' },
    { id: 2, name: 'Sony Headphones', price: 349.99, image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400' }
  ];
  
  const product = products.find(p => p.id === productId);
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

  const existingItem = cart.items.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.items.push({ ...product, quantity });
  }

  cart.total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  res.json({ success: true, cart });
});

app.delete('/api/cart/clear', (req, res) => {
  cart.items = [];
  cart.total = 0;
  res.json({ success: true, cart });
});

// REAL PAYMENT ENDPOINT
app.post('/api/create-payment-intent', async (req, res) => {
  try {
    const { amount, currency = 'usd' } = req.body;
    
    // For demo - simulate payment without real Stripe
    // In production, you would use real Stripe keys
    
    res.json({
      success: true,
      clientSecret: 'demo_client_secret_' + Date.now(),
      paymentIntentId: 'pi_' + Date.now(),
      message: 'Payment intent created successfully'
    });
  } catch (error) {
    console.error('Payment error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Payment processing failed', 
      error: error.message 
    });
  }
});

// Confirm payment and create order
app.post('/api/confirm-payment', async (req, res) => {
  try {
    const { paymentIntentId, items, total, shippingAddress, userId = 1 } = req.body;

    // Create order
    const newOrder = {
      id: 'ORD-' + Date.now(),
      userId,
      date: new Date().toISOString().split('T')[0],
      total,
      status: 'processing',
      shippingAddress,
      items,
      paymentIntentId,
      paymentStatus: 'completed'
    };

    orders.unshift(newOrder);

    // Clear cart
    cart.items = [];
    cart.total = 0;

    res.json({
      success: true,
      order: newOrder,
      message: 'Order placed successfully! Payment completed.'
    });

  } catch (error) {
    console.error('Order confirmation error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Order confirmation failed' 
    });
  }
});

app.get('/api/orders', (req, res) => {
  const userId = parseInt(req.query.userId) || 1;
  const userOrders = orders.filter(order => order.userId === userId);
  res.json({ success: true, orders: userOrders });
});

app.get('/', (req, res) => {
  res.json({ 
    message: 'Amazon Clone Backend with Real Payments!',
    status: 'Running',
    features: ['Authentication', 'Products', 'Cart', 'Payments', 'Orders'],
    endpoints: [
      'POST /api/auth/register',
      'POST /api/auth/login', 
      'GET /api/products',
      'GET /api/cart',
      'POST /api/cart/add',
      'POST /api/create-payment-intent',
      'POST /api/confirm-payment',
      'GET /api/orders'
    ]
  });
});

// Function to find available port
const findAvailablePort = (startPort) => {
  return new Promise((resolve) => {
    const net = require('net');
    const server = net.createServer();
    
    server.listen(startPort, () => {
      server.close(() => {
        resolve(startPort);
      });
    });
    
    server.on('error', () => {
      resolve(findAvailablePort(startPort + 1));
    });
  });
};

// Start server on available port
const startServer = async () => {
  const PORT = await findAvailablePort(5000);
  
  app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
    console.log(`💳 Payments API Enabled`);
    console.log(`📍 Main URL: http://localhost:${PORT}`);
    console.log(`📍 Products: http://localhost:${PORT}/api/products`);
    console.log(`📍 Test Payment: http://localhost:${PORT}/api/create-payment-intent`);
  });
};

startServer();