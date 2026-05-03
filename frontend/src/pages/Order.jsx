import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { CheckCircle, Clock, MapPin, CreditCard, Package, Truck, Home, Box, ArrowRight } from 'lucide-react';

const Order = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelLoading, setCancelLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/api/orders/${id}`);
        setOrder(data);
        setError(null);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch order');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchOrder();
    }
  }, [id, user]);

  const cancelOrderHandler = async () => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      try {
        setCancelLoading(true);
        const { data } = await api.put(`/api/orders/${id}/cancel`);
        setOrder(data);
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to cancel order');
      } finally {
        setCancelLoading(false);
      }
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  );

  if (error) return (
    <div className="container mx-auto px-4 py-12 text-center">
      <div className="bg-red-50 text-red-600 p-4 rounded-lg inline-block">
        {error}
      </div>
      <div className="mt-4">
        <Link to="/dashboard" className="text-blue-600 hover:underline">Back to My Orders</Link>
      </div>
    </div>
  );

  if (!order) return null;

  const trackingSteps = [
    { label: 'Order Placed', status: 'Order Placed', icon: <Package size={20} />, date: order.createdAt },
    { label: 'Packed', status: 'Packed', icon: <Box size={20} />, date: order.packingAt },
    { label: 'Shipped', status: 'Shipped', icon: <Truck size={20} />, date: order.shippingAt },
    { label: 'Out for Delivery', status: 'Out for Delivery', icon: <Truck size={20} />, date: order.outForDeliveryAt },
    { label: 'Delivered', status: 'Delivered', icon: <Home size={20} />, date: order.deliveredAt },
  ];

  const isCancelled = order.status === 'Cancelled';
  const currentStepIndex = isCancelled ? -1 : trackingSteps.findIndex(step => step.status === order.status);

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 transition-colors">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6 animate-in fade-in slide-in-from-top-6 duration-700">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="bg-blue-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">Order Confirmed</span>
                <span className="text-gray-400 font-bold text-sm">/ {new Date(order.createdAt).toLocaleDateString()}</span>
              </div>
              <h1 className="text-4xl lg:text-5xl font-black text-gray-900 dark:text-white tracking-tighter">Order <span className="text-blue-600">#{order._id.slice(-8)}</span></h1>
              <p className="text-gray-500 dark:text-gray-400 font-medium mt-1 uppercase tracking-widest text-[10px]">Full ID: {order._id}</p>
            </div>
            
            <div className="bg-white dark:bg-gray-900 px-8 py-6 rounded-[32px] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 flex items-center gap-6 group hover:scale-105 transition-transform">
              <div className="text-right">
                <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest mb-1">Current Status</p>
                <p className={`text-xl font-black ${isCancelled ? 'text-red-600' : 'text-gray-900 dark:text-white'} tracking-tighter`}>{order.status}</p>
              </div>
              <div className={`p-4 rounded-2xl ${isCancelled ? 'bg-red-50 text-red-600' : order.isPaid ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'} transition-colors`}>
                {isCancelled ? <Package size={32} className="rotate-45" /> : order.isPaid ? <CheckCircle size={32} /> : <Clock size={32} />}
              </div>
            </div>
          </div>

          {isCancelled && (
            <div className="bg-red-50 dark:bg-red-900/10 border-2 border-red-100 dark:border-red-900/30 p-8 rounded-[32px] mb-12 animate-in zoom-in-95">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-red-100 dark:bg-red-900/30 rounded-2xl text-red-600">
                  <Package size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-red-800 dark:text-red-400 tracking-tight">Order Cancelled</h3>
                  <p className="text-red-700 dark:text-red-300 mt-2 leading-relaxed font-medium">
                    This order was cancelled on <span className="font-bold underline">{new Date(order.cancelledAt).toLocaleDateString()}</span>.
                    {order.isPaid && (
                      <span className="font-bold block mt-3 bg-red-100/50 dark:bg-red-900/20 p-3 rounded-xl border border-red-200 dark:border-red-800">
                        Refund Note: Your refund of ₹{order.totalPrice.toLocaleString()} will be credited back to your original payment method.
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Tracking Timeline */}
          <div className="bg-white dark:bg-gray-900 p-10 rounded-[40px] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 mb-12 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/20 dark:bg-blue-900/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            
            <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-12 flex items-center gap-3 relative">
              <div className="p-2 bg-blue-600 rounded-lg text-white"><Truck size={20} /></div>
              Tracking Timeline
            </h2>

            <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-4 px-4">
              {/* Progress Line */}
              <div className="absolute left-[23px] md:left-0 md:top-6 md:w-full h-full md:h-1.5 bg-gray-100 dark:bg-gray-800 -z-0 rounded-full">
                <div 
                  className="h-full bg-blue-600 transition-all duration-1000 shadow-[0_0_15px_rgba(37,99,235,0.4)]" 
                  style={{ 
                    height: window.innerWidth < 768 ? `${(currentStepIndex / (trackingSteps.length - 1)) * 100}%` : '6px',
                    width: window.innerWidth >= 768 ? `${(currentStepIndex / (trackingSteps.length - 1)) * 100}%` : '6px' 
                  }}
                ></div>
              </div>

              {trackingSteps.map((step, index) => {
                const isActive = index <= currentStepIndex;
                const isCompleted = index < currentStepIndex;
                return (
                  <div key={index} className="relative z-10 flex md:flex-col items-center gap-6 md:gap-4 flex-1 group">
                    <div className={`w-12 h-12 rounded-[18px] flex items-center justify-center transition-all duration-700 border-4 ${
                      isActive 
                        ? 'bg-blue-600 border-blue-100 dark:border-blue-900 text-white scale-110 shadow-xl shadow-blue-200 dark:shadow-none' 
                        : 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 text-gray-300'
                    }`}>
                      {isCompleted ? <CheckCircle size={22} /> : step.icon}
                    </div>
                    <div className="text-left md:text-center">
                      <p className={`font-black text-xs uppercase tracking-widest transition-colors ${isActive ? 'text-gray-900 dark:text-white' : 'text-gray-400'}`}>
                        {step.label}
                      </p>
                      {step.date && (
                        <p className="text-[10px] text-blue-500 font-black mt-1 opacity-80">
                          {new Date(step.date).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              {/* Items List */}
              <div className="bg-white dark:bg-gray-900 rounded-[40px] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 overflow-hidden">
                <div className="px-10 py-8 border-b border-gray-50 dark:border-gray-800 flex items-center justify-between">
                  <h2 className="text-xl font-black text-gray-900 dark:text-white flex items-center gap-3 tracking-tight">
                    <Package size={24} className="text-blue-600" /> Shipment Details
                  </h2>
                  <span className="text-[10px] bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-full font-black text-gray-500 dark:text-gray-400 uppercase tracking-widest">
                    {order.orderItems.length} Product{order.orderItems.length === 1 ? '' : 's'}
                  </span>
                </div>
                <div>
                  <div className="divide-y divide-gray-50 dark:divide-gray-800">
                    {order.orderItems.map((item, index) => (
                      <div key={index} className="p-10 flex flex-col sm:flex-row items-center gap-8 hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors group">
                        <div className="w-32 h-32 bg-white dark:bg-gray-950 rounded-3xl overflow-hidden shadow-sm p-4 flex-shrink-0 border border-gray-100 dark:border-gray-800">
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
                            onError={(e) => { e.target.src = 'https://via.placeholder.com/150?text=ShopNext' }}
                          />
                        </div>
                        <div className="flex-1 text-center sm:text-left">
                          <Link to={`/product/${item.product}`} className="text-xl font-black text-gray-900 dark:text-white hover:text-blue-600 transition-colors tracking-tight">
                            {item.name}
                          </Link>
                          {item.variations && Object.keys(item.variations).length > 0 && (
                            <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-3">
                              {Object.entries(item.variations).map(([key, value]) => (
                                <span key={key} className="text-[9px] font-black uppercase tracking-widest bg-gray-50 dark:bg-gray-800 text-gray-400 px-3 py-1 rounded-full border border-gray-100 dark:border-gray-700">
                                  {key}: {value}
                                </span>
                              ))}
                            </div>
                          )}
                          <p className="text-gray-400 font-bold text-xs mt-4 uppercase tracking-widest">{item.qty} × ₹{item.price.toLocaleString()}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-black text-gray-900 dark:text-white tracking-tighter">₹{(item.qty * item.price).toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Shipping & Payment Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="bg-white dark:bg-gray-900 p-10 rounded-[40px] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 relative group">
                  <h3 className="text-lg font-black text-gray-900 dark:text-white mb-8 flex items-center gap-3 tracking-tight">
                    <MapPin size={22} className="text-blue-600" /> Delivery To
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <p className="font-black text-gray-900 dark:text-white text-lg tracking-tight">{order.user.name}</p>
                      <p className="text-gray-400 font-bold text-xs tracking-widest uppercase">{order.user.email}</p>
                    </div>
                    <div className="p-6 bg-gray-50 dark:bg-gray-800/50 rounded-3xl border border-gray-100 dark:border-gray-700 text-sm leading-relaxed group-hover:bg-white dark:group-hover:bg-gray-800 transition-all">
                      <p className="text-gray-600 dark:text-gray-300 font-bold">{order.shippingAddress.address}</p>
                      <p className="text-gray-500 dark:text-gray-400 font-medium">{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
                      <p className="text-blue-600 font-black mt-2 uppercase tracking-widest text-xs">{order.shippingAddress.country}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-900 p-10 rounded-[40px] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 group">
                  <h3 className="text-lg font-black text-gray-900 dark:text-white mb-8 flex items-center gap-3 tracking-tight">
                    <CreditCard size={22} className="text-blue-600" /> Payment Recap
                  </h3>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700">
                      <p className="text-gray-400 font-black text-[10px] uppercase tracking-widest">Method</p>
                      <span className="font-black text-gray-900 dark:text-white text-xs px-4 py-1.5 bg-white dark:bg-gray-900 rounded-lg shadow-sm tracking-widest">{order.paymentMethod}</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700">
                      <p className="text-gray-400 font-black text-[10px] uppercase tracking-widest">Status</p>
                      {order.isPaid ? (
                        <span className="text-[10px] bg-green-500 text-white font-black px-4 py-1.5 rounded-full uppercase tracking-widest">Transaction Verified</span>
                      ) : (
                        <span className="text-[10px] bg-yellow-500 text-white font-black px-4 py-1.5 rounded-full uppercase tracking-widest">Awaiting Payment</span>
                      )}
                    </div>
                    {order.isPaid && (
                      <div className="text-[10px] text-gray-400 font-black text-center uppercase tracking-widest opacity-60">
                        Paid on {new Date(order.paidAt).toLocaleDateString()} at {new Date(order.paidAt).toLocaleTimeString()}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-gray-900 p-10 rounded-[40px] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 sticky top-24 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-blue-600"></div>
                <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-10 pb-4 border-b dark:border-gray-800 tracking-tighter">Financial Summary</h3>
                <div className="space-y-5 mb-10">
                  <div className="flex justify-between text-gray-500 dark:text-gray-400 font-bold text-sm uppercase tracking-widest">
                    <span>Subtotal</span>
                    <span>₹{order.itemsPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-500 dark:text-gray-400 font-bold text-sm uppercase tracking-widest">
                    <span>Shipping</span>
                    <span className={order.shippingPrice === 0 ? 'text-green-500 font-black' : ''}>
                      {order.shippingPrice === 0 ? 'FREE' : `₹${order.shippingPrice.toLocaleString()}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-500 dark:text-gray-400 font-bold text-sm uppercase tracking-widest">
                    <span>Tax (18%)</span>
                    <span>₹{order.taxPrice.toLocaleString()}</span>
                  </div>
                  <div className="pt-8 mt-8 border-t dark:border-gray-800 flex flex-col gap-2">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Amount Paid</span>
                    <span className="text-3xl lg:text-4xl font-black text-blue-600 tracking-tighter break-words">₹{order.totalPrice.toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {!order.isPaid && order.paymentMethod !== 'COD' && !isCancelled && (
                    <Link 
                      to={`/checkout?orderId=${order._id}`}
                      className="block w-full bg-blue-600 text-white text-center py-5 rounded-[24px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 dark:shadow-none active:scale-95"
                    >
                      Complete Payment
                    </Link>
                  )}

                  {!isCancelled && order.status !== 'Delivered' && (
                    <button 
                      onClick={cancelOrderHandler}
                      disabled={cancelLoading}
                      className="block w-full text-center py-4 text-red-500 font-black uppercase tracking-widest text-[10px] border-2 border-red-50 dark:border-red-900/30 border-dashed rounded-[24px] hover:bg-red-50 dark:hover:bg-red-900/10 transition-all"
                    >
                      {cancelLoading ? 'Processing Cancellation...' : 'Request Cancellation'}
                    </button>
                  )}

                  <Link 
                    to="/dashboard"
                    className="block w-full text-center py-2 text-gray-400 font-black uppercase tracking-widest text-[10px] hover:text-gray-900 dark:hover:text-white transition-all"
                  >
                    Return to Dashboard
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Order;
