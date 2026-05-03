import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, ShoppingCart, ArrowLeft, Package } from 'lucide-react';
import { WishlistContext } from '../context/WishlistContext';
import { CartContext } from '../context/CartContext';

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    removeFromWishlist(product._id);
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 transition-colors">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">My Wishlist</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Products you've saved for later.</p>
          </div>
          <Link to="/" className="flex items-center gap-2 text-blue-600 font-bold hover:underline">
            <ArrowLeft size={20} /> Continue Shopping
          </Link>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 rounded-[40px] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 p-16 text-center">
            <div className="w-24 h-24 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-6 text-red-500">
              <Heart size={48} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Your wishlist is empty</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-sm mx-auto">Start adding products you love to your wishlist and they will appear here!</p>
            <Link to="/" className="bg-gray-900 dark:bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-black dark:hover:bg-blue-700 transition-all shadow-xl shadow-gray-300 dark:shadow-none inline-block">
              Discover Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {wishlistItems.map((item) => (
              <div key={item._id} className="bg-white dark:bg-gray-900 rounded-3xl shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 overflow-hidden transition-all duration-500 hover:shadow-2xl group relative">
                <button 
                  onClick={() => removeFromWishlist(item._id)}
                  className="absolute top-4 right-4 z-10 p-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-gray-400 hover:text-red-500 rounded-full shadow-md transition-colors"
                >
                  <Trash2 size={20} />
                </button>

                <Link to={`/product/${item._id}`}>
                  <div className="aspect-square bg-gray-50 dark:bg-gray-800 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                </Link>

                <div className="p-6">
                  <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest block mb-2">{item.category}</span>
                  <Link to={`/product/${item._id}`}>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-1 truncate hover:text-blue-600 transition-colors">{item.name}</h3>
                  </Link>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xl font-black text-gray-900 dark:text-white">₹{item.price.toFixed(2)}</span>
                    <button 
                      onClick={() => handleAddToCart(item)}
                      className="flex items-center gap-2 bg-gray-900 dark:bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-blue-600 dark:hover:bg-blue-500 transition-all shadow-lg"
                    >
                      <ShoppingCart size={16} /> Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
