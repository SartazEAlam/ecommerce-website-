import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { QRCodeSVG } from 'qrcode.react';
import api from '../services/api';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { MapPin, CreditCard, ShoppingBag, ArrowRight, Check, Wallet, Truck, QrCode, Tag, X } from 'lucide-react';

// Load Stripe (use test key)
const stripePromise = loadStripe('pk_test_TYooMQauvdEDq54NiTphI7jx'); 

const CheckoutForm = ({ clientSecret, orderId, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);

    const payload = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: elements.getElement(CardElement),
      },
    });

    if (payload.error) {
      setError(`Payment failed: ${payload.error.message}`);
      setProcessing(false);
    } else {
      setError(null);
      setProcessing(false);
      onSuccess(payload.paymentIntent);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
        <label className="block text-sm font-medium text-gray-700 mb-2">Card Details</label>
        <div className="bg-white p-3 rounded-lg border border-gray-300">
          <CardElement options={{ 
            style: { 
              base: { 
                fontSize: '16px',
                color: '#1f2937',
                '::placeholder': { color: '#9ca3af' }
              } 
            } 
          }} />
        </div>
      </div>
      {error && (
        <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm flex items-center gap-2">
          <span className="font-bold">!</span> {error}
        </div>
      )}
      <button
        disabled={processing || !stripe}
        className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 disabled:bg-gray-400 transition-all shadow-lg shadow-blue-200"
      >
        {processing ? (
          <span className="flex items-center justify-center gap-2">
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            Processing...
          </span>
        ) : 'Pay Now'}
      </button>
    </form>
  );
};

