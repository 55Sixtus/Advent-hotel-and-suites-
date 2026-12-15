import React, { useState, useEffect, useRef } from 'react';
import { Calendar, ArrowRight, ChevronLeft, ChevronRight, MapPin, Maximize2, Pause, Play, CheckCircle2, Phone } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenLightbox?: (item: any) => void;
}

interface SlideItem {
  id: number;
  badge: string;
  tag: string;
  titlePart1: string;
  titlePart2: string;
  description: string;
  image: string;
  caption: string;
  label: string;
  sublabel: string;
}

const HERO_SLIDES: SlideItem[] = [
  {
    id: 1,
    badge: "ACTUAL NIGHT EXTERIOR • 21 EKORO RD, ABULE EGBA",
    tag: "Night Panorama",
    titlePart1: "EXPERIENCE COMFORT.",
    titlePart2: "DISCOVER LUXURY.",
    description: "Immerse yourself in exceptional hospitality at Advent Luxury Hotel & Suites. Our illuminated architectural landmark offers plush accommodations, exquisite dining, private lounges, and round-the-clock excellence in Lagos.",
    image: "/assets/aistudio/IMG_20261215_201404_705_f933537c.jpg",
    caption: "Actual hotel night view with glowing rooftop signage, wave light pillars, and gated entrance at 21, Ekoro Road, Abule Egba, Lagos.",
    label: "Night View",
    sublabel: "Full Front Facade"
  },
  {
    id: 2,
    badge: "ILLUMINATED ARCHITECTURAL SIGNATURE",
    tag: "Signature Facade",
    titlePart1: "DISTINCTIVE ELEGANCE.",
    titlePart2: "SIGNATURE AMBIANCE.",
    description: "Admire our iconic golden neon rooftop signboard and sculptural wave light pillars, creating a warm, prestigious glow that greets guests 24 hours daily.",
    image: "/assets/aistudio/IMG_20261215_201429_391_36fdb12f.jpg",
    caption: "Architectural close-up of the illuminated 'ADVENT LUXURY HOTEL & SUITES' signboard and wave light columns.",
    label: "Glowing Sign",
    sublabel: "3D Neon Signboard"
  },
  {
    id: 3,
    badge: "DAYTIME FRONT VIEW • PRIME LOCATION",
    tag: "Daytime Front",
    titlePart1: "PRIME ACCESSIBILITY.",
    titlePart2: "PREMIER HOSPITALITY.",
    description: "Strategically located at 21, Ekoro Road, Abule Egba, Lagos with seamless road accessibility, gated security, ample parking, and an iconic multi-story structure.",
    image: "/assets/aistudio/IMG-20261215-WA0039_22cfc710.jpg",
    caption: "Actual daytime front view showing the multi-story hotel building and official roadside signboard.",
    label: "Daytime View",
    sublabel: "Roadside Landmark"
  },
  {
    id: 4,
    badge: "EXECUTIVE SUITES & PLUSH ROOMS",
    tag: "Luxury Suite",
    titlePart1: "ELEGANT ROOMS.",
    titlePart2: "UNCOMPROMISING REST.",
    description: "Unwind in our plush executive suites fitted with bespoke king-sized bedding, gold-accented headboards, ambient bedside lighting, climate control, and utmost privacy.",
    image: "/assets/aistudio/IMG-20261215-WA0038_503c5fb4.jpg",
    caption: "Actual luxury guest room and executive suite interior styling with plush bedding and ambient lighting.",
    label: "Plush Rooms",
    sublabel: "Executive Bedroom"
  },
  {
    id: 5,
    badge: "SERENE GROUNDS & NIGHT AMBIANCE",
    tag: "Perimeter Garden",
    titlePart1: "TRANQUIL GROUNDS.",
    titlePart2: "PEACE OF MIND.",
    description: "A secure and serene perimeter lined with tropical palms and glowing warm lights, providing an enchanting ambiance and total security for your stay.",
    image: "/assets/aistudio/IMG_20261215_201427_349_a07a1f52.jpg",
    caption: "Illuminated perimeter boundary fence, lighted decorative palms, and courtyard entrance at night.",
    label: "Night Palms",
    sublabel: "Lighted Perimeter"
  },
  {
    id: 6,
    badge: "AUTHENTIC HOSPITALITY • 24 HOURS DAILY",
    tag: "Courtyard View",
    titlePart1: "ROUND-THE-CLOCK.",
    titlePart2: "BESPOKE SERVICE.",
    description: "Step into our welcoming courtyard and enjoy round-the-clock dining, our private executive lounge, swimming pool, high-speed Wi-Fi, and personalized concierge care.",
    image: "/assets/aistudio/IMG_20261215_201429_430_2ff3834a.jpg",
    caption: "Actual ground perspective of the hotel entrance, courtyard, and architectural facade at night.",
    label: "Courtyard",
    sublabel: "Grounds & Entrance"
  }
];

