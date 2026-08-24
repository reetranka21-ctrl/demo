import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  CheckCircle2, 
  Clock, 
  MapPin, 
  ShoppingBag, 
  ArrowRight, 
  Printer, 
  Utensils, 
  Sparkles,
  PhoneCall
} from 'lucide-react';
import { motion } from 'motion/react';

interface OrderConfirmationPageProps {
  orderId?: string;
  navigate: (route: string) => void;
}

export const OrderConfirmationPage: React.FC<OrderConfirmationPageProps> = ({
  orderId,
  navigate,
}) => {
  const { orders } = useApp();

  // Find order by ID or take the latest
  const order = orderId
    ? orders.find((o) => o.id === orderId)
    : orders[0];

  if (!order) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#FAF7F2] p-4">
        <div className="text-center space-y-4 max-w-sm">
          <ShoppingBag className="w-12 h-12 text-[#8C7A6B] mx-auto opacity-50" />
          <h2 className="font-serif text-2xl text-[#2C1D14]">Order Not Found</h2>
          <button
            onClick={() => navigate('/menu')}
            className="px-6 py-3 bg-[#2C1D14] text-white text-xs uppercase tracking-wider font-semibold rounded-full"
          >
            Explore Menu
          </button>
        </div>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-12 sm:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Success Header Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E8E1D7] shadow-sm text-center space-y-6"
        >
          <div className="w-16 h-16 rounded-full bg-[#FAF3E8] border border-[#C9A86A]/40 text-[#2C1D14] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8 text-[#C9A86A]" />
          </div>

          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C9A86A] font-bold">
              Kitchen Ticket #{order.id}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#2C1D14]">
              Your order is confirmed!
            </h1>
            <p className="text-sm text-[#5C4F45] max-w-md mx-auto leading-relaxed">
              Our baristas and culinary team have received your order. We are handcrafting everything fresh to order.
            </p>
          </div>

          {/* Status Tracker */}
          <div className="bg-[#FAF7F2] rounded-2xl p-5 border border-[#E8E1D7] flex items-center justify-around text-xs">
            <div className="text-center space-y-1">
              <span className="text-[#8C7A6B] block">Order Type</span>
              <span className="font-semibold text-[#2C1D14]">{order.orderType}</span>
            </div>
            <div className="h-8 w-px bg-[#E8E1D7]" />
            <div className="text-center space-y-1">
              <span className="text-[#8C7A6B] block">Estimated Time</span>
              <span className="font-semibold text-[#C9A86A]">{order.estimatedTime}</span>
            </div>
            <div className="h-8 w-px bg-[#E8E1D7]" />
            <div className="text-center space-y-1">
              <span className="text-[#8C7A6B] block">Current Status</span>
              <span className="px-2 py-0.5 rounded-full bg-[#2C1D14] text-[#C9A86A] font-bold text-[10px] uppercase">
                {order.status}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Order Receipt Details */}
        <div className="bg-white rounded-3xl p-8 border border-[#E8E1D7] shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-[#E8E1D7] pb-4">
            <h3 className="font-serif text-xl font-semibold text-[#2C1D14]">
              Receipt Summary
            </h3>
            <button
              onClick={handlePrint}
              className="text-xs text-[#8C7A6B] hover:text-[#2C1D14] flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Ticket</span>
            </button>
          </div>

          {/* Customer & Destination */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#5C4F45]">
            <div>
              <strong className="text-[#2C1D14] block mb-0.5">Customer:</strong>
              <p>{order.customer.name}</p>
              <p>{order.customer.phone}</p>
              <p>{order.customer.email}</p>
            </div>

            <div>
              <strong className="text-[#2C1D14] block mb-0.5">Dining / Fulfillment:</strong>
              {order.orderType === 'Dine-in' && (
                <p className="font-medium text-[#2C1D14]">Dine-in at {order.customer.tableNumber}</p>
              )}
              {order.orderType === 'Pickup' && (
                <p className="font-medium text-[#2C1D14]">Bar pickup ({order.customer.pickupTime})</p>
              )}
              {order.orderType === 'Delivery' && order.customer.deliveryAddress && (
                <p>
                  {order.customer.deliveryAddress.street}, {order.customer.deliveryAddress.apartment},{' '}
                  {order.customer.deliveryAddress.city} - {order.customer.deliveryAddress.pincode}
                </p>
              )}
            </div>
          </div>

          {/* Items Breakdown */}
          <div className="space-y-3 pt-3 border-t border-[#F2ECE4]">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B]">
              Ordered Items
            </h4>
            {order.items.map((ci) => (
              <div key={ci.cartItemId} className="flex items-start justify-between text-xs py-1.5 border-b border-[#F5F0E8] last:border-b-0">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#2C1D14]">{ci.quantity}x</span>
                    <span className="font-medium text-[#2C1D14]">{ci.item.name}</span>
                  </div>
                  {ci.customization.milk && (
                    <span className="text-[11px] text-[#8C7A6B] block">Milk: {ci.customization.milk}</span>
                  )}
                  {ci.customization.extras && ci.customization.extras.length > 0 && (
                    <span className="text-[11px] text-[#8C7A6B] block">
                      Extras: {ci.customization.extras.map((e) => e.name).join(', ')}
                    </span>
                  )}
                </div>
                <span className="font-serif font-bold text-[#2C1D14]">
                  ₹{ci.itemTotal}
                </span>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="pt-4 border-t border-[#E8E1D7] space-y-2 text-xs text-[#5C4F45]">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{order.subtotal}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <span>Discount</span>
                <span>-₹{order.discount}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Taxes (5% GST)</span>
              <span>₹{order.tax}</span>
            </div>
            <div className="flex justify-between">
              <span>Packaging Fee</span>
              <span>₹{order.packagingFee}</span>
            </div>
            {order.deliveryFee > 0 && (
              <div className="flex justify-between">
                <span>Delivery Charge</span>
                <span>₹{order.deliveryFee}</span>
              </div>
            )}
            <div className="pt-2 border-t border-[#E8E1D7] flex justify-between text-base font-bold text-[#2C1D14]">
              <span>Amount Paid ({order.paymentMethod})</span>
              <span className="font-serif text-xl">₹{order.total}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            onClick={() => navigate('/account')}
            className="w-full sm:w-auto px-6 py-3.5 bg-[#2C1D14] hover:bg-[#3E291C] text-[#FAF7F2] rounded-full text-xs font-bold uppercase tracking-wider transition-colors shadow-md cursor-pointer"
          >
            Track in My Account
          </button>
          <button
            onClick={() => navigate('/')}
            className="w-full sm:w-auto px-6 py-3.5 bg-white hover:bg-[#FAF7F2] text-[#2C1D14] border border-[#E8E1D7] rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};
