import { Review } from '../types';

export const REVIEWS_DATA: Review[] = [
  {
    id: 'rev-1',
    name: 'Ananya Sharma',
    rating: 5,
    comment: 'BEAU is genuinely in a league of its own. The space is flooded with warm light, the acoustic curation is calming, and the pistachio croissant paired with the Beau Cappuccino is without question the best brunch ritual in town.',
    date: '2 days ago',
    favoriteItem: 'Pistachio Croissant & Cappuccino',
    verifiedVisit: true,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'rev-2',
    name: 'Rohan Mehta',
    rating: 5,
    comment: 'The atmosphere is pristine for focused creative work in the morning, shifting gracefully to a relaxed wine-and-pasta vibe at dusk. The 18-Hour Kyoto Cold Brew is clean, chocolatey, and delightfully floral.',
    date: '1 week ago',
    favoriteItem: '18-Hour Kyoto Cold Brew',
    verifiedVisit: true,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'rev-3',
    name: 'Meera Sen',
    rating: 5,
    comment: 'We hosted my sister’s intimate birthday brunch at the Garden Glasshouse. The hospitality was effortless, the Shakshuka and Truffle Tagliatelle were spectacular, and our guests haven’t stopped raving about the Basque cheesecake.',
    date: '2 weeks ago',
    favoriteItem: 'Burnt Basque Cheesecake',
    verifiedVisit: true,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'rev-4',
    name: 'Kabir Varma',
    rating: 5,
    comment: 'As someone meticulous about specialty coffee, their single-origin Guji pour-over is dialed in to mathematical precision. Beautiful ceramic cups, attentive baristas, and honest hospitality.',
    date: '3 weeks ago',
    favoriteItem: 'Single Origin Guji Pour-Over',
    verifiedVisit: true,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop'
  }
];

export interface CoffeeBeanDetail {
  id: string;
  name: string;
  roastLevel: 'Light' | 'Medium-Light' | 'Medium' | 'Medium-Dark';
  notes: string[];
  process: string;
  elevation: string;
  origin: string;
  variety: string;
  description: string;
}

export const SPECIALTY_COFFEES: CoffeeBeanDetail[] = [
  {
    id: 'estate-blend-beau',
    name: 'BEAU No. 1 Signature Estate Blend',
    roastLevel: 'Medium',
    notes: ['Dark Cocoa', 'Toasted Hazelnut', 'Wild Honey', 'Velvet Crema'],
    process: 'Washed & Sun-dried Honey',
    elevation: '1,450 – 1,600 MASL',
    origin: 'Chikmagalur & Biligirirangana Hills, India',
    variety: 'Selection 795 & SLN 9 Arabica',
    description: 'Our flagship espresso profile. Crafted to cut cleanly through microfoamed milk while offering a syrupy, chocolate-heavy espresso shot on its own.'
  },
  {
    id: 'ethiopian-guji',
    name: 'Ethiopia Guji Uraga Single Origin',
    roastLevel: 'Light',
    notes: ['Bergamot', 'Jasmine Blossom', 'Candied Peach', 'Meyer Lemon'],
    process: 'Natural Heirloom Process',
    elevation: '2,100 – 2,300 MASL',
    origin: 'Guji Highlands, Oromia, Ethiopia',
    variety: 'Indigenous Heirloom Varieties',
    description: 'A dazzling springtime cup with tea-like delicacy, bursting with bright stone-fruit aromatics and a clean, jasmine-scented finish.'
  },
  {
    id: 'colombian-geisha',
    name: 'Colombia Huila Pink Bourbon Reserve',
    roastLevel: 'Medium-Light',
    notes: ['Papaya', 'Pink Grapefruit', 'Raw Cane Panela', 'Lavender'],
    process: 'Anaerobic Slow Fermentation (72 hrs)',
    elevation: '1,800 MASL',
    origin: 'San Agustin, Huila, Colombia',
    variety: 'Pink Bourbon (Rare Mutation)',
    description: 'An exotic micro-lot with kaleidoscopic complexity and a vibrant tropical fruit sweetness that opens up as the cup gently cools.'
  },
  {
    id: 'monsooned-malabar-reserve',
    name: 'Aged Monsoon Malabar AA',
    roastLevel: 'Medium-Dark',
    notes: ['Cardamom Pod', 'Smoked Tobacco Leaf', 'Baker’s Chocolate', 'Earthy Cedar'],
    process: 'Monsooned Sea Breeze Curing',
    elevation: '1,100 MASL',
    origin: 'Malabar Coastline, India',
    variety: 'Arabica Kents',
    description: 'Naturally aged in open-sided coastal warehouses exposed to monsoon winds. Subdued acidity, enormous body, and an unmistakable lingering spice.'
  }
];
