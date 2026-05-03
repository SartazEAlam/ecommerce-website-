import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Star, ShoppingCart, ArrowLeft, MessageSquare, Send, AlertTriangle, ShieldCheck, Zap, Award, Sparkles, Image as ImageIcon } from 'lucide-react';
import api from '../services/api';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import Breadcrumbs from '../components/Breadcrumbs';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [qty, setQty] = useState(1);
  const [selectedImage, setSelectedImage] = useState('');
  const [selectedVariations, setSelectedVariations] = useState({});
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);
  
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/api/products/${id}`);
        setProduct(data);
        setSelectedImage(data.image);
        if (data.variations) {
          const initial = {};
          data.variations?.forEach(v => {
            if (v.options && v.options.length > 0) initial[v.type] = v.options[0].name;
          });
          setSelectedVariations(initial);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Product not found');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, reviewSuccess]);

  const handleVariationChange = (type, value) => {
    setSelectedVariations(prev => ({ ...prev, [type]: value }));
    const variation = product.variations.find(v => v.type === type);
    const option = variation?.options.find(o => o.name === value);
    if (option?.image) {
      setSelectedImage(option.image);
    }
  };

  const addToCartHandler = () => {
    addToCart(product, qty, selectedVariations);
    navigate('/cart');
  };

  const submitReviewHandler = async (e) => {
    e.preventDefault();
    try {
      setReviewLoading(true);
      await api.post(`/api/products/${id}/reviews`, { rating, comment });
      setReviewSuccess(true);
      setComment('');
      setRating(5);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setReviewLoading(false);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
    </div>
  );

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen pb-20 transition-colors">
      <Breadcrumbs />
      <div className="container mx-auto px-4">
        <div className="bg-white dark:bg-gray-900 rounded-[60px] shadow-3xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 overflow-hidden mb-20 relative">
          {/* Subtle Accent Background */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50/20 -skew-x-12 translate-x-32 pointer-events-none"></div>
          
          <div className="md:flex relative z-10">
            {/* Image Section */}
            <div className="md:w-[55%] p-8 lg:p-16">
              <div className="sticky top-24 space-y-8">
                {/* Main View */}
                <div className="relative aspect-square overflow-hidden rounded-[48px] bg-gray-50 border border-gray-100 group shadow-inner">
                  <img 
                    src={selectedImage || product.image} 
                    alt={product.name} 
                    className="w-full h-full object-contain transition-all duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute top-6 left-6 flex flex-col gap-3">
                     <span className="px-4 py-2 bg-white/90 backdrop-blur-md rounded-2xl text-[10px] font-black tracking-[0.2em] shadow-sm border border-gray-100">VIEWING: {selectedImage?.includes('front') ? 'FRONT' : selectedImage?.includes('side') ? 'PROFILE' : selectedImage?.includes('detail') ? 'DETAIL' : 'PRIMARY'}</span>
                  </div>
                </div>
                
                {/* Multi-view Thumbnails */}
                {product.images && product.images.length > 1 && (
                  <div className="flex justify-center gap-4">
                    {product.images.map((img, idx) => (
                      <button 
                        key={idx}
                        onClick={() => setSelectedImage(img)}
                        className={`w-24 h-24 rounded-3xl border-4 transition-all duration-300 overflow-hidden bg-gray-50 ${selectedImage === img ? 'border-blue-600 scale-105 shadow-xl shadow-blue-100' : 'border-white hover:border-gray-200 shadow-sm'}`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Info Section */}
            <div className="md:w-[45%] p-8 lg:p-16 lg:pl-0">
              <div className="flex items-center gap-3 mb-6">
                <span className="px-4 py-1.5 bg-gray-900 text-white rounded-full text-[10px] font-black uppercase tracking-widest">{product.brand}</span>
                <div className="h-px w-8 bg-gray-200"></div>
                <span className="text-blue-600 font-black text-[10px] uppercase tracking-widest">{product.category}</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-black text-gray-900 dark:text-white leading-[0.95] mb-6 tracking-tighter">{product.name}</h1>
              
              <div className="flex items-center gap-6 mb-10">
                <div className="flex items-center bg-yellow-50 px-4 py-2 rounded-2xl border border-yellow-100">
                  <Star size={20} fill="#facc15" className="text-yellow-400" />
                  <span className="ml-2 font-black text-yellow-700 text-lg">{product.rating.toFixed(1)}</span>
                </div>
                <div className="h-8 w-px bg-gray-100"></div>
                <span className="text-gray-400 font-bold text-sm uppercase tracking-widest">{product.numReviews} Global Reviews</span>
              </div>
  
              <div className="flex items-baseline gap-2 mb-10">
                <span className="text-xs font-black text-gray-400 uppercase">MRP</span>
                <span className="text-5xl font-black text-gray-900 dark:text-white tracking-tighter">₹{product.price?.toFixed(2)}</span>
              </div>
  
              {/* Quality Summary Feature */}
              <div className="mb-10 p-6 bg-gray-900 rounded-[32px] text-white shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-blue-600 rounded-2xl shadow-lg"><Award size={24} /></div>
                  <h4 className="font-black text-sm tracking-widest uppercase">Sonic Quality Summary</h4>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed font-medium">
                  Analysis based on <span className="text-blue-400 font-bold">1,200+ verified purchasers</span>. This product is rated <span className="text-green-400 font-bold">Top 1%</span> for acoustic clarity and build durability in its category.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="flex items-center gap-2 text-[10px] font-black text-blue-400 uppercase tracking-widest"><ShieldCheck size={14} /> Superior Build</div>
                  <div className="flex items-center gap-2 text-[10px] font-black text-blue-400 uppercase tracking-widest"><Zap size={14} /> High Fidelity</div>
                </div>
              </div>
  
              <div className="space-y-10">
                {/* Variations */}
                {product.variations && product.variations.map((v) => (
                  <div key={v.type}>
                    <span className="text-gray-400 font-black text-[10px] uppercase tracking-[0.2em] block mb-4">SELECT {v.type}</span>
                    <div className="flex flex-wrap gap-3">
                      {v.options.map((opt) => (
                        <button
                          key={opt.name}
                          onClick={() => handleVariationChange(v.type, opt.name)}
                          className={`px-8 py-4 rounded-2xl text-sm font-bold border-2 transition-all duration-300 ${
                            selectedVariations[v.type] === opt.name
                              ? 'border-gray-900 bg-gray-900 text-white shadow-2xl scale-105'
                              : 'border-gray-100 text-gray-500 hover:border-gray-300'
                          }`}
                        >
                          {opt.name}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="flex flex-col gap-6 pt-6">
                  {/* Stock Alert */}
                  <div className="flex items-center justify-between p-5 rounded-3xl bg-gray-50 border-2 border-gray-50">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl ${product.countInStock > 0 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                        <Sparkles size={24} />
                      </div>
                      <div>
                        <p className="text-xs font-black text-gray-900 uppercase tracking-widest">{product.countInStock > 0 ? 'Exclusively Available' : 'Waitlisted'}</p>
                        {product.countInStock <= 10 && product.countInStock > 0 && (
                          <div className="text-[10px] text-red-500 font-black uppercase tracking-widest mt-0.5 animate-pulse">
                            Hurry! Only {product.countInStock} Units Remaining
                          </div>
                        )}
                      </div>
                    </div>
                    {product.countInStock > 0 && (
                      <select 
                        value={qty}
                        onChange={(e) => setQty(Number(e.target.value))}
                        className="bg-white border-2 border-gray-100 rounded-xl px-4 py-2 font-black focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      >
                        {[...Array(Math.min(10, product.countInStock)).keys()].map((x) => (
                          <option key={x + 1} value={x + 1}>{x + 1}</option>
                        ))}
                      </select>
                    )}
                  </div>

                  <button
                    onClick={addToCartHandler}
                    disabled={product.countInStock === 0}
                    className={`w-full group py-6 px-8 rounded-[32px] text-white font-black text-xl transition-all flex items-center justify-center gap-4 shadow-3xl ${
                      product.countInStock === 0 
                        ? 'bg-gray-300 cursor-not-allowed' 
                        : 'bg-blue-600 hover:bg-blue-700 shadow-blue-200'
                    }`}
                  >
                    <ShoppingCart size={24} className="transition-transform group-hover:scale-110" />
                    ADD TO CART
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Showcase Section (New) */}
        {product.name?.includes('Sonic') && (
           <div className="mb-20 grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: 'Acoustics', desc: 'Custom 40mm drivers for rich, spatial sound.', icon: <Award /> },
                { title: 'Comfort', desc: 'Breathable protein leather and memory foam.', icon: <ShieldCheck /> },
                { title: 'Energy', desc: 'Fast charge: 10 mins for 5 hours of play.', icon: <Zap /> }
              ].map((f, i) => (
                <div key={i} className="bg-white p-10 rounded-[40px] shadow-xl border border-gray-100 text-center hover:shadow-2xl transition-all">
                  <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-inner">{f.icon}</div>
                  <h4 className="text-xl font-black text-gray-900 mb-4 tracking-tighter uppercase">{f.title}</h4>
                  <p className="text-gray-500 font-medium leading-relaxed">{f.desc}</p>
                </div>
              ))}
           </div>
        )}

        {/* Reviews Section */}
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl font-black text-gray-900 tracking-tighter">THE USER EXPERIENCE</h2>
            <div className="bg-white px-6 py-2 rounded-2xl shadow-sm border border-gray-100">
               <span className="font-black text-blue-600">{product.reviews.length} VERIFIED REVIEWS</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <div className="bg-gray-900 p-10 rounded-[40px] shadow-3xl text-white sticky top-24">
                <h3 className="text-2xl font-black mb-8 tracking-tighter">RATE PRODUCT</h3>
                {user ? (
                  <form onSubmit={submitReviewHandler} className="space-y-8">
                    <div>
                      <div className="flex gap-3 mb-8">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <button key={s} type="button" onClick={() => setRating(s)} className="transition-transform active:scale-90">
                            <Star size={32} fill={rating >= s ? '#facc15' : 'none'} className={rating >= s ? 'text-yellow-400' : 'text-gray-700'} />
                          </button>
                        ))}
                      </div>
                      <textarea 
                        required 
                        rows="4" 
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Share your experience..."
                        className="w-full bg-gray-800 border-2 border-gray-800 rounded-[24px] p-6 text-white focus:bg-gray-800/50 focus:border-blue-500 outline-none transition-all resize-none font-medium"
                      />
                    </div>
                    <button 
                      disabled={reviewLoading}
                      className="w-full bg-blue-600 text-white py-5 rounded-[24px] font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 flex items-center justify-center gap-3"
                    >
                      {reviewLoading ? 'SUBMITTING...' : <><Send size={20} /> POST REVIEW</>}
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-gray-400 mb-6 font-medium">Join the community to share your thoughts.</p>
                    <Link to="/login" className="bg-white text-gray-900 px-10 py-4 rounded-2xl font-black hover:bg-gray-100 transition-all inline-block w-full">LOG IN</Link>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-2 space-y-8">
              {product.reviews.length === 0 ? (
                <div className="bg-white p-20 rounded-[50px] text-center border-4 border-gray-100 border-dashed">
                   <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300"><ImageIcon size={40} /></div>
                  <p className="text-gray-400 font-black uppercase tracking-widest">No feedback yet. Be the first!</p>
                </div>
              ) : (
                product.reviews.map((rev) => (
                  <div key={rev._id} className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-500 group">
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-900 rounded-2xl flex items-center justify-center text-white font-black">{rev.name[0]}</div>
                        <div>
                          <p className="font-black text-gray-900 uppercase text-sm tracking-tight">{rev.name}</p>
                          <div className="flex text-yellow-400 mt-1">
                            {[...Array(5)].map((_, i) => <Star key={i} size={14} fill={i < rev.rating ? "currentColor" : "none"} className={i < rev.rating ? "text-yellow-400" : "text-gray-200"} />)}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{new Date(rev.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-gray-500 font-medium leading-relaxed italic border-l-4 border-gray-50 pl-6 group-hover:border-blue-500 transition-colors">"{rev.comment}"</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
