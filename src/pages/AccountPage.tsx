import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Reservation, Order } from '../types';
import { ModifyReservationModal } from '../components/modals/ModifyReservationModal';
import { MenuCard } from '../components/cards/MenuCard';
import { 
  User, 
  ShoppingBag, 
  Calendar, 
  Heart, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  Edit3, 
  XCircle, 
  ArrowRight,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';
import { motion } from 'motion/react';

interface AccountPageProps {
  navigate: (route: string) => void;
}

export const AccountPage: React.FC<AccountPageProps> = ({ navigate }) => {
  const {
    customer,
    updateCustomerProfile,
    orders,
    reservations,
    cancelReservation,
    favorites,
    menuItems,
    addToCart,
    addToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'orders' | 'reservations' | 'favorites' | 'profile'>('orders');
  const [editingRes, setEditingRes] = useState<Reservation | null>(null);

  // Profile form
  const [name, setName] = useState(customer.name);
  const [phone, setPhone] = useState(customer.phone);
  const [email, setEmail] = useState(customer.email);
  const [favLocation, setFavLocation] = useState(customer.favoriteLocation || 'Colaba Flagship');
  const [isSaved, setIsSaved] = useState(false);

  const favoriteItems = menuItems.filter((i) => favorites.includes(i.id));

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCustomerProfile({
      name,
      phone,
      email,
      favoriteLocation: favLocation,
    });
    setIsSaved(true);
    addToast('Profile preferences updated.', 'success');
    setTimeout(() => setIsSaved(false), 2500);
  };

  const handleReorder = (order: Order) => {
    order.items.forEach((item) => {
      addToCart(item.item, item.quantity, item.customization);
    });
    addToast('Items added back to your tray!', 'success');
    navigate('/cart');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-24">
      {/* Header */}
      <section className="bg-[#2C1D14] text-[#FAF7F2] py-12 sm:py-16 border-b border-[#3A271D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C9A86A] font-semibold">
              Guest Portal
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-normal text-white">
              Hello, {customer.name || 'Guest'}
            </h1>
            <p className="text-xs text-stone-300">
              Manage your orders, table bookings, and dining preferences
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/admin')}
              className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[#C9A86A] text-xs font-semibold uppercase tracking-wider border border-white/20 transition-colors cursor-pointer"
            >
              Manager Dashboard ↗
            </button>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-[#E8E1D7] overflow-x-auto pb-px scrollbar-none">
          {[
            { id: 'orders', label: 'My Orders', icon: ShoppingBag, count: orders.length },
            { id: 'reservations', label: 'Table Bookings', icon: Calendar, count: reservations.length },
            { id: 'favorites', label: 'Saved Favourites', icon: Heart, count: favoriteItems.length },
            { id: 'profile', label: 'Profile & Preferences', icon: User },
          ].map((tab) => {
            const isSel = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2 border-b-2 whitespace-nowrap cursor-pointer ${
                  isSel
                    ? 'border-[#2C1D14] text-[#2C1D14]'
                    : 'border-transparent text-[#8C7A6B] hover:text-[#2C1D14]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                    isSel ? 'bg-[#2C1D14] text-[#FAF7F2]' : 'bg-[#EDE6DC] text-[#4A3E36]'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Orders */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            {orders.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center max-w-md mx-auto border border-[#E8E1D7] space-y-4">
                <ShoppingBag className="w-12 h-12 text-[#8C7A6B] mx-auto opacity-40" />
                <h3 className="font-serif text-xl font-medium text-[#2C1D14]">
                  No orders placed yet.
                </h3>
                <p className="text-xs text-[#8C7A6B]">
                  Treat yourself to a single-origin cappuccino or freshly baked pistachio croissant.
                </p>
                <button
                  onClick={() => navigate('/menu')}
                  className="px-6 py-3 bg-[#2C1D14] text-white text-xs font-bold uppercase tracking-wider rounded-full cursor-pointer"
                >
                  Explore Menu
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="p-6 bg-white rounded-3xl border border-[#E8E1D7] shadow-xs space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#F2ECE4] pb-4">
                      <div>
                        <span className="text-xs uppercase tracking-widest text-[#C9A86A] font-bold">
                          #{order.id} • {order.orderType}
                        </span>
                        <h4 className="font-serif text-lg font-semibold text-[#2C1D14]">
                          {order.items.map((i) => `${i.quantity}x ${i.item.name}`).join(', ')}
                        </h4>
                        <span className="text-[11px] text-[#8C7A6B]">Placed on {order.createdAt}</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FAF3E8] text-[#2C1D14] border border-[#E8E1D7]">
                          {order.status}
                        </span>
                        <span className="font-serif text-lg font-bold text-[#2C1D14]">
                          ₹{order.total}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                      <div className="text-[#5C4F45]">
                        <strong>Estimated Delivery / Preparation:</strong> {order.estimatedTime}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleReorder(order)}
                          className="px-4 py-2 rounded-xl bg-[#FAF7F2] hover:bg-[#F2ECE4] border border-[#E8E1D7] text-[#2C1D14] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Re-order Items</span>
                        </button>
                        <button
                          onClick={() => navigate(`/orders/${order.id}`)}
                          className="px-4 py-2 rounded-xl bg-[#2C1D14] hover:bg-[#3E291C] text-[#FAF7F2] text-xs font-semibold cursor-pointer"
                        >
                          View Receipt
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Reservations */}
        {activeTab === 'reservations' && (
          <div className="space-y-6">
            {reservations.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center max-w-md mx-auto border border-[#E8E1D7] space-y-4">
                <Calendar className="w-12 h-12 text-[#8C7A6B] mx-auto opacity-40" />
                <h3 className="font-serif text-xl font-medium text-[#2C1D14]">
                  No table reservations.
                </h3>
                <p className="text-xs text-[#8C7A6B]">
                  Plan a relaxed brunch or quiet evening table with your loved ones.
                </p>
                <button
                  onClick={() => navigate('/reservations')}
                  className="px-6 py-3 bg-[#2C1D14] text-white text-xs font-bold uppercase tracking-wider rounded-full cursor-pointer"
                >
                  Reserve a Table
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {reservations.map((res) => (
                  <div
                    key={res.id}
                    className="p-6 bg-white rounded-3xl border border-[#E8E1D7] shadow-xs space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#F2ECE4] pb-4">
                      <div>
                        <span className="text-xs uppercase tracking-widest text-[#C9A86A] font-bold">
                          Booking #{res.id}
                        </span>
                        <h4 className="font-serif text-xl font-semibold text-[#2C1D14]">
                          {res.locationName}
                        </h4>
                        <p className="text-xs text-[#5C4F45] mt-0.5">
                          {res.date} at {res.time} • {res.guests} {res.guests === 1 ? 'Guest' : 'Guests'} • {res.seating}
                        </p>
                      </div>

                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider self-start sm:self-auto ${
                        res.status === 'Cancelled'
                          ? 'bg-red-50 text-red-700'
                          : 'bg-[#2C1D14] text-[#C9A86A]'
                      }`}>
                        {res.status}
                      </span>
                    </div>

                    {res.specialRequest && (
                      <p className="text-xs text-[#6B5D52] italic bg-[#FAF7F2] p-2.5 rounded-xl border border-[#E8E1D7]">
                        Special Note: "{res.specialRequest}"
                      </p>
                    )}

                    {res.status !== 'Cancelled' && (
                      <div className="flex items-center justify-end gap-2 pt-1">
                        <button
                          onClick={() => setEditingRes(res)}
                          className="px-4 py-2 rounded-xl bg-white hover:bg-[#FAF7F2] border border-[#E8E1D7] text-xs font-semibold text-[#2C1D14] flex items-center gap-1.5 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Modify</span>
                        </button>
                        <button
                          onClick={() => cancelReservation(res.id)}
                          className="px-4 py-2 rounded-xl text-red-700 hover:bg-red-50 text-xs font-semibold cursor-pointer"
                        >
                          Cancel Booking
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Favorites */}
        {activeTab === 'favorites' && (
          <div className="space-y-6">
            {favoriteItems.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center max-w-md mx-auto border border-[#E8E1D7] space-y-4">
                <Heart className="w-12 h-12 text-[#8C7A6B] mx-auto opacity-40" />
                <h3 className="font-serif text-xl font-medium text-[#2C1D14]">
                  Your favourites list is empty.
                </h3>
                <p className="text-xs text-[#8C7A6B]">
                  Click the heart icon on any dish or beverage in our menu to save your go-to items.
                </p>
                <button
                  onClick={() => navigate('/menu')}
                  className="px-6 py-3 bg-[#2C1D14] text-white text-xs font-bold uppercase tracking-wider rounded-full cursor-pointer"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoriteItems.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Profile */}
        {activeTab === 'profile' && (
          <div className="max-w-2xl bg-white rounded-3xl p-8 border border-[#E8E1D7] shadow-xs space-y-6">
            <h3 className="font-serif text-2xl font-semibold text-[#2C1D14]">
              Guest Profile &amp; Preferences
            </h3>

            <form onSubmit={handleProfileSave} className="space-y-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] block mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] block mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] block mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] block mb-1">
                  Preferred Flagship Location
                </label>
                <select
                  value={favLocation}
                  onChange={(e) => setFavLocation(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                >
                  <option value="Colaba Flagship">Colaba Flagship (Heritage Boulevard)</option>
                  <option value="Riverside Promenade">Riverside Promenade (Botanical Deck)</option>
                  <option value="Garden Glasshouse">Garden Glasshouse (Bandra West)</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#2C1D14] hover:bg-[#3E291C] text-[#FAF7F2] text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-xs cursor-pointer"
                >
                  {isSaved ? 'Saved Successfully!' : 'Save Preferences'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {editingRes && (
        <ModifyReservationModal
          reservation={editingRes}
          onClose={() => setEditingRes(null)}
        />
      )}
    </div>
  );
};
