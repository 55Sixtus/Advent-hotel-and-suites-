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
  thumb: string;
  caption: string;
  label: string;
  sublabel: string;
  objectPosition: string;
}

const HERO_SLIDES: SlideItem[] = [
  {
    id: 1,
    badge: "ACTUAL NIGHT EXTERIOR • 21 EKORO RD, ABULE EGBA",
    tag: "Night Panorama",
    titlePart1: "EXPERIENCE COMFORT.",
    titlePart2: "DISCOVER LUXURY.",
    description: "Welcome to Advent Luxury Hotel & Suites at 21, Ekoro Road, Abule Egba, Lagos. An architectural landmark offering refined hospitality, executive suites, exquisite dining, private lounges, and 24-hour excellence.",
    image: "/assets/aistudio/IMG_20261215_201404_705_f933537c.jpg",
    thumb: "/assets/aistudio/IMG_20261215_201404_705_f933537c_thumb.jpg",
    caption: "Actual hotel night view with glowing rooftop signboard, wave light pillars, and gated entrance at 21, Ekoro Road, Abule Egba, Lagos.",
    label: "Night Panorama",
    sublabel: "Full Front Facade",
    objectPosition: "center 15%"
  },
  {
    id: 2,
    badge: "ILLUMINATED ARCHITECTURAL SIGNATURE",
    tag: "Signature Facade",
    titlePart1: "DISTINCTIVE ELEGANCE.",
    titlePart2: "SIGNATURE AMBIANCE.",
    description: "Admire our iconic golden neon rooftop signboard and sculptural wave light pillars, creating a warm, prestigious glow that greets guests 24 hours daily.",
    image: "/assets/aistudio/IMG_20261215_201429_391_36fdb12f.jpg",
    thumb: "/assets/aistudio/IMG_20261215_201429_391_36fdb12f_thumb.jpg",
    caption: "Architectural close-up of the illuminated 'ADVENT LUXURY HOTEL & SUITES' signboard and wave light columns.",
    label: "Glowing Sign",
    sublabel: "3D Neon Signboard",
    objectPosition: "center center"
  },
  {
    id: 3,
    badge: "DAYTIME FRONT VIEW • PRIME LOCATION",
    tag: "Daytime Front",
    titlePart1: "PRIME ACCESSIBILITY.",
    titlePart2: "PREMIER HOSPITALITY.",
    description: "Strategically located at 21, Ekoro Road, Abule Egba, Lagos with seamless road accessibility, gated security, ample parking, and an iconic multi-story structure.",
    image: "/assets/aistudio/IMG-20261215-WA0039_22cfc710.jpg",
    thumb: "/assets/aistudio/IMG-20261215-WA0039_22cfc710_thumb.jpg",
    caption: "Actual daytime front view showing the multi-story hotel building and official roadside signboard.",
    label: "Daytime View",
    sublabel: "Roadside Landmark",
    objectPosition: "center 18%"
  },
  {
    id: 4,
    badge: "EXECUTIVE SUITES & PLUSH ROOMS",
    tag: "Luxury Suite",
    titlePart1: "ELEGANT ROOMS.",
    titlePart2: "UNCOMPROMISING REST.",
    description: "Unwind in our plush executive suites fitted with bespoke king-sized bedding, gold-accented headboards, ambient bedside lighting, climate control, and utmost privacy.",
    image: "/assets/aistudio/IMG-20261215-WA0038_503c5fb4.jpg",
    thumb: "/assets/aistudio/IMG-20261215-WA0038_503c5fb4_thumb.jpg",
    caption: "Actual luxury guest room and executive suite interior styling with plush bedding and ambient lighting.",
    label: "Plush Rooms",
    sublabel: "Executive Bedroom",
    objectPosition: "center center"
  },
  {
    id: 5,
    badge: "SERENE GROUNDS & NIGHT AMBIANCE",
    tag: "Perimeter Garden",
    titlePart1: "TRANQUIL GROUNDS.",
    titlePart2: "PEACE OF MIND.",
    description: "A secure and serene perimeter lined with tropical palms and glowing warm lights, providing an enchanting ambiance and total security for your stay.",
    image: "/assets/aistudio/IMG_20261215_201427_349_a07a1f52.jpg",
    thumb: "/assets/aistudio/IMG_20261215_201427_349_a07a1f52_thumb.jpg",
    caption: "Illuminated perimeter boundary fence, lighted decorative palms, and courtyard entrance at night.",
    label: "Night Palms",
    sublabel: "Lighted Perimeter",
    objectPosition: "center 30%"
  },
  {
    id: 6,
    badge: "AUTHENTIC HOSPITALITY • 24 HOURS DAILY",
    tag: "Courtyard View",
    titlePart1: "ROUND-THE-CLOCK.",
    titlePart2: "BESPOKE SERVICE.",
    description: "Step into our welcoming courtyard and enjoy round-the-clock dining, our private executive lounge, swimming pool, high-speed Wi-Fi, and personalized concierge care.",
    image: "/assets/aistudio/IMG_20261215_201429_430_2ff3834a.jpg",
    thumb: "/assets/aistudio/IMG_20261215_201429_430_2ff3834a_thumb.jpg",
    caption: "Actual ground perspective of the hotel entrance, courtyard, and architectural facade at night.",
    label: "Courtyard",
    sublabel: "Grounds & Entrance",
    objectPosition: "center center"
  }
];

