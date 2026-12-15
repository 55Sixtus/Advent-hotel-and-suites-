import React, { useState } from 'react';
import { HOTEL_INFO } from '../data/hotelData';
import { Menu, X, Phone, Calendar } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  onOpenBooking: () => void;
}

export default function Navbar({ currentPage, setCurrentPage, onOpenBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Accommodation', id: 'accommodation' },
    { name: 'Facilities', id: 'facilities' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Contact', id: 'contact' }
  ];

  const handleNavClick = (id: string) => {
    setCurrentPage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B132B]/95 backdrop-blur-md border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        
        {/* Zone 1: Brand Wordmark / Logo */}
        <button 
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-left focus:outline-none group shrink-0"
        >
          <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center overflow-hidden border border-[#D4AF37] shadow-lg">
            <img 
              src="/assets/aistudio/Advent_Luxury_Hotel___Suites_Logo_6fbcb39e.png" 
              alt="Advent Luxury Hotel & Suites Logo" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <span className="block font-serif font-bold text-lg tracking-tight text-white group-hover:text-[#D4AF37] transition-colors leading-tight">
              ADVENT
            </span>
            <span className="block text-[10px] uppercase tracking-widest text-[#D4AF37] font-sans font-medium">
              Luxury Hotel & Suites
            </span>
          </div>
        </button>

        {/* Zone 2: 4-5 Clean single-line text navigation links */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-200">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 ${
                currentPage === link.id
                  ? 'border-[#D4AF37] text-[#D4AF37]'
                  : 'border-transparent hover:text-white hover:border-white/40'
              }`}
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="hidden sm:flex items-center gap-4 shrink-0">
          <a
            href={`tel:${HOTEL_INFO.phoneRaw}`}
            className="hidden xl:flex items-center gap-2 text-xs text-slate-300 hover:text-[#D4AF37] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{HOTEL_INFO.phone}</span>
          </a>
          <button
            onClick={onOpenBooking}
            className="px-5 py-2.5 bg-[#D4AF37] hover:bg-[#e0bc40] text-[#0B132B] font-semibold text-xs uppercase tracking-wider rounded-lg shadow-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Make an Enquiry</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-300 hover:text-white focus:outline-none"
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B132B] border-b border-white/10 px-6 py-6 space-y-4 animate-fadeIn">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-left text-base font-medium py-2 transition-colors ${
                  currentPage === link.id ? 'text-[#D4AF37] font-semibold' : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.name}
              </button>
            ))}
          </nav>
          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <a
              href={`tel:${HOTEL_INFO.phoneRaw}`}
              className="flex items-center gap-2 text-sm text-slate-300"
            >
              <Phone className="w-4 h-4 text-[#D4AF37]" />
              <span>{HOTEL_INFO.phone}</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 bg-[#D4AF37] text-[#0B132B] font-semibold text-sm rounded-lg shadow-md flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Make an Enquiry</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
