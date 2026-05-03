import Stripe from 'stripe';

export const createPaymentIntent = async (req, res) => {
  try {
    const { amount } = req.body;
    
    // Check if Stripe key is valid
    if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY.includes('12345')) {
      console.log('Using Demo Payment Mode (Invalid/Placeholder API Key)');
      return res.json({
        clientSecret: 'demo_secret_' + Math.random().toString(36).substring(7),
        isDemo: true
      });
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    
    // Amount should be in cents
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: 'inr', // Updated to INR for your store
    });
    
    res.json({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    console.error('Payment Intent Error:', error);
    // Return a mock secret even on error to allow frontend testing in dev
    if (process.env.NODE_ENV === 'development') {
      return res.json({
        clientSecret: 'error_demo_secret_' + Math.random().toString(36).substring(7),
        isDemo: true
      });
    }
    res.status(500).json({ message: error.message });
  }
};
