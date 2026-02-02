import React, { useState } from 'react';
import { ShoppingCart, Search, MapPin, User, Menu, Star, Heart, CreditCard, Lock, X, Package, Truck, CheckCircle, Clock, Mail, LogOut } from 'lucide-react';

const AmazonClone = () => {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  // Add location state
  const [userLocation, setUserLocation] = useState({
    address: 'New York 10001', // Default
    isDetecting: false
  });

  // Add authentication and orders states
  const [user, setUser] = useState(null);
  const [showAuth, setShowAuth] = useState(false);
  const [showOrders, setShowOrders] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [authFormData, setAuthFormData] = useState({
    name: '',
    email: '',
    password: '',
    address: ''
  });

  // Add payment processing state
  const [paymentProcessing, setPaymentProcessing] = useState(false);

  // Sample orders data
  const [orders] = useState([
    {
      id: 'ORD-12345',
      date: '2025-01-15',
      total: 1199.99,
      status: 'delivered',
      items: [
        {
          name: 'Apple iPhone 15 Pro Max (256GB) - Natural Titanium',
          price: 1199.99,
          quantity: 1,
          image: 'https://tse4.mm.bing.net/th/id/OIP.rm3dOKpO94Uc7NdU-y-t5wHaHa?pid=Api&P=0&h=180'
        }
      ]
    },
    {
      id: 'ORD-12346',
      date: '2025-01-10',
      total: 349.99,
      status: 'shipped',
      items: [
        {
          name: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
          price: 349.99,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400'
        }
      ]
    }
  ]);

  // Add this function to detect current location
  const detectCurrentLocation = () => {
    setUserLocation(prev => ({...prev, isDetecting: true}));
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            // Using OpenStreetMap Nominatim for reverse geocoding
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
            );
            const data = await response.json();
            
            if (data.address) {
              const address = `${data.address.road || ''}, ${data.address.city || data.address.town || ''}, ${data.address.postcode || ''}`;
              setUserLocation({
                address: address.trim() || 'Location detected',
                isDetecting: false
              });
            }
          } catch (error) {
            setUserLocation({
              address: 'New York 10001',
              isDetecting: false
            });
          }
        },
        (error) => {
          console.error('Error getting location:', error);
          setUserLocation({
            address: 'New York 10001',
            isDetecting: false
          });
        }
      );
    }
  };

  // Authentication functions
  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      // Demo login
      const userData = {
        id: 1,
        name: 'Demo User',
        email: authFormData.email,
        address: '123 Main St, New York, NY 10001'
      };
      setUser(userData);
      setShowAuth(false);
      setAuthFormData({ name: '', email: '', password: '', address: '' });
    } else {
      // Demo registration
      const userData = {
        id: Date.now(),
        name: authFormData.name,
        email: authFormData.email,
        address: authFormData.address
      };
      setUser(userData);
      setShowAuth(false);
      setAuthFormData({ name: '', email: '', password: '', address: '' });
    }
  };

  const handleLogout = () => {
    setUser(null);
    setShowOrders(false);
  };

  // REAL PAYMENT FUNCTION
  const handleRealCheckout = async () => {
    if (!user) {
      setShowAuth(true);
      setShowCheckout(false);
      return;
    }

    setPaymentProcessing(true);

    try {
      // 1. Create payment intent with Stripe
      const paymentResponse = await fetch('http://localhost:5000/api/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: cartTotal,
          currency: 'usd'
        }),
      });

      const paymentData = await paymentResponse.json();

      if (!paymentData.success) {
        throw new Error('Payment initialization failed');
      }

      // 2. Process payment (in real app, use Stripe.js Elements)
      // For demo, we'll simulate successful payment
      const confirmResponse = await fetch('http://localhost:5000/api/confirm-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          paymentIntentId: paymentData.paymentIntentId,
          items: cart,
          total: cartTotal,
          shippingAddress: userLocation.address,
          userId: user.id
        }),
      });

      const confirmData = await confirmResponse.json();

      if (confirmData.success) {
        alert(`✅ Payment Successful!\nOrder #: ${confirmData.order.id}\nAmount: $${cartTotal.toFixed(2)}\nThank you for your order!`);
        
        // Clear cart and close modals
        setCart([]);
        setShowCheckout(false);
        setShowCart(false);
      } else {
        throw new Error(confirmData.message);
      }

    } catch (error) {
      alert(`❌ Payment Failed: ${error.message}`);
      console.error('Payment error:', error);
    } finally {
      setPaymentProcessing(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'shipped':
        return <Truck className="w-5 h-5 text-blue-500" />;
      default:
        return <Clock className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'delivered':
        return 'Delivered on Jan 18, 2025';
      case 'shipped':
        return 'Arriving tomorrow';
      default:
        return 'Processing';
    }
  };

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

  const categories = ['All', 'Electronics', 'Fashion', 'Home & Kitchen', 'Books', 'Toys', 'Sports', 'Gaming'];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, change) => {
    setCart(cart.map(item => {
      if (item.id === productId) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-gray-900 text-white sticky top-0 z-50">
        <div className="flex items-center justify-between px-4 py-2">
          <div className="flex items-center space-x-4">
            <div className="text-2xl font-bold">
              <span className="text-white">amazon</span>
              <span className="text-orange-400">.clone</span>
            </div>
            
            {/* Updated delivery address section with location detection */}
            <div 
              className="hidden md:flex items-center text-sm cursor-pointer hover:bg-gray-800 px-2 py-1 rounded" 
              onClick={detectCurrentLocation}
            >
              <MapPin className="w-4 h-4 mr-1" />
              <div>
                <div className="text-xs text-gray-300">
                  {userLocation.isDetecting ? 'Detecting location...' : 'Deliver to'}
                </div>
                <div className="font-bold">{userLocation.address}</div>
              </div>
            </div>
          </div>

          <div className="flex-1 max-w-2xl mx-4">
            <div className="flex">
              <select className="bg-gray-200 text-gray-900 px-2 py-2 rounded-l border-r border-gray-300 text-sm">
                <option>All</option>
              </select>
              <input
                type="text"
                placeholder="Search Amazon"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 px-4 py-2 text-gray-900 outline-none"
              />
              <button className="bg-orange-400 px-4 py-2 rounded-r hover:bg-orange-500">
                <Search className="w-5 h-5 text-gray-900" />
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            {/* Updated Account & Lists section */}
            <div 
              className="hidden md:block text-sm cursor-pointer hover:bg-gray-800 px-2 py-1 rounded"
              onClick={() => setShowAuth(true)}
            >
              <div className="text-xs">Hello, {user ? user.name : 'Sign in'}</div>
              <div className="font-bold flex items-center">
                Account & Lists <User className="w-4 h-4 ml-1" />
              </div>
            </div>

            {/* Updated Returns & Orders section */}
            <div 
              className="text-sm hidden md:block cursor-pointer hover:bg-gray-800 px-2 py-1 rounded"
              onClick={() => user ? setShowOrders(true) : setShowAuth(true)}
            >
              <div className="text-xs">Returns</div>
              <div className="font-bold">& Orders</div>
            </div>

            <button 
              onClick={() => { setShowCart(!showCart); setShowCheckout(false); }}
              className="flex items-center hover:bg-gray-800 px-2 py-1 rounded relative"
            >
              <ShoppingCart className="w-8 h-8" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-orange-400 text-gray-900 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
              <span className="ml-1 font-bold">Cart</span>
            </button>
          </div>
        </div>

        {/* Category Navigation */}
        <div className="bg-gray-800 px-4 py-2 flex items-center space-x-6 overflow-x-auto text-sm">
          <button className="flex items-center hover:text-orange-400 whitespace-nowrap">
            <Menu className="w-4 h-4 mr-2" />
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`hover:text-orange-400 whitespace-nowrap ${selectedCategory === cat ? 'text-orange-400 font-bold' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {/* Authentication Modal */}
      {showAuth && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">
                {isLogin ? 'Sign In' : 'Create Account'}
              </h2>
              <button onClick={() => setShowAuth(false)} className="text-gray-500 hover:text-gray-700">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {!isLogin && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        required
                        value={authFormData.name}
                        onChange={(e) => setAuthFormData({...authFormData, name: e.target.value})}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                        placeholder="First and last name"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Delivery Address
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        required
                        value={authFormData.address}
                        onChange={(e) => setAuthFormData({...authFormData, address: e.target.value})}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                        placeholder="Enter your delivery address"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    required
                    value={authFormData.email}
                    onChange={(e) => setAuthFormData({...authFormData, email: e.target.value})}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    placeholder="Enter email"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    required
                    value={authFormData.password}
                    onChange={(e) => setAuthFormData({...authFormData, password: e.target.value})}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    placeholder="Enter password"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 rounded-lg transition-colors"
              >
                {isLogin ? 'Sign In' : 'Create your Amazon account'}
              </button>
            </form>

            <div className="mt-4 text-center">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-blue-600 hover:text-blue-800 text-sm"
              >
                {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Orders Modal */}
      {showOrders && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Your Orders</h2>
                <div className="flex items-center gap-4">
                  {user && (
                    <button 
                      onClick={handleLogout}
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  )}
                  <button onClick={() => setShowOrders(false)} className="text-gray-500 hover:text-gray-700 text-2xl">
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {!user ? (
                <div className="text-center py-12">
                  <Package className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500 mb-4">Please sign in to view your orders</p>
                  <button 
                    onClick={() => { setShowOrders(false); setShowAuth(true); }}
                    className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-2 px-4 rounded-lg"
                  >
                    Sign In
                  </button>
                </div>
              ) : orders.length === 0 ? (
                <div className="text-center py-12">
                  <Package className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500">You haven't placed any orders yet</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {orders.map((order) => (
                    <div key={order.id} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            {getStatusIcon(order.status)}
                            <span className="font-semibold capitalize">{order.status}</span>
                          </div>
                          <p className="text-sm text-gray-600">{getStatusText(order.status)}</p>
                          <p className="text-sm text-gray-600">Order #: {order.id}</p>
                          <p className="text-sm text-gray-600">Placed on: {order.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold">${order.total.toFixed(2)}</p>
                          <button className="text-blue-600 hover:text-blue-800 text-sm mt-2">
                            View order details
                          </button>
                        </div>
                      </div>

                      <div className="border-t pt-4">
                        {order.items.map((item, index) => (
                          <div key={index} className="flex gap-4 mb-4 last:mb-0">
                            <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                            <div className="flex-1">
                              <h3 className="font-semibold text-sm mb-1">{item.name}</h3>
                              <p className="text-gray-600">Qty: {item.quantity}</p>
                              <p className="text-lg font-bold text-gray-900">${item.price.toFixed(2)}</p>
                            </div>
                            <div>
                              <button className="text-blue-600 hover:text-blue-800 text-sm">
                                Buy it again
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="border-t pt-4 flex gap-4">
                        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                          Track package
                        </button>
                        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                          Return items
                        </button>
                        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                          Leave seller feedback
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Cart Sidebar */}
      {showCart && (
        <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-2xl z-50 overflow-y-auto">
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Shopping Cart</h2>
              <button onClick={() => setShowCart(false)} className="text-gray-500 hover:text-gray-700 text-2xl">✕</button>
            </div>
            
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingCart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500">Your cart is empty</p>
              </div>
            ) : (
              <>
                {cart.map(item => (
                  <div key={item.id} className="border-b pb-4 mb-4">
                    <div className="flex gap-4">
                      <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-sm mb-2">{item.name}</h3>
                        <p className="text-lg font-bold text-gray-900">${item.price}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                          >
                            -
                          </button>
                          <span className="px-3">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                          >
                            +
                          </button>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="ml-auto text-red-600 text-sm hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                
                <div className="mt-6 pt-6 border-t">
                  <div className="flex justify-between text-xl font-bold mb-4">
                    <span>Subtotal ({cartCount} items):</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <button
                    onClick={() => { setShowCheckout(true); setShowCart(false); }}
                    className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 rounded-lg"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Checkout</h2>
                <button onClick={() => setShowCheckout(false)} className="text-gray-500 hover:text-gray-700 text-2xl">✕</button>
              </div>

              <div className="mb-6 p-4 bg-gray-50 rounded">
                <h3 className="font-bold mb-2">Order Summary</h3>
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between text-sm mb-1">
                    <span>{item.name.substring(0, 40)}... (x{item.quantity})</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className="border-t mt-2 pt-2 flex justify-between font-bold text-lg">
                  <span>Total:</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold mb-2">Shipping Address</label>
                  <div className="mb-2 p-3 bg-blue-50 rounded border border-blue-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold">Current Location</div>
                        <div className="text-sm text-gray-600">{userLocation.address}</div>
                      </div>
                      <button 
                        onClick={detectCurrentLocation}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        {userLocation.isDetecting ? 'Detecting...' : 'Update Location'}
                      </button>
                    </div>
                  </div>
                  <input type="text" placeholder="Full Name" className="w-full border rounded px-3 py-2 mb-2" />
                  <input type="text" placeholder="Address Line 1" className="w-full border rounded px-3 py-2 mb-2" />
                  <input type="text" placeholder="Address Line 2" className="w-full border rounded px-3 py-2 mb-2" />
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" placeholder="City" className="border rounded px-3 py-2" />
                    <input type="text" placeholder="ZIP Code" className="border rounded px-3 py-2" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2 flex items-center">
                    <CreditCard className="w-4 h-4 mr-2" />
                    Payment Information
                  </label>
                  <input type="text" placeholder="Card Number" className="w-full border rounded px-3 py-2 mb-2" />
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" placeholder="MM/YY" className="border rounded px-3 py-2" />
                    <input type="text" placeholder="CVV" className="border rounded px-3 py-2" />
                  </div>
                  <input type="text" placeholder="Cardholder Name" className="w-full border rounded px-3 py-2 mt-2" />
                </div>

                <div className="flex items-center text-sm text-gray-600">
                  <Lock className="w-4 h-4 mr-2" />
                  Your payment information is secure and encrypted
                </div>

                <button
                  onClick={handleRealCheckout}
                  disabled={paymentProcessing || cart.length === 0}
                  className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 rounded-lg text-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {paymentProcessing ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-900 mr-2"></div>
                      Processing Payment...
                    </div>
                  ) : (
                    `Pay $${cartTotal.toFixed(2)} - Place Order`
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-lg mb-6">
          <h2 className="text-3xl font-bold mb-2">Welcome to Amazon Clone</h2>
          <p className="text-lg">Discover amazing deals on thousands of products</p>
        </div>

        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-700">
            {selectedCategory === 'All' ? 'All Products' : selectedCategory}
            {searchTerm && ` - Search results for "${searchTerm}"`}
          </h3>
          <p className="text-sm text-gray-500">{filteredProducts.length} results</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-4 flex flex-col">
              <div className="relative mb-3">
                <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded" />
                {product.prime && (
                  <span className="absolute top-2 left-2 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded">
                    Prime
                  </span>
                )}
                <button className="absolute top-2 right-2 bg-white rounded-full p-2 hover:bg-gray-100">
                  <Heart className="w-5 h-5 text-gray-600" />
                </button>
              </div>
              
              <h3 className="font-semibold text-sm mb-2 line-clamp-2 flex-grow">{product.name}</h3>
              
              <div className="flex items-center mb-2">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
                  ))}
                </div>
                <span className="text-xs text-gray-600 ml-2">{product.rating} ({product.reviews.toLocaleString()})</span>
              </div>
              
              <div className="flex items-baseline gap-1 mb-3">
                <span className="text-xs text-gray-600">$</span>
                <span className="text-2xl font-bold text-gray-900">{Math.floor(product.price)}</span>
                <span className="text-xs text-gray-600">{(product.price % 1).toFixed(2).substring(1)}</span>
              </div>
              
              <button
                onClick={() => addToCart(product)}
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-2 rounded-lg transition-colors"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
            <div>
              <h4 className="font-bold mb-2">Get to Know Us</h4>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>About Amazon</li>
                <li>Careers</li>
                <li>Press Center</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-2">Make Money</h4>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>Sell on Amazon</li>
                <li>Affiliates</li>
                <li>Advertise</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-2">Payment</h4>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>Amazon Rewards</li>
                <li>Gift Cards</li>
                <li>Amazon Pay</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-2">Help</h4>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>Customer Service</li>
                <li>Returns</li>
                <li>Shipping Info</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-4">
            <p className="text-sm text-gray-400">© 2025 Amazon Clone. This is a demo project.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AmazonClone;