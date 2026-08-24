import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  MenuItem, 
  CartItem, 
  CartItemCustomization, 
  Order, 
  Reservation, 
  CustomerProfile, 
  EventInquiry, 
  ContactMessage,
  OrderStatus,
  ReservationStatus 
} from '../types';
import { INITIAL_MENU_ITEMS } from '../data/menuData';
import { CAFE_LOCATIONS } from '../data/locationsData';

interface ToastMessage {
  id: string;
  title: string;
  message?: string;
  type: 'success' | 'info' | 'error' | 'warning';
}

interface AppContextType {
  // Menu
  menuItems: MenuItem[];
  addMenuItem: (item: Omit<MenuItem, 'id'>) => MenuItem;
  updateMenuItem: (item: MenuItem) => void;
  deleteMenuItem: (id: string) => void;
  resetMenuToDefaults: () => void;

  // Cart
  cart: CartItem[];
  addToCart: (item: MenuItem, quantity?: number, customization?: CartItemCustomization) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, newQuantity: number) => void;
  clearCart: () => void;
  cartTotals: {
    subtotal: number;
    tax: number;
    packagingFee: number;
    deliveryFee: number;
    discount: number;
    total: number;
    itemCount: number;
  };
  promoCode: string;
  setPromoCode: (code: string) => void;
  applyPromoCode: (code: string) => boolean;

  // Favorites
  favorites: string[];
  toggleFavorite: (itemId: string) => void;
  isFavorite: (itemId: string) => boolean;

  // Reservations
  reservations: Reservation[];
  createReservation: (data: Omit<Reservation, 'id' | 'createdAt' | 'status'>) => Reservation;
  cancelReservation: (id: string) => void;
  modifyReservation: (id: string, updates: Partial<Reservation>) => void;
  isSlotAvailable: (locationId: string, date: string, time: string) => boolean;

  // Orders
  orders: Order[];
  createOrder: (data: {
    customer: Order['customer'];
    orderType: Order['orderType'];
    paymentMethod: Order['paymentMethod'];
    deliveryFee?: number;
  }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;

  // Customer Profile
  customer: CustomerProfile;
  updateCustomer: (updates: Partial<CustomerProfile>) => void;

  // Inquiries & Messages
  eventInquiries: EventInquiry[];
  createEventInquiry: (data: Omit<EventInquiry, 'id' | 'createdAt' | 'status'>) => EventInquiry;
  contactMessages: ContactMessage[];
  createContactMessage: (data: Omit<ContactMessage, 'id' | 'createdAt'>) => void;

  // Toasts
  toasts: ToastMessage[];
  showToast: (title: string, message?: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;

  // UI Modals
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  activeItemModal: MenuItem | null;
  setActiveItemModal: (item: MenuItem | null) => void;
  activeLightboxIndex: number | null;
  setActiveLightboxIndex: (index: number | null) => void;

  // Newsletter
  newsletterSubscribed: boolean;
  subscribeNewsletter: (email: string) => boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const SEED_CUSTOMER: CustomerProfile = {
  name: 'Ananya Sharma',
  email: 'ananya.sharma@example.com',
  phone: '+91 98201 12345',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
  memberSince: 'March 2024',
  tier: 'Beau Connoisseur',
  rewardPoints: 480,
};

const SEED_ORDERS: Order[] = [
  {
    id: 'BEAU-10482',
    customer: {
      name: 'Ananya Sharma',
      phone: '+91 98201 12345',
      email: 'ananya.sharma@example.com',
      pickupTime: '11:15 AM',
    },
    items: [
      {
        cartItemId: 'seed-1',
        item: INITIAL_MENU_ITEMS[0], // Beau Cappuccino
        quantity: 2,
        customization: {
          milk: 'Oat Milk (Barista Edition)',
          milkPrice: 50,
          temperature: 'Hot',
        },
        itemTotal: 540,
      },
      {
        cartItemId: 'seed-2',
        item: INITIAL_MENU_ITEMS[1], // Pistachio Croissant
        quantity: 1,
        customization: {},
        itemTotal: 280,
      }
    ],
    orderType: 'Pickup',
    paymentMethod: 'Card',
    subtotal: 820,
    tax: 41,
    packagingFee: 20,
    deliveryFee: 0,
    discount: 0,
    total: 881,
    status: 'Preparing',
    estimatedTime: '15 mins',
    createdAt: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
  },
  {
    id: 'BEAU-10440',
    customer: {
      name: 'Rohan Mehta',
      phone: '+91 98331 99882',
      email: 'rohan.mehta@example.com',
      deliveryAddress: {
        street: 'Penthouse 14B, Marina Crest',
        city: 'City Centre',
        pincode: '400001',
      }
    },
    items: [
      {
        cartItemId: 'seed-3',
        item: INITIAL_MENU_ITEMS[2], // Truffle Mushroom Toast
        quantity: 1,
        customization: {},
        itemTotal: 420,
      },
      {
        cartItemId: 'seed-4',
        item: INITIAL_MENU_ITEMS[5], // Iced Spanish Latte
        quantity: 2,
        customization: {
          temperature: 'Iced',
          sweetness: 'Balanced (Default)',
        },
        itemTotal: 520,
      }
    ],
    orderType: 'Delivery',
    paymentMethod: 'UPI',
    subtotal: 940,
    tax: 47,
    packagingFee: 30,
    deliveryFee: 50,
    discount: 0,
    total: 1067,
    status: 'Completed',
    estimatedTime: 'Delivered',
    createdAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
  }
];

const SEED_RESERVATIONS: Reservation[] = [
  {
    id: 'RES-BEAU-8492',
    customerName: 'Ananya Sharma',
    phone: '+91 98201 12345',
    email: 'ananya.sharma@example.com',
    date: new Date(Date.now() + 24 * 3600 * 1000).toISOString().split('T')[0],
    time: '12:30 PM',
    guests: 2,
    seating: 'Window',
    locationId: 'beau-downtown',
    locationName: 'BEAU CAFÉ — Flagship Downtown',
    specialRequest: 'Window table overlooking the courtyard if possible please.',
    occasion: 'Catch up brunch',
    status: 'Confirmed',
    createdAt: new Date(Date.now() - 12 * 3600 * 1000).toISOString(),
  },
  {
    id: 'RES-BEAU-7731',
    customerName: 'Kabir Varma',
    phone: '+91 98204 88319',
    email: 'kabir.v@example.com',
    date: new Date(Date.now() + 2 * 24 * 3600 * 1000).toISOString().split('T')[0],
    time: '07:30 PM',
    guests: 4,
    seating: 'Outdoor',
    locationId: 'beau-riverside',
    locationName: 'BEAU CAFÉ — Riverside Promenade',
    specialRequest: 'Anniversary celebration. Quiet table appreciated.',
    occasion: 'Anniversary',
    status: 'Confirmed',
    createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
  }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Menu items state
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('beau_menu_items');
    return saved ? JSON.parse(saved) : INITIAL_MENU_ITEMS;
  });

  // Cart state
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('beau_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Favorites state
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('beau_favorites');
    return saved ? JSON.parse(saved) : ['beau-cappuccino', 'pistachio-croissant', 'basque-cheesecake'];
  });

  // Reservations state
  const [reservations, setReservations] = useState<Reservation[]>(() => {
    const saved = localStorage.getItem('beau_reservations');
    return saved ? JSON.parse(saved) : SEED_RESERVATIONS;
  });

  // Orders state
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('beau_orders');
    return saved ? JSON.parse(saved) : SEED_ORDERS;
  });

  // Customer state
  const [customer, setCustomer] = useState<CustomerProfile>(() => {
    const saved = localStorage.getItem('beau_customer');
    return saved ? JSON.parse(saved) : SEED_CUSTOMER;
  });

  // Event Inquiries
  const [eventInquiries, setEventInquiries] = useState<EventInquiry[]>(() => {
    const saved = localStorage.getItem('beau_events');
    return saved ? JSON.parse(saved) : [];
  });

  // Contact Messages
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>(() => {
    const saved = localStorage.getItem('beau_contact_messages');
    return saved ? JSON.parse(saved) : [];
  });

  // Promo code & Toasts & Modals
  const [promoCode, setPromoCode] = useState<string>('');
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [activeItemModal, setActiveItemModal] = useState<MenuItem | null>(null);
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState<boolean>(() => {
    return localStorage.getItem('beau_newsletter') === 'true';
  });

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('beau_menu_items', JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    localStorage.setItem('beau_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('beau_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('beau_reservations', JSON.stringify(reservations));
  }, [reservations]);

  useEffect(() => {
    localStorage.setItem('beau_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('beau_customer', JSON.stringify(customer));
  }, [customer]);

  useEffect(() => {
    localStorage.setItem('beau_events', JSON.stringify(eventInquiries));
  }, [eventInquiries]);

  useEffect(() => {
    localStorage.setItem('beau_contact_messages', JSON.stringify(contactMessages));
  }, [contactMessages]);

  // Toast Helper
  const showToast = (title: string, message?: string, type: ToastMessage['type'] = 'success') => {
    const id = 'toast_' + Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      dismissToast(id);
    }, 4500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Menu methods
  const addMenuItem = (itemData: Omit<MenuItem, 'id'>): MenuItem => {
    const id = 'custom-' + itemData.name.toLowerCase().replace(/[^a-z0-9]/g, '-') + '-' + Date.now();
    const newItem: MenuItem = { ...itemData, id };
    setMenuItems((prev) => [newItem, ...prev]);
    showToast('Menu Item Added', `${newItem.name} has been added to the menu.`);
    return newItem;
  };

  const updateMenuItem = (item: MenuItem) => {
    setMenuItems((prev) => prev.map((m) => (m.id === item.id ? item : m)));
    showToast('Menu Updated', `${item.name} details saved.`);
  };

  const deleteMenuItem = (id: string) => {
    setMenuItems((prev) => prev.filter((m) => m.id !== id));
    showToast('Item Removed', 'Menu item has been removed from catalogue.', 'info');
  };

  const resetMenuToDefaults = () => {
    setMenuItems(INITIAL_MENU_ITEMS);
    localStorage.setItem('beau_menu_items', JSON.stringify(INITIAL_MENU_ITEMS));
    showToast('Menu Reset', 'Restored default artisanal menu items.', 'info');
  };

  // Cart helper calculation
  const generateCartItemId = (item: MenuItem, cust: CartItemCustomization): string => {
    const milk = cust.milk || 'default';
    const temp = cust.temperature || 'default';
    const sweet = cust.sweetness || 'default';
    const extrasKey = (cust.extras || []).map((e) => e.name).sort().join('_');
    return `${item.id}-${milk}-${temp}-${sweet}-${extrasKey}`;
  };

  const calculateItemUnitPrice = (item: MenuItem, cust: CartItemCustomization): number => {
    let unit = item.price;
    if (cust.milkPrice) unit += cust.milkPrice;
    if (cust.extras && cust.extras.length > 0) {
      unit += cust.extras.reduce((acc, ex) => acc + ex.price, 0);
    }
    return unit;
  };

  const addToCart = (item: MenuItem, quantity: number = 1, customization: CartItemCustomization = {}) => {
    const cartItemId = generateCartItemId(item, customization);
    const unitPrice = calculateItemUnitPrice(item, customization);

    setCart((prev) => {
      const existing = prev.find((ci) => ci.cartItemId === cartItemId);
      if (existing) {
        const newQty = existing.quantity + quantity;
        return prev.map((ci) =>
          ci.cartItemId === cartItemId
            ? { ...ci, quantity: newQty, itemTotal: newQty * unitPrice }
            : ci
        );
      } else {
        const newCartItem: CartItem = {
          cartItemId,
          item,
          quantity,
          customization,
          itemTotal: quantity * unitPrice,
        };
        return [...prev, newCartItem];
      }
    });

    showToast('Added to Order', `${quantity}x ${item.name} added to your tray.`, 'success');
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((ci) => ci.cartItemId !== cartItemId));
    showToast('Removed', 'Item removed from tray.', 'info');
  };

  const updateQuantity = (cartItemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((ci) => {
        if (ci.cartItemId === cartItemId) {
          const unitPrice = calculateItemUnitPrice(ci.item, ci.customization);
          return { ...ci, quantity: newQuantity, itemTotal: newQuantity * unitPrice };
        }
        return ci;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const applyPromoCode = (code: string): boolean => {
    const cleaned = code.trim().toUpperCase();
    if (cleaned === 'BEAU10' || cleaned === 'FIRSTCUP' || cleaned === 'WELCOME') {
      setPromoCode(cleaned);
      setDiscountPercent(0.10);
      showToast('Promo Code Applied', '10% discount applied to your order!', 'success');
      return true;
    } else if (cleaned === 'BEAU20' || cleaned === 'CHEFMOMENT') {
      setPromoCode(cleaned);
      setDiscountPercent(0.20);
      showToast('Special Promo Applied', '20% gourmet discount applied!', 'success');
      return true;
    } else {
      showToast('Invalid Code', 'Try codes "BEAU10" or "WELCOME"', 'warning');
      return false;
    }
  };

  // Cart Totals Calculation
  const subtotal = cart.reduce((sum, item) => sum + item.itemTotal, 0);
  const discount = Math.round(subtotal * discountPercent);
  const tax = Math.round((subtotal - discount) * 0.05); // 5% GST
  const packagingFee = cart.length > 0 ? 25 : 0;
  const deliveryFee = 0; // Default, will be dynamic at checkout
  const total = Math.max(0, subtotal - discount + tax + (cart.length > 0 ? packagingFee : 0));
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartTotals = {
    subtotal,
    tax,
    packagingFee,
    deliveryFee,
    discount,
    total,
    itemCount,
  };

  // Favorites
  const toggleFavorite = (itemId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(itemId);
      if (exists) {
        showToast('Removed from Favourites', 'Item removed from your saved list.', 'info');
        return prev.filter((id) => id !== itemId);
      } else {
        showToast('Saved to Favourites', 'Added to your personal wishlist.', 'success');
        return [...prev, itemId];
      }
    });
  };

  const isFavorite = (itemId: string) => favorites.includes(itemId);

  // Reservations
  const isSlotAvailable = (locationId: string, date: string, time: string): boolean => {
    // Check conflicts (simulated capacity: 8 bookings max per slot)
    const count = reservations.filter(
      (r) => r.locationId === locationId && r.date === date && r.time === time && r.status !== 'Cancelled'
    ).length;
    return count < 8;
  };

  const createReservation = (data: Omit<Reservation, 'id' | 'createdAt' | 'status'>): Reservation => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const id = `RES-BEAU-${randomNum}`;
    const newRes: Reservation = {
      ...data,
      id,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };

    setReservations((prev) => [newRes, ...prev]);
    showToast('Table Reserved!', `Reservation ${id} confirmed for ${data.guests} guests on ${data.date}.`, 'success');
    return newRes;
  };

  const cancelReservation = (id: string) => {
    setReservations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'Cancelled' } : r))
    );
    showToast('Reservation Cancelled', `Reservation ${id} has been cancelled.`, 'info');
  };

  const modifyReservation = (id: string, updates: Partial<Reservation>) => {
    setReservations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...updates } : r))
    );
    showToast('Reservation Updated', `Your booking details have been revised.`, 'success');
  };

  // Orders
  const createOrder = ({
    customer: custInfo,
    orderType,
    paymentMethod,
    deliveryFee: dFee = 0,
  }: {
    customer: Order['customer'];
    orderType: Order['orderType'];
    paymentMethod: Order['paymentMethod'];
    deliveryFee?: number;
  }): Order => {
    const orderNum = Math.floor(10000 + Math.random() * 90000);
    const orderId = `BEAU-${orderNum}`;
    const orderTax = Math.round((subtotal - discount) * 0.05);
    const orderTotal = subtotal - discount + orderTax + packagingFee + dFee;

    const newOrder: Order = {
      id: orderId,
      customer: custInfo,
      items: [...cart],
      orderType,
      paymentMethod,
      subtotal,
      tax: orderTax,
      packagingFee,
      deliveryFee: dFee,
      discount,
      promoCode: promoCode || undefined,
      total: orderTotal,
      status: 'New',
      estimatedTime: orderType === 'Delivery' ? '30–40 mins' : '15–20 mins',
      createdAt: new Date().toISOString(),
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    setPromoCode('');
    setDiscountPercent(0);

    // Update customer points
    setCustomer((prev) => ({
      ...prev,
      rewardPoints: prev.rewardPoints + Math.floor(orderTotal / 10),
    }));

    showToast('Order Placed!', `Order #${orderId} has been successfully sent to the kitchen.`, 'success');
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    showToast('Order Status Updated', `Order #${orderId} is now ${status}.`, 'info');
  };

  // Customer Profile
  const updateCustomer = (updates: Partial<CustomerProfile>) => {
    setCustomer((prev) => ({ ...prev, ...updates }));
    showToast('Profile Saved', 'Your account preferences have been updated.', 'success');
  };

  // Event Inquiries
  const createEventInquiry = (data: Omit<EventInquiry, 'id' | 'createdAt' | 'status'>): EventInquiry => {
    const id = `EVT-${Math.floor(1000 + Math.random() * 9000)}`;
    const newInquiry: EventInquiry = {
      ...data,
      id,
      createdAt: new Date().toISOString(),
      status: 'Pending',
    };
    setEventInquiries((prev) => [newInquiry, ...prev]);
    showToast('Inquiry Received', 'Our private events concierge will reach out within 24 hours.', 'success');
    return newInquiry;
  };

  const createContactMessage = (data: Omit<ContactMessage, 'id' | 'createdAt'>) => {
    const id = `MSG-${Date.now()}`;
    const newMsg: ContactMessage = {
      ...data,
      id,
      createdAt: new Date().toISOString(),
    };
    setContactMessages((prev) => [newMsg, ...prev]);
    showToast('Message Sent', 'Thank you for reaching out. We will get back to you shortly.', 'success');
  };

  const subscribeNewsletter = (email: string): boolean => {
    if (!email || !email.includes('@')) {
      showToast('Invalid Email', 'Please provide a valid email address.', 'warning');
      return false;
    }
    setNewsletterSubscribed(true);
    localStorage.setItem('beau_newsletter', 'true');
    showToast("You're on the list", 'Welcome to BEAU CAFÉ notes & seasonal releases.', 'success');
    return true;
  };

  return (
    <AppContext.Provider
      value={{
        menuItems,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,
        resetMenuToDefaults,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotals,
        promoCode,
        setPromoCode,
        applyPromoCode,
        favorites,
        toggleFavorite,
        isFavorite,
        reservations,
        createReservation,
        cancelReservation,
        modifyReservation,
        isSlotAvailable,
        orders,
        createOrder,
        updateOrderStatus,
        customer,
        updateCustomer,
        eventInquiries,
        createEventInquiry,
        contactMessages,
        createContactMessage,
        toasts,
        showToast,
        dismissToast,
        searchOpen,
        setSearchOpen,
        activeItemModal,
        setActiveItemModal,
        activeLightboxIndex,
        setActiveLightboxIndex,
        newsletterSubscribed,
        subscribeNewsletter,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