const Checkout = () => {
  const navigate = useNavigate();
  const { search } = useLocation();
  const orderIdFromUrl = new URLSearchParams(search).get('orderId');
  const { cartItems, clearCart } = useContext(CartContext);
  const { user, updateProfile } = useContext(AuthContext);

  const [shippingAddress, setShippingAddress] = useState({
    address: '',
    city: '',
    postalCode: '',
    country: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [step, setStep] = useState(1);
  const [clientSecret, setClientSecret] = useState('');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [geoLoading, setGeoLoading] = useState(false);
  const [saveToProfile, setSaveToProfile] = useState(false);
  const [globalError, setGlobalError] = useState(null);
  const [isDemoMode, setIsDemoMode] = useState(false);

  // Coupon State
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponError, setCouponError] = useState('');

  // Calculate prices
  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const discountAmount = appliedCoupon ? appliedCoupon.discount : 0;
  const priceAfterDiscount = itemsPrice - discountAmount;
  const shippingPrice = priceAfterDiscount > 500 ? 0 : 50; 
  const taxPrice = 0.18 * priceAfterDiscount; 
  const totalPrice = priceAfterDiscount + shippingPrice + taxPrice;

  useEffect(() => {
    if (!user) {
      navigate('/login?redirect=checkout');
    }
    
    const fetchExistingOrder = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/api/orders/${orderIdFromUrl}`);
        setOrder(data);
        setPaymentMethod(data.paymentMethod);
        
        if (data.paymentMethod === 'Stripe') {
          const { data: paymentData } = await api.post('/api/payment/create-payment-intent', {
            amount: data.totalPrice,
          });
          setClientSecret(paymentData.clientSecret);
        }
        setStep(4);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (orderIdFromUrl && user) {
      fetchExistingOrder();
    } else if (cartItems.length === 0 && step !== 4) {
      navigate('/cart');
    }
  }, [user, navigate, cartItems, step, orderIdFromUrl]);

  const handleApplyCoupon = async () => {
    if (!couponCode) return;
    try {
      setCouponLoading(true);
      setCouponError('');
      const { data } = await api.get(`/api/coupons/${couponCode}`);
      setAppliedCoupon(data);
      setCouponCode('');
    } catch (err) {
      setCouponError(err.response?.data?.message || 'Invalid coupon');
    } finally {
      setCouponLoading(false);
    }
  };

  const handleGeolocation = () => {
    if (!navigator.geolocation) {
      setGlobalError('Geolocation is not supported by your browser');
      return;
    }

    setGeoLoading(true);
    navigator.geolocation.getCurrentPosition(async (position) => {
      try {
        const { latitude, longitude } = position.coords;
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
        const data = await res.json();
        
        if (data.address) {
          setShippingAddress({
            address: data.display_name.split(',').slice(0, 2).join(','),
            city: data.address.city || data.address.town || data.address.village || '',
            postalCode: data.address.postcode || '',
            country: data.address.country || ''
          });
        }
      } catch (err) {
        setGlobalError('Could not detect your location');
      } finally {
        setGeoLoading(false);
      }
    }, () => {
      setGlobalError('Location access denied');
      setGeoLoading(false);
    });
  };

  const placeOrderHandler = async () => {
    try {
      setLoading(true);
      if (saveToProfile) {
        try {
          const updatedAddresses = [...(user.addresses || []), shippingAddress];
          await updateProfile({ addresses: updatedAddresses });
        } catch (addrErr) {
          console.error('Failed to save address to profile:', addrErr);
        }
      }

      const { data } = await api.post('/api/orders', {
        orderItems: cartItems,
        shippingAddress,
        paymentMethod,
        itemsPrice: itemsPrice - discountAmount, // Final items price after discount
        shippingPrice,
        taxPrice,
        totalPrice,
      });
      setOrder(data);

      if (paymentMethod === 'COD') {
        clearCart();
        navigate(`/order/${data._id}`);
      } else if (paymentMethod === 'Stripe') {
        try {
          const { data: paymentData } = await api.post('/api/payment/create-payment-intent', {
            amount: totalPrice,
          });
          setClientSecret(paymentData.clientSecret);
          setIsDemoMode(paymentData.isDemo || false);
          setStep(4);
        } catch (err) {
          // Fallback to demo mode on frontend if backend doesn't support it yet
          setClientSecret('frontend_demo_' + Math.random());
          setIsDemoMode(true);
          setStep(4);
        }
      } else if (paymentMethod === 'UPI') {
        setStep(4);
      }
    } catch (error) {
      console.error(error);
      setGlobalError(error.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSuccess = async (paymentIntent) => {
    try {
      await api.put(`/api/orders/${order._id}/pay`, {
        id: paymentIntent?.id || 'UPI_PAYMENT_' + Date.now(),
        status: paymentIntent?.status || 'succeeded',
        update_time: Date.now(),
        payer: { email_address: user.email },
      });
      clearCart();
      navigate(`/order/${order._id}`);
    } catch (error) {
      console.error(error);
      navigate(`/order/${order._id}`);
    }
  };

  const Stepper = ({ currentStep }) => (
    <div className="flex items-center justify-center mb-12">
      {[1, 2, 3, 4].map((s) => (
        <React.Fragment key={s}>
          <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
            currentStep >= s ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-gray-300 text-gray-400'
          }`}>
            {currentStep > s ? <Check size={20} /> : s}
          </div>
          {s < 4 && (
            <div className={`w-12 h-1 mx-1 rounded ${currentStep > s ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
          )}
        </React.Fragment>
      ))}
    </div>
  );

  // Generate UPI URI
  const upiUri = `upi://pay?pa=merchant@upi&pn=ShopNext&am=${totalPrice}&cu=INR&tn=Order_${order?._id || 'New'}`;

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 transition-colors">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2 text-center">Secure Checkout</h1>
          <p className="text-gray-500 dark:text-gray-400 text-center mb-12">Complete your purchase securely.</p>
          
          <Stepper currentStep={step} />

          {globalError && (
            <div className="max-w-4xl mx-auto mb-8 animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl flex items-center justify-between">
                <div className="flex items-center">
                  <div className="text-red-500 mr-3">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <p className="text-red-700 font-medium">{globalError}</p>
                </div>
                <button onClick={() => setGlobalError(null)} className="text-red-400 hover:text-red-600 transition-colors">
                  <X size={20} />
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {step === 1 && (
                <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600">
                        <MapPin size={24} />
                      </div>
                      <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Shipping Address</h2>
                    </div>
                    <button 
                      type="button" 
                      onClick={handleGeolocation}
                      disabled={geoLoading}
                      className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-600 hover:text-blue-700 transition-colors disabled:opacity-50"
                    >
                      {geoLoading ? 'Detecting...' : (
                        <><QrCode size={14} /> Use Current Location</>
                      )}
                    </button>
                  </div>

                  {/* Saved Addresses List */}
                  {user?.addresses && user.addresses.length > 0 && (
                    <div className="mb-8 space-y-4">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Select Saved Address</label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {user.addresses.map((addr, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setShippingAddress(addr)}
                            className={`p-4 text-left rounded-2xl border-2 transition-all ${
                              shippingAddress.address === addr.address ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/10' : 'border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-900/30'
                            }`}
                          >
                            <p className="font-bold text-sm text-gray-900 dark:text-white truncate">{addr.address}</p>
                            <p className="text-xs text-gray-500">{addr.city}, {addr.country}</p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-6">
                    <div className="pt-4 border-t dark:border-gray-800">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 block">Or Enter Manually</label>
                       <div>
                         <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Full Street Address</label>
                         <input required type="text" placeholder="e.g. 123 Main St" value={shippingAddress.address} onChange={(e) => setShippingAddress({...shippingAddress, address: e.target.value})} className="block w-full border-gray-200 dark:border-gray-700 rounded-xl p-3 bg-gray-50 dark:bg-gray-800 border focus:ring-blue-500 transition-all dark:text-white" />
                       </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <input required type="text" placeholder="City" value={shippingAddress.city} onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})} className="block w-full border-gray-200 dark:border-gray-700 rounded-xl p-3 bg-gray-50 dark:bg-gray-800 border focus:ring-blue-500 dark:text-white" />
                      <input required type="text" placeholder="Postal Code" value={shippingAddress.postalCode} onChange={(e) => setShippingAddress({...shippingAddress, postalCode: e.target.value})} className="block w-full border-gray-200 dark:border-gray-700 rounded-xl p-3 bg-gray-50 dark:bg-gray-800 border focus:ring-blue-500 dark:text-white" />
                    </div>
                    <input required type="text" placeholder="Country" value={shippingAddress.country} onChange={(e) => setShippingAddress({...shippingAddress, country: e.target.value})} className="block w-full border-gray-200 dark:border-gray-700 rounded-xl p-3 bg-gray-50 dark:bg-gray-800 border focus:ring-blue-500 dark:text-white" />
                    
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={saveToProfile} 
                        onChange={(e) => setSaveToProfile(e.target.checked)} 
                        className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm font-bold text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">Save this address to my profile</span>
                    </label>

                    <button type="submit" className="w-full bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200 dark:shadow-none">
                      Select Payment Method <ArrowRight size={20} />
                    </button>
                  </form>
                </div>
              )}

               {step === 2 && (
                <div className="bg-white dark:bg-gray-900 p-10 rounded-[40px] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 animate-in fade-in slide-in-from-right-4">
                  <div className="flex items-center gap-4 mb-10">
                    <div className="p-4 bg-blue-600 rounded-2xl text-white shadow-lg shadow-blue-200 dark:shadow-none">
                      <Wallet size={28} />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter">Payment Method</h2>
                      <p className="text-gray-500 dark:text-gray-400 font-medium text-sm">Select how you'd like to pay for your order.</p>
                    </div>
                  </div>

                  <div className="space-y-6 mb-12">
                    {[
                      { id: 'Stripe', name: 'Credit/Debit Card', icon: <CreditCard size={24} />, desc: 'Pay securely using your card' },
                      { id: 'UPI', name: 'UPI Payment', icon: <QrCode size={24} />, desc: 'Pay via Google Pay, PhonePe, or BHIM' },
                      { id: 'COD', name: 'Cash on Delivery', icon: <Truck size={24} />, desc: 'Pay when your order arrives' },
                    ].map((method) => (
                      <label 
                        key={method.id} 
                        className={`flex items-center p-6 border-2 rounded-[32px] cursor-pointer transition-all group ${
                          paymentMethod === method.id 
                            ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' 
                            : 'border-gray-50 dark:border-gray-800 hover:border-blue-100 dark:hover:border-blue-900/30'
                        }`}
                      >
                        <input type="radio" name="payment" value={method.id} checked={paymentMethod === method.id} onChange={(e) => setPaymentMethod(e.target.value)} className="hidden" />
                        <div className={`p-4 rounded-2xl mr-6 transition-all ${
                          paymentMethod === method.id 
                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-none scale-110' 
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-400 group-hover:text-blue-500'
                        }`}>
                          {method.icon}
                        </div>
                        <div className="flex-1">
                          <p className={`text-lg font-black tracking-tight transition-colors ${paymentMethod === method.id ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white'}`}>
                            {method.name}
                          </p>
                          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1 opacity-70">{method.desc}</p>
                        </div>
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                          paymentMethod === method.id ? 'border-blue-600 bg-blue-600' : 'border-gray-200 dark:border-gray-700'
                        }`}>
                          {paymentMethod === method.id && <div className="w-2 h-2 bg-white rounded-full"></div>}
                        </div>
                      </label>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <button onClick={() => setStep(1)} className="text-gray-500 font-bold px-6">Back</button>
                    <button onClick={() => setStep(3)} className="flex-1 bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2">
                      Review Order <ArrowRight size={20} />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="bg-white dark:bg-gray-900 p-10 rounded-[40px] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 animate-in fade-in slide-in-from-right-4 transition-colors">
                  <div className="flex items-center gap-4 mb-10">
                    <div className="p-4 bg-blue-600 rounded-2xl text-white shadow-lg shadow-blue-200 dark:shadow-none">
                      <ShoppingBag size={28} />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter">Review Your Order</h2>
                      <p className="text-gray-500 dark:text-gray-400 font-medium text-sm">One last check before we ship it to you.</p>
                    </div>
                  </div>
  
                  <div className="space-y-4 mb-10 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                    {cartItems.map((item, index) => (
                      <div key={index} className="flex items-center gap-6 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-3xl border border-gray-100 dark:border-gray-700 hover:bg-white dark:hover:bg-gray-800 transition-all group">
                        <div className="w-20 h-20 bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-sm p-2 flex-shrink-0">
                          <img src={item.image} alt={item.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-black text-gray-900 dark:text-white truncate mb-1">{item.name}</h4>
                          {item.variations && Object.keys(item.variations).length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-2">
                              {Object.entries(item.variations).map(([key, value]) => (
                                <span key={key} className="text-[9px] font-black uppercase tracking-widest bg-white dark:bg-gray-900 px-2 py-0.5 rounded-full border border-gray-200 dark:border-gray-700 text-gray-400">
                                  {key}: {value}
                                </span>
                              ))}
                            </div>
                          )}
                          <p className="text-sm font-bold text-gray-400">{item.qty} × ₹{item.price.toLocaleString()}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-black text-gray-900 dark:text-white text-lg tracking-tighter">₹{(item.qty * item.price).toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
  
                  {/* Coupon Section */}
                  <div className="mb-10 p-8 bg-blue-50/50 dark:bg-blue-900/10 rounded-[32px] border-2 border-blue-100 dark:border-blue-900/30">
                    <h4 className="text-xs font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-4 flex items-center gap-2"><Tag size={16} /> Promotional Offer</h4>
                    {!appliedCoupon ? (
                      <div className="flex gap-3">
                        <input 
                          type="text" 
                          placeholder="ENTER COUPON CODE" 
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                          className="flex-1 bg-white dark:bg-gray-900 border-2 border-blue-100 dark:border-gray-800 rounded-2xl px-6 py-4 text-sm font-black tracking-widest outline-none focus:border-blue-500 transition-all dark:text-white uppercase placeholder:text-gray-300 dark:placeholder:text-gray-700"
                        />
                        <button 
                          onClick={handleApplyCoupon}
                          disabled={couponLoading}
                          className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-700 transition-all disabled:opacity-50 shadow-lg shadow-blue-200 dark:shadow-none"
                        >
                          {couponLoading ? '...' : 'Apply'}
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between bg-white dark:bg-gray-900 px-6 py-4 rounded-2xl border-2 border-green-500 shadow-sm animate-in zoom-in-95">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-green-500 rounded-full text-white"><Check size={16} /></div>
                          <div>
                            <p className="text-[10px] font-black text-green-600 uppercase tracking-widest">Coupon Applied</p>
                            <p className="text-sm font-black text-gray-900 dark:text-white tracking-widest">{appliedCoupon.code}</p>
                          </div>
                        </div>
                        <div className="text-right flex items-center gap-4">
                           <span className="text-lg font-black text-green-600">-₹{appliedCoupon.discount}</span>
                           <button onClick={() => setAppliedCoupon(null)} className="text-gray-400 hover:text-red-500 transition-colors"><X size={20} /></button>
                        </div>
                      </div>
                    )}
                    {couponError && <p className="text-xs text-red-500 mt-3 font-black uppercase tracking-widest text-center">{couponError}</p>}
                  </div>
  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                    <div className="p-6 bg-gray-50 dark:bg-gray-800/30 rounded-[32px] border border-gray-100 dark:border-gray-800">
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Shipping To</p>
                       <p className="font-bold text-gray-900 dark:text-white leading-relaxed text-sm">
                         {shippingAddress.address},<br/>
                         {shippingAddress.city}, {shippingAddress.postalCode}<br/>
                         <span className="font-black text-blue-600 uppercase tracking-widest text-[10px] mt-1 block">{shippingAddress.country}</span>
                       </p>
                    </div>
                    <div className="p-6 bg-gray-50 dark:bg-gray-800/30 rounded-[32px] border border-gray-100 dark:border-gray-800">
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Payment Method</p>
                       <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-600 rounded-xl text-white"><Wallet size={20} /></div>
                          <p className="font-black text-gray-900 dark:text-white uppercase tracking-widest text-sm">{paymentMethod}</p>
                       </div>
                    </div>
                  </div>
  
                  <div className="flex flex-col md:flex-row gap-4">
                    <button onClick={() => setStep(2)} className="px-10 py-5 rounded-[24px] font-black text-sm uppercase tracking-widest text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all">
                      Go Back
                    </button>
                    <button 
                      onClick={placeOrderHandler} 
                      disabled={loading} 
                      className="flex-1 bg-gray-900 dark:bg-blue-600 text-white py-5 rounded-[24px] font-black text-sm uppercase tracking-widest hover:bg-black dark:hover:bg-blue-700 transition-all shadow-2xl shadow-gray-200 dark:shadow-none flex items-center justify-center gap-3 active:scale-95"
                    >
                      {loading ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <>{paymentMethod === 'COD' ? 'Confirm & Place Order' : 'Proceed to Payment'} <ArrowRight size={20} /></>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
                      {paymentMethod === 'Stripe' ? <CreditCard size={24} /> : <QrCode size={24} />}
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800">{paymentMethod === 'Stripe' ? 'Secure Card Payment' : 'UPI QR Payment'}</h2>
                  </div>
                  
                  {paymentMethod === 'Stripe' && clientSecret && (
                    isDemoMode ? (
                      <div className="text-center p-8 bg-blue-50 dark:bg-blue-900/10 rounded-[32px] border-2 border-dashed border-blue-200 dark:border-blue-800">
                        <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-200 dark:shadow-none animate-pulse">
                          <CreditCard size={32} className="text-white" />
                        </div>
                        <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-2 tracking-tight">Demo Payment Mode</h3>
                        <p className="text-gray-500 dark:text-gray-400 font-medium mb-8">Your Stripe API keys are not configured. Use this simulator to test the success flow.</p>
                        
                        <div className="space-y-3 mb-8 max-w-xs mx-auto">
                          <div className="flex justify-between text-xs font-black uppercase tracking-widest text-gray-400">
                            <span>Amount to Simulate</span>
                            <span className="text-blue-600">₹{totalPrice.toLocaleString()}</span>
                          </div>
                          <div className="h-1 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-600 w-full animate-[progress_2s_ease-in-out]"></div>
                          </div>
                        </div>

                        <button 
                          onClick={() => handlePaymentSuccess({ id: 'demo_' + Date.now(), status: 'succeeded' })}
                          className="w-full bg-blue-600 text-white py-5 rounded-[24px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 dark:shadow-none active:scale-95"
                        >
                          Authorize Test Payment
                        </button>
                        <p className="mt-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">No real funds will be charged</p>
                      </div>
                    ) : (
                      <Elements stripe={stripePromise}>
                        <CheckoutForm clientSecret={clientSecret} orderId={order?._id} onSuccess={handlePaymentSuccess} />
                      </Elements>
                    )
                  )}

                  {paymentMethod === 'UPI' && (
                    <div className="flex flex-col items-center text-center">
                      <div className="p-4 bg-white border-2 border-gray-100 rounded-2xl shadow-sm mb-6">
                        <QRCodeSVG value={upiUri} size={200} level="H" includeMargin={true} />
                      </div>
                      <p className="text-gray-600 mb-2 font-medium">Scan this QR with any UPI app</p>
                      <p className="text-2xl font-extrabold text-gray-900 mb-8">₹{totalPrice.toFixed(2)}</p>
                      <button onClick={() => handlePaymentSuccess()} className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition-all flex items-center justify-center gap-2">
                        I have completed the payment <Check size={20} />
                      </button>
                      <p className="mt-4 text-xs text-gray-400">Merchant: ShopNext | ID: merchant@upi</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 sticky top-24">
                <h3 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b">Order Summary</h3>
                <div className="space-y-4">
                  <div className="flex justify-between text-gray-600"><span>Items Total</span><span>₹{itemsPrice.toFixed(2)}</span></div>
                  {appliedCoupon && (
                    <div className="flex justify-between text-green-600 font-bold">
                      <span className="flex items-center gap-1"><Tag size={12} /> Coupon ({appliedCoupon.code})</span>
                      <span>-₹{appliedCoupon.discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-600"><span>Shipping</span><span>₹{shippingPrice.toFixed(2)}</span></div>
                  <div className="flex justify-between text-gray-600"><span>Tax (18%)</span><span>₹{taxPrice.toFixed(2)}</span></div>
                  <div className="border-t pt-4 mt-4 flex justify-between items-center">
                    <span className="font-bold">Total</span>
                    <span className="text-2xl font-extrabold text-blue-600">₹{totalPrice.toFixed(2)}</span>
                  </div>
                </div>
                <div className="mt-8 bg-blue-50 p-4 rounded-xl text-xs text-blue-800 leading-relaxed flex gap-2">
                  <Check size={14} className="shrink-0" />
                  <span>Free shipping on orders above ₹500. Secure SSL checkout.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
