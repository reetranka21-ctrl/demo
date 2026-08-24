import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { GALLERY_ITEMS } from '../data/galleryData';
import { GalleryItem } from '../types';
import { Sparkles, Maximize2, Instagram, Camera } from 'lucide-react';
import { motion } from 'motion/react';

interface GalleryPageProps {
  navigate: (route: string) => void;
}

const CATEGORIES = ['All', 'Coffee', 'Food', 'Atmosphere', 'People'] as const;

export const GalleryPage: React.FC<GalleryPageProps> = ({ navigate }) => {
  const { setActiveLightboxIndex } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredItems = selectedCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-24">
      {/* Editorial Header */}
      <section className="bg-[#2C1D14] text-[#FAF7F2] py-14 sm:py-20 text-center relative overflow-hidden border-b border-[#3A271D]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-[#C9A86A] font-semibold">
            Visual Anthology
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-white">
            Moments at BEAU
          </h1>
          <p className="text-sm sm:text-base text-stone-300 font-light max-w-xl mx-auto leading-relaxed">
            A visual chronicle of morning light, freshly extracted espresso, handcrafted sourdough, and good company.
          </p>
        </div>
      </section>

      {/* Main Gallery Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Category Filters */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isSel = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  isSel
                    ? 'bg-[#2C1D14] text-[#FAF7F2] shadow-sm'
                    : 'bg-white border border-[#E8E1D7] text-[#4A3E36] hover:bg-[#F2ECE4]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item, idx) => {
            // Find global index for lightbox
            const globalIndex = GALLERY_ITEMS.findIndex((gi) => gi.id === item.id);
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                onClick={() => setActiveLightboxIndex(globalIndex)}
                className="group relative rounded-2xl overflow-hidden bg-[#EDE6DC] border border-[#E8E1D7] aspect-4/3 cursor-pointer shadow-xs hover:shadow-md transition-shadow"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />

                {/* Subtle Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9A86A]">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-lg font-normal text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-stone-300 line-clamp-2 mt-1 font-light">
                    {item.caption}
                  </p>

                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Instagram Callout */}
        <div className="mt-16 bg-white rounded-3xl p-8 sm:p-12 border border-[#E8E1D7] text-center space-y-4 max-w-2xl mx-auto shadow-xs">
          <div className="w-12 h-12 rounded-full bg-[#FAF3E8] border border-[#C9A86A]/30 flex items-center justify-center mx-auto text-[#2C1D14]">
            <Instagram className="w-6 h-6 text-[#C9A86A]" />
          </div>
          <h3 className="font-serif text-2xl font-normal text-[#2C1D14]">
            Share your #BeauMoments
          </h3>
          <p className="text-xs sm:text-sm text-[#6B5D52] leading-relaxed">
            Tag us in your photos on Instagram for a chance to be featured in our seasonal salon gallery &amp; receive a complimentary pour-over on your next visit.
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#2C1D14] hover:text-[#8C5E3D] pt-2"
          >
            <span>Follow @beaucafe on Instagram →</span>
          </a>
        </div>
      </div>
    </div>
  );
};
