import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { OrderType, PaymentMethod } from '../types';
import { 
  ShoppingBag, 
  MapPin, 
  Clock, 
  CreditCard, 
  QrCode, 
  Banknote, 
  ArrowRight, 
  ShieldCheck, 
  Utensils,
  Check
} from 'lucide-react';
import { motion } from 'motion/react';

interface CheckoutPageProps {
  navigate: (route: string) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ navigate }) => {
  const { cart, cartTotals, customer, createOrder } = useApp();

  const [orderType, setOrderType] = useState<OrderType>('Pickup');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');

  // Customer form state
  const [name, setName] = useState(customer.name || '');
  const [phone, setPhone] = useState(customer.phone || '');
  const [email, setEmail] = useState(customer.email || '');

  // Dine-in fields
  const [tableNumber, setTableNumber] = useState('Table 4');

  // Pickup fields
  const [pickupTime, setPickupTime] = useState('Ready in 15–20 mins');

  // Delivery fields
  const [street, setStreet] = useState('14/B Heritage Residence');
  const [apartment, setApartment] = useState('Flat 402, 4th Floor');
  const [city, setCity] = useState('City Centre');
  const [pincode, setPincode] = useState('400001');
  const [deliveryNotes, setDeliveryNotes] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#FAF7F2] p-4">
        <div className="text-center space-y-4 max-w-sm">
          <ShoppingBag className="w-12 h-12 text-[#8C7A6B] mx-auto opacity-50" />
          <h2 className="font-serif text-2xl text-[#2C1D14]">Your tray is empty</h2>
          <button
            onClick={() => navigate('/menu')}
            className="px-6 py-3 bg-[#2C1D14] text-white text-xs uppercase tracking-wider font-semibold rounded-full"
          >
            Go to Menu
          </button>
        </div>
      </div>
    );
  }

  const deliveryFee = orderType === 'Delivery' ? 50 : 0;
  const finalTotal = cartTotals.total + deliveryFee;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const order = createOrder({
        customer: {
          name,
          phone,
          email,
          tableNumber: orderType === 'Dine-in' ? tableNumber : undefined,
          pickupTime: orderType === 'Pickup' ? pickupTime : undefined,
          deliveryAddress:
            orderType === 'Delivery'
              ? {
                  street,
                  apartment,
                  city,
                  pincode,
                  notes: deliveryNotes,
                }
              : undefined,
        },
        orderType,
        paymentMethod,
        deliveryFee,
      });

      setIsSubmitting(false);
      navigate(`/orders/${order.id}`);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="border-b border-[#E8E1D7] pb-6">
          <span className="text-xs uppercase tracking-[0.25em] text-[#8C7A6B] font-semibold">
            Final Step
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#2C1D14]">
            Checkout &amp; Dining Details
          </h1>
        </div>

        <form onSubmit={handlePlaceOrder}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Details & Preferences */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. Order Type Selection */}
              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E8E1D7] shadow-xs space-y-4">
                <h3 className="font-serif text-lg font-semibold text-[#2C1D14] flex items-center gap-2">
                  <span>1. How would you like your order?</span>
                </h3>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    { type: 'Pickup' as OrderType, label: 'Takeaway / Pickup', icon: Clock, desc: 'Ready at bar' },
                    { type: 'Dine-in' as OrderType, label: 'Dine-in Table', icon: Utensils, desc: 'Served at table' },
                    { type: 'Delivery' as OrderType, label: 'Home Delivery', icon: MapPin, desc: '30–40 mins' },
                  ].map((item) => {
                    const isSel = orderType === item.type;
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.type}
                        type="button"
                        onClick={() => setOrderType(item.type)}
                        className={`p-3.5 sm:p-4 rounded-2xl text-left border flex flex-col justify-between transition-all cursor-pointer ${
                          isSel
                            ? 'border-[#2C1D14] bg-[#2C1D14] text-[#FAF7F2] shadow-sm'
                            : 'border-[#E8E1D7] bg-[#FAF7F2] text-[#4A3E36] hover:bg-[#F2ECE4]'
                        }`}
                      >
                        <Icon className={`w-5 h-5 mb-2 ${isSel ? 'text-[#C9A86A]' : 'text-[#8C7A6B]'}`} />
                        <div>
                          <h4 className="text-xs sm:text-sm font-semibold">{item.label}</h4>
                          <p className={`text-[11px] mt-0.5 ${isSel ? 'text-stone-300' : 'text-[#8C7A6B]'}`}>
                            {item.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Dine-in Table Number */}
                {orderType === 'Dine-in' && (
                  <div className="pt-3 border-t border-[#F2ECE4] space-y-2">
                    <label className="text-xs font-semibold text-[#4A3E36] uppercase tracking-wider block">
                      Table Number / Seating Area
                    </label>
                    <select
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                    >
                      <option value="Table 1 (Indoor)">Table 1 (Indoor Bar)</option>
                      <option value="Table 4 (Window)">Table 4 (Window Alcove)</option>
                      <option value="Table 7 (Garden)">Table 7 (Garden Terrace)</option>
                      <option value="Table 9 (Solarium)">Table 9 (Quiet Solarium)</option>
                      <option value="Bar Counter Stool">Bar Counter Stool</option>
                    </select>
                  </div>
                )}

                {/* Pickup Time */}
                {orderType === 'Pickup' && (
                  <div className="pt-3 border-t border-[#F2ECE4] space-y-2">
                    <label className="text-xs font-semibold text-[#4A3E36] uppercase tracking-wider block">
                      Estimated Pickup Ready Time
                    </label>
                    <select
                      value={pickupTime}
                      onChange={(e) => setPickupTime(e.target.value)}
                      className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                    >
                      <option value="Ready in 15–20 mins (ASAP)">Ready in 15–20 mins (ASAP)</option>
                      <option value="Ready in 30 mins">Ready in 30 mins</option>
                      <option value="Ready in 45 mins">Ready in 45 mins</option>
                      <option value="Ready in 1 hour">Ready in 1 hour</option>
                    </select>
                  </div>
                )}

                {/* Delivery Address Fields */}
                {orderType === 'Delivery' && (
                  <div className="pt-3 border-t border-[#F2ECE4] space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-semibold text-[#4A3E36] uppercase tracking-wider">
                        Delivery Destination (+₹50 delivery charge)
                      </label>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <input
                          type="text"
                          required
                          value={street}
                          onChange={(e) => setStreet(e.target.value)}
                          placeholder="Building / Street address"
                          className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          value={apartment}
                          onChange={(e) => setApartment(e.target.value)}
                          placeholder="Apt, suite, or landmark"
                          className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="City"
                        className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                      />
                      <input
                        type="text"
                        required
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        placeholder="Pincode"
                        className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                      />
                    </div>
                    <input
                      type="text"
                      value={deliveryNotes}
                      onChange={(e) => setDeliveryNotes(e.target.value)}
                      placeholder="Special delivery instructions (e.g. Ring buzzer 4B, leave at door)"
                      className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                    />
                  </div>
                )}
              </div>

              {/* 2. Customer Information */}
              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E8E1D7] shadow-xs space-y-4">
                <h3 className="font-serif text-lg font-semibold text-[#2C1D14]">
                  2. Contact &amp; Guest Details
                </h3>

                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-semibold text-[#4A3E36] uppercase tracking-wider block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ananya Sharma"
                      className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-[#4A3E36] uppercase tracking-wider block mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +91 98201 12345"
                        className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[#4A3E36] uppercase tracking-wider block mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. ananya@example.com"
                        className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Payment Method */}
              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E8E1D7] shadow-xs space-y-4">
                <h3 className="font-serif text-lg font-semibold text-[#2C1D14]">
                  3. Payment Method
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'UPI' as PaymentMethod, label: 'Instant UPI', desc: 'GPay / PhonePe / Paytm', icon: QrCode },
                    { id: 'Card' as PaymentMethod, label: 'Credit / Debit', desc: 'Visa, Master, Amex', icon: CreditCard },
                    { id: 'Cash on Pickup' as PaymentMethod, label: 'Pay at Counter', desc: 'Cash / Card on visit', icon: Banknote },
                  ].map((p) => {
                    const isSel = paymentMethod === p.id;
                    const Icon = p.icon;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPaymentMethod(p.id)}
                        className={`p-4 rounded-2xl text-left border flex flex-col justify-between transition-all cursor-pointer ${
                          isSel
                            ? 'border-[#2C1D14] bg-[#FAF3E8] text-[#2C1D14] ring-1 ring-[#2C1D14]'
                            : 'border-[#E8E1D7] bg-[#FAF7F2] text-[#4A3E36] hover:bg-[#F2ECE4]'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <Icon className="w-5 h-5 text-[#2C1D14]" />
                          {isSel && <Check className="w-4 h-4 text-[#2C1D14]" />}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold">{p.label}</h4>
                          <p className="text-[11px] text-[#8C7A6B] mt-0.5">{p.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <p className="text-[11px] text-[#8C7A6B] italic pt-1">
                  * Demo checkout: no real money will be charged.
                </p>
              </div>
            </div>

            {/* Right Column: Order Review Sidebar */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E8E1D7] shadow-sm space-y-6">
                <h3 className="font-serif text-xl font-semibold text-[#2C1D14]">
                  Order Items ({cart.length})
                </h3>

                {/* Items Mini List */}
                <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                  {cart.map((ci) => (
                    <div key={ci.cartItemId} className="flex items-center justify-between text-xs py-1 border-b border-[#F5F0E8] pb-2">
                      <div className="flex items-center gap-2 min-w-0 pr-2">
                        <span className="font-bold text-[#2C1D14]">{ci.quantity}x</span>
                        <span className="truncate text-[#4A3E36]">{ci.item.name}</span>
                      </div>
                      <span className="font-serif font-bold text-[#2C1D14] shrink-0">
                        ₹{ci.itemTotal}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Totals Breakdown */}
                <div className="space-y-2.5 pt-3 border-t border-[#E8E1D7] text-xs text-[#5C4F45]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-medium text-[#2C1D14]">₹{cartTotals.subtotal}</span>
                  </div>

                  {cartTotals.discount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-medium">
                      <span>Discount</span>
                      <span>-₹{cartTotals.discount}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Taxes (5% GST)</span>
                    <span className="font-medium text-[#2C1D14]">₹{cartTotals.tax}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Packaging Fee</span>
                    <span className="font-medium text-[#2C1D14]">₹{cartTotals.packagingFee}</span>
                  </div>

                  {orderType === 'Delivery' && (
                    <div className="flex justify-between">
                      <span>Delivery Surcharge</span>
                      <span className="font-medium text-[#2C1D14]">₹{deliveryFee}</span>
                    </div>
                  )}

                  <div className="pt-3 border-t border-[#E8E1D7] flex justify-between text-base font-bold text-[#2C1D14]">
                    <span>Grand Total</span>
                    <span className="font-serif text-2xl text-[#2C1D14]">₹{finalTotal}</span>
                  </div>
                </div>

                {/* Place Order CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  id="place-order-submit-btn"
                  className="w-full py-4 px-6 bg-[#2C1D14] hover:bg-[#3E291C] text-[#FAF7F2] rounded-2xl text-xs font-bold uppercase tracking-widest transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                >
                  <span>{isSubmitting ? 'Sending to Kitchen...' : 'Place Order Now'}</span>
                  {!isSubmitting && <ArrowRight className="w-4 h-4 text-[#C9A86A]" />}
                </button>

                <div className="text-center text-[11px] text-[#8C7A6B]">
                  By placing an order, you agree to BEAU CAFÉ's Hospitality Guarantee.
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
