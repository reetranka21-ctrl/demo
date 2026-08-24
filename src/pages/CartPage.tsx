import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  Coffee, 
  Tag, 
  Check, 
  ChevronRight, 
  Info,
  ShieldCheck
} from 'lucide-react';
import { motion } from 'motion/react';

interface CartPageProps {
  navigate: (route: string) => void;
}

export const CartPage: React.FC<CartPageProps> = ({ navigate }) => {
  const { cart, removeFromCart, updateQuantity, clearCart, cartTotals, applyPromoCode, promoCode } = useApp();
  const [couponInput, setCouponInput] = useState('');

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.trim()) {
      applyPromoCode(couponInput);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center bg-[#FAF7F2] px-4 py-16">
        <div className="max-w-md w-full text-center bg-white p-8 sm:p-12 rounded-3xl border border-[#E8E1D7] shadow-xs space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#FAF7F2] text-[#8C7A6B] flex items-center justify-center mx-auto border border-[#E8E1D7]">
            <ShoppingBag className="w-8 h-8 opacity-60" />
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2C1D14]">
              Your table is set... your cart isn't.
            </h2>
            <p className="text-xs sm:text-sm text-[#8C7A6B] leading-relaxed">
              Explore our freshly pulled single-origin coffees, flaky viennoiserie, and handcrafted breakfast plates.
            </p>
          </div>

          <button
            onClick={() => navigate('/menu')}
            id="empty-cart-explore-btn"
            className="w-full py-4 px-6 bg-[#2C1D14] hover:bg-[#3E291C] text-[#FAF7F2] text-xs font-bold uppercase tracking-widest rounded-full transition-all shadow-md cursor-pointer"
          >
            Explore Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#E8E1D7] pb-6">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#8C7A6B] font-semibold">
              Order Review
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#2C1D14]">
              Your Dining Tray ({cartTotals.itemCount} {cartTotals.itemCount === 1 ? 'item' : 'items'})
            </h1>
          </div>
          <button
            onClick={clearCart}
            className="text-xs text-[#8C7A6B] hover:text-[#A34E36] transition-colors cursor-pointer self-start sm:self-auto"
          >
            Clear entire tray
          </button>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-7 space-y-4">
            {cart.map((cartItem) => {
              const { item, customization, quantity, itemTotal, cartItemId } = cartItem;
              return (
                <motion.div
                  key={cartItemId}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  id={`cart-item-${cartItemId}`}
                  className="p-4 sm:p-5 bg-white rounded-2xl border border-[#E8E1D7] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  {/* Photo & Item Info */}
                  <div className="flex items-start gap-3.5 flex-1 min-w-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-18 h-18 sm:w-20 sm:h-20 rounded-xl object-cover bg-[#EDE6DC] shrink-0"
                    />
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-serif text-base sm:text-lg font-semibold text-[#2C1D14] truncate">
                          {item.name}
                        </h3>
                        {item.isVegetarian && (
                          <span className="w-2 h-2 rounded-full bg-[#3E5C38] shrink-0" title="Vegetarian" />
                        )}
                      </div>

                      <p className="text-xs font-serif text-[#2C1D14] font-medium">
                        ₹{item.price} each
                      </p>

                      {/* Customization Badges */}
                      <div className="flex flex-wrap gap-1 pt-1 text-[11px] text-[#6B5D52]">
                        {customization.temperature && (
                          <span className="px-2 py-0.5 rounded bg-[#FAF7F2] border border-[#E8E1D7]">
                            {customization.temperature}
                          </span>
                        )}
                        {customization.milk && (
                          <span className="px-2 py-0.5 rounded bg-[#FAF7F2] border border-[#E8E1D7]">
                            {customization.milk}
                          </span>
                        )}
                        {customization.sweetness && (
                          <span className="px-2 py-0.5 rounded bg-[#FAF7F2] border border-[#E8E1D7]">
                            {customization.sweetness}
                          </span>
                        )}
                        {customization.extras && customization.extras.length > 0 && (
                          <span className="px-2 py-0.5 rounded bg-[#FAF7F2] border border-[#E8E1D7]">
                            +{customization.extras.map((e) => e.name).join(', ')}
                          </span>
                        )}
                        {customization.specialInstructions && (
                          <span className="px-2 py-0.5 rounded bg-[#FFF7ED] text-amber-800 border border-amber-200 block w-full mt-1">
                            Note: "{customization.specialInstructions}"
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Quantity and Price */}
                  <div className="flex items-center justify-between sm:justify-end gap-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#F2ECE4]">
                    {/* Qty controller */}
                    <div className="flex items-center border border-[#E8E1D7] rounded-xl p-1 bg-[#FAF7F2]">
                      <button
                        onClick={() => updateQuantity(cartItemId, quantity - 1)}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-[#4A3E36] hover:bg-[#EAE2D7] transition-colors cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-xs font-bold text-[#2C1D14]">
                        {quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(cartItemId, quantity + 1)}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-[#4A3E36] hover:bg-[#EAE2D7] transition-colors cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Total & Remove */}
                    <div className="text-right min-w-[70px]">
                      <span className="font-serif font-bold text-base text-[#2C1D14] block">
                        ₹{itemTotal}
                      </span>
                      <button
                        onClick={() => removeFromCart(cartItemId)}
                        className="text-[11px] text-[#A34E36] hover:underline flex items-center gap-1 justify-end mt-0.5 cursor-pointer ml-auto"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Continue Shopping Link */}
            <div className="pt-2">
              <button
                onClick={() => navigate('/menu')}
                className="text-xs font-semibold text-[#2C1D14] hover:text-[#8C5E3D] transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span>← Continue Adding Items from Menu</span>
              </button>
            </div>
          </div>

          {/* Bill Summary & Checkout Box */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E8E1D7] shadow-sm space-y-6">
              <h3 className="font-serif text-xl font-semibold text-[#2C1D14]">
                Tray Summary
              </h3>

              {/* Promo Code Input */}
              <form onSubmit={handleApplyCoupon} className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] block">
                  Promo / Gift Code
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8C7A6B]" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Try BEAU10 or WELCOME"
                      className="w-full pl-9 pr-3 py-2.5 bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl text-xs text-[#2C1D14] placeholder:text-[#8C7A6B] uppercase focus:outline-none focus:border-[#2C1D14]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-[#2C1D14] hover:bg-[#3E291C] text-[#FAF7F2] text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoCode && (
                  <div className="flex items-center gap-1 text-xs text-emerald-700 font-medium pt-1">
                    <Check className="w-3.5 h-3.5" />
                    <span>Promo code "{promoCode}" is active!</span>
                  </div>
                )}
              </form>

              {/* Cost Calculations */}
              <div className="space-y-3 pt-4 border-t border-[#F2ECE4] text-xs text-[#5C4F45]">
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-[#2C1D14]">₹{cartTotals.subtotal}</span>
                </div>

                {cartTotals.discount > 0 && (
                  <div className="flex items-center justify-between text-emerald-700 font-medium">
                    <span>Discount ({promoCode})</span>
                    <span>-₹{cartTotals.discount}</span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    <span>Taxes (5% GST)</span>
                    <Info className="w-3 h-3 text-[#8C7A6B]" title="Standard restaurant tax" />
                  </span>
                  <span className="font-medium text-[#2C1D14]">₹{cartTotals.tax}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span>Eco-Packaging &amp; Cutlery</span>
                  <span className="font-medium text-[#2C1D14]">₹{cartTotals.packagingFee}</span>
                </div>

                <div className="pt-3 border-t border-[#E8E1D7] flex items-center justify-between text-base font-bold text-[#2C1D14]">
                  <span>Total Amount</span>
                  <span className="font-serif text-xl text-[#2C1D14]">₹{cartTotals.total}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => navigate('/checkout')}
                id="proceed-to-checkout-btn"
                className="w-full py-4 px-6 bg-[#2C1D14] hover:bg-[#3E291C] text-[#FAF7F2] rounded-2xl text-xs font-bold uppercase tracking-widest transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 text-[#C9A86A]" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-[#8C7A6B]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C9A86A]" />
                <span>Instant kitchen confirmation • Freshly prepared</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
