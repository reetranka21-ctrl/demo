import React, { useState } from 'react';
import { CAFE_LOCATIONS } from '../data/locationsData';
import { CafeLocation } from '../types';
import { 
  MapPin, 
  Clock, 
  Phone, 
  Mail, 
  Wifi, 
  Dog, 
  Car, 
  Sun, 
  Calendar, 
  Navigation, 
  Check, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';

interface LocationsPageProps {
  navigate: (route: string) => void;
}

export const LocationsPage: React.FC<LocationsPageProps> = ({ navigate }) => {
  const [selectedLocation, setSelectedLocation] = useState<CafeLocation>(CAFE_LOCATIONS[0]);
  const [showDirectionsFor, setShowDirectionsFor] = useState<string | null>(null);

  const getAmenityIcon = (amenity: string) => {
    if (amenity.toLowerCase().includes('wifi')) return <Wifi className="w-3.5 h-3.5" />;
    if (amenity.toLowerCase().includes('pet') || amenity.toLowerCase().includes('dog')) return <Dog className="w-3.5 h-3.5" />;
    if (amenity.toLowerCase().includes('valet') || amenity.toLowerCase().includes('parking')) return <Car className="w-3.5 h-3.5" />;
    if (amenity.toLowerCase().includes('garden') || amenity.toLowerCase().includes('patio')) return <Sun className="w-3.5 h-3.5" />;
    return <Sparkles className="w-3.5 h-3.5" />;
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-24">
      {/* Header */}
      <section className="bg-[#2C1D14] text-[#FAF7F2] py-14 sm:py-20 text-center relative overflow-hidden border-b border-[#3A271D]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-[#C9A86A] font-semibold">
            Urban Sanctuaries
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-white">
            Our Locations
          </h1>
          <p className="text-sm sm:text-base text-stone-300 font-light max-w-xl mx-auto leading-relaxed">
            Three distinct architectural spaces designed for slow mornings, business meetings, and twilight coffee conversations.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
        {/* Locations List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {CAFE_LOCATIONS.map((loc) => {
            return (
              <div
                key={loc.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#E8E1D7] shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Location Photo */}
                  <div className="relative h-56 w-full bg-[#EDE6DC]">
                    <img
                      src={loc.image}
                      alt={loc.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 bg-[#1F1D1A]/85 backdrop-blur-xs text-[#C9A86A] text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-md">
                      Flagship
                    </div>
                  </div>

                  {/* Location Info */}
                  <div className="p-6 space-y-5">
                    <div>
                      <h3 className="font-serif text-2xl font-normal text-[#2C1D14]">
                        {loc.name}
                      </h3>
                      <p className="text-xs text-[#6B5D52] mt-1.5 leading-relaxed">
                        {loc.tagline || loc.description}
                      </p>
                    </div>

                    <div className="space-y-2.5 text-xs text-[#4A3E36] border-t border-[#F2ECE4] pt-4">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-[#8C7A6B] shrink-0 mt-0.5" />
                        <span>{loc.address}</span>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <Clock className="w-4 h-4 text-[#8C7A6B] shrink-0 mt-0.5" />
                        <div>
                          <p>Mon – Fri: {loc.hours.weekdays}</p>
                          <p>Sat – Sun: {loc.hours.weekends}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <Phone className="w-4 h-4 text-[#8C7A6B] shrink-0" />
                        <span>{loc.phone}</span>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <Mail className="w-4 h-4 text-[#8C7A6B] shrink-0" />
                        <span>{loc.email}</span>
                      </div>
                    </div>

                    {/* Amenities List */}
                    <div className="space-y-2 border-t border-[#F2ECE4] pt-4">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8C7A6B] block">
                        Atmosphere &amp; Amenities
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {loc.amenities.map((amenity) => (
                          <span
                            key={amenity}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FAF7F2] border border-[#E8E1D7] text-xs text-[#4A3E36]"
                          >
                            {getAmenityIcon(amenity)}
                            <span>{amenity}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="p-6 pt-0 space-y-2">
                  <button
                    onClick={() => navigate('/reservations')}
                    className="w-full py-3 bg-[#2C1D14] hover:bg-[#3E291C] text-[#FAF7F2] rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-[#C9A86A]" />
                    <span>Book Table Here</span>
                  </button>

                  <button
                    onClick={() => setShowDirectionsFor(showDirectionsFor === loc.id ? null : loc.id)}
                    className="w-full py-2.5 bg-white hover:bg-[#FAF7F2] border border-[#E8E1D7] text-[#4A3E36] rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>{showDirectionsFor === loc.id ? 'Hide Transit Guide' : 'Directions & Parking'}</span>
                  </button>

                  {/* Transit Guide Drawer */}
                  {showDirectionsFor === loc.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8E1D7] text-[11px] text-[#5C4F45] space-y-1.5"
                    >
                      <p><strong>Metro / Transit:</strong> 4 mins walk from Central Heritage Station.</p>
                      <p><strong>Parking:</strong> Valet available at entrance from 10:00 AM onwards.</p>
                      <a
                        href={`https://maps.google.com/?q=${encodeURIComponent(loc.name + ' ' + loc.address)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#8C5E3D] font-bold hover:underline block pt-1"
                      >
                        Open in Google Maps ↗
                      </a>
                    </motion.div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Roastery Notice */}
        <div className="bg-[#EDE6DC]/60 rounded-3xl p-8 sm:p-12 border border-[#E8E1D7] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs uppercase tracking-widest text-[#8C7A6B] font-bold">
              Private Events &amp; Takeovers
            </span>
            <h3 className="font-serif text-2xl font-normal text-[#2C1D14]">
              Looking to host a private gathering or wedding salon?
            </h3>
            <p className="text-xs sm:text-sm text-[#5C4F45]">
              All three locations offer private spaces and customized catering menus.
            </p>
          </div>
          <button
            onClick={() => navigate('/events')}
            className="px-6 py-3.5 bg-[#2C1D14] hover:bg-[#3E291C] text-[#FAF7F2] rounded-full text-xs font-bold uppercase tracking-widest transition-all shrink-0 cursor-pointer"
          >
            Explore Event Spaces
          </button>
        </div>
      </div>
    </div>
  );
};
