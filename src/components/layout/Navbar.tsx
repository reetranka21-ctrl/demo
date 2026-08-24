import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShoppingBag, 
  Heart, 
  Search, 
  Menu as MenuIcon, 
  X, 
  Coffee, 
  Calendar, 
  MapPin, 
  User, 
  ShieldCheck,
  Sparkles,
  PhoneCall
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentRoute: string;
  navigate: (route: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, navigate }) => {
  const { cartTotals, favorites, setSearchOpen } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Reservations', path: '/reservations' },
    { name: 'Locations', path: '/locations' },
    { name: 'Events', path: '/events' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleNavClick = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        id="main-header"
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF7F2]/95 backdrop-blur-md shadow-xs border-b border-[#E8E1D7]/80 py-3'
            : 'bg-[#FAF7F2] border-b border-[#E8E1D7]/50 py-4.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => handleNavClick('/')}
            id="brand-logo-btn"
            className="flex items-center gap-2.5 group text-left cursor-pointer focus:outline-none"
            aria-label="BEAU CAFÉ Home"
          >
            <div className="w-9 h-9 rounded-full bg-[#2C1D14] text-[#C9A86A] flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform duration-200">
              <Coffee className="w-4.5 h-4.5" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl tracking-[0.2em] font-bold text-[#2C1D14] leading-tight">
                BEAU
              </span>
              <span className="text-[9px] tracking-[0.35em] text-[#8C7A6B] font-medium uppercase -mt-0.5">
                CAFÉ
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = currentRoute === link.path;
              return (
                <button
                  key={link.path}
                  onClick={() => handleNavClick(link.path)}
                  id={`nav-link-${link.name.toLowerCase()}`}
                  className={`px-3.5 py-1.5 rounded-full text-[13.5px] font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#2C1D14] text-[#FAF7F2] shadow-xs'
                      : 'text-[#4A3E36] hover:text-[#1F1D1A] hover:bg-[#EFE9DF]'
                  }`}
                >
                  {link.name}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons & Primary CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Search Trigger */}
            <button
              onClick={() => setSearchOpen(true)}
              id="global-search-btn"
              className="p-2 text-[#4A3E36] hover:text-[#1F1D1A] hover:bg-[#EFE9DF] rounded-full transition-colors relative cursor-pointer"
              title="Search menu & stories (Ctrl+K)"
              aria-label="Search"
            >
              <Search className="w-4.5 h-4.5" />
            </button>

            {/* Favorites Button */}
            <button
              onClick={() => handleNavClick('/favorites')}
              id="nav-favorites-btn"
              className="p-2 text-[#4A3E36] hover:text-[#1F1D1A] hover:bg-[#EFE9DF] rounded-full transition-colors relative cursor-pointer"
              title="Saved Favorites"
              aria-label="Wishlist"
            >
              <Heart className={`w-4.5 h-4.5 ${favorites.length > 0 ? 'text-[#A34E36] fill-[#A34E36]/20' : ''}`} />
              {favorites.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#A34E36] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => handleNavClick('/cart')}
              id="nav-cart-btn"
              className="p-2 text-[#4A3E36] hover:text-[#1F1D1A] hover:bg-[#EFE9DF] rounded-full transition-colors relative cursor-pointer"
              title="View Cart / Tray"
              aria-label="Cart"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              {cartTotals.itemCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 bg-[#2C1D14] text-[#C9A86A] text-[10px] font-bold rounded-full flex items-center justify-center shadow-xs"
                >
                  {cartTotals.itemCount}
                </motion.span>
              )}
            </button>

            {/* Customer Account */}
            <button
              onClick={() => handleNavClick('/account')}
              id="nav-account-btn"
              className="p-2 text-[#4A3E36] hover:text-[#1F1D1A] hover:bg-[#EFE9DF] rounded-full transition-colors relative hidden sm:inline-flex cursor-pointer"
              title="Customer Profile & History"
              aria-label="Account"
            >
              <User className="w-4.5 h-4.5" />
            </button>

            {/* Primary Desktop CTA: Reserve a Table */}
            <button
              onClick={() => handleNavClick('/reservations')}
              id="nav-reserve-cta-btn"
              className="hidden md:inline-flex items-center gap-1.5 ml-1.5 px-4 py-2 rounded-full bg-[#2C1D14] hover:bg-[#3E291C] text-[#FAF7F2] text-xs font-semibold tracking-wider uppercase transition-all duration-200 shadow-sm hover:shadow cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-[#C9A86A]" />
              <span>Reserve a Table</span>
            </button>

            {/* Mobile Hamburger Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle-btn"
              className="lg:hidden p-2 text-[#2C1D14] hover:bg-[#EFE9DF] rounded-lg transition-colors cursor-pointer"
              aria-label="Toggle Mobile Navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            id="mobile-drawer"
            className="lg:hidden fixed top-[65px] left-0 w-full bg-[#FAF7F2] border-b border-[#E8E1D7] z-30 shadow-xl overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-5 py-6 flex flex-col gap-2">
              <div className="grid grid-cols-2 gap-2 pb-4 border-b border-[#E8E1D7]">
                <button
                  onClick={() => handleNavClick('/reservations')}
                  className="flex items-center justify-center gap-2 py-3 px-4 bg-[#2C1D14] text-[#FAF7F2] rounded-xl text-xs font-semibold tracking-wider uppercase shadow-xs"
                >
                  <Calendar className="w-4 h-4 text-[#C9A86A]" />
                  <span>Reserve Table</span>
                </button>
                <button
                  onClick={() => handleNavClick('/menu')}
                  className="flex items-center justify-center gap-2 py-3 px-4 bg-[#EDE6DC] text-[#2C1D14] rounded-xl text-xs font-semibold tracking-wider uppercase"
                >
                  <Coffee className="w-4 h-4 text-[#8C7A6B]" />
                  <span>Order Online</span>
                </button>
              </div>

              <div className="flex flex-col py-2">
                {navLinks.map((link) => {
                  const isActive = currentRoute === link.path;
                  return (
                    <button
                      key={link.path}
                      onClick={() => handleNavClick(link.path)}
                      className={`flex items-center justify-between py-3 px-3 rounded-lg text-left text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#2C1D14] text-[#FAF7F2] font-semibold'
                          : 'text-[#4A3E36] hover:bg-[#EFE9DF]'
                      }`}
                    >
                      <span>{link.name}</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#C9A86A]" />}
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-[#E8E1D7] flex items-center justify-between text-xs text-[#8C7A6B]">
                <button
                  onClick={() => handleNavClick('/account')}
                  className="flex items-center gap-1.5 py-1.5 hover:text-[#2C1D14]"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>My Profile & Orders</span>
                </button>
                <button
                  onClick={() => handleNavClick('/admin')}
                  className="flex items-center gap-1.5 py-1.5 hover:text-[#2C1D14]"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C9A86A]" />
                  <span>Staff Dashboard</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
