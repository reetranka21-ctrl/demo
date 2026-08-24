import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ToastContainer } from './components/layout/ToastContainer';
import { ItemDetailModal } from './components/modals/ItemDetailModal';
import { SearchModal } from './components/modals/SearchModal';
import { LightboxModal } from './components/modals/LightboxModal';

// Pages
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { AboutPage } from './pages/AboutPage';
import { GalleryPage } from './pages/GalleryPage';
import { ReservationsPage } from './pages/ReservationsPage';
import { LocationsPage } from './pages/LocationsPage';
import { EventsPage } from './pages/EventsPage';
import { ContactPage } from './pages/ContactPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { AccountPage } from './pages/AccountPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

const AppContent: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<string>(() => {
    return window.location.hash.replace('#', '') || '/';
  });

  const navigate = (route: string) => {
    window.location.hash = route;
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') || '/';
      setCurrentRoute(hash);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Determine current view component
  const renderCurrentPage = () => {
    if (currentRoute.startsWith('/orders/')) {
      const orderId = currentRoute.replace('/orders/', '');
      return <OrderConfirmationPage orderId={orderId} navigate={navigate} />;
    }

    switch (currentRoute) {
      case '/':
        return <HomePage navigate={navigate} />;
      case '/menu':
        return <MenuPage navigate={navigate} />;
      case '/about':
        return <AboutPage navigate={navigate} />;
      case '/gallery':
        return <GalleryPage navigate={navigate} />;
      case '/reservations':
        return <ReservationsPage navigate={navigate} />;
      case '/locations':
        return <LocationsPage navigate={navigate} />;
      case '/events':
        return <EventsPage navigate={navigate} />;
      case '/contact':
        return <ContactPage navigate={navigate} />;
      case '/cart':
        return <CartPage navigate={navigate} />;
      case '/checkout':
        return <CheckoutPage navigate={navigate} />;
      case '/account':
        return <AccountPage navigate={navigate} />;
      case '/admin':
        return <AdminDashboardPage navigate={navigate} />;
      default:
        return <HomePage navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#2C1D14] font-sans antialiased selection:bg-[#C9A86A] selection:text-[#1F1D1A]">
      {/* Toast Notifications */}
      <ToastContainer />

      {/* Global Modals */}
      <ItemDetailModal />
      <SearchModal navigate={navigate} />
      <LightboxModal />

      {/* Persistent Navigation */}
      <Navbar currentRoute={currentRoute} navigate={navigate} />

      {/* Dynamic Page Body */}
      <main className="flex-1">
        {renderCurrentPage()}
      </main>

      {/* Persistent Footer */}
      <Footer navigate={navigate} />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
