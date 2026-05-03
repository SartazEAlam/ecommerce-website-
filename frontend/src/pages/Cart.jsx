import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const Cart = () => {
  const { cartItems, addToCart, removeFromCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const checkoutHandler = () => {
    if (user) {
      navigate('/checkout');
    } else {
      navigate('/login?redirect=checkout');
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tighter">YOUR CART</h1>
        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest bg-white dark:bg-gray-900 px-4 py-2 rounded-full border border-gray-100 dark:border-gray-800 shadow-sm">
          {cartItems.length} Unique Items
        </span>
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-gray-900 rounded-[40px] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800">
          <p className="text-gray-400 text-xl mb-8 font-medium">Your digital bag is empty.</p>
          <Link to="/" className="inline-block bg-gray-900 dark:bg-blue-600 text-white px-10 py-4 rounded-2xl font-black hover:scale-105 transition-all shadow-xl">
            CONTINUE SHOPPING
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-[65%]">
            <div className="bg-white dark:bg-gray-900 rounded-[40px] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 overflow-hidden">
              <ul className="divide-y divide-gray-50 dark:divide-gray-800">
                {cartItems.map((item) => (
                  <li key={item.cartItemId} className="p-8 flex flex-col sm:flex-row items-center gap-8 group">
                    <div className="relative w-32 h-32 shrink-0 bg-gray-50 dark:bg-gray-800 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-700">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/150?text=Image' }}
                      />
                    </div>
                    
                    <div className="flex-1 text-center sm:text-left min-w-0">
                      <Link to={`/product/${item.product}`} className="text-xl font-black text-gray-900 dark:text-white hover:text-blue-600 transition-colors tracking-tight">
                        {item.name}
                      </Link>
                      
                      {item.variations && Object.keys(item.variations).length > 0 && (
                        <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-3">
                          {Object.entries(item.variations).map(([key, value]) => (
                            <span key={key} className="text-[10px] font-black bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 px-3 py-1 rounded-lg border border-gray-100 dark:border-gray-700 uppercase tracking-widest">
                              {key}: {value}
                            </span>
                          ))}
                        </div>
                      )}
                      
                      <div className="mt-4 text-2xl font-black text-gray-900 dark:text-white">₹{item.price.toFixed(2)}</div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="relative">
                        <select
                          value={item.qty}
                          onChange={(e) => addToCart({ _id: item.product, ...item }, Number(e.target.value), item.variations)}
                          className="appearance-none bg-gray-50 dark:bg-gray-800 border-2 border-gray-50 dark:border-gray-700 rounded-2xl pl-6 pr-10 py-3 font-black text-sm outline-none focus:border-blue-500 transition-all cursor-pointer"
                        >
                          {[...Array(10).keys()].map((x) => (
                            <option key={x + 1} value={x + 1}>{x + 1}</option>
                          ))}
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">▼</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartItemId)}
                        className="w-12 h-12 flex items-center justify-center rounded-2xl bg-red-50 dark:bg-red-900/10 text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:w-[35%]">
            <div className="bg-gray-900 text-white rounded-[40px] p-10 sticky top-24 shadow-3xl shadow-blue-900/20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl group-hover:scale-150 transition-all duration-1000"></div>
              <h2 className="text-xs font-black uppercase tracking-[0.3em] mb-10 text-gray-400">Order Summary</h2>
              
              <div className="space-y-6 mb-10">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-gray-400">Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)} items)</span>
                  <span className="font-bold">₹{cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-gray-400">Shipping</span>
                  <span className="text-green-400 font-black text-[10px] tracking-widest uppercase">FREE</span>
                </div>
              </div>

              <div className="border-t border-gray-800 pt-8 mb-10">
                <div className="flex justify-between items-end">
                  <span className="text-xs font-black uppercase tracking-widest text-gray-400">Total Price</span>
                  <span className="text-3xl lg:text-4xl font-black tracking-tighter break-words">
                    ₹{cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={checkoutHandler}
                className="w-full py-6 px-8 rounded-3xl text-white font-black text-lg bg-blue-600 hover:bg-blue-500 hover:scale-105 transition-all shadow-2xl shadow-blue-600/20 flex items-center justify-center gap-4"
              >
                PROCEED TO CHECKOUT
                <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
