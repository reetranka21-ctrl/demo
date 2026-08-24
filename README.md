# BEAU CAFÉ — Artisanal Café & Hospitality Platform

> *"Coffee, food & beautiful moments"*

**BEAU CAFÉ** is a modern, responsive web application and digital hospitality platform crafted for a specialty coffee house and dining destination. It blends an editorial aesthetic with functional customer and staff workflows, including online ordering, table reservations, interactive menu filtering with item customization, guest portals, and a live staff operations dashboard.

---

## ✨ Key Features

### ☕ 1. Curated Artisanal Menu & Customization
- **12 Gastronomic Categories**: Specialty Coffee, Artisanal Tea, Breakfast, Brunch, Sourdough Sandwiches, Seasonal Salads, Handmade Pasta, Desserts, French Viennoiserie, Cold Drinks, and Signature Elixirs.
- **Interactive Item Customizer**: Configure milk substitutes (Oat, Almond, Soy), sweetness levels, extra espresso shots, hot/iced temperature toggles, and specific barista preparation notes.
- **Dynamic Search & Filtering**: Filter instantly by dietary preferences (Vegetarian, Vegan) or Chef Bestsellers, with live price and category sorting.

### 📅 2. Table Reservation Engine
- **Multi-Sanctuary Selection**: Reserve tables across flagship locations (*Colaba Flagship, Riverside Promenade, Garden Glasshouse*).
- **Intelligent Slot & Seating Selection**: Select party size (1–16 guests), preferred dining zone (*Indoor Salon, Outdoor Garden Terrace, Window Alcove, Quiet Corner*), and time slot with real-time capacity checks.
- **Booking Management**: Instant confirmation with 1-click Google Calendar export, details modification modal, and zero-fee cancellation.

### 🛍️ 3. Multi-Fulfillment Ordering & Checkout
- **Flexible Dining Options**: Support for **Dine-in** (with table assignment), **Pickup / Takeaway** (with ready-time selection), and **Home Delivery** (with address validation).
- **Interactive Tray & Promo Engine**: Real-time tax, delivery fee, and promo code discounts (`BEAU10`, `WELCOME`, `BEAU20`).
- **Live Kitchen Order Tracker**: Visual timeline tracking tickets through *Received → Preparing → Ready → Completed* states with digital receipt views.

### 🌿 4. Story, Locations & Private Gatherings
- **Sanctuaries Directory**: Opening hours, address maps, contact lines, transit directions, and amenity tags (Pet-friendly, Fiber Wi-Fi, Valet Parking, Quiet Pods).
- **Private Events & High Tea**: Event salon showcases, tiered packages (*The Botanical Soirée, Artisanal High Tea, The Cupping Experience*), and direct booking inquiries.
- **Single-Origin Bean Program**: Detailed tasting profiles, elevation notes, origin regions, and processing methods.

### 📊 5. Guest Portal & Manager Command Center
- **Guest Account**: View order receipts, re-order favorite baskets with 1 click, track upcoming bookings, and update profile preferences.
- **Manager Operations Dashboard**:
  - Live revenue and ticket metrics with occupancy rates.
  - Active kitchen queue with 1-click status transitions.
  - Table seating manager to mark parties as *Seated* or *Completed*.
  - Menu inventory stock manager to 86 / mark items as sold out or promote bestsellers in real time.

---

## 🛠️ Technology Stack

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Motion & Transitions**: [Motion](https://motion.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: React Context API with persistent browser local storage synchronization

---

## 📁 Project Directory Structure

```text
├── src/
│   ├── components/
│   │   ├── cards/
│   │   │   └── MenuCard.tsx            # Interactive menu item card with favoriting & customizer trigger
│   │   ├── layout/
│   │   │   ├── Navbar.tsx              # Sticky header with cart drawer trigger & route links
│   │   │   ├── Footer.tsx              # Brand footer with newsletter subscription & quick links
│   │   │   └── ToastContainer.tsx      # Global alert notification toast container
│   │   └── modals/
│   │       ├── ItemDetailModal.tsx     # Customizer dialog for milk, temperature, and notes
│   │       ├── ModifyReservationModal.tsx # Guest booking modification dialog
│   │       ├── SearchModal.tsx         # Global fuzzy search overlay
│   │       └── LightboxModal.tsx       # Fullscreen image viewer for gallery
│   ├── context/
│   │   └── AppContext.tsx              # Central state engine for cart, menu, reservations, orders & toasts
│   ├── data/
│   │   ├── menuData.ts                 # Full artisanal menu items with dietary tags and ingredients
│   │   ├── locationsData.ts            # Flagship café locations, amenities, and schedules
│   │   ├── galleryData.ts              # Atmospheric photo gallery items
│   │   └── reviewsData.ts              # Guest reviews and coffee bean origins
│   ├── pages/
│   │   ├── HomePage.tsx                # Hero, story, bestsellers, beans, and manifesto
│   │   ├── MenuPage.tsx                # Searchable, filterable menu with category navigation
│   │   ├── AboutPage.tsx               # Coffee philosophy, roastery details, and team
│   │   ├── GalleryPage.tsx             # Visual mosaic of spaces, pastries, and brews
│   │   ├── ReservationsPage.tsx        # Real-time multi-step table booking flow
│   │   ├── LocationsPage.tsx           # Flagship locations, directions, and hours
│   │   ├── EventsPage.tsx              # Private events, salon rentals, and inquiry forms
│   │   ├── ContactPage.tsx             # Inquiries, FAQ accordion, and direct lines
│   │   ├── CartPage.tsx                # Shopping bag summary and promo codes
│   │   ├── CheckoutPage.tsx            # Multi-mode checkout form and payment gateway simulator
│   │   ├── OrderConfirmationPage.tsx   # Live order tracking and receipt view
│   │   ├── AccountPage.tsx             # Guest order history, bookings, and favorites
│   │   └── AdminDashboardPage.tsx      # Staff management command center
│   ├── types.ts                        # Shared TypeScript interfaces, types, and enums
│   ├── App.tsx                         # Root app wrapper and hash-based page router
│   ├── main.tsx                        # Application DOM entry point
│   └── index.css                       # Global Tailwind styling and typography definitions
├── metadata.json                       # Applet configuration and metadata
├── package.json                        # Project dependencies and run scripts
└── vite.config.ts                      # Vite build configuration
