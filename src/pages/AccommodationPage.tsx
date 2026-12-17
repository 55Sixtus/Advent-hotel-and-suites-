import React from 'react';
import { HOTEL_INFO } from '../data/hotelData';
import { Bed, Home, CheckCircle2, Calendar, Phone, ExternalLink } from 'lucide-react';

interface AccommodationPageProps {
  onOpenBooking: (accommodation?: string) => void;
}

export default function AccommodationPage({ onOpenBooking }: AccommodationPageProps) {
  return (
    <div className="bg-white text-slate-900">
      
      {/* Header Banner */}
      <section className="bg-[#0B132B] text-white py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src="/assets/aistudio/IMG_20261215_201404_705_f933537c.jpg"
            alt="Accommodation"
            className="w-full h-full object-cover"
            style={{ objectPosition: 'center 18%' }}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B132B]/90 via-[#0B132B]/85 to-[#0B132B]"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">Rooms & Suites</span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold">Luxury Accommodation</h1>
          <p className="text-slate-300 max-w-xl mx-auto text-sm sm:text-base">
            Immaculate rooms and executive apartments designed for supreme relaxation in Lagos.
          </p>
        </div>
      </section>

      {/* Accommodations List */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          
          {/* Option 1: Luxury Hotel Rooms */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-[#FAF7F2] rounded-3xl p-8 sm:p-12 border border-[#EADBCA] shadow-sm">
            <div className="relative rounded-2xl overflow-hidden shadow-xl h-80 group">
              <img
                src="/assets/aistudio/IMG-20261215-WA0038_503c5fb4.jpg"
                alt="Actual Luxury Hotel Room"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#0B132B]/85 text-[#D4AF37] border border-[#D4AF37]/50 text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-md">
                  Actual Guest Room
                </span>
              </div>
              <div className="absolute top-4 right-4 bg-[#0B132B] text-white px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide">
                Hotel Room
              </div>
            </div>

            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Individual & Business Stays</span>
              <h2 className="text-3xl font-serif font-bold text-[#0B132B]">Luxury Hotel Rooms</h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Our luxury hotel rooms offer a harmonious blend of elegance and modern convenience. Each room is meticulously styled with plush bedding, climate control, high-definition entertainment, and a pristine private bathroom.
              </p>

              <div className="space-y-2.5 pt-2">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <span className="text-sm text-slate-700">Plush king or queen-sized bedding</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <span className="text-sm text-slate-700">Air conditioning & modern climate control</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <span className="text-sm text-slate-700">High-speed wireless internet access</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <span className="text-sm text-slate-700">24-hour room service & front desk support</span>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <button
                  onClick={() => onOpenBooking('Hotel Room')}
                  className="px-8 py-3.5 bg-[#0B132B] hover:bg-[#152248] text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors shadow-md flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4 text-[#D4AF37]" />
                  <span>Enquire Hotel Room</span>
                </button>
              </div>
            </div>
          </div>

          {/* Option 2: Luxury Apartments */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-[#FAF7F2] rounded-3xl p-8 sm:p-12 border border-[#EADBCA] shadow-sm">
            <div className="space-y-6 order-2 lg:order-1">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Extended Stays & Families</span>
              <h2 className="text-3xl font-serif font-bold text-[#0B132B]">Luxury Apartments</h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                For guests seeking extra space and privacy, our luxury apartments provide an elevated residential experience. Featuring separate living quarters, refined furnishings, kitchen facilities, and premium amenities.
              </p>

              <div className="space-y-2.5 pt-2">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <span className="text-sm text-slate-700">Spacious multi-room suites & living area</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <span className="text-sm text-slate-700">Kitchenette facilities & refined decor</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <span className="text-sm text-slate-700">Ideal for families and extended executive stays</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <span className="text-sm text-slate-700">Dedicated guest support and security</span>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <button
                  onClick={() => onOpenBooking('Luxury Apartment')}
                  className="px-8 py-3.5 bg-[#D4AF37] hover:bg-[#e0bc40] text-[#0B132B] text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors shadow-md flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Enquire Luxury Apartment</span>
                </button>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-xl h-80 order-1 lg:order-2">
              <img
                src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80"
                alt="Luxury Apartment"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 bg-[#D4AF37] text-[#0B132B] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide">
                Executive Suite
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Notice on Rates */}
      <section className="py-16 bg-[#0B132B] text-white text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-4">
          <h3 className="text-2xl font-serif font-bold text-[#D4AF37]">Management Confirmation & Rates</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Specific room availability, rates, and customized stay packages are confirmed directly by hotel management upon enquiry. Contact us via phone or WhatsApp to discuss your exact preferences.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <a
              href={HOTEL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-2 shadow-md"
            >
              <ExternalLink className="w-4 h-4" />
              <span>WhatsApp Chat</span>
            </a>
            <a
              href={`tel:${HOTEL_INFO.phoneRaw}`}
              className="px-6 py-3 bg-white hover:bg-slate-100 text-[#0B132B] text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-2 shadow-md"
            >
              <Phone className="w-4 h-4 text-[#D4AF37]" />
              <span>Call {HOTEL_INFO.phone}</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
