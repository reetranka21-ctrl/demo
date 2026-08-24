import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, Calendar, Users, Clock, CheckCircle2, ArrowRight, Heart, Gift, Wine } from 'lucide-react';
import { motion } from 'motion/react';

interface EventsPageProps {
  navigate: (route: string) => void;
}

const EVENT_SPACES = [
  {
    id: 'glasshouse',
    name: 'The Botanical Glasshouse',
    capacity: '20–45 Guests',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop',
    description: 'Enclosed in sunlit cathedral glass with hanging ferns and travertine tables. Ideal for bridal showers, brunch birthdays, and brand pop-ups.',
  },
  {
    id: 'veranda',
    name: 'Riverside Promenade Veranda',
    capacity: '30–70 Guests',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format&fit=crop',
    description: 'An open-air timber deck overlooking the river with festoon lighting and a dedicated specialty pour-over bar.',
  },
  {
    id: 'salon',
    name: 'The Private Oak Salon',
    capacity: '10–22 Guests',
    image: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=800&auto=format&fit=crop',
    description: 'A discreet, acoustically paneled private room suited for corporate executive dinners, creative workshops, and book launches.',
  },
];

const PACKAGES = [
  {
    name: 'Morning Coffee Salon',
    price: '₹1,200',
    per: 'per guest',
    items: ['Unlimited single-origin batch brew & espressos', 'Freshly baked croissant & Danish platter', 'Seasonal fruit bowls & granola parfait', 'Dedicated barista station'],
  },
  {
    name: 'Afternoon High Tea',
    price: '₹1,800',
    per: 'per guest',
    items: ['Artisanal loose-leaf teas & specialty cold brews', 'Avocado & truffle mushroom sourdough tartines', 'Basque cheesecake & choux pastries', 'Custom printed commemorative menu cards'],
  },
  {
    name: 'Twilight Dinner Salon',
    price: '₹2,600',
    per: 'per guest',
    items: ['4-course seated dining menu', 'Specialty mocktail & affogato bar', 'Private audio & ambient lighting control', 'Personal floral centerpiece arrangements'],
  },
];

