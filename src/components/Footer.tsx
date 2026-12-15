import React from 'react';
import { HOTEL_INFO, FACILITIES } from '../data/hotelData';
import { Phone, MapPin, Clock, MessageCircle, Mail } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: string) => void;
  onOpenBooking: () => void;
}

export default function Footer({ setCurrentPage, onOpenBooking }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B132B] text-slate-300 border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center overflow-hidden border border-[#D4AF37] shadow-lg">
                <img 
                  src="/assets/aistudio/Advent_Luxury_Hotel___Suites_Logo_6fbcb39e.png" 
                  alt="Advent Luxury Hotel & Suites Logo" 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="block font-serif font-bold text-lg tracking-tight text-white leading-tight">
                  ADVENT
                </span>
                <span className="block text-[10px] uppercase tracking-widest text-[#D4AF37] font-sans font-medium">
                  Luxury Hotel & Suites
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Experience comfort and discover luxury at Advent Luxury Hotel & Suites. Your premier hospitality destination in Abule Egba, Lagos.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href={HOTEL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={`tel:${HOTEL_INFO.phoneRaw}`}
                className="w-9 h-9 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors"
                aria-label="Phone"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-white font-serif font-bold text-lg mb-4 tracking-wide">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => { setCurrentPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#D4AF37] transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#D4AF37] transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('accommodation'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#D4AF37] transition-colors">
                  Accommodation & Suites
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('facilities'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#D4AF37] transition-colors">
                  Hotel Facilities
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('gallery'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#D4AF37] transition-colors">
                  Photo Gallery
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#D4AF37] transition-colors">
                  Contact & Location
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Confirmed Facilities */}
          <div>
            <h4 className="text-white font-serif font-bold text-lg mb-4 tracking-wide">Our Facilities</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {FACILITIES.slice(0, 6).map((fac) => (
                <li key={fac.id} className="hover:text-white transition-colors">
                  {fac.title}
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Hours */}
          <div className="space-y-4">
            <h4 className="text-white font-serif font-bold text-lg mb-4 tracking-wide">Get in Touch</h4>
            <div className="flex items-start gap-3 text-sm text-slate-300">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
              <span>{HOTEL_INFO.address}</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <a href={`tel:${HOTEL_INFO.phoneRaw}`} className="hover:text-[#D4AF37] transition-colors">
                {HOTEL_INFO.phone}
              </a>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>{HOTEL_INFO.hours}</span>
            </div>
            <div className="pt-2">
              <button
                onClick={onOpenBooking}
                className="w-full py-2.5 px-4 bg-[#D4AF37] hover:bg-[#e0bc40] text-[#0B132B] font-semibold text-xs uppercase tracking-wider rounded-lg transition-colors shadow-md"
              >
                Book Enquiry
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {currentYear} Advent Luxury Hotel & Suites. All rights reserved.</p>
          <p className="text-slate-400 tracking-wide">
            Website by <a href="tel:08120678052" className="text-slate-300 hover:text-[#D4AF37] transition-colors font-medium">Sixtus Tech | 08120678052</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
