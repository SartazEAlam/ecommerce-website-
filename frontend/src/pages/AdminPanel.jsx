import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { 
  Package, 
  ShoppingBag, 
  Trash2, 
  Edit, 
  Plus, 
  Truck, 
  CheckCircle, 
  Clock, 
  User as UserIcon,
  Search,
  ExternalLink
} from 'lucide-react';

const AdminPanel = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('products');
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (!user || !user.isAdmin) {
      navigate('/');
    } else {
      fetchProducts();
      fetchOrders();
    }
  }, [user, navigate]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/api/products');
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      const { data } = await api.get('/api/orders');
      setOrders(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateProduct = async () => {
    try {
      await api.post('/api/products');
      fetchProducts();
    } catch (err) {
      alert('Failed to create product');
    }
  };

  const handleDeleteProduct = async (id) => {
    if(window.confirm('Are you sure you want to delete this product?')) {
      try {
        await api.delete(`/api/products/${id}`);
        fetchProducts();
      } catch (err) {
        alert('Failed to delete product');
      }
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await api.put(`/api/orders/${orderId}/status`, { status: newStatus });
      fetchOrders();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredOrders = orders.filter(o => 
    o._id.includes(searchTerm) || 
    (o.user && o.user.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div>
            <h1 className="text-4xl font-black text-gray-900 tracking-tight">Admin Control</h1>
            <p className="text-gray-500 mt-1">Manage your store's inventory and customer orders.</p>
          </div>
          
          <div className="flex bg-white p-1 rounded-2xl shadow-sm border border-gray-100">
            <button 
              onClick={() => setActiveTab('products')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold transition-all ${
                activeTab === 'products' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <Package size={18} /> Products
            </button>
            <button 
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold transition-all ${
                activeTab === 'orders' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <ShoppingBag size={18} /> Orders
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8 max-w-xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder={`Search ${activeTab}...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-6 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>

        {activeTab === 'products' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Products Catalog</h2>
              <button 
                onClick={handleCreateProduct}
                className="bg-gray-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-black transition-all shadow-lg flex items-center gap-2"
              >
                <Plus size={20} /> New Product
              </button>
            </div>
            
            <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
              <table className="min-w-full divide-y divide-gray-100">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-8 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-widest">Image</th>
                    <th className="px-8 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-widest">Product Info</th>
                    <th className="px-8 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-widest">Pricing</th>
                    <th className="px-8 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-widest">Stock</th>
                    <th className="px-8 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-widest text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredProducts.map((product) => (
                    <tr key={product._id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-8 py-6">
                        <img src={product.image} alt="" className="w-16 h-16 object-cover rounded-2xl bg-gray-50" />
                      </td>
                      <td className="px-8 py-6">
                        <div className="font-bold text-gray-900">{product.name}</div>
                        <div className="text-xs text-gray-400 mt-1 uppercase tracking-tighter">{product.brand} • {product.category}</div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="font-black text-gray-900">₹{product.price.toFixed(2)}</span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${product.countInStock > 10 ? 'bg-green-500' : product.countInStock > 0 ? 'bg-yellow-500' : 'bg-red-500'}`}></span>
                          <span className="text-sm font-bold text-gray-600">{product.countInStock} Units</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center justify-center gap-3">
                          <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-xl transition-colors"><Edit size={18} /></button>
                          <button onClick={() => handleDeleteProduct(product._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors"><Trash2 size={18} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Manage Orders</h2>
            <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
              <table className="min-w-full divide-y divide-gray-100">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-8 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-widest">Order Details</th>
                    <th className="px-8 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-widest">Customer</th>
                    <th className="px-8 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                    <th className="px-8 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-widest">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredOrders.map((order) => (
                    <tr key={order._id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-8 py-6">
                        <div className="text-xs font-bold text-blue-600">#{order._id.substring(0, 12).toUpperCase()}</div>
                        <div className="text-sm font-black text-gray-900 mt-1">₹{order.totalPrice.toFixed(2)}</div>
                        <div className="text-[10px] text-gray-400 mt-1 flex items-center gap-1"><Clock size={10} /> {new Date(order.createdAt).toLocaleString()}</div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-gray-100 rounded-lg text-gray-500"><UserIcon size={16} /></div>
                          <div>
                            <div className="text-sm font-bold text-gray-900">{order.user?.name || 'Guest'}</div>
                            <div className="text-xs text-gray-400">{order.user?.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex flex-col gap-2">
                          <select 
                            value={order.status}
                            onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                            className={`text-xs font-bold px-3 py-1.5 rounded-lg border-none focus:ring-2 focus:ring-blue-500 outline-none ${
                              order.status === 'Delivered' ? 'bg-green-50 text-green-700' : 
                              order.status === 'Cancelled' ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'
                            }`}
                          >
                            <option value="Order Placed">Order Placed</option>
                            <option value="Packed">Packed</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Out for Delivery">Out for Delivery</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                          <div className="flex items-center gap-1.5">
                             {order.isPaid ? 
                               <span className="text-[10px] font-bold text-green-500 flex items-center gap-1"><CheckCircle size={10} /> Paid</span> : 
                               <span className="text-[10px] font-bold text-yellow-500 flex items-center gap-1"><Clock size={10} /> Pending Payment</span>
                             }
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <button 
                          onClick={() => navigate(`/order/${order._id}`)}
                          className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-blue-600 transition-colors"
                        >
                          View Details <ExternalLink size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
