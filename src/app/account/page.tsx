'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, MapPin, User as UserIcon, LogOut, Settings, Plus, Edit2, Trash2, Star, ChevronRight, X, Check } from 'lucide-react';
import { useAuthStore } from '@/lib/store/authStore';
import { useOrderStore } from '@/lib/store/orderStore';
import { useAddressStore } from '@/lib/store/addressStore';
import { formatPrice } from '@/lib/utils/cn';
import type { Address } from '@/lib/types';

const STATUS_LABELS: Record<string, string> = {
  pending: 'Pending',
  processing: 'Processing',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

const STATUS_COLORS: Record<string, string> = {
  pending: 'text-yellow-600 bg-yellow-50',
  processing: 'text-blue-600 bg-blue-50',
  shipped: 'text-purple-600 bg-purple-50',
  delivered: 'text-green-600 bg-green-50',
  cancelled: 'text-red-600 bg-red-50',
};

export default function AccountPage() {
  const router = useRouter();
  const { user, isAuthenticated, logout, updateUser } = useAuthStore();
  const { orders } = useOrderStore();
  const { addresses, addAddress, updateAddress, deleteAddress, setDefault } = useAddressStore();
  const [tab, setTab] = useState('orders');

  // Address form state
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [editingAddrId, setEditingAddrId] = useState<string | null>(null);
  const [addrForm, setAddrForm] = useState<Omit<Address, 'id'>>({
    label: 'Home', firstName: '', lastName: '', address1: '', address2: '',
    city: '', state: '', zip: '', country: 'United States', phone: '', isDefault: false,
  });

  // Profile form state
  const [profileForm, setProfileForm] = useState({ firstName: '', lastName: '' });
  const [profileSaved, setProfileSaved] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) router.push('/login');
  }, [isAuthenticated, router]);

  useEffect(() => {
    if (user) setProfileForm({ firstName: user.firstName, lastName: user.lastName });
  }, [user]);

  if (!user) return null;

  const tabs = [
    { id: 'orders', label: 'Orders', Icon: Package },
    { id: 'addresses', label: 'Addresses', Icon: MapPin },
    { id: 'profile', label: 'Profile', Icon: UserIcon },
    { id: 'settings', label: 'Settings', Icon: Settings },
  ];

  const handleSaveAddress = () => {
    if (!addrForm.firstName || !addrForm.lastName || !addrForm.address1 || !addrForm.city || !addrForm.state || !addrForm.zip) return;
    if (editingAddrId) {
      updateAddress(editingAddrId, addrForm);
    } else {
      addAddress(addrForm);
    }
    setShowAddrForm(false);
    setEditingAddrId(null);
    setAddrForm({ label: 'Home', firstName: '', lastName: '', address1: '', address2: '', city: '', state: '', zip: '', country: 'United States', phone: '', isDefault: false });
  };

  const handleEditAddress = (addr: Address) => {
    setEditingAddrId(addr.id);
    const { id, ...rest } = addr;
    setAddrForm(rest);
    setShowAddrForm(true);
  };

  const handleSaveProfile = () => {
    updateUser({ firstName: profileForm.firstName, lastName: profileForm.lastName });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-serif text-3xl font-bold text-forge-black">My Account</h1>
            <p className="text-warm-gray text-sm">Welcome back, {user.firstName}!</p>
          </div>
          <button onClick={() => { logout(); router.push('/'); }} className="flex items-center gap-2 text-sm text-warm-gray hover:text-red-600">
            <LogOut size={16} /> Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Tabs */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-xl p-4 shadow-sm space-y-1 sticky top-24">
              {tabs.map(t => (
                <button key={t.id} onClick={() => setTab(t.id)} className={`w-full flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors ${tab === t.id ? 'bg-dark-brown text-cream' : 'text-warm-gray hover:bg-cream'}`}>
                  <t.Icon size={16} /> {t.label}
                  {t.id === 'orders' && orders.length > 0 && <span className="ml-auto text-xs bg-brass-gold text-dark-brown rounded-full px-2">{orders.length}</span>}
                  {t.id === 'addresses' && addresses.length > 0 && <span className="ml-auto text-xs bg-brass-gold text-dark-brown rounded-full px-2">{addresses.length}</span>}
                </button>
              ))}
            </div>
          </aside>

          {/* Content */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="bg-white rounded-xl p-6 shadow-sm">

                {/* ORDERS TAB */}
                {tab === 'orders' && (
                  <div>
                    <h2 className="font-serif text-xl font-bold mb-4">Order History</h2>
                    {orders.length === 0 ? (
                      <div className="text-center py-12 text-warm-gray">
                        <Package size={48} className="mx-auto mb-3 opacity-30" />
                        <p className="text-sm">No orders yet.</p>
                        <Link href="/shop" className="text-brass-gold text-sm hover:underline mt-2 inline-block">Start shopping</Link>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {orders.map((order) => (
                          <Link key={order.id} href={`/order/${order.id}`}>
                            <motion.div whileHover={{ scale: 1.01 }} className="border border-warm-gray/20 rounded-xl p-4 hover:border-brass-gold/50 transition-colors cursor-pointer">
                              <div className="flex items-center justify-between mb-2">
                                <div>
                                  <p className="font-medium text-forge-black text-sm">Order #{order.id}</p>
                                  <p className="text-xs text-warm-gray">{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</p>
                                </div>
                                <span className={`text-xs px-3 py-1 rounded-full font-medium ${STATUS_COLORS[order.status] || STATUS_COLORS.pending}`}>
                                  {STATUS_LABELS[order.status] || 'Pending'}
                                </span>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="flex -space-x-2">
                                  {order.items.slice(0, 3).map((item, i) => (
                                    <div key={i} className="w-8 h-8 rounded-full overflow-hidden border-2 border-white bg-cream">
                                      {/* eslint-disable-next-line @next/next/no-img-element */}
                                      <img loading="lazy" src={item.image} alt="" className="w-full h-full object-cover" />
                                    </div>
                                  ))}
                                  {order.items.length > 3 && <div className="w-8 h-8 rounded-full bg-cream border-2 border-white flex items-center justify-center text-xs text-warm-gray">+{order.items.length - 3}</div>}
                                </div>
                                <div className="text-right">
                                  <p className="font-bold text-saddle-brown">{formatPrice(order.total)}</p>
                                  <p className="text-xs text-warm-gray">{order.items.length} {order.items.length === 1 ? 'item' : 'items'}</p>
                                </div>
                              </div>
                              <div className="flex items-center justify-end mt-2 text-xs text-brass-gold">
                                View Details <ChevronRight size={14} />
                              </div>
                            </motion.div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* ADDRESSES TAB */}
                {tab === 'addresses' && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="font-serif text-xl font-bold">Saved Addresses</h2>
                      {!showAddrForm && (
                        <button onClick={() => { setEditingAddrId(null); setShowAddrForm(true); setAddrForm({ label: 'Home', firstName: '', lastName: '', address1: '', address2: '', city: '', state: '', zip: '', country: 'United States', phone: '', isDefault: false }); }} className="flex items-center gap-1 text-sm text-brass-gold hover:underline">
                          <Plus size={16} /> Add New
                        </button>
                      )}
                    </div>

                    {showAddrForm ? (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="bg-cream rounded-xl p-4 mb-4">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-medium text-forge-black">{editingAddrId ? 'Edit Address' : 'New Address'}</h3>
                          <button onClick={() => { setShowAddrForm(false); setEditingAddrId(null); }} className="text-warm-gray hover:text-red-600"><X size={18} /></button>
                        </div>
                        <div className="space-y-3">
                          <div>
                            <label htmlFor="address-label" className="block text-sm text-warm-gray mb-1">Address label</label>
                            <input id="address-label" placeholder="Home, Work, etc." value={addrForm.label} onChange={e => setAddrForm({...addrForm, label: e.target.value})} className="w-full border border-warm-gray/30 rounded-lg px-4 py-2 text-sm" />
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label htmlFor="address-first-name" className="block text-sm text-warm-gray mb-1">First name</label>
                              <input id="address-first-name" autoComplete="given-name" value={addrForm.firstName} onChange={e => setAddrForm({...addrForm, firstName: e.target.value})} className="w-full border border-warm-gray/30 rounded-lg px-4 py-2 text-sm" />
                            </div>
                            <div>
                              <label htmlFor="address-last-name" className="block text-sm text-warm-gray mb-1">Last name</label>
                              <input id="address-last-name" autoComplete="family-name" value={addrForm.lastName} onChange={e => setAddrForm({...addrForm, lastName: e.target.value})} className="w-full border border-warm-gray/30 rounded-lg px-4 py-2 text-sm" />
                            </div>
                          </div>
                          <div>
                            <label htmlFor="address-line-1" className="block text-sm text-warm-gray mb-1">Address line 1</label>
                            <input id="address-line-1" autoComplete="address-line1" value={addrForm.address1} onChange={e => setAddrForm({...addrForm, address1: e.target.value})} className="w-full border border-warm-gray/30 rounded-lg px-4 py-2 text-sm" />
                          </div>
                          <div>
                            <label htmlFor="address-line-2" className="block text-sm text-warm-gray mb-1">Address line 2 <span className="text-xs">(optional)</span></label>
                            <input id="address-line-2" autoComplete="address-line2" value={addrForm.address2} onChange={e => setAddrForm({...addrForm, address2: e.target.value})} className="w-full border border-warm-gray/30 rounded-lg px-4 py-2 text-sm" />
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div>
                              <label htmlFor="address-city" className="block text-sm text-warm-gray mb-1">City</label>
                              <input id="address-city" autoComplete="address-level2" value={addrForm.city} onChange={e => setAddrForm({...addrForm, city: e.target.value})} className="w-full border border-warm-gray/30 rounded-lg px-4 py-2 text-sm" />
                            </div>
                            <div>
                              <label htmlFor="address-state" className="block text-sm text-warm-gray mb-1">State</label>
                              <input id="address-state" autoComplete="address-level1" value={addrForm.state} onChange={e => setAddrForm({...addrForm, state: e.target.value.toUpperCase()})} className="w-full border border-warm-gray/30 rounded-lg px-4 py-2 text-sm" maxLength={2} />
                            </div>
                            <div>
                              <label htmlFor="address-zip" className="block text-sm text-warm-gray mb-1">ZIP code</label>
                              <input id="address-zip" inputMode="numeric" autoComplete="postal-code" value={addrForm.zip} onChange={e => setAddrForm({...addrForm, zip: e.target.value})} className="w-full border border-warm-gray/30 rounded-lg px-4 py-2 text-sm" />
                            </div>
                          </div>
                          <div>
                            <label htmlFor="address-phone" className="block text-sm text-warm-gray mb-1">Phone <span className="text-xs">(optional)</span></label>
                            <input id="address-phone" type="tel" autoComplete="tel" value={addrForm.phone} onChange={e => setAddrForm({...addrForm, phone: e.target.value})} className="w-full border border-warm-gray/30 rounded-lg px-4 py-2 text-sm" />
                          </div>
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" checked={addrForm.isDefault} onChange={e => setAddrForm({...addrForm, isDefault: e.target.checked})} className="accent-brass-gold" />
                            <span className="text-sm text-warm-gray">Set as default address</span>
                          </label>
                          <div className="flex gap-2">
                            <button onClick={handleSaveAddress} className="btn-brass px-6 py-2 rounded-lg text-sm flex items-center gap-1"><Check size={16} /> Save Address</button>
                            <button onClick={() => { setShowAddrForm(false); setEditingAddrId(null); }} className="px-6 py-2 border border-warm-gray/30 rounded-lg text-sm">Cancel</button>
                          </div>
                        </div>
                      </motion.div>
                    ) : null}

                    {addresses.length === 0 && !showAddrForm ? (
                      <div className="text-center py-12 text-warm-gray">
                        <MapPin size={48} className="mx-auto mb-3 opacity-30" />
                        <p className="text-sm">No saved addresses.</p>
                        <button onClick={() => setShowAddrForm(true)} className="text-brass-gold text-sm hover:underline mt-2 inline-block">Add your first address</button>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {addresses.map((addr) => (
                          <div key={addr.id} className="border border-warm-gray/20 rounded-xl p-4 relative">
                            {addr.isDefault && <span className="absolute top-3 right-3 flex items-center gap-1 text-xs text-brass-gold"><Star size={12} className="fill-brass-gold" /> Default</span>}
                            <p className="font-medium text-forge-black text-sm">{addr.label}</p>
                            <div className="text-sm text-warm-gray mt-1">
                              <p>{addr.firstName} {addr.lastName}</p>
                              <p>{addr.address1}{addr.address2 ? `, ${addr.address2}` : ''}</p>
                              <p>{addr.city}, {addr.state} {addr.zip}</p>
                              <p>{addr.country}</p>
                              {addr.phone && <p className="text-xs mt-1">{addr.phone}</p>}
                            </div>
                            <div className="flex gap-3 mt-3">
                              <button onClick={() => handleEditAddress(addr)} className="flex items-center gap-1 text-xs text-warm-gray hover:text-brass-gold"><Edit2 size={12} /> Edit</button>
                              {!addr.isDefault && <button onClick={() => setDefault(addr.id)} className="flex items-center gap-1 text-xs text-warm-gray hover:text-brass-gold"><Star size={12} /> Set Default</button>}
                              <button onClick={() => deleteAddress(addr.id)} className="flex items-center gap-1 text-xs text-warm-gray hover:text-red-600"><Trash2 size={12} /> Delete</button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* PROFILE TAB */}
                {tab === 'profile' && (
                  <div>
                    <h2 className="font-serif text-xl font-bold mb-4">Profile Information</h2>
                    <div className="space-y-3 max-w-md">
                      <div>
                        <label className="text-sm text-warm-gray block mb-1">First Name</label>
                        <input value={profileForm.firstName} onChange={e => setProfileForm({...profileForm, firstName: e.target.value})} className="w-full border border-warm-gray/30 rounded-lg px-4 py-2 text-sm" />
                      </div>
                      <div>
                        <label className="text-sm text-warm-gray block mb-1">Last Name</label>
                        <input value={profileForm.lastName} onChange={e => setProfileForm({...profileForm, lastName: e.target.value})} className="w-full border border-warm-gray/30 rounded-lg px-4 py-2 text-sm" />
                      </div>
                      <div>
                        <label className="text-sm text-warm-gray block mb-1">Email</label>
                        <input value={user.email} disabled className="w-full border border-warm-gray/30 rounded-lg px-4 py-2 text-sm bg-cream text-warm-gray" />
                      </div>
                      <div className="flex items-center gap-3">
                        <button onClick={handleSaveProfile} className="btn-brass px-6 py-2 rounded-lg text-sm">Save Changes</button>
                        {profileSaved && <span className="text-sm text-green-600 flex items-center gap-1"><Check size={14} /> Saved!</span>}
                      </div>
                    </div>
                  </div>
                )}

                {/* SETTINGS TAB */}
                {tab === 'settings' && (
                  <div>
                    <h2 className="font-serif text-xl font-bold mb-4">Settings</h2>
                    <div className="space-y-4">
                      <label className="flex items-center justify-between cursor-pointer"><span className="text-sm">Email notifications</span><input type="checkbox" defaultChecked className="accent-brass-gold" /></label>
                      <label className="flex items-center justify-between cursor-pointer"><span className="text-sm">SMS notifications</span><input type="checkbox" className="accent-brass-gold" /></label>
                      <label className="flex items-center justify-between cursor-pointer"><span className="text-sm">Marketing emails</span><input type="checkbox" defaultChecked className="accent-brass-gold" /></label>
                      <label className="flex items-center justify-between cursor-pointer"><span className="text-sm">Order updates</span><input type="checkbox" defaultChecked className="accent-brass-gold" /></label>
                    </div>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
