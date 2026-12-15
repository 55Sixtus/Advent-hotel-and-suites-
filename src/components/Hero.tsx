import React, { useState, useEffect } from 'react';
import { Calendar, ArrowRight, ChevronLeft, ChevronRight, MapPin, Eye } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

const HERO_SLIDES = [
  {
    id: 1,
    badge: "WELCOME TO ADVENT LUXURY HOTEL & SUITES",
    titlePart1: "EXPERIENCE COMFORT.",
    titlePart2: "DISCOVER LUXURY.",
    description: "Discover a welcoming hospitality destination where comfort, relaxation and exceptional hospitality come together. From luxury accommodation to dining and entertainment, Advent Luxury Hotel & Suites offers a place to unwind and enjoy memorable moments.",
    image: "/assets/aistudio/IMG-20261215-WA0039_22cfc710.jpg",
    caption: "Actual Hotel Front View & Signboard — 21, Ekoro Road, Abule Egba, Lagos",
    label: "Front Exterior"
  },
  {
    id: 2,
    badge: "PLUSH BEDDING & EXECUTIVE SUITES",
    titlePart1: "ELEGANT ROOMS.",
    titlePart2: "UNCOMPROMISING REST.",
    description: "Immaculately styled hotel rooms and executive apartments designed with contemporary decor, premium comfort, and high-end amenities for your utmost relaxation.",
    image: "/assets/aistudio/IMG-20261215-WA0038_503c5fb4.jpg",
    caption: "Executive Suite & Luxury Room Interior",
    label: "Luxury Rooms"
  },
  {
    id: 3,
    badge: "WORLD-CLASS HOSPITALITY AMENITIES",
    titlePart1: "RELAX & UNWIND.",
    titlePart2: "MEMORABLE MOMENTS.",
    description: "Enjoy our fine dining restaurant & bar, private lounge, swimming pool, conference hall, and exclusive club open 24 hours daily.",
    image: "/assets/aistudio/IMG-20261215-WA0033_9ce7518f.jpg",
    caption: "Hotel Exterior & Grounds View",
    label: "Hotel Grounds"
  }
];

export default function Hero({ onOpenBooking }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section className="relative min-h-[780px] lg:min-h-[820px] bg-[#0B132B] overflow-hidden flex items-center py-12 lg:py-16">
      
      {/* Background Subtle Ambient Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B132B] via-[#121E3E] to-[#0B132B] opacity-95 z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* LEFT SIDE: Text Content (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-6 text-left animate-fadeIn">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#D4AF37]/50 text-[#D4AF37] text-xs font-semibold tracking-widest uppercase shadow-sm">
              <span>{slide.badge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight leading-[1.12]">
              {slide.titlePart1} <br />
              <span className="text-[#D4AF37]">{slide.titlePart2}</span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg font-light leading-relaxed max-w-lg">
              "{slide.description}"
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onOpenBooking}
                className="px-8 py-4 bg-[#D4AF37] hover:bg-[#e0bc40] text-[#0B132B] font-bold text-xs uppercase tracking-wider rounded-xl shadow-xl transition-all duration-200 hover:scale-[1.03] flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>MAKE AN ENQUIRY</span>
              </button>
              <a
                href="#facilities"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold text-xs uppercase tracking-wider rounded-xl backdrop-blur-md transition-colors flex items-center justify-center gap-2 shadow-md"
              >
                <span>EXPLORE OUR FACILITIES</span>
                <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
              </a>
            </div>

            {/* Slide Navigation Controls & Indicators */}
            <div className="flex items-center gap-4 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === currentSlide ? 'w-10 bg-[#D4AF37]' : 'w-2 bg-white/30 hover:bg-white/60'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2 ml-4">
                <button
                  onClick={prevSlide}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/20"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextSlide}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/20"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Very Visible Actual Hotel Photograph (lg:col-span-7) */}
          <div className="lg:col-span-7 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_35px_rgba(212,175,55,0.15)] border-2 border-[#D4AF37]/50 bg-slate-950 group h-[480px] sm:h-[560px] lg:h-[620px] xl:h-[650px]">
              
              {/* Hotel Image Slides with Ken Burns Animation */}
              {HERO_SLIDES.map((item, index) => (
                <div
                  key={item.id}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.caption}
                    className={`w-full h-full object-cover object-top transform transition-transform duration-[14000ms] ease-out ${
                      index === currentSlide ? 'scale-105 translate-y-0.5' : 'scale-100 translate-y-0'
                    }`}
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle Gradient Scrim strictly at the bottom for caption readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
                  
                  {/* Top Badge: Verified Front View */}
                  <div className="absolute top-4 left-4 z-20">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B132B]/85 backdrop-blur-md border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold shadow-md">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{item.label}</span>
                    </span>
                  </div>

                  {/* Bottom Caption */}
                  <div className="absolute bottom-5 left-6 right-6 z-20 text-white">
                    <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-semibold block mb-1">
                      Advent Luxury Hotel & Suites
                    </span>
                    <p className="text-xs sm:text-sm text-slate-100 font-light drop-shadow-sm">
                      {item.caption}
                    </p>
                  </div>
                </div>
              ))}

              {/* Interactive Thumbnail Previews */}
              <div className="absolute top-4 right-4 z-30 flex items-center gap-2 bg-[#0B132B]/80 backdrop-blur-md p-1.5 rounded-2xl border border-white/20 shadow-lg">
                {HERO_SLIDES.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => setCurrentSlide(idx)}
                    className={`relative w-11 h-11 rounded-xl overflow-hidden transition-all duration-200 border-2 ${
                      idx === currentSlide
                        ? 'border-[#D4AF37] scale-105 shadow-md'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                    title={item.label}
                  >
                    <img
                      src={item.image}
                      alt={item.label}
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>

            </div>

            {/* Decorative Luxury 24h Badge */}
            <div className="absolute -bottom-5 -left-5 bg-[#D4AF37] text-[#0B132B] px-5 py-3.5 rounded-2xl shadow-2xl hidden sm:flex items-center gap-3 border border-white/50 z-20">
              <div className="w-9 h-9 rounded-xl bg-[#0B132B] text-[#D4AF37] flex items-center justify-center font-serif font-bold text-base shadow-sm">
                24h
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-wider font-bold text-[#0B132B]/75 leading-tight">Official Hotel</span>
                <span className="block font-serif font-bold text-xs sm:text-sm leading-tight text-[#0B132B]">Abule Egba, Lagos</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
