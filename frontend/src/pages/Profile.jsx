import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { User, Mail, Lock, MapPin, Gift, Camera, Check, Plus, Trash2, Award, Star, History } from 'lucide-react';

const Profile = () => {
  const { user, updateProfile } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('info');
  
  // Info State
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [avatar, setAvatar] = useState(user?.avatar || '/images/default-avatar.png');
  
  // Address State
  const [newAddress, setNewAddress] = useState({ address: '', city: '', postalCode: '', country: '' });
  const [showAddressForm, setShowAddressForm] = useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
      setAvatar(user.avatar);
    }
  }, [user]);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match' });
      return;
    }
    try {
      setLoading(true);
      await updateProfile({ name, email, password, avatar });
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Update failed' });
    } finally {
      setLoading(false);
    }
  };

  const addAddressHandler = async () => {
    try {
      const updatedAddresses = [...(user.addresses || []), newAddress];
      await updateProfile({ addresses: updatedAddresses });
      setNewAddress({ address: '', city: '', postalCode: '', country: '' });
      setShowAddressForm(false);
      setMessage({ type: 'success', text: 'Address added!' });
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to add address' });
    }
  };

  const removeAddressHandler = async (index) => {
    try {
      const updatedAddresses = user.addresses.filter((_, i) => i !== index);
      await updateProfile({ addresses: updatedAddresses });
      setMessage({ type: 'success', text: 'Address removed' });
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to remove address' });
    }
  };

  const avatars = [
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Aria',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Leo',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Luna',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Milo',
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 transition-colors">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          
          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar */}
            <div className="md:w-1/3">
              <div className="bg-white dark:bg-gray-900 rounded-[40px] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 overflow-hidden sticky top-24">
                <div className="bg-gray-900 p-8 text-center relative">
                  <div className="absolute top-0 left-0 w-full h-full bg-blue-600/10 blur-3xl"></div>
                  <div className="relative inline-block group">
                    <img src={avatar} alt="PFP" className="w-32 h-32 rounded-full border-4 border-blue-500 shadow-xl bg-white" />
                    <button className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full shadow-lg border-2 border-gray-900 group-hover:scale-110 transition-transform">
                      <Camera size={16} />
                    </button>
                  </div>
                  <h2 className="text-white font-black text-xl mt-4 tracking-tighter">{user?.name}</h2>
                  <p className="text-gray-400 text-sm font-medium">{user?.email}</p>
                </div>
                
                <nav className="p-4 space-y-2">
                  {[
                    { id: 'info', label: 'General Info', icon: <User size={18} /> },
                    { id: 'addresses', label: 'Address Book', icon: <MapPin size={18} /> },
                    { id: 'rewards', label: 'Rewards & Points', icon: <Gift size={18} /> }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all ${
                        activeTab === tab.id ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                      }`}
                    >
                      {tab.icon} {tab.label}
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Main Content */}
            <div className="md:w-2/3">
              {message && (
                <div className={`mb-6 p-4 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>
                  {message.type === 'success' ? <Check size={20} /> : <AlertTriangle size={20} />}
                  <p className="font-bold text-sm">{message.text}</p>
                </div>
              )}

              {activeTab === 'info' && (
                <div className="bg-white dark:bg-gray-900 p-10 rounded-[40px] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 animate-in fade-in slide-in-from-right-4">
                  <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-8 tracking-tighter">Personal Information</h3>
                  
                  <div className="mb-10">
                    <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Choose Avatar</label>
                    <div className="flex gap-4">
                      {avatars.map((av, i) => (
                        <button 
                          key={i} 
                          onClick={() => setAvatar(av)}
                          className={`w-16 h-16 rounded-2xl border-4 transition-all ${avatar === av ? 'border-blue-500 scale-110 shadow-lg shadow-blue-100' : 'border-gray-50 dark:border-gray-800 hover:border-gray-200 dark:hover:border-gray-700'}`}
                        >
                          <img src={av} alt="" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <form onSubmit={submitHandler} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Full Name</label>
                        <div className="flex items-center gap-3 bg-gray-50 dark:bg-gray-800 rounded-2xl p-4 border-2 border-transparent focus-within:border-blue-500 transition-all">
                          <User size={18} className="text-gray-400" />
                          <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="bg-transparent outline-none flex-1 text-sm font-bold text-gray-900 dark:text-white" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Email Address</label>
                        <div className="flex items-center gap-3 bg-gray-50 dark:bg-gray-800 rounded-2xl p-4 border-2 border-transparent focus-within:border-blue-500 transition-all">
                          <Mail size={18} className="text-gray-400" />
                          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="bg-transparent outline-none flex-1 text-sm font-bold text-gray-900 dark:text-white" />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">New Password</label>
                        <div className="flex items-center gap-3 bg-gray-50 dark:bg-gray-800 rounded-2xl p-4 border-2 border-transparent focus-within:border-blue-500 transition-all">
                          <Lock size={18} className="text-gray-400" />
                          <input type="password" placeholder="Leave blank to keep same" value={password} onChange={(e) => setPassword(e.target.value)} className="bg-transparent outline-none flex-1 text-sm font-bold text-gray-900 dark:text-white placeholder:text-gray-500" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Confirm Password</label>
                        <div className="flex items-center gap-3 bg-gray-50 dark:bg-gray-800 rounded-2xl p-4 border-2 border-transparent focus-within:border-blue-500 transition-all">
                          <Lock size={18} className="text-gray-400" />
                          <input type="password" placeholder="Confirm new password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="bg-transparent outline-none flex-1 text-sm font-bold text-gray-900 dark:text-white placeholder:text-gray-500" />
                        </div>
                      </div>
                    </div>

                    <button disabled={loading} type="submit" className="bg-gray-900 dark:bg-blue-600 text-white px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-black dark:hover:bg-blue-500 transition-all shadow-xl shadow-gray-200 dark:shadow-none mt-4">
                      {loading ? 'Saving Changes...' : 'Update Profile'}
                    </button>
                  </form>
                </div>
              )}

              {activeTab === 'addresses' && (
                <div className="bg-white dark:bg-gray-900 p-10 rounded-[40px] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 animate-in fade-in slide-in-from-right-4">
                  <div className="flex justify-between items-center mb-10">
                    <h3 className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter">Address Book</h3>
                    <button onClick={() => setShowAddressForm(!showAddressForm)} className="bg-blue-600 text-white p-3 rounded-2xl shadow-lg hover:scale-110 transition-transform">
                      {showAddressForm ? <Trash2 size={20} /> : <Plus size={20} />}
                    </button>
                  </div>

                  {showAddressForm && (
                    <div className="mb-10 p-8 bg-blue-50 dark:bg-blue-900/10 rounded-[32px] border-2 border-blue-100 dark:border-blue-900 space-y-4 animate-in zoom-in-95 duration-200">
                      <input type="text" placeholder="Street Address" value={newAddress.address} onChange={(e) => setNewAddress({...newAddress, address: e.target.value})} className="w-full bg-white dark:bg-gray-800 rounded-xl p-3 border border-blue-200 dark:border-gray-700 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500 dark:text-white" />
                      <div className="grid grid-cols-2 gap-4">
                        <input type="text" placeholder="City" value={newAddress.city} onChange={(e) => setNewAddress({...newAddress, city: e.target.value})} className="bg-white dark:bg-gray-800 rounded-xl p-3 border border-blue-200 dark:border-gray-700 text-sm font-bold outline-none dark:text-white" />
                        <input type="text" placeholder="Postal Code" value={newAddress.postalCode} onChange={(e) => setNewAddress({...newAddress, postalCode: e.target.value})} className="bg-white dark:bg-gray-800 rounded-xl p-3 border border-blue-200 dark:border-gray-700 text-sm font-bold outline-none dark:text-white" />
                      </div>
                      <input type="text" placeholder="Country" value={newAddress.country} onChange={(e) => setNewAddress({...newAddress, country: e.target.value})} className="w-full bg-white dark:bg-gray-800 rounded-xl p-3 border border-blue-200 dark:border-gray-700 text-sm font-bold outline-none dark:text-white" />
                      <button onClick={addAddressHandler} className="w-full bg-blue-600 text-white py-3 rounded-xl font-black text-sm uppercase tracking-widest shadow-lg">Save New Address</button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {user?.addresses && user.addresses.length > 0 ? (
                      user.addresses.map((addr, i) => (
                        <div key={i} className="p-6 bg-gray-50 dark:bg-gray-800/50 rounded-[28px] border border-gray-100 dark:border-gray-700 relative group hover:bg-white dark:hover:bg-gray-800 hover:shadow-xl transition-all">
                          <button onClick={() => removeAddressHandler(i)} className="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors">
                            <Trash2 size={16} />
                          </button>
                          <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-xl w-fit mb-4"><MapPin size={20} /></div>
                          <p className="font-black text-gray-900 dark:text-white text-sm">{addr.address}</p>
                          <p className="text-gray-500 dark:text-gray-400 text-xs font-bold mt-1 uppercase tracking-widest">{addr.city}, {addr.postalCode}</p>
                          <p className="text-gray-400 text-[10px] font-black mt-2 uppercase tracking-tighter">{addr.country}</p>
                        </div>
                      ))
                    ) : (
                      <div className="col-span-full py-12 text-center">
                        <p className="text-gray-400 font-bold italic">No addresses saved yet.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'rewards' && (
                <div className="bg-white dark:bg-gray-900 p-10 rounded-[40px] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 animate-in fade-in slide-in-from-right-4">
                  <div className="flex items-center gap-6 mb-12">
                    <div className="w-24 h-24 bg-gray-900 dark:bg-black rounded-[32px] flex items-center justify-center text-blue-500 shadow-2xl">
                      <Award size={48} />
                    </div>
                    <div>
                      <h3 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter">Your Rewards</h3>
                      <p className="text-gray-500 font-bold uppercase tracking-widest text-xs mt-1">ShopNext Loyalty Program</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    <div className="p-8 bg-blue-600 rounded-[40px] text-white shadow-2xl shadow-blue-200/20 dark:shadow-none relative overflow-hidden">
                       <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
                       <p className="text-xs font-black uppercase tracking-widest opacity-80 mb-2">Available Balance</p>
                       <div className="flex items-baseline gap-2">
                         <span className="text-5xl font-black">{user?.rewards || 0}</span>
                         <span className="text-sm font-bold opacity-80">POINTS</span>
                       </div>
                       <button className="mt-8 bg-white text-blue-600 px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-transform">Redeem Now</button>
                    </div>

                    <div className="p-8 bg-gray-50 dark:bg-gray-800/50 rounded-[40px] border border-gray-100 dark:border-gray-800">
                       <h4 className="font-black text-sm uppercase tracking-widest mb-6 flex items-center gap-2 text-gray-900 dark:text-white"><Star size={16} className="text-yellow-500" /> How to Earn</h4>
                       <div className="space-y-4">
                         <div className="flex items-start gap-3">
                           <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg flex items-center justify-center text-[10px] font-black mt-0.5">1</div>
                           <p className="text-xs font-bold text-gray-600 dark:text-gray-400 leading-relaxed">Earn <span className="text-gray-900 dark:text-white">1 point</span> for every ₹100 spent on any product.</p>
                         </div>
                         <div className="flex items-start gap-3">
                           <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg flex items-center justify-center text-[10px] font-black mt-0.5">2</div>
                           <p className="text-xs font-bold text-gray-600 dark:text-gray-400 leading-relaxed">Get <span className="text-gray-900 dark:text-white">50 bonus points</span> for your first product review.</p>
                         </div>
                       </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                     <h4 className="font-black text-sm uppercase tracking-widest mb-6 flex items-center gap-2 text-gray-400 dark:text-gray-500"><History size={16} /> Points History</h4>
                     <div className="bg-gray-50 dark:bg-gray-800/30 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 text-center">
                        <p className="text-gray-400 dark:text-gray-600 text-xs font-bold italic">No points transactions recorded yet.</p>
                     </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
