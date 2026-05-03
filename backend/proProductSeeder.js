import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';
import User from './models/User.js';
import connectDB from './config/db.js';

dotenv.config();
connectDB();

const createProProduct = async () => {
  try {
    const adminUser = await User.findOne({ isAdmin: true });
    
    if (!adminUser) {
      console.log('No admin user found. Please register an admin user first.');
      process.exit(1);
    }
    
    const proProduct = {
      user: adminUser._id,
      name: 'ShopNext Sonic 700 Wireless Headphones',
      image: '/images/products/sonic700_front.png',
      images: [
        '/images/products/sonic700_front.png',
        '/images/products/sonic700_side.png',
        '/images/products/sonic700_detail.png'
      ],
      brand: 'ShopNext Pro',
      category: 'Electronics',
      description: 'Experience pure audio bliss with the ShopNext Sonic 700. Featuring industry-leading active noise cancellation, 40-hour battery life, and high-fidelity 40mm drivers, these headphones are built for audiophiles who demand the best in comfort and sound quality. Crafted with premium protein leather and lightweight magnesium alloy.',
      rating: 5,
      numReviews: 124,
      price: 14999.00,
      countInStock: 15,
      variations: [
        {
          type: 'Color',
          options: [
            { name: 'Matte Black', image: '/images/products/sonic700_front.png', price: 14999 },
            { name: 'Silver Gray', image: '/images/products/sonic700_side.png', price: 15499 }
          ]
        }
      ],
      reviews: [
        {
          name: 'Tech Enthusiast',
          rating: 5,
          comment: 'Best noise cancellation in the market. Period.',
          user: adminUser._id
        }
      ]
    };

    await Product.create(proProduct);
    console.log('Pro Product Created!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

createProProduct();
