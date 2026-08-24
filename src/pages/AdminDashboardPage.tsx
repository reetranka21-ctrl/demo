import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { OrderStatus, ReservationStatus, MenuItem } from '../types';
import { ModifyReservationModal } from '../components/modals/ModifyReservationModal';
import { 
  BarChart3, 
  ShoppingBag, 
  Calendar, 
  Users, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Search, 
  Filter, 
  SlidersHorizontal,
  Coffee,
  Check,
  X,
  Sparkles
} from 'lucide-react';
import { motion } from 'motion/react';

interface AdminDashboardPageProps {
  navigate: (route: string) => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ navigate }) => {
  const {
    orders,
    updateOrderStatus,
    reservations,
    updateReservationStatus,
    menuItems,
    toggleMenuItemAvailability,
    toggleMenuItemBestseller,
    addToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'reservations' | 'menu'>('overview');
  const [orderFilter, setOrderFilter] = useState<string>('All');
  const [resFilter, setResFilter] = useState<string>('All');
  const [menuSearch, setMenuSearch] = useState('');
  const [editingRes, setEditingRes] = useState<any | null>(null);

  // Metrics calculations
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const activeOrdersCount = orders.filter((o) => o.status !== 'Completed' && o.status !== 'Cancelled').length;
  const confirmedResCount = reservations.filter((r) => r.status === 'Confirmed' || r.status === 'Seated').length;

  const filteredOrders = orderFilter === 'All'
    ? orders
    : orders.filter((o) => o.status === orderFilter);

  const filteredReservations = resFilter === 'All'
    ? reservations
    : reservations.filter((r) => r.status === resFilter);

  const filteredMenuItems = menuItems.filter((i) =>
    i.name.toLowerCase().includes(menuSearch.toLowerCase()) ||
    i.category.toLowerCase().includes(menuSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-24">
      {/* Admin Top Header */}
      <section className="bg-[#1F1D1A] text-[#FAF7F2] py-8 sm:py-12 border-b border-[#3A271D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-[#C9A86A] text-[#1F1D1A] text-[10px] font-bold uppercase tracking-wider">
                Staff Operations
              </span>
              <span className="text-xs text-stone-400">BEAU CAFÉ Kitchen &amp; Front of House</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-normal text-white mt-1">
              Manager Command Center
            </h1>
          </div>

          {/* Quick tab switchers */}
          <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-xl border border-white/10 overflow-x-auto">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'orders', label: 'Live Orders', count: activeOrdersCount, icon: ShoppingBag },
              { id: 'reservations', label: 'Reservations', count: confirmedResCount, icon: Calendar },
              { id: 'menu', label: 'Menu & Stock', icon: SlidersHorizontal },
            ].map((t) => {
              const isSel = activeTab === t.id;
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id as any)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                    isSel
                      ? 'bg-[#C9A86A] text-[#1F1D1A] shadow-xs'
                      : 'text-stone-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{t.label}</span>
                  {t.count !== undefined && t.count > 0 && (
                    <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                      isSel ? 'bg-[#1F1D1A] text-[#C9A86A]' : 'bg-[#C9A86A] text-[#1F1D1A]'
                    }`}>
                      {t.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="p-6 rounded-3xl bg-white border border-[#E8E1D7] shadow-xs space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B]">
                  Today's Gross Sales
                </span>
                <div className="font-serif text-3xl font-bold text-[#2C1D14]">
                  ₹{totalRevenue.toLocaleString('en-IN')}
                </div>
                <span className="text-[11px] text-emerald-700 font-medium block">
                  ↑ +18% vs last week
                </span>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-[#E8E1D7] shadow-xs space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B]">
                  Active Kitchen Orders
                </span>
                <div className="font-serif text-3xl font-bold text-[#2C1D14]">
                  {activeOrdersCount}
                </div>
                <span className="text-[11px] text-[#8C7A6B] block">
                  Avg ticket prep time: 14 mins
                </span>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-[#E8E1D7] shadow-xs space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B]">
                  Booked Tables
                </span>
                <div className="font-serif text-3xl font-bold text-[#2C1D14]">
                  {confirmedResCount}
                </div>
                <span className="text-[11px] text-[#8C7A6B] block">
                  84% table occupancy today
                </span>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-[#E8E1D7] shadow-xs space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B]">
                  Guest Satisfaction
                </span>
                <div className="font-serif text-3xl font-bold text-[#2C1D14]">
                  4.9 ★
                </div>
                <span className="text-[11px] text-emerald-700 font-medium block">
                  Based on 1,420+ reviews
                </span>
              </div>
            </div>

            {/* Quick Live Activity Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Orders snippet */}
              <div className="p-6 bg-white rounded-3xl border border-[#E8E1D7] shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-[#F2ECE4] pb-3">
                  <h3 className="font-serif text-lg font-semibold text-[#2C1D14]">
                    Kitchen Live Tickets
                  </h3>
                  <button
                    onClick={() => setActiveTab('orders')}
                    className="text-xs text-[#8C5E3D] font-bold hover:underline"
                  >
                    View All ({orders.length}) →
                  </button>
                </div>
                <div className="space-y-3">
                  {orders.slice(0, 4).map((order) => (
                    <div
                      key={order.id}
                      className="p-3.5 bg-[#FAF7F2] rounded-2xl border border-[#E8E1D7] flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <span className="font-bold text-[#2C1D14]">#{order.id}</span> •{' '}
                        <span className="text-[#5C4F45]">{order.customer.name} ({order.orderType})</span>
                        <p className="text-[11px] text-[#8C7A6B] mt-0.5">
                          {order.items.map((i) => `${i.quantity}x ${i.item.name}`).join(', ')}
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#2C1D14] text-[#C9A86A] font-bold text-[10px] uppercase">
                        {order.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Today's Table Bookings snippet */}
              <div className="p-6 bg-white rounded-3xl border border-[#E8E1D7] shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-[#F2ECE4] pb-3">
                  <h3 className="font-serif text-lg font-semibold text-[#2C1D14]">
                    Upcoming Table Bookings
                  </h3>
                  <button
                    onClick={() => setActiveTab('reservations')}
                    className="text-xs text-[#8C5E3D] font-bold hover:underline"
                  >
                    Manage Bookings ({reservations.length}) →
                  </button>
                </div>
                <div className="space-y-3">
                  {reservations.slice(0, 4).map((res) => (
                    <div
                      key={res.id}
                      className="p-3.5 bg-[#FAF7F2] rounded-2xl border border-[#E8E1D7] flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <span className="font-bold text-[#2C1D14]">{res.customerName}</span> •{' '}
                        <span className="text-[#5C4F45]">{res.guests} Guests ({res.seating})</span>
                        <p className="text-[11px] text-[#8C7A6B] mt-0.5">
                          {res.time} • {res.locationName}
                        </p>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                        res.status === 'Confirmed'
                          ? 'bg-[#2C1D14] text-[#C9A86A]'
                          : res.status === 'Seated'
                          ? 'bg-emerald-700 text-white'
                          : 'bg-stone-200 text-stone-700'
                      }`}>
                        {res.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LIVE ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-serif text-2xl font-semibold text-[#2C1D14]">
                Order Management Queue
              </h2>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {['All', 'Received', 'Preparing', 'Ready', 'Completed', 'Cancelled'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setOrderFilter(st)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      orderFilter === st
                        ? 'bg-[#2C1D14] text-[#FAF7F2]'
                        : 'bg-white border border-[#E8E1D7] text-[#4A3E36] hover:bg-[#F2ECE4]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <div
                  key={order.id}
                  className="p-6 bg-white rounded-3xl border border-[#E8E1D7] shadow-xs space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#F2ECE4] pb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs uppercase tracking-widest text-[#C9A86A] font-bold">
                          #{order.id}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-[#FAF7F2] border border-[#E8E1D7] text-[11px] font-semibold text-[#2C1D14]">
                          {order.orderType}
                        </span>
                        <span className="text-xs text-[#8C7A6B]">Placed {order.createdAt}</span>
                      </div>
                      <h4 className="font-serif text-lg font-semibold text-[#2C1D14] mt-1">
                        {order.customer.name} ({order.customer.phone})
                      </h4>
                      <p className="text-xs text-[#5C4F45]">
                        {order.orderType === 'Dine-in' && `Table: ${order.customer.tableNumber}`}
                        {order.orderType === 'Pickup' && `Pickup Time: ${order.customer.pickupTime}`}
                        {order.orderType === 'Delivery' && order.customer.deliveryAddress && `Deliver to: ${order.customer.deliveryAddress.street}, ${order.customer.deliveryAddress.apartment}`}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="font-serif text-xl font-bold text-[#2C1D14] block">
                        ₹{order.total}
                      </span>
                      <span className="text-[11px] text-[#8C7A6B]">{order.paymentMethod}</span>
                    </div>
                  </div>

                  {/* Items List */}
                  <div className="space-y-1.5 text-xs text-[#4A3E36]">
                    {order.items.map((ci) => (
                      <div key={ci.cartItemId} className="flex justify-between">
                        <span>
                          <strong>{ci.quantity}x</strong> {ci.item.name}
                          {ci.customization.milk && ` (${ci.customization.milk})`}
                          {ci.customization.extras && ci.customization.extras.length > 0 && ` +${ci.customization.extras.map(e => e.name).join(', ')}`}
                        </span>
                        <span className="font-medium text-[#2C1D14]">₹{ci.itemTotal}</span>
                      </div>
                    ))}
                  </div>

                  {/* Status Change Buttons */}
                  <div className="pt-3 border-t border-[#F2ECE4] flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-[#8C7A6B]">
                      Update Status:
                    </span>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {(['Received', 'Preparing', 'Ready', 'Completed', 'Cancelled'] as OrderStatus[]).map((status) => {
                        const isCurrent = order.status === status;
                        return (
                          <button
                            key={status}
                            onClick={() => updateOrderStatus(order.id, status)}
                            className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                              isCurrent
                                ? 'bg-[#2C1D14] text-[#C9A86A] shadow-xs'
                                : 'bg-[#FAF7F2] border border-[#E8E1D7] text-[#4A3E36] hover:bg-[#EAE2D7]'
                            }`}
                          >
                            {status}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* RESERVATIONS TAB */}
        {activeTab === 'reservations' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-serif text-2xl font-semibold text-[#2C1D14]">
                Table Reservation Bookings
              </h2>
              <div className="flex items-center gap-1.5">
                {['All', 'Confirmed', 'Seated', 'Completed', 'Cancelled'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setResFilter(st)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      resFilter === st
                        ? 'bg-[#2C1D14] text-[#FAF7F2]'
                        : 'bg-white border border-[#E8E1D7] text-[#4A3E36] hover:bg-[#F2ECE4]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {filteredReservations.map((res) => (
                <div
                  key={res.id}
                  className="p-6 bg-white rounded-3xl border border-[#E8E1D7] shadow-xs space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#F2ECE4] pb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs uppercase tracking-widest text-[#C9A86A] font-bold">
                          #{res.id}
                        </span>
                        <span className="text-xs text-[#8C7A6B]">{res.locationName}</span>
                      </div>
                      <h4 className="font-serif text-xl font-semibold text-[#2C1D14] mt-0.5">
                        {res.customerName} — {res.guests} Guests
                      </h4>
                      <p className="text-xs text-[#5C4F45]">
                        {res.date} at {res.time} • Preference: <strong>{res.seating}</strong> • Phone: {res.phone}
                      </p>
                    </div>

                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase self-start sm:self-auto ${
                      res.status === 'Confirmed'
                        ? 'bg-[#2C1D14] text-[#C9A86A]'
                        : res.status === 'Seated'
                        ? 'bg-emerald-700 text-white'
                        : 'bg-stone-200 text-stone-700'
                    }`}>
                      {res.status}
                    </span>
                  </div>

                  {res.specialRequest && (
                    <p className="text-xs text-[#6B5D52] italic bg-[#FAF7F2] p-2.5 rounded-xl border border-[#E8E1D7]">
                      Note: "{res.specialRequest}"
                    </p>
                  )}

                  {/* Actions */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                    <button
                      onClick={() => setEditingRes(res)}
                      className="text-xs font-semibold text-[#8C5E3D] hover:underline"
                    >
                      Modify booking details
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateReservationStatus(res.id, 'Seated')}
                        className="px-3.5 py-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold cursor-pointer"
                      >
                        Seat Guests
                      </button>
                      <button
                        onClick={() => updateReservationStatus(res.id, 'Completed')}
                        className="px-3.5 py-1.5 rounded-xl bg-[#2C1D14] text-white text-xs font-semibold cursor-pointer"
                      >
                        Completed
                      </button>
                      <button
                        onClick={() => updateReservationStatus(res.id, 'Cancelled')}
                        className="px-3 py-1.5 rounded-xl text-red-700 hover:bg-red-50 text-xs font-semibold cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MENU & STOCK MANAGER TAB */}
        {activeTab === 'menu' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#2C1D14]">
                  Menu Inventory &amp; Specials
                </h2>
                <p className="text-xs text-[#8C7A6B]">
                  Instantly toggle 86'd out-of-stock items or promote chef bestsellers.
                </p>
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C7A6B]" />
                <input
                  type="text"
                  value={menuSearch}
                  onChange={(e) => setMenuSearch(e.target.value)}
                  placeholder="Filter menu item..."
                  className="w-full pl-9 pr-4 py-2 bg-white border border-[#E8E1D7] rounded-xl text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredMenuItems.map((item) => (
                <div
                  key={item.id}
                  className="p-4 bg-white rounded-2xl border border-[#E8E1D7] shadow-xs flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded-xl object-cover bg-[#EDE6DC] shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="font-serif text-sm font-semibold text-[#2C1D14] truncate">
                        {item.name}
                      </h4>
                      <p className="text-xs text-[#8C7A6B]">
                        ₹{item.price} • {item.category}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {/* Bestseller toggle */}
                    <button
                      onClick={() => toggleMenuItemBestseller(item.id)}
                      className={`p-2 rounded-xl border transition-all cursor-pointer ${
                        item.isBestseller
                          ? 'bg-[#C9A86A] border-[#C9A86A] text-[#1F1D1A]'
                          : 'bg-[#FAF7F2] border-[#E8E1D7] text-stone-400 hover:text-stone-700'
                      }`}
                      title={item.isBestseller ? 'Remove Bestseller' : 'Mark as Bestseller'}
                    >
                      <Sparkles className="w-4 h-4" />
                    </button>

                    {/* Available toggle */}
                    <button
                      onClick={() => toggleMenuItemAvailability(item.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        item.isAvailable !== false
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-red-50 text-red-700 border border-red-200'
                      }`}
                    >
                      {item.isAvailable !== false ? 'In Stock' : '86’d (Sold Out)'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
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
