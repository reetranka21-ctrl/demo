export type DietaryTag = 'Vegetarian' | 'Vegan' | 'Gluten-Free' | 'Dairy-Free' | 'Nut-Free' | 'Bestseller' | 'Chef Special' | 'New';

export type MenuCategory = 
  | 'All'
  | 'Coffee'
  | 'Tea'
  | 'Breakfast'
  | 'Brunch'
  | 'Sandwiches'
  | 'Salads'
  | 'Pasta'
  | 'Desserts'
  | 'Bakery'
  | 'Cold Drinks'
  | 'Signature Drinks';

export interface CustomizationOption {
  id: string;
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  image: string;
  ingredients: string[];
  allergens: string[];
  dietaryTags: DietaryTag[];
  isVegetarian: boolean;
  isVegan: boolean;
  isBestseller?: boolean;
  available: boolean;
  calories?: number;
  prepTime?: string;
  origin?: string;
  milkOptions?: CustomizationOption[];
  extraOptions?: CustomizationOption[];
  sweetnessOptions?: string[];
  temperatureOptions?: ('Hot' | 'Iced')[];
}

export interface CartItemCustomization {
  milk?: string;
  milkPrice?: number;
  extras?: { name: string; price: number }[];
  sweetness?: string;
  temperature?: 'Hot' | 'Iced';
  specialInstructions?: string;
}

export interface CartItem {
  cartItemId: string; // unique combo id
  item: MenuItem;
  quantity: number;
  customization: CartItemCustomization;
  itemTotal: number;
}

export type OrderType = 'Dine-in' | 'Pickup' | 'Delivery';
export type PaymentMethod = 'UPI' | 'Card' | 'Cash on Pickup';
export type OrderStatus = 'New' | 'Preparing' | 'Ready' | 'Completed' | 'Cancelled';

export interface OrderCustomerInfo {
  name: string;
  phone: string;
  email: string;
  tableNumber?: string;
  pickupTime?: string;
  deliveryAddress?: {
    street: string;
    apartment?: string;
    city: string;
    pincode: string;
    notes?: string;
  };
}

export interface Order {
  id: string; // e.g. BEAU-10482
  customer: OrderCustomerInfo;
  items: CartItem[];
  orderType: OrderType;
  paymentMethod: PaymentMethod;
  subtotal: number;
  tax: number;
  packagingFee: number;
  deliveryFee: number;
  discount: number;
  promoCode?: string;
  total: number;
  status: OrderStatus;
  estimatedTime: string;
  createdAt: string;
}

export type SeatingPreference = 'Indoor' | 'Outdoor' | 'Window' | 'Quiet corner';
export type ReservationStatus = 'Confirmed' | 'Pending' | 'Seated' | 'Completed' | 'Cancelled';

export interface Reservation {
  id: string; // e.g. RES-BEAU-8492
  customerName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  seating: SeatingPreference;
  locationId: string;
  locationName: string;
  specialRequest?: string;
  occasion?: string;
  status: ReservationStatus;
  createdAt: string;
}

export interface CafeLocation {
  id: string;
  name: string;
  tagline: string;
  description?: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  hours: {
    weekdays: string;
    weekends: string;
  };
  amenities: string[];
  image: string;
  mapEmbedUrl?: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface CustomerProfile {
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  memberSince: string;
  tier: 'Silver' | 'Gold' | 'Beau Connoisseur';
  rewardPoints: number;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  favoriteItem?: string;
  verifiedVisit: boolean;
  avatar: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Café' | 'Coffee' | 'Food' | 'People' | 'Interiors';
  image: string;
  aspect: 'square' | 'tall' | 'wide';
  caption: string;
}

export interface EventInquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  eventType: string;
  preferredDate: string;
  guestCount: number;
  locationId: string;
  budgetRange?: string;
  cateringDetails?: string;
  notes?: string;
  createdAt: string;
  status: 'Pending' | 'Contacted' | 'Confirmed';
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  createdAt: string;
}
