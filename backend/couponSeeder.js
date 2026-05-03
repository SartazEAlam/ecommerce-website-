import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Coupon from './models/Coupon.js';
import connectDB from './config/db.js';

dotenv.config();
connectDB();

const seedCoupons = async () => {
  try {
    await Coupon.deleteMany();

    const coupons = [
      {
        code: 'WELCOME100',
        discount: 100,
        expiryDate: new Date('2026-12-31'),
        isActive: true
      },
      {
        code: 'SAVE500',
        discount: 500,
        expiryDate: new Date('2026-12-31'),
        isActive: true
      },
      {
        code: 'FESTIVE200',
        discount: 200,
        expiryDate: new Date('2026-12-31'),
        isActive: true
      }
    ];

    await Coupon.insertMany(coupons);
    console.log('Coupons Seeded!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedCoupons();
