import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  const { toggleWishlist, isInWishlist } = useContext(WishlistContext);

  const addToCartHandler = (e) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product);
  };

  const isWishlisted = isInWishlist(product._id);

  return (
    <div className="bg-white dark:bg-gray-900 rounded-[32px] shadow-xl shadow-gray-200/60 dark:shadow-none border border-gray-200/50 dark:border-gray-800 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-blue-200/40 hover:-translate-y-2 group relative">
      {/* Wishlist Button */}
      <button 
        onClick={handleWishlist}
        className={`absolute top-4 right-4 z-10 p-2.5 rounded-full shadow-lg transition-all duration-300 ${isWishlisted ? 'bg-red-500 text-white' : 'bg-white/90 dark:bg-gray-800/90 text-gray-400 hover:text-red-500 backdrop-blur-md'}`}
      >
        <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
      </button>

      <Link to={`/product/${product._id}`}>
        <div className="relative aspect-square overflow-hidden bg-gray-50 dark:bg-gray-800">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
            onError={(e) => { e.target.src = 'https://via.placeholder.com/300x300?text=No+Image' }}
          />
          
          {/* Badge overlays */}
          <div className="absolute bottom-4 left-4 flex flex-col gap-2">
            {product.countInStock <= 5 && product.countInStock > 0 && (
              <div className="bg-red-500 text-white text-[9px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest shadow-xl animate-pulse">
                Low Stock: {product.countInStock}
              </div>
            )}
          </div>
          
          {product.countInStock === 0 && (
            <div className="absolute inset-0 bg-white/70 dark:bg-gray-900/70 backdrop-blur-[2px] flex items-center justify-center">
              <span className="bg-gray-900 dark:bg-white dark:text-gray-900 text-white text-[10px] font-black px-5 py-2.5 rounded-xl uppercase tracking-widest shadow-2xl">Out of Stock</span>
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest">{product.category}</span>
            <div className="flex items-center gap-1.5 bg-gray-50 dark:bg-gray-800 px-2 py-1 rounded-lg">
              <Star size={12} fill="#facc15" className="text-yellow-400" />
              <span className="text-xs font-black text-gray-700 dark:text-gray-300">{product.rating.toFixed(1)}</span>
            </div>
          </div>
          
          <h3 className="font-bold text-gray-900 dark:text-white mb-1 truncate text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{product.name}</h3>
          <p className="text-[10px] text-gray-400 dark:text-gray-500 mb-5 font-black uppercase tracking-widest">{product.brand}</p>
          
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase">Price</span>
              <span className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">₹{product.price.toFixed(2)}</span>
            </div>
            <button 
              onClick={addToCartHandler}
              disabled={product.countInStock === 0}
              className={`p-4 rounded-2xl transition-all shadow-xl ${
                product.countInStock === 0 
                ? 'bg-gray-100 dark:bg-gray-800 text-gray-300 dark:text-gray-700 cursor-not-allowed' 
                : 'bg-gray-900 dark:bg-blue-600 text-white hover:bg-blue-600 dark:hover:bg-blue-500 hover:scale-110 active:scale-95 shadow-gray-300 dark:shadow-none'
              }`}
            >
              <ShoppingCart size={20} />
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
