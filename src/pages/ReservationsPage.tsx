import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SeatingPreference, Reservation } from '../types';
import { CAFE_LOCATIONS } from '../data/locationsData';
import { ModifyReservationModal } from '../components/modals/ModifyReservationModal';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Users, 
  Sparkles, 
  CheckCircle2, 
  MapPin, 
  UtensilsCrossed, 
  ChevronRight, 
  CalendarPlus, 
  Edit3, 
  XCircle,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ReservationsPageProps {
  navigate: (route: string) => void;
}

const TIME_SLOTS = [
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM', '02:00 PM',
  '05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM',
  '07:00 PM', '07:30 PM', '08:00 PM', '08:30 PM', '09:00 PM',
];

const SEATING_OPTIONS: { id: SeatingPreference; title: string; desc: string }[] = [
  { id: 'Indoor', title: 'Indoor Salon', desc: 'Air-conditioned main lounge & acoustic oak tables' },
  { id: 'Outdoor', title: 'Outdoor Terrace', desc: 'Open-air veranda surrounded by lush potted greenery' },
  { id: 'Window', title: 'Window Alcove', desc: 'Sunlit street & promenade view, perfect for slow mornings' },
  { id: 'Quiet corner', title: 'Quiet Corner', desc: 'Intimate, low-traffic booth for conversation & reading' },
];

