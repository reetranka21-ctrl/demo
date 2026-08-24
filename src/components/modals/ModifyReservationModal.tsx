import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Reservation, SeatingPreference } from '../../types';
import { X, Calendar, Clock, Users, MapPin, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CAFE_LOCATIONS } from '../../data/locationsData';

interface ModifyReservationModalProps {
  reservation: Reservation | null;
  onClose: () => void;
}

const TIME_SLOTS = [
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM', '02:00 PM',
  '05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM',
  '07:00 PM', '07:30 PM', '08:00 PM', '08:30 PM', '09:00 PM',
];

const SEATING_OPTIONS: SeatingPreference[] = ['Indoor', 'Outdoor', 'Window', 'Quiet corner'];

export const ModifyReservationModal: React.FC<ModifyReservationModalProps> = ({
  reservation,
  onClose,
}) => {
  const { modifyReservation, isSlotAvailable } = useApp();

  if (!reservation) return null;

  const [date, setDate] = useState(reservation.date);
  const [time, setTime] = useState(reservation.time);
  const [guests, setGuests] = useState(reservation.guests);
  const [seating, setSeating] = useState<SeatingPreference>(reservation.seating);
  const [specialRequest, setSpecialRequest] = useState(reservation.specialRequest || '');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSlotAvailable(reservation.locationId, date, time)) {
      setError('That slot is fully booked. Please choose an adjacent time.');
      return;
    }
    modifyReservation(reservation.id, {
      date,
      time,
      guests,
      seating,
      specialRequest,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          id="modify-reservation-dialog"
          className="relative w-full max-w-lg bg-[#FAF7F2] rounded-2xl shadow-2xl border border-[#E8E1D7] overflow-hidden p-6 space-y-6"
        >
          <div className="flex items-center justify-between border-b border-[#E8E1D7] pb-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#8C7A6B] font-semibold">
                Manage Booking
              </span>
              <h3 className="font-serif text-xl font-semibold text-[#2C1D14]">
                Modify Reservation #{reservation.id}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#8C7A6B] hover:text-[#2C1D14] hover:bg-[#F2ECE4] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl">
                {error}
              </div>
            )}

            {/* Date and Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-[#4A3E36] uppercase tracking-wider block mb-1.5">
                  Date
                </label>
                <input
                  type="date"
                  required
                  value={date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setError('');
                  }}
                  className="w-full bg-white border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#4A3E36] uppercase tracking-wider block mb-1.5">
                  Time Slot
                </label>
                <select
                  value={time}
                  onChange={(e) => {
                    setTime(e.target.value);
                    setError('');
                  }}
                  className="w-full bg-white border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                >
                  {TIME_SLOTS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Guests & Seating */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-[#4A3E36] uppercase tracking-wider block mb-1.5">
                  Guests
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full bg-white border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#4A3E36] uppercase tracking-wider block mb-1.5">
                  Seating Zone
                </label>
                <select
                  value={seating}
                  onChange={(e) => setSeating(e.target.value as SeatingPreference)}
                  className="w-full bg-white border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                >
                  {SEATING_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Special Request */}
            <div>
              <label className="text-xs font-semibold text-[#4A3E36] uppercase tracking-wider block mb-1.5">
                Special Requests
              </label>
              <textarea
                rows={2}
                value={specialRequest}
                onChange={(e) => setSpecialRequest(e.target.value)}
                placeholder="High chair, floral table, dietary preferences..."
                className="w-full bg-white border border-[#E8E1D7] rounded-xl p-3 text-xs text-[#2C1D14] placeholder:text-[#8C7A6B] focus:outline-none focus:border-[#2C1D14]"
              />
            </div>

            <div className="pt-3 border-t border-[#E8E1D7] flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-[#E8E1D7] text-xs font-medium text-[#4A3E36] hover:bg-[#F2ECE4] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#2C1D14] hover:bg-[#3E291C] text-[#FAF7F2] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
