import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MenuCard } from '../components/cards/MenuCard';
import { REVIEWS_DATA, SPECIALTY_COFFEES } from '../data/reviewsData';
import { GALLERY_ITEMS } from '../data/galleryData';
import { 
  ArrowRight, 
  ChevronDown, 
  Sparkles, 
  Calendar, 
  Coffee, 
  Star, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  Heart,
  ChevronLeft,
  ChevronRight,
  Flame,
  Award
} from 'lucide-react';
import { motion } from 'motion/react';

interface HomePageProps {
  navigate: (route: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  const { menuItems, setActiveItemModal, setActiveLightboxIndex } = useApp();
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);

  // 6 Signature Favourites
  const signatureItems = menuItems.filter((i) => i.isBestseller).slice(0, 6);

  // Coffee showcases
  const coffeeItems = menuItems.filter((i) => i.category === 'Coffee' || i.category === 'Signature Drinks' || i.category === 'Cold Drinks').slice(0, 4);

  const nextReview = () => {
    setActiveReviewIdx((prev) => (prev + 1) % REVIEWS_DATA.length);
  };

  const prevReview = () => {
    setActiveReviewIdx((prev) => (prev - 1 + REVIEWS_DATA.length) % REVIEWS_DATA.length);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-0">
      {/* 1. HERO SECTION */}
      <section
        id="hero-section"
        className="relative min-h-[90vh] lg:min-h-[94vh] flex items-center justify-center overflow-hidden bg-[#2C1D14] text-[#FAF7F2]"
      >
        {/* Background Editorial Image with refined grading overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=2000&auto=format&fit=crop"
            alt="BEAU CAFÉ Interior and Specialty Coffee Counter"
            className="w-full h-full object-cover object-center brightness-[0.62] contrast-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1F1D1A] via-[#1F1D1A]/40 to-black/30" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-8">
          {/* Subtitle / Tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#C9A86A] text-xs font-semibold uppercase tracking-[0.25em]"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Your neighbourhood café</span>
          </motion.div>

          {/* Editorial Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight text-white leading-[1.1] max-w-4xl mx-auto"
          >
            Coffee, food &amp; beautiful moments.
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-base sm:text-lg md:text-xl text-stone-200 font-light max-w-2xl mx-auto leading-relaxed"
          >
            Welcome to <strong className="font-serif font-normal text-white">BEAU CAFÉ</strong> — a thoughtfully crafted space for slow mornings, good conversations, exceptional coffee and delicious food.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4"
          >
            <button
              onClick={() => navigate('/menu')}
              id="hero-explore-menu-btn"
              className="w-full sm:w-auto px-8 py-4 bg-[#C9A86A] hover:bg-[#B89658] text-[#1F1D1A] rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
            >
              Explore Menu
            </button>
            <button
              onClick={() => navigate('/reservations')}
              id="hero-reserve-table-btn"
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#C9A86A]" />
              <span>Reserve a Table</span>
            </button>
          </motion.div>
        </div>

        {/* Subtle Scroll Down Indicator */}
        <button
          onClick={() => scrollToSection('brand-intro')}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center text-stone-300 hover:text-white transition-colors cursor-pointer group"
          aria-label="Scroll down to introduction"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] font-medium opacity-80 group-hover:opacity-100">
            Scroll
          </span>
          <ChevronDown className="w-4 h-4 animate-bounce mt-1" />
        </button>
      </section>

      {/* 2. BRAND INTRODUCTION */}
      <section id="brand-intro" className="py-20 sm:py-28 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Editorial Lifestyle Image */}
            <div className="lg:col-span-6 order-2 lg:order-1 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#E8E1D7] bg-[#EDE6DC]">
                <img
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop"
                  alt="BEAU CAFÉ slow morning table setting"
                  className="w-full h-[460px] sm:h-[540px] object-cover"
                />
              </div>
              {/* Floating aesthetic stamp */}
              <div className="absolute -bottom-6 -right-6 sm:bottom-6 sm:-right-6 bg-[#1F1D1A] text-[#FAF7F2] p-6 rounded-2xl shadow-xl border border-[#3A271D]/40 max-w-xs hidden sm:block">
                <p className="font-serif italic text-base text-[#C9A86A] leading-snug">
                  "Every detail is designed to make you want to stay a little longer."
                </p>
                <span className="text-[10px] uppercase tracking-widest text-stone-400 mt-2 block font-medium">
                  Direct Estate Sourcing
                </span>
              </div>
            </div>

