import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, X, Coffee, MapPin, Sparkles, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CAFE_LOCATIONS } from '../../data/locationsData';
import { SPECIALTY_COFFEES } from '../../data/reviewsData';

interface SearchModalProps {
  navigate: (route: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ navigate }) => {
  const { searchOpen, setSearchOpen, menuItems, setActiveItemModal } = useApp();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  // Keyboard shortcut Ctrl+K or Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchOpen, setSearchOpen]);

  if (!searchOpen) return null;

  const cleanQuery = query.toLowerCase().trim();

  // Search Results
  const matchingMenu = cleanQuery
    ? menuItems.filter(
        (item) =>
          item.name.toLowerCase().includes(cleanQuery) ||
          item.description.toLowerCase().includes(cleanQuery) ||
          item.category.toLowerCase().includes(cleanQuery) ||
          item.ingredients.some((ing) => ing.toLowerCase().includes(cleanQuery))
      )
    : menuItems.slice(0, 4);

  const matchingLocations = cleanQuery
    ? CAFE_LOCATIONS.filter(
        (loc) =>
          loc.name.toLowerCase().includes(cleanQuery) ||
          loc.address.toLowerCase().includes(cleanQuery) ||
          loc.amenities.some((a) => a.toLowerCase().includes(cleanQuery))
      )
    : [];

  const matchingCoffees = cleanQuery
    ? SPECIALTY_COFFEES.filter(
        (c) =>
          c.name.toLowerCase().includes(cleanQuery) ||
          c.origin.toLowerCase().includes(cleanQuery) ||
          c.notes.some((n) => n.toLowerCase().includes(cleanQuery))
      )
    : [];

  const handleSelectMenuItem = (item: any) => {
    setSearchOpen(false);
    setActiveItemModal(item);
  };

  const handleSelectLocation = (loc: any) => {
    setSearchOpen(false);
    navigate('/locations');
  };

  const handleSelectStory = () => {
    setSearchOpen(false);
    navigate('/about');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 sm:pt-20 bg-black/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -10 }}
          transition={{ duration: 0.18 }}
          id="global-search-dialog"
          className="relative w-full max-w-2xl bg-[#FAF7F2] rounded-2xl shadow-2xl border border-[#E8E1D7] overflow-hidden flex flex-col max-h-[80vh]"
        >
          {/* Input Header */}
          <div className="p-4 sm:p-5 border-b border-[#E8E1D7] flex items-center gap-3 bg-white">
            <Search className="w-5 h-5 text-[#8C7A6B] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search coffee, brunch, croissants, locations..."
              className="flex-1 text-base text-[#2C1D14] placeholder:text-[#8C7A6B] focus:outline-none bg-transparent"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="text-xs text-[#8C7A6B] hover:text-[#2C1D14] px-2 py-1 rounded bg-[#F0EAE1]"
              >
                Clear
              </button>
            )}
            <button
              onClick={() => setSearchOpen(false)}
              className="p-1.5 rounded-lg text-[#8C7A6B] hover:text-[#2C1D14] hover:bg-[#F2ECE4] cursor-pointer"
              aria-label="Close search"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Suggestions Chips */}
          {!query && (
            <div className="px-5 py-3 bg-[#FAF7F2] border-b border-[#E8E1D7] flex items-center gap-2 overflow-x-auto text-xs text-[#8C7A6B]">
              <span className="shrink-0 font-medium">Try searching:</span>
              {['Latte', 'Croissant', 'Burrata', 'Truffle', 'Cold Brew', 'Downtown'].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => setQuery(suggestion)}
                  className="px-2.5 py-1 rounded-full bg-white border border-[#E8E1D7] text-[#4A3E36] hover:border-[#2C1D14] shrink-0 transition-colors cursor-pointer"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          {/* Results List */}
          <div className="overflow-y-auto p-4 sm:p-6 space-y-6 flex-1">
            {/* Menu Items Section */}
            {matchingMenu.length > 0 && (
              <div>
                <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-[#8C7A6B] uppercase mb-3">
                  <span>{query ? 'Matching Culinary & Coffee' : 'Featured Favourites'}</span>
                  <span>{matchingMenu.length} items</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {matchingMenu.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => handleSelectMenuItem(item)}
                      className="p-3 rounded-xl bg-white border border-[#E8E1D7] hover:border-[#C9A86A] hover:shadow-xs transition-all flex items-center gap-3 cursor-pointer group"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover bg-[#EDE6DC] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-[#2C1D14] truncate group-hover:text-[#A34E36] transition-colors">
                          {item.name}
                        </h4>
                        <p className="text-xs text-[#8C7A6B] truncate">{item.category} • ₹{item.price}</p>
                      </div>
                      <Sparkles className="w-4 h-4 text-[#C9A86A] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Locations Section */}
            {matchingLocations.length > 0 && (
              <div>
                <div className="text-xs font-semibold tracking-wider text-[#8C7A6B] uppercase mb-3">
                  Café Locations
                </div>
                <div className="space-y-2">
                  {matchingLocations.map((loc) => (
                    <div
                      key={loc.id}
                      onClick={() => handleSelectLocation(loc)}
                      className="p-3 rounded-xl bg-white border border-[#E8E1D7] hover:border-[#2C1D14] transition-all flex items-center justify-between cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#2C1D14] text-[#C9A86A] flex items-center justify-center shrink-0">
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-[#2C1D14]">{loc.name}</h4>
                          <p className="text-xs text-[#8C7A6B]">{loc.address}</p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#8C7A6B]" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Coffee Roasts Section */}
            {matchingCoffees.length > 0 && (
              <div>
                <div className="text-xs font-semibold tracking-wider text-[#8C7A6B] uppercase mb-3">
                  Single Origin Coffee Profiles
                </div>
                <div className="space-y-2">
                  {matchingCoffees.map((c) => (
                    <div
                      key={c.id}
                      onClick={handleSelectStory}
                      className="p-3 rounded-xl bg-white border border-[#E8E1D7] hover:border-[#2C1D14] transition-all flex items-center justify-between cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#FAF3E8] text-[#8C7A6B] flex items-center justify-center shrink-0">
                          <Coffee className="w-4 h-4 text-[#C9A86A]" />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-[#2C1D14]">{c.name}</h4>
                          <p className="text-xs text-[#8C7A6B]">{c.origin} • {c.notes.join(', ')}</p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#8C7A6B]" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Empty Search State */}
            {cleanQuery && matchingMenu.length === 0 && matchingLocations.length === 0 && matchingCoffees.length === 0 && (
              <div className="py-12 text-center space-y-2">
                <Coffee className="w-10 h-10 text-[#8C7A6B] mx-auto opacity-50" />
                <h4 className="font-serif text-lg text-[#2C1D14]">We couldn't find "{query}"</h4>
                <p className="text-xs text-[#8C7A6B]">
                  Try searching for general terms like "cappuccino", "pasta", or "brunch".
                </p>
              </div>
            )}
          </div>

          {/* Footer Shortcuts */}
          <div className="px-5 py-2.5 bg-[#FAF7F2] border-t border-[#E8E1D7] flex items-center justify-between text-[11px] text-[#8C7A6B]">
            <span>Press <kbd className="px-1.5 py-0.5 rounded bg-white border border-[#E8E1D7] font-mono">ESC</kbd> to close</span>
            <button
              onClick={() => {
                setSearchOpen(false);
                navigate('/menu');
              }}
              className="text-[#2C1D14] font-medium hover:underline flex items-center gap-1"
            >
              <span>View Full Menu</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