export const ReservationsPage: React.FC<ReservationsPageProps> = ({ navigate }) => {
  const { customer, createReservation, isSlotAvailable, cancelReservation } = useApp();

  // Booking form state
  const tomorrow = new Date(Date.now() + 24 * 3600 * 1000).toISOString().split('T')[0];
  const [selectedLocationId, setSelectedLocationId] = useState(CAFE_LOCATIONS[0].id);
  const [date, setDate] = useState(tomorrow);
  const [time, setTime] = useState('12:30 PM');
  const [guests, setGuests] = useState(2);
  const [seating, setSeating] = useState<SeatingPreference>('Window');
  const [name, setName] = useState(customer.name || '');
  const [phone, setPhone] = useState(customer.phone || '');
  const [email, setEmail] = useState(customer.email || '');
  const [occasion, setOccasion] = useState('Casual Brunch');
  const [specialRequest, setSpecialRequest] = useState('');

  const [confirmedReservation, setConfirmedReservation] = useState<Reservation | null>(null);
  const [editingReservation, setEditingReservation] = useState<Reservation | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const selectedLocation = CAFE_LOCATIONS.find((l) => l.id === selectedLocationId) || CAFE_LOCATIONS[0];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Availability validation
    if (!isSlotAvailable(selectedLocationId, date, time)) {
      setErrorMessage('We apologize: this time slot has reached maximum capacity. Please select another slot.');
      return;
    }

    const newRes = createReservation({
      customerName: name,
      phone,
      email,
      date,
      time,
      guests,
      seating,
      locationId: selectedLocation.id,
      locationName: selectedLocation.name,
      occasion,
      specialRequest: specialRequest.trim() || undefined,
    });

    setConfirmedReservation(newRes);
  };

  const handleAddToCalendar = () => {
    if (!confirmedReservation) return;
    const title = encodeURIComponent(`Table Reservation at ${confirmedReservation.locationName}`);
    const details = encodeURIComponent(
      `BEAU CAFÉ Reservation #${confirmedReservation.id} for ${confirmedReservation.guests} guests. Seating: ${confirmedReservation.seating}.`
    );
    const location = encodeURIComponent(selectedLocation.address);
    const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}`;
    window.open(gcalUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-24">
      {/* Editorial Header */}
      <section className="bg-[#2C1D14] text-[#FAF7F2] py-14 sm:py-20 relative overflow-hidden border-b border-[#3A271D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-[#C9A86A] font-semibold">
            Table Hospitality
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-white">
            Reserve your table.
          </h1>
          <p className="text-sm sm:text-base text-stone-300 font-light max-w-xl mx-auto leading-relaxed">
            Join us for slow brunches, peaceful reading corners, or evening gatherings. We hold tables for 15 minutes past your booking time.
          </p>
        </div>
      </section>

      {/* Main Reservation Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <AnimatePresence mode="wait">
          {confirmedReservation ? (
            /* CONFIRMATION SCREEN */
            <motion.div
              key="confirmed-screen"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E8E1D7] shadow-md space-y-8 max-w-2xl mx-auto text-center"
            >
              <div className="w-16 h-16 rounded-full bg-[#FAF3E8] border border-[#C9A86A]/40 text-[#2C1D14] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 text-[#C9A86A]" />
              </div>

              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.25em] text-[#C9A86A] font-bold">
                  Reservation Confirmed • #{confirmedReservation.id}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2C1D14]">
                  Table Reserved!
                </h2>
                <p className="text-sm text-[#5C4F45]">
                  We look forward to welcoming you, <strong className="text-[#2C1D14]">{confirmedReservation.customerName}</strong>.
                </p>
              </div>

              {/* Booking Summary Box */}
              <div className="bg-[#FAF7F2] rounded-2xl p-6 border border-[#E8E1D7] text-left space-y-3 text-xs text-[#5C4F45]">
                <div className="flex items-center justify-between pb-2 border-b border-[#E8E1D7]">
                  <span className="text-[#8C7A6B]">Location</span>
                  <span className="font-bold text-[#2C1D14]">{confirmedReservation.locationName}</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-[#E8E1D7]">
                  <span className="text-[#8C7A6B]">Date &amp; Time</span>
                  <span className="font-bold text-[#2C1D14]">
                    {confirmedReservation.date} at {confirmedReservation.time}
                  </span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-[#E8E1D7]">
                  <span className="text-[#8C7A6B]">Party Size</span>
                  <span className="font-bold text-[#2C1D14]">{confirmedReservation.guests} Guests</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-[#E8E1D7]">
                  <span className="text-[#8C7A6B]">Seating Area</span>
                  <span className="font-bold text-[#2C1D14]">{confirmedReservation.seating}</span>
                </div>
                {confirmedReservation.specialRequest && (
                  <div className="flex items-start justify-between pt-1">
                    <span className="text-[#8C7A6B]">Special Request</span>
                    <span className="font-medium text-[#2C1D14] text-right max-w-xs">
                      {confirmedReservation.specialRequest}
                    </span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleAddToCalendar}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#2C1D14] hover:bg-[#3E291C] text-[#FAF7F2] text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <CalendarPlus className="w-4 h-4 text-[#C9A86A]" />
                  <span>Add to Calendar</span>
                </button>
                <button
                  onClick={() => setEditingReservation(confirmedReservation)}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white hover:bg-[#FAF7F2] border border-[#E8E1D7] text-[#2C1D14] text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>Modify Booking</span>
                </button>
                <button
                  onClick={() => {
                    cancelReservation(confirmedReservation.id);
                    setConfirmedReservation(null);
                  }}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl text-red-700 hover:bg-red-50 text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Cancel
                </button>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => navigate('/menu')}
                  className="text-xs font-semibold text-[#8C5E3D] hover:underline"
                >
                  Explore menu while you wait for your visit →
                </button>
              </div>
            </motion.div>
          ) : (
            /* BOOKING FORM */
            <motion.div
              key="booking-form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E1D7] shadow-sm space-y-8"
            >
              <form onSubmit={handleBookingSubmit} className="space-y-8">
                {errorMessage && (
                  <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-xs rounded-2xl flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* 1. Location Selection */}
                <div className="space-y-3">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] block">
                    1. Select Café Location
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {CAFE_LOCATIONS.map((loc) => {
                      const isSel = selectedLocationId === loc.id;
                      return (
                        <button
                          key={loc.id}
                          type="button"
                          onClick={() => setSelectedLocationId(loc.id)}
                          className={`p-4 rounded-2xl text-left border flex flex-col justify-between transition-all cursor-pointer ${
                            isSel
                              ? 'border-[#2C1D14] bg-[#2C1D14] text-[#FAF7F2] shadow-sm'
                              : 'border-[#E8E1D7] bg-[#FAF7F2] text-[#4A3E36] hover:bg-[#F2ECE4]'
                          }`}
                        >
                          <div>
                            <span className="text-[10px] uppercase font-bold text-[#C9A86A] block">
                              Flagship
                            </span>
                            <h4 className="text-sm font-semibold mt-0.5">{loc.name}</h4>
                            <p className={`text-xs mt-1 leading-snug ${isSel ? 'text-stone-300' : 'text-[#8C7A6B]'}`}>
                              {loc.address}
                            </p>
                          </div>
                          <div className={`mt-3 text-[11px] font-medium ${isSel ? 'text-[#C9A86A]' : 'text-[#8C7A6B]'}`}>
                            {loc.hours.weekdays}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Date, Time & Party Size */}
                <div className="space-y-3 pt-6 border-t border-[#F2ECE4]">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] block">
                    2. Date, Time &amp; Guest Count
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Date Picker */}
                    <div>
                      <label className="text-xs font-medium text-[#4A3E36] block mb-1">
                        Date *
                      </label>
                      <input
                        type="date"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-3 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                      />
                    </div>

                    {/* Guests */}
                    <div>
                      <label className="text-xs font-medium text-[#4A3E36] block mb-1">
                        Party Size *
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-3 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 16].map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Occasion */}
                    <div>
                      <label className="text-xs font-medium text-[#4A3E36] block mb-1">
                        Occasion
                      </label>
                      <select
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-3 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                      >
                        <option value="Casual Brunch">Casual Coffee &amp; Brunch</option>
                        <option value="Birthday">Birthday Celebration</option>
                        <option value="Anniversary">Anniversary Gathering</option>
                        <option value="Business Meeting">Quiet Business Meeting</option>
                        <option value="Book Club">Book Club / Creative Salon</option>
                      </select>
                    </div>
                  </div>

                  {/* Time Slots Grid */}
                  <div className="pt-3">
                    <label className="text-xs font-medium text-[#4A3E36] block mb-2">
                      Select Time Slot *
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {TIME_SLOTS.map((slot) => {
                        const isAvailable = isSlotAvailable(selectedLocationId, date, slot);
                        const isSel = time === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            disabled={!isAvailable}
                            onClick={() => setTime(slot)}
                            className={`py-2 px-2 rounded-xl text-xs font-medium border text-center transition-all cursor-pointer ${
                              !isAvailable
                                ? 'bg-stone-100 border-stone-200 text-stone-400 cursor-not-allowed line-through'
                                : isSel
                                ? 'bg-[#2C1D14] border-[#2C1D14] text-[#FAF7F2] font-semibold shadow-xs'
                                : 'bg-[#FAF7F2] border-[#E8E1D7] text-[#4A3E36] hover:bg-[#F2ECE4]'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* 3. Seating Preference */}
                <div className="space-y-3 pt-6 border-t border-[#F2ECE4]">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] block">
                    3. Seating Preference
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {SEATING_OPTIONS.map((opt) => {
                      const isSel = seating === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSeating(opt.id)}
                          className={`p-3.5 rounded-2xl text-left border transition-all cursor-pointer ${
                            isSel
                              ? 'border-[#2C1D14] bg-[#FAF3E8] text-[#2C1D14] ring-1 ring-[#2C1D14]'
                              : 'border-[#E8E1D7] bg-[#FAF7F2] text-[#4A3E36] hover:bg-[#F2ECE4]'
                          }`}
                        >
                          <h4 className="text-xs font-bold">{opt.title}</h4>
                          <p className="text-[11px] text-[#8C7A6B] mt-0.5">{opt.desc}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Guest Contact Details */}
                <div className="space-y-3 pt-6 border-t border-[#F2ECE4]">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] block">
                    4. Guest Information
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full Name *"
                        className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                      />
                    </div>
                    <div>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone Number *"
                        className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email Address *"
                        className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                      />
                    </div>
                  </div>

                  <input
                    type="text"
                    value={specialRequest}
                    onChange={(e) => setSpecialRequest(e.target.value)}
                    placeholder="Special requests or dietary notes (e.g. high chair, quiet corner, flower bouquet)"
                    className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                  />
                </div>

                {/* Submit CTA */}
                <div className="pt-4 border-t border-[#E8E1D7]">
                  <button
                    type="submit"
                    id="submit-reservation-btn"
                    className="w-full py-4 px-6 bg-[#2C1D14] hover:bg-[#3E291C] text-[#FAF7F2] rounded-2xl text-xs font-bold uppercase tracking-widest transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <CalendarIcon className="w-4 h-4 text-[#C9A86A]" />
                    <span>Confirm Table Reservation</span>
                  </button>
                  <p className="text-center text-[11px] text-[#8C7A6B] mt-2">
                    Zero cancellation charges. Please let us know if your plans change.
                  </p>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Modify Modal if triggered */}
      {editingReservation && (
        <ModifyReservationModal
          reservation={editingReservation}
          onClose={() => setEditingReservation(null)}
        />
      )}
    </div>
  );
};
