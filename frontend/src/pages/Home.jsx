import React, { useState, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import HeroCarousel from '../components/HeroCarousel';
import CategorySection from '../components/CategorySection';
import ProductCarousel from '../components/ProductCarousel';
import Breadcrumbs from '../components/Breadcrumbs';
import { Filter, ChevronDown, Zap, Clock, ArrowRight, Mail } from 'lucide-react';

const FlashSaleCountdown = () => {
  const [timeLeft, setTimeLeft] = useState({ h: 0, m: 0, s: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const midnight = new Date();
      midnight.setHours(24, 0, 0, 0); // Next midnight
      
      const diff = midnight - now;
      
      return {
        h: Math.floor(diff / (1000 * 60 * 60)),
        m: Math.floor((diff / (1000 * 60)) % 60),
        s: Math.floor((diff / 1000) % 60)
      };
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-3">
      {[ {l: 'H', v: timeLeft.h}, {l: 'M', v: timeLeft.m}, {l: 'S', v: timeLeft.s} ].map((t, i) => (
        <div key={i} className="flex flex-col items-center">
          <div className="bg-gray-900 text-white w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl shadow-lg border border-gray-800">
            {t.v.toString().padStart(2, '0')}
          </div>
          <span className="text-[10px] font-black text-gray-400 mt-1">{t.l}</span>
        </div>
      ))}
    </div>
  );
};

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const keyword = searchParams.get('keyword') || '';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || 'newest';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const [localMinPrice, setLocalMinPrice] = useState(minPrice);
  const [localMaxPrice, setLocalMaxPrice] = useState(maxPrice);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const query = new URLSearchParams({ keyword, category, sort, minPrice, maxPrice }).toString();
        const { data } = await api.get(`/api/products?${query}`);
        setProducts(data);
      } catch (err) {
        setError(err.message || 'Failed to fetch products');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [keyword, category, sort, minPrice, maxPrice]);

  const updateFilters = (newFilters) => {
    const params = new URLSearchParams(location.search);
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value) params.set(key, value);
      else params.delete(key);
    });
    navigate(`/?${params.toString()}`);
  };

  return (
    <div className="w-full bg-gray-50 dark:bg-gray-950 transition-colors pb-20">
      {!keyword && !category && <HeroCarousel />}
      <Breadcrumbs />
      <CategorySection />

      <div className="container mx-auto px-4 py-6">
        {/* Flash Sale Banner */}
        {!keyword && !category && (
          <div className="mb-16 bg-blue-600 rounded-[40px] p-8 md:p-12 relative overflow-hidden shadow-2xl shadow-blue-200 group">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-white/10 -skew-x-12 translate-x-20 transition-transform group-hover:translate-x-10 duration-1000"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <div className="p-4 bg-white rounded-3xl text-blue-600 shadow-xl">
                  <Zap size={40} fill="currentColor" />
                </div>
                <div>
                  <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter">FLASH SALE IS ON!</h2>
                  <p className="text-blue-100 font-bold mt-2 uppercase tracking-widest text-sm">Up to 70% off on high-quality electronics</p>
                </div>
              </div>
              <div className="flex flex-col items-center md:items-end gap-4">
                <p className="text-white font-black text-xs uppercase tracking-widest flex items-center gap-2"><Clock size={14} /> Ends in</p>
                <FlashSaleCountdown />
                <Link to="/?category=Electronics" className="mt-4 bg-white text-blue-600 px-8 py-3 rounded-2xl font-black hover:bg-gray-100 transition-all flex items-center gap-2">
                  SHOP THE SALE <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Filters & Sorting */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 rounded-2xl text-sm font-black text-gray-900 dark:text-gray-200 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-all"
            >
              <Filter size={18} /> {showFilters ? 'HIDE FILTERS' : 'SHOW FILTERS'}
            </button>
            <div className="relative group flex-1 md:flex-none">
              <select 
                value={sort}
                onChange={(e) => updateFilters({ sort: e.target.value })}
                className="w-full md:w-56 appearance-none bg-white dark:bg-gray-800 px-6 py-3 rounded-2xl text-sm font-black text-gray-900 dark:text-gray-200 border border-gray-100 dark:border-gray-700 shadow-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              >
                <option value="newest">NEWEST FIRST</option>
                <option value="price_low">PRICE: LOW TO HIGH</option>
                <option value="price_high">PRICE: HIGH TO LOW</option>
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
            </div>
          </div>
        </div>

        {/* Filter Panel */}
        <div className={`overflow-hidden transition-all duration-500 ease-in-out ${showFilters ? 'max-h-[400px] mb-12' : 'max-h-0'}`}>
          <div className="p-8 bg-white dark:bg-gray-900 rounded-[32px] border border-gray-100 dark:border-gray-800 shadow-xl shadow-gray-200/50 dark:shadow-none">
            <h3 className="font-black text-gray-900 dark:text-white mb-6 uppercase tracking-widest text-sm">Refine by Price</h3>
            <form onSubmit={(e) => { e.preventDefault(); updateFilters({ minPrice: localMinPrice, maxPrice: localMaxPrice }); }} className="flex flex-wrap items-center gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Min Price</label>
                <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 border-2 border-gray-50 dark:border-gray-700 rounded-2xl px-4 py-2 focus-within:border-blue-500 transition-all">
                  <span className="text-gray-400 font-bold">₹</span>
                  <input type="number" placeholder="0" value={localMinPrice} onChange={(e) => setLocalMinPrice(e.target.value)} className="w-24 bg-transparent outline-none text-sm font-bold" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Max Price</label>
                <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 border-2 border-gray-50 dark:border-gray-700 rounded-2xl px-4 py-2 focus-within:border-blue-500 transition-all">
                  <span className="text-gray-400 font-bold">₹</span>
                  <input type="number" placeholder="50000" value={localMaxPrice} onChange={(e) => setLocalMaxPrice(e.target.value)} className="w-24 bg-transparent outline-none text-sm font-bold" />
                </div>
              </div>
              <button type="submit" className="mt-6 bg-gray-900 text-white px-10 py-3 rounded-2xl font-black hover:bg-black transition-all shadow-lg">APPLY FILTERS</button>
            </form>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>
        ) : (
          <div className="py-8">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tighter">
                {category ? `Shop ${category}` : keyword ? `Results for "${keyword}"` : 'Discover Collection'}
              </h2>
              <div className="bg-white dark:bg-gray-800 px-4 py-1.5 rounded-full border border-gray-100 dark:border-gray-700 shadow-sm">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{products.length} Products Found</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </div>
        )}

        {/* Newsletter Section */}
        <div className="mt-32 bg-gray-900 rounded-[50px] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[120px]"></div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="w-20 h-20 bg-blue-600/20 rounded-3xl flex items-center justify-center mx-auto mb-8 text-blue-500">
              <Mail size={40} />
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter">STAY IN THE LOOP.</h2>
            <p className="text-gray-400 text-lg mb-10 font-medium">Subscribe to our newsletter for exclusive drops, offers, and tech insights.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input type="email" placeholder="Enter your email address" className="flex-1 bg-gray-800 border border-gray-700 rounded-2xl px-6 py-4 text-white outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
              <button className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20">SUBSCRIBE</button>
            </div>
            <p className="text-[10px] text-gray-500 mt-6 font-bold uppercase tracking-widest">No spam, just exclusive content. Unsubscribe anytime.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
