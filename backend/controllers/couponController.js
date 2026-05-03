import Coupon from '../models/Coupon.js';

// @desc    Get coupon by code
// @route   GET /api/coupons/:code
// @access  Private
export const getCouponByCode = async (req, res) => {
  try {
    const coupon = await Coupon.findOne({ code: req.params.code.toUpperCase() });

    if (coupon) {
      if (!coupon.isActive) {
        return res.status(400).json({ message: 'Coupon is inactive' });
      }

      if (new Date() > coupon.expiryDate) {
        return res.status(400).json({ message: 'Coupon has expired' });
      }

      res.json(coupon);
    } else {
      res.status(404).json({ message: 'Invalid coupon code' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a coupon (Admin only)
// @route   POST /api/coupons
// @access  Private/Admin
export const createCoupon = async (req, res) => {
  try {
    const { code, discount, expiryDate } = req.body;
    
    const couponExists = await Coupon.findOne({ code: code.toUpperCase() });
    if (couponExists) {
      return res.status(400).json({ message: 'Coupon already exists' });
    }

    const coupon = await Coupon.create({
      code: code.toUpperCase(),
      discount,
      expiryDate: new Date(expiryDate),
    });

    res.status(201).json(coupon);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
