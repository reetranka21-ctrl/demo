import React from 'react';
import { MenuItem } from '../../types';
import { useApp } from '../../context/AppContext';
import { Heart, Plus, Sparkles, SlidersHorizontal } from 'lucide-react';
import { motion } from 'motion/react';

interface MenuCardProps {
  item: MenuItem;
}

export const MenuCard: React.FC<MenuCardProps> = ({ item }) => {
  const { setActiveItemModal, addToCart, toggleFavorite, isFavorite } = useApp();
  const isFav = isFavorite(item.id);

  const hasCustomizations = 
    (item.milkOptions && item.milkOptions.length > 0) ||
    (item.extraOptions && item.extraOptions.length > 0) ||
    (item.sweetnessOptions && item.sweetnessOptions.length > 0) ||
    (item.temperatureOptions && item.temperatureOptions.length > 1);

  const handleCardClick = () => {
    setActiveItemModal(item);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (hasCustomizations) {
      setActiveItemModal(item);
    } else {
      addToCart(item, 1, {});
    }
  };

  const handleToggleFav = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(item.id);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      id={`menu-card-${item.id}`}
      onClick={handleCardClick}
      className="group bg-white rounded-2xl border border-[#E8E1D7] overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between cursor-pointer"
    >
      <div>
        {/* Card Image Container */}
        <div className="relative h-48 sm:h-52 w-full bg-[#EDE6DC] overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />

          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />

          {/* Top Badges & Favorite button */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
            <div className="flex flex-wrap gap-1.5 pointer-events-auto">
              {item.isBestseller && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#C9A86A] text-[#1F1D1A] shadow-xs flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5" />
                  Bestseller
                </span>
              )}
              {item.isVegetarian && !item.isVegan && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#3E5C38]/90 text-white backdrop-blur-xs shadow-xs">
                  Veg
                </span>
              )}
              {item.isVegan && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#2B4B32]/90 text-white backdrop-blur-xs shadow-xs">
                  Vegan
                </span>
              )}
            </div>

            <button
              onClick={handleToggleFav}
              className="pointer-events-auto w-8 h-8 rounded-full bg-white/90 backdrop-blur-md shadow-sm flex items-center justify-center text-[#2C1D14] hover:bg-white hover:scale-110 transition-all cursor-pointer"
              aria-label="Save to Favourites"
            >
              <Heart
                className={`w-4 h-4 transition-colors ${
                  isFav ? 'text-[#A34E36] fill-[#A34E36]' : 'text-stone-600'
                }`}
              />
            </button>
          </div>

          {/* Origin / category badge bottom left */}
          <div className="absolute bottom-2.5 left-3">
            <span className="text-[11px] font-medium text-white/95 px-2 py-0.5 rounded-md bg-black/50 backdrop-blur-xs">
              {item.category}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-4 sm:p-5">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-serif text-lg font-semibold text-[#2C1D14] group-hover:text-[#8C5E3D] transition-colors leading-snug">
              {item.name}
            </h3>
            <span className="font-serif text-base font-bold text-[#2C1D14] shrink-0">
              ₹{item.price}
            </span>
          </div>

          <p className="mt-1.5 text-xs text-[#6B5D52] line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-1 border-t border-[#F2ECE4] flex items-center justify-between">
        <span className="text-[11px] text-[#8C7A6B]">
          {hasCustomizations ? 'Customisable' : item.prepTime || 'Freshly made'}
        </span>

        <button
          onClick={handleQuickAdd}
          id={`add-btn-${item.id}`}
          className="px-3.5 py-1.5 rounded-xl bg-[#2C1D14] hover:bg-[#3E291C] text-[#FAF7F2] text-xs font-semibold tracking-wide flex items-center gap-1.5 transition-all shadow-xs hover:shadow cursor-pointer"
        >
          {hasCustomizations ? (
            <>
              <SlidersHorizontal className="w-3 h-3 text-[#C9A86A]" />
              <span>Customize</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5 text-[#C9A86A]" />
              <span>Add</span>
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
};
