import React, { useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { GALLERY_ITEMS } from '../../data/galleryData';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const LightboxModal: React.FC = () => {
  const { activeLightboxIndex, setActiveLightboxIndex } = useApp();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeLightboxIndex === null) return;
      if (e.key === 'Escape') setActiveLightboxIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightboxIndex]);

  if (activeLightboxIndex === null) return null;

  const currentItem = GALLERY_ITEMS[activeLightboxIndex];
  if (!currentItem) return null;

  const handleNext = () => {
    setActiveLightboxIndex((activeLightboxIndex + 1) % GALLERY_ITEMS.length);
  };

  const handlePrev = () => {
    setActiveLightboxIndex((activeLightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-8 select-none">
        {/* Close Button */}
        <button
          onClick={() => setActiveLightboxIndex(null)}
          className="absolute top-6 right-6 z-50 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          aria-label="Close Lightbox"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Previous Button */}
        <button
          onClick={handlePrev}
          className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          aria-label="Previous Image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Next Button */}
        <button
          onClick={handleNext}
          className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          aria-label="Next Image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Active Image Box */}
        <motion.div
          key={currentItem.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="relative max-w-4xl max-h-[85vh] flex flex-col items-center justify-center"
        >
          <img
            src={currentItem.image}
            alt={currentItem.title}
            className="max-w-full max-h-[72vh] object-contain rounded-xl shadow-2xl"
          />

          <div className="mt-4 text-center text-white max-w-lg space-y-1">
            <span className="text-xs font-semibold tracking-widest uppercase text-[#C9A86A]">
              {currentItem.category} • {activeLightboxIndex + 1} of {GALLERY_ITEMS.length}
            </span>
            <h3 className="font-serif text-lg sm:text-xl font-normal text-stone-100">
              {currentItem.title}
            </h3>
            <p className="text-xs text-stone-400 font-light leading-relaxed">
              {currentItem.caption}
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