const SLIDE_INTERVAL = 6500; // 6.5 seconds

export default function Hero({ onOpenBooking, onOpenLightbox }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const progressTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-advance slideshow timer
  useEffect(() => {
    if (!isPlaying) {
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
      return;
    }

    setProgress(0);
    const intervalStep = 50; // update progress every 50ms
    const totalSteps = SLIDE_INTERVAL / intervalStep;
    let currentStep = 0;

    progressTimerRef.current = setInterval(() => {
      currentStep++;
      setProgress((currentStep / totalSteps) * 100);

      if (currentStep >= totalSteps) {
        currentStep = 0;
        setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
      }
    }, intervalStep);

    return () => {
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    };
  }, [currentSlide, isPlaying]);

  const handleSelectSlide = (idx: number) => {
    setCurrentSlide(idx);
    setProgress(0);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    setProgress(0);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    setProgress(0);
  };

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const slide = HERO_SLIDES[currentSlide];

  const handleOpenPhotoInLightbox = () => {
    if (onOpenLightbox) {
      onOpenLightbox({
        id: slide.id,
        title: slide.label,
        category: "Actual Hotel Photo",
        image: slide.image,
        caption: slide.caption
      });
    }
  };

  return (
    <section className="relative min-h-[760px] lg:min-h-[840px] bg-[#0B132B] overflow-hidden flex items-center py-12 lg:py-20">
      
      {/* Dynamic Ambient Background Blur */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-out filter blur-[60px] opacity-25 scale-110 pointer-events-none"
        style={{ backgroundImage: `url(${slide.image})` }}
        aria-hidden="true"
      />
      
      {/* Luxury Dark Navy Gradient Overlay with Gold Sheen */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B132B] via-[#0B132B]/95 to-[#0B132B]/90 z-0"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* LEFT COLUMN: Narrative & Controls (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-6 text-left">
            
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#D4AF37]/50 text-[#D4AF37] text-[11px] font-bold tracking-widest uppercase shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse"></span>
              <span>{slide.badge}</span>
            </div>

            {/* Serif Luxury Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-serif font-bold text-white tracking-tight leading-[1.1]">
              {slide.titlePart1} <br />
              <span className="text-[#D4AF37] drop-shadow-sm">{slide.titlePart2}</span>
            </h1>

            {/* Description Text */}
            <p className="text-slate-300 text-base sm:text-lg font-light leading-relaxed max-w-lg">
              "{slide.description}"
            </p>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                onClick={onOpenBooking}
                className="px-7 py-4 bg-[#D4AF37] hover:bg-[#e0bc40] text-[#0B132B] font-bold text-xs uppercase tracking-wider rounded-xl shadow-[0_10px_25px_rgba(212,175,55,0.3)] transition-all duration-200 hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4 text-[#0B132B]" />
                <span>MAKE AN ENQUIRY</span>
              </button>
              <a
                href="#facilities"
                className="px-7 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold text-xs uppercase tracking-wider rounded-xl backdrop-blur-md transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:border-[#D4AF37]/50"
              >
                <span>EXPLORE FACILITIES</span>
                <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
              </a>
            </div>

            {/* Direct Phone Assistance Bar */}
            <div className="flex items-center gap-2 text-xs text-slate-400 pt-1">
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Direct Reservations: </span>
              <a 
                href={`tel:${HOTEL_INFO.phoneRaw}`} 
                className="text-white hover:text-[#D4AF37] font-semibold transition-colors underline decoration-[#D4AF37]/50"
              >
                {HOTEL_INFO.phone}
              </a>
              <span className="text-slate-500">• 24/7 Open</span>
            </div>

            {/* Slide Navigation Controls & Progress */}
            <div className="pt-5 border-t border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                
                {/* Slide Counter */}
                <div className="flex items-center gap-2">
                  <span className="font-serif font-bold text-lg text-[#D4AF37]">
                    0{currentSlide + 1}
                  </span>
                  <span className="text-xs text-slate-500 font-mono">/ 0{HERO_SLIDES.length}</span>
                  <span className="text-xs text-slate-300 ml-2 font-medium tracking-wide">
                    {slide.label}
                  </span>
                </div>

                {/* Play/Pause & Arrows */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={togglePlay}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors border border-white/10"
                    title={isPlaying ? "Pause slideshow" : "Play slideshow"}
                    aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={prevSlide}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-white transition-colors border border-white/10 hover:border-[#D4AF37]/40"
                    title="Previous photo"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-white transition-colors border border-white/10 hover:border-[#D4AF37]/40"
                    title="Next photo"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </div>

              {/* Animated Progress Bar */}
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-[#D4AF37] to-[#e0bc40] h-full rounded-full transition-all duration-75 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Text Indicator Dots */}
              <div className="grid grid-cols-6 gap-1.5 pt-1">
                {HERO_SLIDES.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => handleSelectSlide(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === currentSlide ? 'bg-[#D4AF37]' : 'bg-white/20 hover:bg-white/40'
                    }`}
                    title={item.label}
                    aria-label={`Go to ${item.label}`}
                  />
                ))}
              </div>

            </div>

          </div>

          {/* RIGHT COLUMN: Actual Hotel Photo Display (lg:col-span-7) */}
          <div className="lg:col-span-7 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.7),0_0_40px_rgba(212,175,55,0.18)] border-2 border-[#D4AF37]/60 bg-slate-950 group h-[500px] sm:h-[580px] lg:h-[630px] xl:h-[660px]">
              
              {/* Hotel Image Slides with Ken Burns Scale & Pan Animation */}
              {HERO_SLIDES.map((item, index) => (
                <div
                  key={item.id}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    index === currentSlide ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.caption}
                    className={`w-full h-full object-cover object-center transform transition-transform duration-[12000ms] ease-out ${
                      index === currentSlide ? 'scale-105 translate-y-0.5' : 'scale-100 translate-y-0'
                    }`}
                    referrerPolicy="no-referrer"
                  />

                  {/* Gradient Scrim for Top & Bottom readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/35"></div>
                  
                  {/* Top Left Verified Badge */}
                  <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#0B132B]/90 backdrop-blur-md border border-[#D4AF37]/60 text-[#D4AF37] text-xs font-semibold shadow-lg">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Actual Hotel Photo</span>
                    </span>
                    <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur-md text-white text-xs font-medium border border-white/20">
                      <MapPin className="w-3 h-3 text-[#D4AF37]" />
                      <span>{item.tag}</span>
                    </span>
                  </div>

                  {/* Top Right Expand Button for Fullscreen Lightbox */}
                  <button
                    onClick={handleOpenPhotoInLightbox}
                    className="absolute top-4 right-4 z-20 p-2.5 rounded-xl bg-[#0B132B]/85 hover:bg-[#D4AF37] text-white hover:text-[#0B132B] transition-colors border border-[#D4AF37]/50 shadow-lg backdrop-blur-md"
                    title="View high-resolution photograph"
                    aria-label="View high-resolution photograph"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>

                  {/* Bottom Caption & Architecture Details */}
                  <div className="absolute bottom-5 left-5 right-5 sm:left-6 sm:right-6 z-20 text-white">
                    <div className="bg-[#0B132B]/85 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-white/15 shadow-xl max-w-xl">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold">
                          Advent Luxury Hotel & Suites
                        </span>
                        <span className="text-white/40 text-xs">•</span>
                        <span className="text-xs text-slate-300 font-medium">
                          {item.sublabel}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-100 font-light leading-relaxed drop-shadow-sm">
                        {item.caption}
                      </p>
                    </div>
                  </div>

                </div>
              ))}

              {/* Floating Slide Thumbnails Rail (Positioned elegantly below top bar) */}
              <div className="absolute top-16 right-4 z-30 flex flex-col gap-2 bg-[#0B132B]/85 backdrop-blur-md p-2 rounded-2xl border border-white/20 shadow-2xl">
                {HERO_SLIDES.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => handleSelectSlide(idx)}
                    className={`relative w-12 h-12 rounded-xl overflow-hidden transition-all duration-300 border-2 group/thumb ${
                      idx === currentSlide
                        ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/60 scale-105 shadow-lg'
                        : 'border-transparent opacity-60 hover:opacity-100 hover:scale-105'
                    }`}
                    title={item.label}
                  >
                    <img
                      src={item.image}
                      alt={item.label}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className={`absolute inset-0 bg-[#0B132B]/30 transition-opacity ${idx === currentSlide ? 'opacity-0' : 'group-hover/thumb:opacity-0'}`} />
                  </button>
                ))}
              </div>

            </div>

            {/* Bottom Floating Badge: Official Hotel 24h */}
            <div className="absolute -bottom-5 -left-4 sm:-bottom-6 sm:-left-6 bg-[#D4AF37] text-[#0B132B] px-5 py-3.5 rounded-2xl shadow-2xl hidden sm:flex items-center gap-3.5 border border-white/50 z-20">
              <div className="w-10 h-10 rounded-xl bg-[#0B132B] text-[#D4AF37] flex items-center justify-center font-serif font-bold text-base shadow-sm">
                24h
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-wider font-extrabold text-[#0B132B]/80 leading-tight">Official Hotel</span>
                <span className="block font-serif font-bold text-xs sm:text-sm leading-tight text-[#0B132B]">21, Ekoro Road, Abule Egba</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
