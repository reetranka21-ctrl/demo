import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { MenuCategory, DietaryTag, MenuItem } from '../types';
import { MenuCard } from '../components/cards/MenuCard';
import { 
  Search, 
  SlidersHorizontal, 
  Sparkles, 
  Coffee, 
  ShoppingBag, 
  Filter, 
  Check, 
  X,
  ArrowUpDown
} from 'lucide-react';
import { motion } from 'motion/react';

interface MenuPageProps {
  navigate: (route: string) => void;
}

const CATEGORIES: MenuCategory[] = [
  'All',
  'Coffee',
  'Tea',
  'Breakfast',
  'Brunch',
  'Sandwiches',
  'Salads',
  'Pasta',
  'Desserts',
  'Bakery',
  'Cold Drinks',
  'Signature Drinks',
];

export const MenuPage: React.FC<MenuPageProps> = ({ navigate }) => {
  const { menuItems, cartTotals } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'name'>('popular');
  const [filterVegOnly, setFilterVegOnly] = useState(false);
  const [filterVeganOnly, setFilterVeganOnly] = useState(false);
  const [filterBestsellerOnly, setFilterBestsellerOnly] = useState(false);

  // Filter and sort items
  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      // Category check
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }

      // Search query check
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        const matchesIngredients = item.ingredients.some((ing) => ing.toLowerCase().includes(q));
        if (!matchesName && !matchesDesc && !matchesIngredients) return false;
      }

      // Dietary filters
      if (filterVegOnly && !item.isVegetarian) return false;
      if (filterVeganOnly && !item.isVegan) return false;
      if (filterBestsellerOnly && !item.isBestseller) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'popular') {
        if (a.isBestseller && !b.isBestseller) return -1;
        if (!a.isBestseller && b.isBestseller) return 1;
        return 0;
      }
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });
  }, [menuItems, selectedCategory, searchQuery, sortBy, filterVegOnly, filterVeganOnly, filterBestsellerOnly]);

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-24">
      {/* Editorial Header */}
      <section className="bg-[#2C1D14] text-[#FAF7F2] py-14 sm:py-18 relative overflow-hidden border-b border-[#3A271D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-[#C9A86A] font-semibold">
            Culinary &amp; Beverage Collection
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-white">
            Curated Artisanal Menu
          </h1>
          <p className="text-sm sm:text-base text-stone-300 font-light max-w-xl mx-auto leading-relaxed">
            Every dish and brew is thoughtfully prepared using slow fermentation, single-origin coffee beans, and seasonal local ingredients.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Search, Sort and Dietary Bar */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8E1D7] shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            {/* Search Field */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C7A6B]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search our menu (e.g. cappuccino, croissant, truffle)..."
                className="w-full pl-10 pr-4 py-2.5 bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl text-sm text-[#2C1D14] placeholder:text-[#8C7A6B] focus:outline-none focus:border-[#2C1D14] transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8C7A6B] hover:text-[#2C1D14]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sorting Dropdown */}
            <div className="flex items-center gap-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] shrink-0 flex items-center gap-1">
                <ArrowUpDown className="w-3.5 h-3.5" />
                <span>Sort by</span>
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3 py-2.5 text-xs font-medium text-[#2C1D14] focus:outline-none focus:border-[#2C1D14] cursor-pointer"
              >
                <option value="popular">Most Popular &amp; Bestsellers</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Name (A–Z)</option>
              </select>
            </div>
          </div>

          {/* Dietary Toggle Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#F2ECE4]">
            <span className="text-xs font-semibold text-[#8C7A6B] uppercase tracking-wider mr-1">
              Dietary:
            </span>
            <button
              onClick={() => setFilterVegOnly(!filterVegOnly)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all flex items-center gap-1.5 cursor-pointer ${
                filterVegOnly
                  ? 'border-[#3E5C38] bg-[#3E5C38] text-white shadow-xs'
                  : 'border-[#E8E1D7] bg-[#FAF7F2] text-[#4A3E36] hover:bg-[#F2ECE4]'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${filterVegOnly ? 'bg-white' : 'bg-[#3E5C38]'}`} />
              <span>Vegetarian Only</span>
            </button>

            <button
              onClick={() => setFilterVeganOnly(!filterVeganOnly)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all flex items-center gap-1.5 cursor-pointer ${
                filterVeganOnly
                  ? 'border-[#2B4B32] bg-[#2B4B32] text-white shadow-xs'
                  : 'border-[#E8E1D7] bg-[#FAF7F2] text-[#4A3E36] hover:bg-[#F2ECE4]'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${filterVeganOnly ? 'bg-white' : 'bg-[#2B4B32]'}`} />
              <span>100% Plant Vegan</span>
            </button>

            <button
              onClick={() => setFilterBestsellerOnly(!filterBestsellerOnly)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all flex items-center gap-1.5 cursor-pointer ${
                filterBestsellerOnly
                  ? 'border-[#C9A86A] bg-[#C9A86A] text-[#1F1D1A] font-semibold shadow-xs'
                  : 'border-[#E8E1D7] bg-[#FAF7F2] text-[#4A3E36] hover:bg-[#F2ECE4]'
              }`}
            >
              <Sparkles className="w-3 h-3 text-[#C9A86A]" />
              <span>Bestsellers</span>
            </button>

            {(filterVegOnly || filterVeganOnly || filterBestsellerOnly || searchQuery) && (
              <button
                onClick={() => {
                  setFilterVegOnly(false);
                  setFilterVeganOnly(false);
                  setFilterBestsellerOnly(false);
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="text-xs text-[#A34E36] hover:underline font-medium ml-auto"
              >
                Reset all filters
              </button>
            )}
          </div>
        </div>

        {/* Horizontal Category Navigation Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            const count = cat === 'All' 
              ? menuItems.length 
              : menuItems.filter((i) => i.category === cat).length;

            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                id={`cat-btn-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-[#2C1D14] text-[#FAF7F2] shadow-sm'
                    : 'bg-white border border-[#E8E1D7] text-[#4A3E36] hover:bg-[#F2ECE4]'
                }`}
              >
                <span>{cat}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isSelected ? 'bg-white/20 text-[#C9A86A]' : 'bg-[#FAF7F2] text-[#8C7A6B]'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 sm:gap-8">
            {filteredItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center max-w-md mx-auto border border-[#E8E1D7] space-y-4">
            <Coffee className="w-12 h-12 text-[#8C7A6B] mx-auto opacity-40" />
            <h3 className="font-serif text-xl font-medium text-[#2C1D14]">
              We couldn't find that item.
            </h3>
            <p className="text-xs text-[#8C7A6B]">
              No dishes match your active filter criteria. Try adjusting your search query or selecting "All".
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
                setFilterVegOnly(false);
                setFilterVeganOnly(false);
                setFilterBestsellerOnly(false);
              }}
              className="px-6 py-2.5 bg-[#2C1D14] text-white text-xs font-semibold uppercase tracking-wider rounded-xl cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Floating Bottom Cart CTA for Mobile if Tray has items */}
      {cartTotals.itemCount > 0 && (
        <div className="fixed bottom-6 left-4 right-4 sm:hidden z-30">
          <button
            onClick={() => navigate('/cart')}
            className="w-full py-3.5 px-5 bg-[#2C1D14] text-[#FAF7F2] rounded-2xl shadow-xl flex items-center justify-between font-medium text-sm border border-[#3A271D]"
          >
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#C9A86A]" />
              <span>View Tray ({cartTotals.itemCount} items)</span>
            </div>
            <span className="font-serif font-bold text-[#C9A86A]">
              ₹{cartTotals.total}
            </span>
          </button>
        </div>
      )}
    </div>
  );
};
