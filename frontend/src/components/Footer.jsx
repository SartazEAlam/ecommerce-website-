import React from 'react';
import { Link } from 'react-router-dom';
import { Package, Camera, Twitter, Globe, Play, MapPin, Phone, Mail, ChevronRight, CreditCard, ShieldCheck } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-400 pt-20 pb-10 border-t border-gray-900">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2 text-2xl font-black text-blue-500 tracking-tighter">
              <div className="p-2 bg-blue-500/10 rounded-xl">
                <Package size={28} />
              </div>
              <span>ShopNext<span className="text-white">.</span></span>
            </Link>
            <p className="text-sm leading-relaxed font-medium">
              Elevating your lifestyle with high-quality tech, fashion, and home essentials. Experience the next generation of online shopping with ShopNext.
            </p>
            <div className="flex items-center gap-4">
              {[Camera, Twitter, Globe, Play].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-8">Shop Collection</h4>
            <ul className="space-y-4">
              {['Electronics', 'Fashion', 'Home Decor', 'Accessories', 'Flash Sale'].map((item) => (
                <li key={item}>
                  <Link to={`/?category=${item}`} className="text-sm font-bold hover:text-blue-500 transition-colors flex items-center gap-2 group">
                    <ChevronRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Company */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-8">Support</h4>
            <ul className="space-y-4 text-sm font-bold">
              <li><Link to="/profile" className="hover:text-white transition-colors">My Account</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Order Tracking</Link></li>
              <li><Link to="/wishlist" className="hover:text-white transition-colors">Wishlist</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Project Disclaimer */}
          <div className="space-y-6">
            <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-8">About Project</h4>
            <div className="space-y-4">
              <p className="text-sm leading-relaxed font-medium">
                ShopNext is a personal portfolio project demonstrating a modern MERN stack e-commerce implementation.
              </p>
              <div className="p-4 bg-blue-500/5 rounded-2xl border border-blue-500/10">
                <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Project Notice</p>
                <p className="text-[11px] text-gray-500 mt-1 font-bold">This is not a real store. No transactions or shipments are actually processed.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Bar: Trust & Payments */}
        <div className="py-8 border-y border-gray-900 flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          <div className="flex flex-wrap justify-center gap-8">
            <div className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-gray-500">
               <ShieldCheck size={24} className="text-green-500" /> Secure Payments
            </div>
            <div className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-gray-500">
               <CreditCard size={24} className="text-blue-500" /> Buyer Protection
            </div>
          </div>
          <div className="flex items-center gap-4 grayscale opacity-50">
             <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-3" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo.png" alt="UPI" className="h-4" />
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">
          <p>© {currentYear} SHOPNEXT. DESIGNED BY SARTAZ. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