export const EventsPage: React.FC<EventsPageProps> = ({ navigate }) => {
  const { addToast } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState('Birthday Celebration');
  const [guestCount, setGuestCount] = useState('25');
  const [preferredDate, setPreferredDate] = useState('');
  const [space, setSpace] = useState('The Botanical Glasshouse');
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    addToast('Event inquiry submitted! Our events director will reach out within 24 hours.', 'success');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-24">
      {/* Header */}
      <section className="bg-[#2C1D14] text-[#FAF7F2] py-16 sm:py-24 text-center relative overflow-hidden border-b border-[#3A271D]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-[#C9A86A] font-semibold">
            Celebrations &amp; Gatherings
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-white">
            Host your moment at BEAU.
          </h1>
          <p className="text-sm sm:text-base text-stone-300 font-light max-w-xl mx-auto leading-relaxed">
            From intimate morning brunches to twilight private dinners, our bespoke spaces are tailored to your milestone.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-20">
        {/* 1. Spaces Showcase */}
        <div className="space-y-8">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-xs uppercase tracking-[0.25em] text-[#8C7A6B] font-semibold">
              Distinct Environments
            </span>
            <h2 className="font-serif text-3xl font-normal text-[#2C1D14]">
              Our Event Spaces
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {EVENT_SPACES.map((sp) => (
              <div
                key={sp.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#E8E1D7] shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="h-52 w-full bg-[#EDE6DC]">
                    <img src={sp.image} alt={sp.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs text-[#8C7A6B]">
                      <span className="font-semibold text-[#C9A86A] uppercase">{sp.capacity}</span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#2C1D14]">{sp.name}</h3>
                    <p className="text-xs text-[#5C4F45] leading-relaxed">{sp.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Curated Packages */}
        <div className="space-y-8">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-xs uppercase tracking-[0.25em] text-[#8C7A6B] font-semibold">
              Hospitality Packages
            </span>
            <h2 className="font-serif text-3xl font-normal text-[#2C1D14]">
              Curated Event Tiers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PACKAGES.map((pkg, idx) => (
              <div
                key={pkg.name}
                className={`p-8 rounded-3xl border flex flex-col justify-between space-y-6 ${
                  idx === 1
                    ? 'bg-[#1F1D1A] text-[#FAF7F2] border-[#3A271D] shadow-xl relative'
                    : 'bg-white text-[#2C1D14] border-[#E8E1D7] shadow-xs'
                }`}
              >
                {idx === 1 && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#C9A86A] text-[#1F1D1A] text-[10px] font-bold uppercase tracking-wider">
                    Most Requested
                  </span>
                )}

                <div className="space-y-4">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold">{pkg.name}</h3>
                    <div className="mt-2 flex items-baseline gap-1">
                      <span className="font-serif text-3xl font-bold text-[#C9A86A]">{pkg.price}</span>
                      <span className={`text-xs ${idx === 1 ? 'text-stone-400' : 'text-[#8C7A6B]'}`}>{pkg.per}</span>
                    </div>
                  </div>

                  <ul className="space-y-2.5 text-xs">
                    {pkg.items.map((it) => (
                      <li key={it} className="flex items-start gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-[#C9A86A] shrink-0 mt-0.5" />
                        <span className={idx === 1 ? 'text-stone-200' : 'text-[#5C4F45]'}>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Inquiry Form */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E8E1D7] shadow-sm max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C9A86A] font-bold">
              Direct Event Inquiry
            </span>
            <h2 className="font-serif text-3xl font-normal text-[#2C1D14]">
              Plan Your Gathering
            </h2>
            <p className="text-xs sm:text-sm text-[#8C7A6B]">
              Fill in your preliminary details below and our hospitality director will provide a customized proposal.
            </p>
          </div>

          {isSubmitted ? (
            <div className="p-8 text-center bg-[#FAF7F2] rounded-2xl border border-[#E8E1D7] space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#C9A86A] mx-auto" />
              <h3 className="font-serif text-xl font-semibold text-[#2C1D14]">
                Inquiry Received!
              </h3>
              <p className="text-xs text-[#5C4F45] max-w-md mx-auto">
                Thank you, {name}. We will review date availability for {space} and contact you at {phone} within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] block mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] block mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98200 12345"
                    className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] block mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@domain.com"
                    className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] block mb-1">
                    Event Type
                  </label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                  >
                    <option value="Birthday Celebration">Birthday Celebration</option>
                    <option value="Bridal / Baby Shower">Bridal / Baby Shower</option>
                    <option value="Brand Launch & Pop-up">Brand Launch &amp; Pop-up</option>
                    <option value="Corporate / Executive Dinner">Corporate / Executive Dinner</option>
                    <option value="Creative Workshop">Creative Workshop</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] block mb-1">
                    Target Date
                  </label>
                  <input
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] block mb-1">
                    Est. Guest Count
                  </label>
                  <input
                    type="number"
                    min="5"
                    max="100"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] block mb-1">
                    Preferred Space
                  </label>
                  <select
                    value={space}
                    onChange={(e) => setSpace(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                  >
                    <option value="The Botanical Glasshouse">The Botanical Glasshouse</option>
                    <option value="Riverside Promenade Veranda">Riverside Veranda</option>
                    <option value="The Private Oak Salon">The Private Oak Salon</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] block mb-1">
                  Additional Notes / Dietary Wishes
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us about the vision, music preferences, or special requests..."
                  className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl p-3 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 bg-[#2C1D14] hover:bg-[#3E291C] text-[#FAF7F2] text-xs font-bold uppercase tracking-widest rounded-2xl transition-all shadow-md cursor-pointer"
                >
                  Submit Event Inquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
