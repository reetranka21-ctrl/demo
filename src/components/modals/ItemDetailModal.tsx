import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { MenuItem, CustomizationOption, CartItemCustomization } from '../../types';
import { X, Heart, Plus, Minus, Check, Clock, Flame, MapPin, Sparkles, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ItemDetailModal: React.FC = () => {
  const { activeItemModal, setActiveItemModal, addToCart, toggleFavorite, isFavorite } = useApp();

  const [quantity, setQuantity] = useState(1);
  const [selectedMilk, setSelectedMilk] = useState<CustomizationOption | undefined>(undefined);
  const [selectedExtras, setSelectedExtras] = useState<CustomizationOption[]>([]);
  const [selectedSweetness, setSelectedSweetness] = useState<string>('Regular Sweet');
  const [selectedTemp, setSelectedTemp] = useState<'Hot' | 'Iced'>('Hot');
  const [specialNote, setSpecialNote] = useState<string>('');

  // Reset local state whenever modal opens with a new item
  useEffect(() => {
    if (activeItemModal) {
      setQuantity(1);
      setSelectedMilk(activeItemModal.milkOptions ? activeItemModal.milkOptions[0] : undefined);
      setSelectedExtras([]);
      setSelectedSweetness(activeItemModal.sweetnessOptions ? activeItemModal.sweetnessOptions[0] : 'Regular Sweet');
      setSelectedTemp(activeItemModal.temperatureOptions ? activeItemModal.temperatureOptions[0] : 'Hot');
      setSpecialNote('');
    }
  }, [activeItemModal]);

  if (!activeItemModal) return null;

  const item = activeItemModal;
  const isFav = isFavorite(item.id);

  // Toggle extra
  const toggleExtra = (extra: CustomizationOption) => {
    setSelectedExtras((prev) => {
      const exists = prev.some((e) => e.id === extra.id);
      if (exists) return prev.filter((e) => e.id !== extra.id);
      return [...prev, extra];
    });
  };

  // Compute unit and total price
  const milkPrice = selectedMilk ? selectedMilk.price : 0;
  const extrasPrice = selectedExtras.reduce((sum, e) => sum + e.price, 0);
  const unitPrice = item.price + milkPrice + extrasPrice;
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    const cust: CartItemCustomization = {
      milk: selectedMilk ? selectedMilk.name : undefined,
      milkPrice: selectedMilk && selectedMilk.price > 0 ? selectedMilk.price : undefined,
      extras: selectedExtras.length > 0 ? selectedExtras.map((e) => ({ name: e.name, price: e.price })) : undefined,
      sweetness: item.sweetnessOptions ? selectedSweetness : undefined,
      temperature: item.temperatureOptions ? selectedTemp : undefined,
      specialInstructions: specialNote.trim() || undefined,
    };

    addToCart(item, quantity, cust);
    setActiveItemModal(null);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          transition={{ duration: 0.22 }}
          id="item-detail-modal-card"
          className="relative w-full max-w-2xl bg-[#FAF7F2] rounded-2xl shadow-2xl border border-[#E8E1D7] overflow-hidden my-8 flex flex-col max-h-[90vh]"
        >
          {/* Close & Favorite top floating actions */}
          <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
            <button
              onClick={() => toggleFavorite(item.id)}
              className="w-10 h-10 rounded-full bg-[#FAF7F2]/90 backdrop-blur-md shadow-md flex items-center justify-center text-[#2C1D14] hover:bg-white transition-colors cursor-pointer"
              aria-label="Toggle Favorite"
            >
              <Heart className={`w-5 h-5 ${isFav ? 'text-[#A34E36] fill-[#A34E36]' : ''}`} />
            </button>
            <button
              onClick={() => setActiveItemModal(null)}
              className="w-10 h-10 rounded-full bg-[#FAF7F2]/90 backdrop-blur-md shadow-md flex items-center justify-center text-[#2C1D14] hover:bg-white transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Content Body */}
          <div className="overflow-y-auto flex-1">
            {/* Hero Image */}
            <div className="relative h-64 sm:h-72 w-full bg-[#EDE6DC]">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              <div className="absolute bottom-4 left-4 sm:left-6 flex flex-wrap gap-2 items-center">
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#2C1D14] text-[#C9A86A] shadow-xs">
                  {item.category}
                </span>
                {item.isVegetarian && (
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#3E5C38] text-white flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    Vegetarian
                  </span>
                )}
                {item.isVegan && (
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#2B4B32] text-white">
                    Vegan
                  </span>
                )}
                {item.isBestseller && (
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#C9A86A] text-[#1F1D1A] flex items-center gap-1 font-semibold">
                    <Sparkles className="w-3 h-3" />
                    Bestseller
                  </span>
                )}
              </div>
            </div>

            {/* Item Details */}
            <div className="p-5 sm:p-7 space-y-6">
              {/* Header Info */}
              <div>
                <div className="flex items-start justify-between gap-4">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2C1D14]">
                    {item.name}
                  </h2>
                  <span className="font-serif text-2xl font-bold text-[#2C1D14] shrink-0">
                    ₹{item.price}
                  </span>
                </div>
                <p className="mt-2 text-sm sm:text-[15px] text-[#5C4F45] leading-relaxed">
                  {item.description}
                </p>

                {/* Meta badges: origin, prep time, calories */}
                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#8C7A6B]">
                  {item.prepTime && (
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#C9A86A]" />
                      <span>{item.prepTime}</span>
                    </div>
                  )}
                  {item.calories && (
                    <div className="flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5 text-[#C9A86A]" />
                      <span>{item.calories} kcal</span>
                    </div>
                  )}
                  {item.origin && (
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#C9A86A]" />
                      <span>{item.origin}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Customization: Temperature */}
              {item.temperatureOptions && item.temperatureOptions.length > 1 && (
                <div className="space-y-2">
                  <label className="text-xs font-semibold tracking-wider text-[#8C7A6B] uppercase block">
                    Select Temperature
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {item.temperatureOptions.map((temp) => (
                      <button
                        key={temp}
                        type="button"
                        onClick={() => setSelectedTemp(temp)}
                        className={`py-2.5 px-4 rounded-xl text-sm font-medium border text-center transition-all cursor-pointer ${
                          selectedTemp === temp
                            ? 'border-[#2C1D14] bg-[#2C1D14] text-[#FAF7F2]'
                            : 'border-[#E8E1D7] bg-white text-[#4A3E36] hover:bg-[#F2ECE4]'
                        }`}
                      >
                        {temp === 'Hot' ? '☕ Hot Drink' : '🧊 Iced Drink'}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Customization: Milk Options */}
              {item.milkOptions && item.milkOptions.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold tracking-wider text-[#8C7A6B] uppercase">
                      Choice of Milk
                    </label>
                    <span className="text-xs text-[#8C7A6B]">Select one</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {item.milkOptions.map((milk) => {
                      const isSel = selectedMilk?.id === milk.id;
                      return (
                        <button
                          key={milk.id}
                          type="button"
                          onClick={() => setSelectedMilk(milk)}
                          className={`p-3 rounded-xl text-left border flex items-center justify-between transition-all cursor-pointer ${
                            isSel
                              ? 'border-[#2C1D14] bg-[#EDE6DC]/60 text-[#2C1D14] font-medium'
                              : 'border-[#E8E1D7] bg-white text-[#4A3E36] hover:bg-[#F5F0E8]'
                          }`}
                        >
                          <span className="text-sm">{milk.name}</span>
                          <span className="text-xs text-[#8C7A6B]">
                            {milk.price > 0 ? `+₹${milk.price}` : 'Free'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Customization: Sweetness */}
              {item.sweetnessOptions && item.sweetnessOptions.length > 0 && (
                <div className="space-y-2">
                  <label className="text-xs font-semibold tracking-wider text-[#8C7A6B] uppercase block">
                    Sweetness Level
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {item.sweetnessOptions.map((opt) => {
                      const isSel = selectedSweetness === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSelectedSweetness(opt)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                            isSel
                              ? 'border-[#2C1D14] bg-[#2C1D14] text-[#FAF7F2]'
                              : 'border-[#E8E1D7] bg-white text-[#4A3E36] hover:bg-[#F5F0E8]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Customization: Extras */}
              {item.extraOptions && item.extraOptions.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold tracking-wider text-[#8C7A6B] uppercase">
                      Artisan Extras & Syrups
                    </label>
                    <span className="text-xs text-[#8C7A6B]">Optional</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {item.extraOptions.map((extra) => {
                      const isSel = selectedExtras.some((e) => e.id === extra.id);
                      return (
                        <button
                          key={extra.id}
                          type="button"
                          onClick={() => toggleExtra(extra)}
                          className={`p-3 rounded-xl text-left border flex items-center justify-between transition-all cursor-pointer ${
                            isSel
                              ? 'border-[#C9A86A] bg-[#FAF3E8] text-[#2C1D14] font-medium'
                              : 'border-[#E8E1D7] bg-white text-[#4A3E36] hover:bg-[#F5F0E8]'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <div className={`w-4 h-4 rounded-md border flex items-center justify-center text-[10px] ${
                              isSel ? 'border-[#2C1D14] bg-[#2C1D14] text-white' : 'border-[#8C7A6B]'
                            }`}>
                              {isSel && <Check className="w-3 h-3" />}
                            </div>
                            <span className="text-sm">{extra.name}</span>
                          </div>
                          <span className="text-xs text-[#8C7A6B]">
                            {extra.price > 0 ? `+₹${extra.price}` : 'Free'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Ingredients & Allergens Section */}
              <div className="bg-[#F2ECE4] rounded-xl p-4 space-y-3">
                {item.ingredients && item.ingredients.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold text-[#4A3E36] uppercase tracking-wider">
                      Ingredients
                    </h4>
                    <p className="text-xs text-[#5C4F45] mt-1 leading-relaxed">
                      {item.ingredients.join(' • ')}
                    </p>
                  </div>
                )}

                {item.allergens && item.allergens.length > 0 && (
                  <div className="pt-2 border-t border-[#E8E1D7] flex items-center gap-2 text-xs text-[#8C7A6B]">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>
                      <strong className="font-semibold text-[#4A3E36]">Contains:</strong> {item.allergens.join(', ')}
                    </span>
                  </div>
                )}
              </div>

              {/* Special Instructions Note */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold tracking-wider text-[#8C7A6B] uppercase block">
                  Kitchen Notes (Optional)
                </label>
                <input
                  type="text"
                  value={specialNote}
                  onChange={(e) => setSpecialNote(e.target.value)}
                  placeholder="e.g. Extra hot, syrup on the side, no ice"
                  className="w-full bg-white border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] placeholder:text-[#8C7A6B] focus:outline-none focus:border-[#2C1D14]"
                />
              </div>
            </div>
          </div>

          {/* Sticky Bottom Action Bar */}
          <div className="p-4 sm:p-5 bg-white border-t border-[#E8E1D7] flex items-center justify-between gap-4">
            {/* Quantity Controller */}
            <div className="flex items-center border border-[#E8E1D7] rounded-xl p-1 bg-[#FAF7F2]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#4A3E36] hover:bg-[#EAE2D7] transition-colors cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-9 text-center text-sm font-semibold text-[#2C1D14]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#4A3E36] hover:bg-[#EAE2D7] transition-colors cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Add to Tray CTA */}
            <button
              onClick={handleAddToCart}
              id="modal-add-to-tray-btn"
              className="flex-1 py-3 px-6 bg-[#2C1D14] hover:bg-[#3E291C] text-[#FAF7F2] rounded-xl font-medium text-sm flex items-center justify-between transition-all duration-200 shadow-md cursor-pointer"
            >
              <span>Add to Tray</span>
              <span className="font-semibold text-[#C9A86A]">₹{totalPrice}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
