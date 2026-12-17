import React from 'react';
import { FACILITIES, HOTEL_INFO } from '../data/hotelData';
import { Bed, Home, Utensils, Coffee, Users, Waves, Wifi, Music, Calendar, ExternalLink } from 'lucide-react';

interface FacilitiesPageProps {
  onOpenBooking: (accommodation?: string) => void;
}

export default function FacilitiesPage({ onOpenBooking }: FacilitiesPageProps) {
  
  const getFacilityIcon = (iconName: string) => {
    switch (iconName) {
      case 'Bed': return <Bed className="w-6 h-6 text-[#D4AF37]" />;
      case 'Home': return <Home className="w-6 h-6 text-[#D4AF37]" />;
      case 'Utensils': return <Utensils className="w-6 h-6 text-[#D4AF37]" />;
      case 'Coffee': return <Coffee className="w-6 h-6 text-[#D4AF37]" />;
      case 'Users': return <Users className="w-6 h-6 text-[#D4AF37]" />;
      case 'Waves': return <Waves className="w-6 h-6 text-[#D4AF37]" />;
      case 'Wifi': return <Wifi className="w-6 h-6 text-[#D4AF37]" />;
      case 'Music': return <Music className="w-6 h-6 text-[#D4AF37]" />;
      default: return <Bed className="w-6 h-6 text-[#D4AF37]" />;
    }
  };

  return (
    <div className="bg-white text-slate-900">
      
      {/* Header Banner */}
      <section className="bg-[#0B132B] text-white py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src="/assets/aistudio/IMG_20261215_201404_705_f933537c.jpg"
            alt="Facilities"
            className="w-full h-full object-cover"
            style={{ objectPosition: 'center 18%' }}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B132B]/90 via-[#0B132B]/85 to-[#0B132B]"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">World-Class Amenities</span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold">Our Confirmed Facilities</h1>
          <p className="text-slate-300 max-w-xl mx-auto text-sm sm:text-base">
            Discover all eight confirmed hospitality and leisure facilities at Advent Luxury Hotel & Suites.
          </p>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {FACILITIES.map((fac) => (
              <div
                key={fac.id}
                className="bg-white rounded-2xl overflow-hidden border border-[#EADBCA] shadow-md hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={fac.image}
                    alt={fac.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-[#0B132B]/95 backdrop-blur-md p-3 rounded-xl text-white shadow-lg">
                    {getFacilityIcon(fac.icon)}
                  </div>
                  
                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    {'isReal' in fac && fac.isReal && (
                      <span className="bg-[#0B132B]/85 text-[#D4AF37] border border-[#D4AF37]/50 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-md">
                        Actual Photo
                      </span>
                    )}
                    <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-slate-800">
                      {fac.category}
                    </span>
                  </div>
                </div>

                <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <h3 className="text-2xl font-serif font-bold text-[#0B132B]">{fac.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{fac.description}</p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-500">Available 24/7 Daily</span>
                    <button
                      onClick={() => {
                        if (fac.id === 'hotel-rooms') onOpenBooking('Hotel Room');
                        else if (fac.id === 'luxury-apartments') onOpenBooking('Luxury Apartment');
                        else if (fac.id === 'restaurant-bar') onOpenBooking('Restaurant & Bar Enquiry');
                        else if (fac.id === 'conference-hall') onOpenBooking('Conference Hall Enquiry');
                        else window.open(HOTEL_INFO.whatsappUrl, '_blank');
                      }}
                      className="px-6 py-2.5 bg-[#0B132B] hover:bg-[#152248] text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors shadow-md flex items-center gap-2"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Enquire</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#0B132B] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl font-serif font-bold">Have Questions About Our Facilities?</h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Get in touch with our front desk team via WhatsApp or telephone for immediate assistance.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onOpenBooking()}
              className="px-8 py-3.5 bg-[#D4AF37] hover:bg-[#e0bc40] text-[#0B132B] font-semibold text-xs uppercase tracking-wider rounded-xl transition-colors shadow-lg"
            >
              Make an Enquiry
            </button>
            <a
              href={HOTEL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs uppercase tracking-wider rounded-xl transition-colors shadow-lg flex items-center gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
