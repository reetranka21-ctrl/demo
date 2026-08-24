import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Coffee, ArrowRight, Instagram, MapPin, Clock, Phone, Mail, CheckCircle2, ShieldCheck } from 'lucide-react';

interface FooterProps {
  navigate: (route: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  const { subscribeNewsletter, newsletterSubscribed } = useApp();
  const [emailInput, setEmailInput] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (subscribeNewsletter(emailInput)) {
      setEmailInput('');
    }
  };

  const handleNav = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-[#1F1D1A] text-[#FAF7F2] border-t border-[#3A271D]/40">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-2">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C9A86A] font-semibold">
                Journal & Seasonal Notes
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                A little something from BEAU.
              </h3>
              <p className="text-stone-300 text-sm max-w-lg leading-relaxed font-light">
                Get occasional notes about new seasonal harvest coffee, secret chef pop-up menus, private salon acoustic evenings, and tasting rituals.
              </p>
            </div>

            <div className="lg:col-span-6">
              {newsletterSubscribed ? (
                <div className="flex items-center gap-3 bg-white/5 border border-[#C9A86A]/40 rounded-2xl p-4 text-[#C9A86A]">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <div>
                    <h4 className="text-sm font-medium text-white">You're on the list. Welcome to BEAU.</h4>
                    <p className="text-xs text-stone-400">Watch your inbox for our seasonal dispatch.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2.5 max-w-md lg:ml-auto">
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Your email address"
                    className="flex-1 bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder:text-stone-400 focus:outline-none focus:border-[#C9A86A] transition-colors"
                  />
                  <button
                    type="submit"
                    id="newsletter-subscribe-btn"
                    className="px-6 py-3 bg-[#C9A86A] hover:bg-[#B89658] text-[#1F1D1A] text-xs uppercase tracking-wider font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5 shrink-0 cursor-pointer shadow-sm"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#C9A86A] text-[#1F1D1A] flex items-center justify-center font-bold">
                <Coffee className="w-4.5 h-4.5" />
              </div>
              <div>
                <span className="font-serif text-xl tracking-[0.2em] font-bold text-white leading-tight block">
                  BEAU
                </span>
                <span className="text-[9px] tracking-[0.35em] text-[#C9A86A] uppercase font-semibold">
                  CAFÉ
                </span>
              </div>
            </div>

            <p className="text-stone-300 text-sm leading-relaxed max-w-sm font-light">
              "Good coffee. Beautiful moments." A thoughtfully crafted sanctuary dedicated to slow mornings, honest culinary craft, and mindful hospitality.
            </p>

            <div className="pt-2 space-y-2 text-xs text-stone-300">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#C9A86A]" />
                <span>Mon – Sun: 07:30 AM – 11:00 PM</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C9A86A]" />
                <span>Flagship: 123 Beau Street, Heritage Arts Quarter</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#C9A86A]" />
                <span>Concierge: +91 98200 48201</span>
              </div>
            </div>
          </div>

          {/* Explore */}
          <div className="space-y-3.5">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#C9A86A] font-semibold">Explore</h4>
            <ul className="space-y-2 text-sm text-stone-300">
              <li>
                <button onClick={() => handleNav('/')} className="hover:text-white transition-colors cursor-pointer">Home</button>
              </li>
              <li>
                <button onClick={() => handleNav('/menu')} className="hover:text-white transition-colors cursor-pointer">Curated Menu</button>
              </li>
              <li>
                <button onClick={() => handleNav('/about')} className="hover:text-white transition-colors cursor-pointer">Our Story & Roastery</button>
              </li>
              <li>
                <button onClick={() => handleNav('/gallery')} className="hover:text-white transition-colors cursor-pointer">Visual Gallery</button>
              </li>
              <li>
                <button onClick={() => handleNav('/locations')} className="hover:text-white transition-colors cursor-pointer">Neighbourhood Cafés</button>
              </li>
            </ul>
          </div>

          {/* Visit & Dine */}
          <div className="space-y-3.5">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#C9A86A] font-semibold">Visit & Dine</h4>
            <ul className="space-y-2 text-sm text-stone-300">
              <li>
                <button onClick={() => handleNav('/reservations')} className="hover:text-white transition-colors cursor-pointer">Table Reservations</button>
              </li>
              <li>
                <button onClick={() => handleNav('/menu')} className="hover:text-white transition-colors cursor-pointer">Order Online / Tray</button>
              </li>
              <li>
                <button onClick={() => handleNav('/events')} className="hover:text-white transition-colors cursor-pointer">Private Salon & Events</button>
              </li>
              <li>
                <button onClick={() => handleNav('/contact')} className="hover:text-white transition-colors cursor-pointer">Contact & FAQ</button>
              </li>
              <li>
                <button onClick={() => handleNav('/account')} className="hover:text-white transition-colors cursor-pointer">Customer Account</button>
              </li>
            </ul>
          </div>

          {/* Information & Ethical */}
          <div className="space-y-3.5">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#C9A86A] font-semibold">Information</h4>
            <ul className="space-y-2 text-sm text-stone-300">
              <li>
                <button onClick={() => handleNav('/about')} className="hover:text-white transition-colors cursor-pointer">Single Origin Sourcing</button>
              </li>
              <li>
                <button onClick={() => handleNav('/contact')} className="hover:text-white transition-colors cursor-pointer">Dietary & Allergen Guide</button>
              </li>
              <li>
                <button onClick={() => handleNav('/contact')} className="hover:text-white transition-colors cursor-pointer">Catering & Masterclasses</button>
              </li>
              <li>
                <button onClick={() => handleNav('/admin')} className="text-stone-400 hover:text-[#C9A86A] transition-colors flex items-center gap-1.5 cursor-pointer">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Staff Admin Portal</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>© 2026 BEAU CAFÉ. All rights reserved. Crafted with care.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => handleNav('/contact')} className="hover:text-stone-200">Privacy Policy</button>
            <button onClick={() => handleNav('/contact')} className="hover:text-stone-200">Terms of Hospitality</button>
            <button onClick={() => handleNav('/contact')} className="hover:text-stone-200">Refund Policy</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
