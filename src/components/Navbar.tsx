import React, { useState, useEffect } from 'react';
import { HOTEL_INFO } from '../data/hotelData';
import { Menu, X, Phone, Calendar, Clock, MapPin } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  onOpenBooking: () => void;
}

export default function Navbar({ currentPage, setCurrentPage, onOpenBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [announcementIdx, setAnnouncementIdx] = useState(0);

  const announcements = [
    "WELCOME TO ADVENT LUXURY HOTEL & SUITES | 24-HOUR HOSPITALITY",
    "21, EKORO ROAD, ABULE EGBA, LAGOS | DIRECT RESERVATIONS: +234 813 209 6088",
    "EXECUTIVE SUITES • FINE DINING & BAR • PRIVATE LOUNGE • SWIMMING POOL • CLUB"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % announcements.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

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
    <>
      {/* Top Luxury Announcement Strip (Part 3.A - Inspired by Nwoke Attire) */}
      <div className="bg-[#070D1E] text-[#D4AF37] border-b border-white/10 text-[10px] sm:text-[11px] font-medium tracking-[0.2em] uppercase py-2 px-4 transition-all duration-500 overflow-hidden text-center z-50 relative">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse shrink-0 hidden sm:inline-block" />
          <span className="truncate transition-opacity duration-300">
            {announcements[announcementIdx]}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse shrink-0 hidden sm:inline-block" />
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#0B132B]/95 backdrop-blur-md border-b border-white/10 text-white transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
          
          {/* Logo Container */}
          <button 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left focus:outline-none group shrink-0"
            aria-label="Advent Luxury Hotel & Suites Home"
          >
            <div className="h-14 py-1.5 px-3.5 bg-white rounded-xl flex items-center justify-center border border-[#D4AF37]/70 shadow-md group-hover:border-[#D4AF37] transition-all">
              <img 
                src="/assets/aistudio/Advent_Luxury_Hotel___Suites_Logo_6fbcb39e.png" 
                alt="Advent Luxury Hotel & Suites Logo" 
                className="h-11 w-auto max-w-[170px] sm:max-w-[200px] object-contain"
                loading="eager"
                decoding="async"
              />
            </div>
          </button>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-[13px] uppercase tracking-wider font-medium text-slate-200">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`relative py-1 transition-all duration-200 whitespace-nowrap shrink-0 group ${
                  currentPage === link.id
                    ? 'text-[#D4AF37] font-semibold'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                <span>{link.name}</span>
                <span 
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-[#D4AF37] transition-all duration-300 ${
                    currentPage === link.id ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </button>
            ))}
          </nav>

          {/* Right Action / Contact */}
          <div className="hidden sm:flex items-center gap-4 shrink-0">
            <a
              href={`tel:${HOTEL_INFO.phoneRaw}`}
              className="hidden xl:flex items-center gap-2 text-xs text-slate-300 hover:text-[#D4AF37] transition-colors py-1.5 px-3 rounded-lg border border-white/10 hover:border-[#D4AF37]/50"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="font-medium">{HOTEL_INFO.phone}</span>
            </a>
            <button
              onClick={onOpenBooking}
              className="px-5 py-2.5 bg-[#D4AF37] hover:bg-[#e0bc40] text-[#0B132B] font-bold text-[11px] uppercase tracking-wider rounded-lg shadow-md transition-all duration-200 hover:scale-[1.02] whitespace-nowrap shrink-0 flex items-center gap-2"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Enquiry</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-lg text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 focus:outline-none transition-colors"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0B132B] border-b border-white/10 px-6 py-6 space-y-4 animate-fadeIn">
            <nav className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`text-left text-sm uppercase tracking-wider font-semibold py-3 border-b border-white/5 transition-colors flex items-center justify-between ${
                    currentPage === link.id ? 'text-[#D4AF37]' : 'text-slate-200 hover:text-white'
                  }`}
                >
                  <span>{link.name}</span>
                  {currentPage === link.id && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  )}
                </button>
              ))}
            </nav>
            <div className="pt-3 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-300 py-1">
                <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Open 24 Hours Daily</span>
              </div>
              <a
                href={`tel:${HOTEL_INFO.phoneRaw}`}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-white/5 text-white text-xs font-semibold uppercase tracking-wider border border-white/10"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>{HOTEL_INFO.phone}</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3.5 bg-[#D4AF37] hover:bg-[#e0bc40] text-[#0B132B] font-bold text-xs uppercase tracking-wider rounded-lg shadow-md flex items-center justify-center gap-2 transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span>Make a Booking Enquiry</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