const SLIDE_INTERVAL = 4500; // Accelerated 4.5 seconds for engaging pacing

export default function Hero({ onOpenBooking, onOpenLightbox }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState<Record<number, boolean>>({});
  const progressTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Preload all slide images into browser cache immediately on mount
  useEffect(() => {
    HERO_SLIDES.forEach((item, index) => {
      const img = new Image();
      img.src = item.image;
      img.onload = () => {
        setImagesLoaded((prev) => ({ ...prev, [index]: true }));
      };
      // Preload thumbnails
      const thumb = new Image();
      thumb.src = item.thumb;
    });
  }, []);

  // Slide duration and progress timer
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
    <section className="relative min-h-[720px] lg:min-h-[820px] bg-[#0B132B] overflow-hidden flex items-center py-10 lg:py-16">
      
      {/* High-Performance Ambient Lighting Mesh (No heavy filter lag) */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B132B] via-[#0E1838] to-[#0B132B] z-0"></div>
      <div className="absolute top-1/4 -right-20 w-[450px] h-[450px] bg-[#D4AF37]/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-[#1E3A8A]/15 rounded-full blur-[90px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* LEFT COLUMN: Narrative & Controls (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-5 text-left">
            
            {/* Top Tagline Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse"></span>
              <span>{slide.badge}</span>
            </div>

            {/* Editorial Heading */}
            <h1 className="text-3xl sm:text-4xl lg:text-[3.25rem] font-serif font-bold text-white tracking-tight leading-[1.08]">
              {slide.titlePart1} <br />
              <span className="text-[#D4AF37] drop-shadow-sm font-serif italic font-normal">
                {slide.titlePart2}
              </span>
            </h1>

            {/* Description Text */}
            <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed max-w-lg">
              "{slide.description}"
            </p>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                onClick={onOpenBooking}
                className="px-7 py-3.5 bg-[#D4AF37] hover:bg-[#e0bc40] text-[#0B132B] font-bold text-xs uppercase tracking-wider rounded-xl shadow-[0_8px_20px_rgba(212,175,55,0.25)] transition-all duration-200 hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4 text-[#0B132B]" />
                <span>MAKE AN ENQUIRY</span>
              </button>
              <a
                href="#facilities"
                className="px-6 py-3.5 bg-white/5 hover:bg-white/15 text-white border border-white/20 font-semibold text-xs uppercase tracking-wider rounded-xl backdrop-blur-md transition-all duration-200 flex items-center justify-center gap-2 shadow-sm hover:border-[#D4AF37]/50"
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
            <div className="pt-4 border-t border-white/10 space-y-2.5">
              <div className="flex items-center justify-between">
                
                {/* Slide Counter */}
                <div className="flex items-center gap-2">
                  <span className="font-serif font-bold text-base sm:text-lg text-[#D4AF37]">
                    0{currentSlide + 1}
                  </span>
                  <span className="text-xs text-slate-500 font-mono">/ 0{HERO_SLIDES.length}</span>
                  <span className="text-xs text-slate-300 ml-2 font-medium tracking-wide">
                    {slide.label}
                  </span>
                </div>

                {/* Play/Pause & Arrows */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={togglePlay}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors border border-white/10"
                    title={isPlaying ? "Pause slideshow" : "Play slideshow"}
                    aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={prevSlide}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-white transition-colors border border-white/10 hover:border-[#D4AF37]/40"
                    title="Previous photo"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-white transition-colors border border-white/10 hover:border-[#D4AF37]/40"
                    title="Next photo"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </div>

              {/* Animated Progress Bar */}
              <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-[#D4AF37] to-[#e0bc40] h-full rounded-full transition-all duration-75 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Dot Indicators */}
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
            <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.7),0_0_35px_rgba(212,175,55,0.15)] border-2 border-[#D4AF37]/60 bg-gradient-to-br from-[#121E3E] via-[#0B132B] to-[#162248] group h-[480px] sm:h-[550px] lg:h-[600px] xl:h-[630px]">
              
              {/* Neutral Luxury Shimmer Skeleton Fallback to prevent ANY dark blank space */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#101B3A] via-[#0B132B] to-[#152244] flex items-center justify-center pointer-events-none">
                <div className="flex flex-col items-center gap-3 text-center opacity-40">
                  <div className="w-12 h-12 rounded-2xl border border-[#D4AF37]/50 bg-white/5 flex items-center justify-center shadow-lg">
                    <span className="font-serif font-bold text-[#D4AF37] text-xl">A</span>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold">
                    Advent Luxury Hotel & Suites
                  </span>
                </div>
              </div>

              {/* Slide Images */}
              {HERO_SLIDES.map((item, index) => {
                const isActive = index === currentSlide;
                return (
                  <div
                    key={item.id}
                    className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
                      isActive ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.caption}
                      loading="eager"
                      fetchPriority={index === 0 ? "high" : "auto"}
                      decoding="async"
                      onLoad={() => setImagesLoaded(prev => ({ ...prev, [index]: true }))}
                      className={`w-full h-full object-cover transform transition-transform duration-[7000ms] ease-out ${
                        isActive ? 'scale-105' : 'scale-100'
                      }`}
                      style={{ objectPosition: item.objectPosition }}
                      referrerPolicy="no-referrer"
                    />

                    {/* Gradient Scrim for Readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/30 pointer-events-none"></div>
                    
                    {/* Top Left Verified Actual Photo Badge */}
                    <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0B132B]/90 backdrop-blur-md border border-[#D4AF37]/60 text-[#D4AF37] text-xs font-semibold shadow-lg">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>Actual Hotel Photo</span>
                      </span>
                      <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur-md text-white text-xs font-medium border border-white/20">
                        <MapPin className="w-3 h-3 text-[#D4AF37]" />
                        <span>{item.tag}</span>
                      </span>
                    </div>

                    {/* Top Right Expand Lightbox Button */}
                    <button
                      onClick={handleOpenPhotoInLightbox}
                      className="absolute top-4 right-4 z-20 p-2.5 rounded-xl bg-[#0B132B]/85 hover:bg-[#D4AF37] text-white hover:text-[#0B132B] transition-colors border border-[#D4AF37]/50 shadow-lg backdrop-blur-md"
                      title="View high-resolution photograph"
                      aria-label="View high-resolution photograph"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>

                    {/* Bottom Floating Caption Card */}
                    <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 z-20 text-white">
                      <div className="bg-[#0B132B]/85 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl border border-white/15 shadow-xl max-w-lg">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">
                            Advent Luxury Hotel & Suites
                          </span>
                          <span className="text-white/40 text-xs">•</span>
                          <span className="text-xs text-slate-300 font-medium">
                            {item.sublabel}
                          </span>
                        </div>
                        <p className="text-xs text-slate-200 font-light leading-relaxed drop-shadow-sm line-clamp-2 sm:line-clamp-none">
                          {item.caption}
                        </p>
                      </div>
                    </div>

                  </div>
                );
              })}

              {/* Floating Slide Thumbnail Rail with Ultra-Lightweight Thumbnails */}
              <div className="absolute top-16 right-4 z-30 flex flex-col gap-2 bg-[#0B132B]/85 backdrop-blur-md p-1.5 rounded-2xl border border-white/20 shadow-2xl">
                {HERO_SLIDES.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => handleSelectSlide(idx)}
                    className={`relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden transition-all duration-200 border-2 ${
                      idx === currentSlide
                        ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/60 scale-105 shadow-lg'
                        : 'border-transparent opacity-60 hover:opacity-100 hover:scale-105'
                    }`}
                    title={item.label}
                  >
                    <img
                      src={item.thumb}
                      alt={item.label}
                      className="w-full h-full object-cover object-center"
                      loading="eager"
                      decoding="async"
                    />
                    <div className={`absolute inset-0 bg-[#0B132B]/20 transition-opacity ${idx === currentSlide ? 'opacity-0' : 'opacity-20'}`} />
                  </button>
                ))}
              </div>

            </div>

            {/* Bottom Floating Badge: 24h Hotel Verification */}
            <div className="absolute -bottom-4 -left-3 sm:-bottom-5 sm:-left-5 bg-[#D4AF37] text-[#0B132B] px-4 py-3 rounded-2xl shadow-xl hidden sm:flex items-center gap-3 border border-white/50 z-20">
              <div className="w-9 h-9 rounded-xl bg-[#0B132B] text-[#D4AF37] flex items-center justify-center font-serif font-bold text-sm shadow-sm">
                24h
              </div>
              <div>
                <span className="block text-[9px] uppercase tracking-wider font-extrabold text-[#0B132B]/80 leading-tight">Official Hotel</span>
                <span className="block font-serif font-bold text-xs leading-tight text-[#0B132B]">21, Ekoro Road, Abule Egba</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
