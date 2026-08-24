import { CafeLocation } from '../types';

export const CAFE_LOCATIONS: CafeLocation[] = [
  {
    id: 'beau-downtown',
    name: 'BEAU CAFÉ — Flagship Downtown',
    tagline: 'Urban architectural sanctuary & coffee laboratory',
    address: '123 Beau Street, Heritage Arts Quarter',
    city: 'City Centre',
    phone: '+91 98200 48201',
    email: 'downtown@beaucafe.com',
    hours: {
      weekdays: '07:30 AM – 10:30 PM',
      weekends: '08:00 AM – 11:30 PM',
    },
    amenities: ['High-speed Fiber Wi-Fi', 'Pour-Over Coffee Bar', 'Outdoor Sunlit Terrace', 'Valet Parking', 'Wheelchair Accessible', 'Pet Friendly Patio'],
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=900&auto=format&fit=crop',
    coordinates: {
      lat: 18.9220,
      lng: 72.8347,
    },
  },
  {
    id: 'beau-riverside',
    name: 'BEAU CAFÉ — Riverside Promenade',
    tagline: 'Waterfront breeze, slow brunch & sunset acoustics',
    address: '45 Riverside Promenade, Waterway Boardwalk',
    city: 'Riverfront District',
    phone: '+91 98200 48202',
    email: 'riverside@beaucafe.com',
    hours: {
      weekdays: '08:00 AM – 10:00 PM',
      weekends: '08:00 AM – 11:00 PM',
    },
    amenities: ['Waterfront Deck', 'Live Acoustic Weekends', 'Artisanal Bakery Counter', 'Complimentary Bike Racks', 'Pet Friendly'],
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=900&auto=format&fit=crop',
    coordinates: {
      lat: 18.9340,
      lng: 72.8250,
    },
  },
  {
    id: 'beau-garden',
    name: 'BEAU CAFÉ — Garden Glasshouse',
    tagline: 'Botanical greenhouse surrounded by ancient banyans',
    address: '18 Garden Estate Road, Green Glades',
    city: 'Botanical Enclave',
    phone: '+91 98200 48203',
    email: 'garden@beaucafe.com',
    hours: {
      weekdays: '07:00 AM – 09:30 PM',
      weekends: '07:30 AM – 10:30 PM',
    },
    amenities: ['Glasshouse Dining', 'Herb & Microgreen Garden', 'Quiet Book Alcove', 'Dedicated Co-working Pods', 'Private Event Solarium'],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=900&auto=format&fit=crop',
    coordinates: {
      lat: 18.9400,
      lng: 72.8100,
    },
  },
];
