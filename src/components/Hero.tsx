import React, { useState, useEffect } from 'react';
import { Calendar, ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

const HERO_SLIDES = [
  {
    id: 1,
    badge: "Abule Egba, Lagos • 24 Hours Hospitality",
    titlePart1: "EXPERIENCE COMFORT.",
    titlePart2: "DISCOVER LUXURY.",
    description: "Welcome to Advent Luxury Hotel & Suites, where comfort, relaxation and hospitality come together to create a memorable experience.",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2000&q=80"
  },
  {
    id: 2,
    badge: "Plush Bedding & Premium Suites",
    titlePart1: "ELEGANT ROOMS.",
    titlePart2: "UNCOMPROMISING REST.",
    description: "Immaculately styled hotel rooms and executive apartments designed with contemporary decor and high-end amenities for your utmost relaxation.",
    image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=2000&q=80"
  },
  {
    id: 3,
    badge: "Culinary Excellence & Fine Bar",
    titlePart1: "SAVOR THE TASTE.",
    titlePart2: "ENJOY GREAT MOMENTS.",
    description: "Indulge in exquisite local Nigerian delicacies and continental dishes at our restaurant, complemented by signature cocktails at our fully stocked bar.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=80"
  },
  {
    id: 4,
    badge: "Pristine Outdoor Oasis",
    titlePart1: "REFRESH & UNWIND.",
    titlePart2: "YOUR PRIVATE RETREAT.",
    description: "Relax by our crystal-clear swimming pool, enjoy our private lounge, or experience vibrant nightlife at our exclusive club.",
    image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=2000&q=80"
  }
];

export default function Hero({ onOpenBooking }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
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
    <section className="relative min-h-[90vh] flex items-center justify-center bg-[#0B132B] overflow-hidden">
      {/* Background Slides with Fade & Zoom Animation */}
      {HERO_SLIDES.map((item, index) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <div className="absolute inset-0 bg-black/55 z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-[#0B132B]/40 to-transparent z-10"></div>
          <img
            src={item.image}
            alt={item.titlePart1}
            className={`w-full h-full object-cover transform transition-transform duration-[7000ms] ease-out ${
              index === currentSlide ? 'scale-105' : 'scale-100'
            }`}
            referrerPolicy="no-referrer"
          />
        </div>
      ))}

      {/* Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24 space-y-8 animate-fadeIn">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-[#D4AF37] text-xs font-semibold tracking-widest uppercase shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>{slide.badge}</span>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-white tracking-tight max-w-4xl mx-auto leading-tight drop-shadow-md">
          {slide.titlePart1} <br />
          <span className="text-[#D4AF37]">{slide.titlePart2}</span>
        </h1>

        <p className="text-base sm:text-xl text-slate-200 max-w-2xl mx-auto font-light leading-relaxed drop-shadow">
          "{slide.description}"
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-4 bg-[#D4AF37] hover:bg-[#e0bc40] text-[#0B132B] font-bold text-xs uppercase tracking-wider rounded-xl shadow-2xl transition-transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Make an Enquiry</span>
          </button>
          <a
            href="#facilities"
            className="w-full sm:w-auto px-8 py-4 bg-white/15 hover:bg-white/25 text-white border border-white/40 font-semibold text-sm uppercase tracking-wider rounded-xl backdrop-blur-md transition-colors flex items-center justify-center gap-2 shadow-xl"
          >
            <span>Explore Our Facilities</span>
            <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
          </a>
        </div>

        {/* Carousel Indicators & Controls */}
        <div className="flex items-center justify-center gap-6 pt-12">
          <button
            onClick={prevSlide}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors border border-white/20"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === currentSlide ? 'w-8 bg-[#D4AF37]' : 'w-2.5 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors border border-white/20"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
