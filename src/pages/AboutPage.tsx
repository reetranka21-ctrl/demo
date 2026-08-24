import React from 'react';
import { Sparkles, Coffee, Heart, Globe, Award, Leaf, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface AboutPageProps {
  navigate: (route: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ navigate }) => {
  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-24">
      {/* Hero Editorial Header */}
      <section className="bg-[#2C1D14] text-[#FAF7F2] py-20 sm:py-28 relative overflow-hidden border-b border-[#3A271D]">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=2000&auto=format&fit=crop"
            alt="BEAU CAFÉ coffee roasting bar"
            className="w-full h-full object-cover brightness-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1F1D1A] via-black/40 to-black/30" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <span className="text-xs uppercase tracking-[0.3em] text-[#C9A86A] font-semibold">
            Our Heritage &amp; Ethos
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal text-white leading-tight">
            Crafting beautiful moments, one cup at a time.
          </h1>
          <p className="text-base sm:text-xl text-stone-200 font-light max-w-2xl mx-auto leading-relaxed">
            BEAU was founded on the belief that the everyday coffee ritual should be extraordinary — calm, unhurried, and deeply rooted in craftsmanship.
          </p>
        </div>
      </section>

      {/* Main Story & Philosophy */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 space-y-24">
        {/* Origin Chapter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] text-[#8C7A6B] font-semibold">
              The Beginning
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2C1D14] leading-tight">
              A sanctuary for slow living in a fast-paced world.
            </h2>
            <p className="text-sm sm:text-base text-[#5C4F45] leading-relaxed">
              Founded in 2021, BEAU CAFÉ began as a humble 12-seat espresso bar tucked into a leafy colonial quarter. We wanted to build a place where you never feel rushed to yield your chair.
            </p>
            <p className="text-sm sm:text-base text-[#5C4F45] leading-relaxed">
              We selected solid natural timbers, warm linen fabrics, and large casement windows that welcome soft daylight. Over the years, our menu expanded to embrace naturally leavened pastries, seasonal bowls, and estate-direct micro-lots.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-[#E8E1D7] bg-[#EDE6DC]">
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop"
                alt="BEAU café atmosphere"
                className="w-full h-[450px] object-cover"
              />
            </div>
          </div>
        </div>

        {/* 3 Core Craft Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-white border border-[#E8E1D7] shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF3E8] border border-[#C9A86A]/30 flex items-center justify-center text-[#2C1D14]">
              <Coffee className="w-6 h-6 text-[#C9A86A]" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#2C1D14]">
              Specialty Coffee Program
            </h3>
            <p className="text-xs sm:text-sm text-[#6B5D52] leading-relaxed">
              Every bean is 100% single-origin Arabica scored 85+ by certified Q-graders. We roast in small 12kg batches weekly to preserve delicate floral and caramel notes.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-[#E8E1D7] shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF3E8] border border-[#C9A86A]/30 flex items-center justify-center text-[#2C1D14]">
              <Sparkles className="w-6 h-6 text-[#C9A86A]" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#2C1D14]">
              48h Sourdough &amp; Pastry
            </h3>
            <p className="text-xs sm:text-sm text-[#6B5D52] leading-relaxed">
              Our viennoiserie is rolled daily at 4:00 AM using French cultured butter. Our signature country loaves ferment for two full days for unmatched crust and digestibility.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-[#E8E1D7] shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF3E8] border border-[#C9A86A]/30 flex items-center justify-center text-[#2C1D14]">
              <Leaf className="w-6 h-6 text-[#C9A86A]" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#2C1D14]">
              Regenerative Sourcing
            </h3>
            <p className="text-xs sm:text-sm text-[#6B5D52] leading-relaxed">
              We partner directly with shade-grown biodynamic estates. All takeout packaging is 100% plant-starch compostable, and our spent coffee grounds enrich local urban gardens.
            </p>
          </div>
        </div>

        {/* Head Barista & Team Quote Section */}
        <div className="bg-[#1F1D1A] text-[#FAF7F2] rounded-3xl p-8 sm:p-16 relative overflow-hidden">
          <div className="max-w-3xl mx-auto text-center space-y-6 relative z-10">
            <span className="text-xs uppercase tracking-[0.3em] text-[#C9A86A] font-semibold">
              The Barista Standard
            </span>
            <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-stone-100 italic leading-snug">
              "Coffee is not merely fuel for productivity. It is a sensory pause that connects you to the soil, the rainfall, and the hands that nurtured the cherry."
            </blockquote>
            <div className="pt-2">
              <span className="font-semibold text-white text-sm block">Julian Delacroix</span>
              <span className="text-xs text-[#C9A86A]">Head of Coffee &amp; Master Roaster</span>
            </div>
          </div>
        </div>

        {/* Bottom CTA to Visit */}
        <div className="text-center space-y-6 pt-4">
          <h3 className="font-serif text-3xl font-normal text-[#2C1D14]">
            Experience BEAU in person.
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => navigate('/reservations')}
              className="px-8 py-4 bg-[#2C1D14] hover:bg-[#3E291C] text-[#FAF7F2] text-xs uppercase tracking-widest font-bold rounded-full shadow-md transition-all cursor-pointer"
            >
              Reserve a Table
            </button>
            <button
              onClick={() => navigate('/locations')}
              className="px-8 py-4 bg-white hover:bg-[#FAF7F2] text-[#2C1D14] border border-[#E8E1D7] text-xs uppercase tracking-widest font-bold rounded-full transition-all cursor-pointer"
            >
              Explore Our 3 Locations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