            {/* Story Copy */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#8C7A6B] font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
                <span>The BEAU Philosophy</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#2C1D14] leading-[1.15]">
                A little place with a lot of heart.
              </h2>

              <p className="text-base sm:text-lg text-[#5C4F45] font-light leading-relaxed">
                BEAU CAFÉ is built around the simple idea that everyday moments deserve to be beautiful. From carefully brewed coffee to freshly prepared plates, every detail is designed to make you want to stay a little longer.
              </p>

              <p className="text-sm sm:text-base text-[#6B5D52] leading-relaxed">
                Whether you arrive for the quiet dawn aroma of a single-origin pour-over, an unhurried avocado tartine brunch with close friends, or a velvety Basque cheesecake in the afternoon sun, you are always at home here.
              </p>

              <div className="pt-2">
                <button
                  onClick={() => navigate('/about')}
                  id="discover-story-btn"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#2C1D14] hover:text-[#8C5E3D] group transition-colors cursor-pointer"
                >
                  <span className="border-b-2 border-[#2C1D14] group-hover:border-[#8C5E3D] pb-0.5">
                    Discover Our Story
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE FAVOURITES */}
      <section id="signature-favourites" className="py-20 sm:py-24 bg-[#F5F0E8] border-y border-[#E8E1D7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.25em] text-[#8C7A6B] font-semibold block">
                Artisanal Highlights
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#2C1D14]">
                Our favourites
              </h2>
            </div>
            <button
              onClick={() => navigate('/menu')}
              id="view-full-menu-top-btn"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2C1D14] hover:text-[#8C5E3D] transition-colors cursor-pointer"
            >
              <span>View Full Menu</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 6 Signature Items Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {signatureItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>

          {/* Bottom Full Menu CTA Banner */}
          <div className="pt-4 text-center">
            <button
              onClick={() => navigate('/menu')}
              id="view-full-menu-bottom-btn"
              className="px-8 py-4 rounded-full bg-[#2C1D14] hover:bg-[#3E291C] text-[#FAF7F2] text-xs font-bold uppercase tracking-widest transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
            >
              Explore All 35+ Menu Items
            </button>
          </div>
        </div>
      </section>

      {/* 4. OUR COFFEE SECTION ("Coffee, thoughtfully brewed") */}
      <section id="our-coffee-section" className="py-20 sm:py-28 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C9A86A] font-semibold">
              Specialty Bean &amp; Brew Program
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#2C1D14]">
              Coffee, thoughtfully brewed.
            </h2>
            <p className="text-sm sm:text-base text-[#5C4F45] font-light leading-relaxed">
              We roast micro-lots sourced directly from ethical, regenerative high-altitude coffee estates across India, Ethiopia, and Colombia.
            </p>
          </div>

          {/* Coffee Origin Showcase Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SPECIALTY_COFFEES.map((bean) => (
              <div
                key={bean.id}
                className="bg-white rounded-2xl p-6 border border-[#E8E1D7] shadow-xs hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#8C7A6B]">
                    <span className="font-semibold uppercase tracking-wider text-[#C9A86A]">{bean.roastLevel} Roast</span>
                    <span>{bean.elevation}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#2C1D14] leading-snug">
                    {bean.name}
                  </h3>
                  <p className="text-xs text-[#5C4F45] leading-relaxed">
                    {bean.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#F2ECE4] space-y-2">
                  <div className="text-[11px] text-[#8C7A6B]">
                    <strong className="text-[#4A3E36]">Tasting Notes:</strong>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {bean.notes.map((note) => (
                      <span
                        key={note}
                        className="px-2 py-0.5 rounded-md bg-[#F5F0E8] text-[#4A3E36] text-[11px] font-medium"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Coffee Drinks Fast Bar */}
          <div className="bg-[#EDE6DC]/60 rounded-3xl p-6 sm:p-10 border border-[#E8E1D7] flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-2 text-center lg:text-left">
              <h3 className="font-serif text-2xl font-semibold text-[#2C1D14]">
                Want to taste our Kyoto Cold Brew or Flat White?
              </h3>
              <p className="text-sm text-[#5C4F45]">
                Order drinks directly for dine-in or quick barista bar pickup.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/menu')}
                className="px-6 py-3.5 bg-[#2C1D14] hover:bg-[#3E291C] text-white text-xs uppercase tracking-wider font-semibold rounded-full shadow-xs cursor-pointer"
              >
                View Coffee Menu
              </button>
              <button
                onClick={() => navigate('/about')}
                className="px-6 py-3.5 bg-white hover:bg-stone-50 text-[#2C1D14] border border-[#E8E1D7] text-xs uppercase tracking-wider font-semibold rounded-full cursor-pointer"
              >
                Learn Roasting
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DARK SECTION: "Good coffee deserves good company." */}
      <section id="dark-manifesto-section" className="py-24 sm:py-32 bg-[#1F1D1A] text-[#FAF7F2] relative overflow-hidden">
        {/* Subtle background ambient texture */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C9A86A_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs uppercase tracking-[0.3em] text-[#C9A86A] font-semibold">
                Atmosphere &amp; Gathering
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-white leading-tight">
                Good coffee deserves good company.
              </h2>
              <p className="text-base sm:text-lg text-stone-300 font-light leading-relaxed max-w-xl">
                We designed BEAU with warm natural acoustics, solid oak tables, tactile linen cushions, and soft daylight. It is a haven from the city's frantic pace — where time slows down just enough for ideas to take shape and laughter to flow.
              </p>
              <div className="grid grid-cols-3 gap-6 pt-4 border-t border-white/10 text-stone-300">
                <div>
                  <span className="font-serif text-3xl text-[#C9A86A] block">100%</span>
                  <span className="text-xs text-stone-400">Direct Estate Arabica</span>
                </div>
                <div>
                  <span className="font-serif text-3xl text-[#C9A86A] block">48h</span>
                  <span className="text-xs text-stone-400">Fermented Sourdough</span>
                </div>
                <div>
                  <span className="font-serif text-3xl text-[#C9A86A] block">3</span>
                  <span className="text-xs text-stone-400">Urban Sanctuaries</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-black/40">
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop"
                  alt="Evening at BEAU CAFÉ"
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS & TESTIMONIALS */}
      <section id="reviews-section" className="py-20 sm:py-28 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.25em] text-[#8C7A6B] font-semibold">
                Customer Impressions
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#2C1D14]">
                Loved by coffee seekers
              </h2>
            </div>
            {/* Navigation controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevReview}
                className="w-10 h-10 rounded-full border border-[#E8E1D7] bg-white hover:bg-[#F2ECE4] flex items-center justify-center text-[#2C1D14] transition-colors cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextReview}
                className="w-10 h-10 rounded-full border border-[#E8E1D7] bg-white hover:bg-[#F2ECE4] flex items-center justify-center text-[#2C1D14] transition-colors cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Featured Review Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {REVIEWS_DATA.map((review, idx) => (
              <div
                key={review.id}
                className={`p-6 rounded-2xl bg-white border transition-all duration-300 flex flex-col justify-between space-y-4 ${
                  idx === activeReviewIdx
                    ? 'border-[#C9A86A] shadow-md ring-2 ring-[#C9A86A]/20'
                    : 'border-[#E8E1D7] shadow-xs'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-[#4A3E36] italic leading-relaxed">
                    "{review.comment}"
                  </p>
                </div>

                <div className="pt-3 border-t border-[#F2ECE4] flex items-center gap-3">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-10 h-10 rounded-full object-cover border border-[#E8E1D7]"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-[#2C1D14]">{review.name}</h4>
                    <p className="text-[11px] text-[#8C7A6B]">{review.favoriteItem}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PRIVATE EVENTS TEASER ("Make it a BEAU moment") */}
      <section id="private-events-teaser" className="py-20 bg-[#EDE6DC]/60 border-t border-[#E8E1D7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs uppercase tracking-[0.25em] text-[#8C7A6B] font-semibold">
                Celebrations &amp; Salons
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#2C1D14]">
                Make it a BEAU moment.
              </h2>
              <p className="text-sm sm:text-base text-[#5C4F45] leading-relaxed max-w-xl">
                From birthday brunches and book club gatherings to brand launches, workshops, and private dinner salons — our botanical Glasshouse and Riverside Veranda offer intimate, elegant spaces tailored to your vision.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  onClick={() => navigate('/events')}
                  id="plan-event-btn"
                  className="px-6 py-3.5 bg-[#2C1D14] hover:bg-[#3E291C] text-[#FAF7F2] text-xs uppercase tracking-widest font-bold rounded-full shadow-md transition-all cursor-pointer"
                >
                  Plan Your Event
                </button>
                <button
                  onClick={() => navigate('/reservations')}
                  className="px-6 py-3.5 bg-white hover:bg-[#FAF7F2] text-[#2C1D14] border border-[#E8E1D7] text-xs uppercase tracking-widest font-bold rounded-full transition-all cursor-pointer"
                >
                  Book Table for Dinner
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <img
                src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=600&auto=format&fit=crop"
                alt="Intimate celebration"
                className="w-full h-44 sm:h-52 object-cover rounded-2xl border border-[#E8E1D7]"
              />
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=600&auto=format&fit=crop"
                alt="Friends dining"
                className="w-full h-44 sm:h-52 object-cover rounded-2xl border border-[#E8E1D7] mt-4"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. INSTAGRAM LIFESTYLE SECTION ("Follow along @beaucafe") */}
      <section id="instagram-section" className="py-20 sm:py-24 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C9A86A] font-semibold">
              Visual Chronicles
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2C1D14]">
              Follow along @beaucafe
            </h2>
            <p className="text-xs sm:text-sm text-[#8C7A6B]">
              Share your slow mornings with hashtag #BeauMoments
            </p>
          </div>

          {/* 6 Lifestyle Images Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {GALLERY_ITEMS.slice(0, 6).map((item, idx) => (
              <div
                key={item.id}
                onClick={() => setActiveLightboxIndex(idx)}
                className="group relative aspect-square rounded-2xl overflow-hidden bg-[#EDE6DC] cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#2C1D14]/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white p-3 text-center">
                  <span className="text-xs font-serif font-medium">{item.title}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-2">
            <button
              onClick={() => navigate('/gallery')}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#2C1D14] hover:text-[#8C5E3D] transition-colors cursor-pointer"
            >
              <span>Explore Complete Gallery</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
