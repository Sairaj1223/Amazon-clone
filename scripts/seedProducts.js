const mongoose = require('mongoose');
const Product = require('../models/Product'); // Make sure this path matches your folder structure
const dotenv = require('dotenv');

dotenv.config();

const products = [
  {
    name: 'Apple iPhone 15 Pro Max (256GB) - Natural Titanium',
    price: 1199.99,
    category: 'Electronics',
    rating: 4.8,
    reviews: 2847,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400',
    prime: true,
    stock: 50,
    brand: 'Apple'
  },
  {
    name: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
    price: 349.99,
    category: 'Electronics',
    rating: 4.7,
    reviews: 5621,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400',
    prime: true,
    stock: 30,
    brand: 'Sony'
  },
  // Add more products here...
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany();
    console.log('Cleared existing products');

    // Add new products
    await Product.insertMany(products);
    console.log('Products seeded successfully');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();
