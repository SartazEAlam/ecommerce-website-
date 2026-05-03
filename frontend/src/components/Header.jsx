import React, { useContext, useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Package, Search, Moon, Sun, Heart, Tag } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { ThemeContext } from '../context/ThemeContext';
import { WishlistContext } from '../context/WishlistContext';
import api from '../services/api';

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const { cartItems } = useContext(CartContext);
  const { darkMode, toggleDarkMode } = useContext(ThemeContext);
  const { wishlistItems } = useContext(WishlistContext);
  const navigate = useNavigate();
  
  const [keyword, setKeyword] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const searchRef = useRef(null);

  // Search Autocomplete Logic
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (keyword.length > 1) {
        try {
          const { data } = await api.get(`/api/products?keyword=${keyword}`);
          setSuggestions(data.slice(0, 5));
          setShowSuggestions(true);
        } catch (err) {
          console.error(err);
        }
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    };

    const timeoutId = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(timeoutId);
  }, [keyword]);

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownOpen && !event.target.closest('.user-dropdown')) {
        setDropdownOpen(false);
      }
      if (showSuggestions && searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [dropdownOpen, showSuggestions]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const submitHandler = (e) => {
    e.preventDefault();
    setShowSuggestions(false);
    if (keyword.trim()) {
      navigate(`/?keyword=${keyword.trim()}`);
    } else {
      navigate('/');
    }
  };

  const cartCount = cartItems.reduce((acc, item) => acc + Number(item.qty), 0);

  return (
    <header className="bg-gray-900 text-white shadow-2xl border-b border-gray-800 sticky top-0 z-50 backdrop-blur-md bg-gray-900/90">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center space-x-2 text-2xl font-black text-blue-500 shrink-0 group">
          <div className="p-2 bg-blue-500/10 rounded-xl group-hover:bg-blue-500/20 transition-colors">
            <Package size={28} className="text-blue-500" />
          </div>
          <span className="hidden md:block tracking-tighter">ShopNext<span className="text-white">.</span></span>
        </Link>

        {/* Search Bar with Autocomplete */}
        <div ref={searchRef} className="flex-1 max-w-xl relative">
          <form onSubmit={submitHandler} className="relative group">
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-gray-800/50 text-white pl-12 pr-4 py-2.5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all border border-gray-700 hover:border-gray-600"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
          </form>

          {/* Autocomplete Dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full mt-2 w-full bg-gray-800 rounded-2xl shadow-2xl border border-gray-700 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              {suggestions.map((p) => (
                <Link 
                  key={p._id} 
                  to={`/product/${p._id}`}
                  onClick={() => setShowSuggestions(false)}
                  className="flex items-center gap-3 p-3 hover:bg-gray-700 transition-colors border-b border-gray-700 last:border-0"
                >
                  <img src={p.image} alt="" className="w-10 h-10 object-cover rounded-lg bg-gray-900" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate">{p.name}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{p.category}</p>
                  </div>
                  <div className="text-blue-400 font-black text-xs">₹{p.price.toFixed(0)}</div>
                </Link>
              ))}
              <div className="p-2 bg-gray-900/50 text-center">
                 <button onClick={submitHandler} className="text-[10px] font-black text-gray-500 hover:text-white uppercase tracking-widest transition-colors">View all results</button>
              </div>
            </div>
          )}
        </div>

        <nav className="flex items-center space-x-2 md:space-x-6">
          {/* Coupons Quick Link */}
          <Link to="/checkout" className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-blue-500/10 text-blue-400 rounded-xl text-xs font-black hover:bg-blue-500/20 transition-all">
            <Tag size={14} /> COUPONS
          </Link>

          <Link to="/wishlist" className="relative p-2 text-gray-400 hover:text-white transition-colors">
            <Heart size={24} />
            {wishlistItems.length > 0 && (
              <span className="absolute top-1 right-1 bg-blue-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-[8px] font-black">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          <Link to="/cart" className="relative p-2 text-gray-400 hover:text-white transition-colors">
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-[8px] font-black">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800 transition-all duration-300"
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? <Sun size={24} /> : <Moon size={24} />}
          </button>

          {/* User Menu */}
          {user ? (
            <div className="relative user-dropdown">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl transition-all ${dropdownOpen ? 'bg-gray-800 text-blue-400' : 'hover:bg-gray-800'}`}
              >
                <div className="w-8 h-8 rounded-lg overflow-hidden border border-gray-700">
                  <img src={user.avatar || '/images/default-avatar.png'} alt="" className="w-full h-full object-cover bg-blue-600" />
                </div>
                <span className="hidden lg:block font-bold text-sm">{user.name.split(' ')[0]}</span>
              </button>
              <div className={`absolute right-0 mt-3 w-56 bg-gray-800 text-gray-100 rounded-2xl shadow-2xl py-3 z-50 border border-gray-700 transition-all transform origin-top-right ${dropdownOpen ? 'scale-100 opacity-100 visible' : 'scale-95 opacity-0 invisible'}`}>
                <div className="px-4 py-2 border-b border-gray-700 mb-2">
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Account</p>
                  <p className="font-bold truncate">{user.email}</p>
                </div>
                <Link to="/profile" onClick={() => setDropdownOpen(false)} className="block px-4 py-2 hover:bg-gray-700 transition font-medium">My Profile</Link>
                <Link to="/dashboard" onClick={() => setDropdownOpen(false)} className="block px-4 py-2 hover:bg-gray-700 transition font-medium">My Orders</Link>
                <Link to="/wishlist" onClick={() => setDropdownOpen(false)} className="block px-4 py-2 hover:bg-gray-700 transition font-medium">Wishlist</Link>
                {user.isAdmin && (
                  <Link to="/admin" onClick={() => setDropdownOpen(false)} className="block px-4 py-2 hover:bg-blue-900/30 text-blue-400 transition border-t border-gray-700 mt-2 font-bold">Admin Control</Link>
                )}
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 hover:bg-red-900/20 text-red-400 transition flex items-center space-x-2 border-t border-gray-700 mt-2 font-bold"
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl font-bold transition-all shadow-lg shadow-blue-500/20">
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;