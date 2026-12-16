import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, MapPin, CheckCircle2 } from 'lucide-react';

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
  thumb: string;
  caption: string;
  tag: string;
  objectPosition: string;
}

const FEATURED_SHOTS: GalleryItem[] = [
  {
    id: 1,
    title: "Illuminated Night Exterior",
    category: "Architecture",
    tag: "Night Panorama",
    image: "/assets/aistudio/IMG_20261215_201404_705_f933537c.jpg",
    thumb: "/assets/aistudio/IMG_20261215_201404_705_f933537c_thumb.jpg",
    caption: "Full front building panorama at night showing glowing rooftop sign, architectural wave light columns, and secure compound.",
    objectPosition: "center 15%"
  },
  {
    id: 2,
    title: "Signature Facade Signboard",
    category: "Branding",
    tag: "3D Neon Sign",
    image: "/assets/aistudio/IMG_20261215_201429_391_36fdb12f.jpg",
    thumb: "/assets/aistudio/IMG_20261215_201429_391_36fdb12f_thumb.jpg",
    caption: "Close-up of the illuminated 'ADVENT LUXURY HOTEL & SUITES' facade and sculptural wave light pillars.",
    objectPosition: "center center"
  },
  {
    id: 3,
    title: "Daytime Front View & Landmark Sign",
    category: "Location",
    tag: "21 Ekoro Road",
    image: "/assets/aistudio/IMG-20261215-WA0039_22cfc710.jpg",
    thumb: "/assets/aistudio/IMG-20261215-WA0039_22cfc710_thumb.jpg",
    caption: "Actual daytime exterior with official roadside signpost at 21, Ekoro Road, Abule Egba, Lagos.",
    objectPosition: "center 18%"
  },
  {
    id: 4,
    title: "Executive Luxury Room",
    category: "Accommodation",
    tag: "Plush Bedding",
    image: "/assets/aistudio/IMG-20261215-WA0038_503c5fb4.jpg",
    thumb: "/assets/aistudio/IMG-20261215-WA0038_503c5fb4_thumb.jpg",
    caption: "Actual executive suite interior styling with custom king-sized bed, gold headboard, and ambient lighting.",
    objectPosition: "center center"
  },
  {
    id: 5,
    title: "Illuminated Perimeter & Palms",
    category: "Grounds",
    tag: "Perimeter Garden",
    image: "/assets/aistudio/IMG_20261215_201427_349_a07a1f52.jpg",
    thumb: "/assets/aistudio/IMG_20261215_201427_349_a07a1f52_thumb.jpg",
    caption: "Gated entrance and lighted tropical palms along the perimeter fence, creating a secure night retreat.",
    objectPosition: "center 30%"
  },
  {
    id: 6,
    title: "Courtyard & Entrance Grounds",
    category: "Hospitality",
    tag: "Courtyard View",
    image: "/assets/aistudio/IMG_20261215_201429_430_2ff3834a.jpg",
    thumb: "/assets/aistudio/IMG_20261215_201429_430_2ff3834a_thumb.jpg",
    caption: "Ground level perspective of the entrance, courtyard, and architectural facade under ambient night lighting.",
    objectPosition: "center center"
  }
];

interface HorizontalGalleryProps {
  onOpenLightbox: (item: any) => void;
  onViewAllGallery: () => void;
}

export default function HorizontalGallery({ onOpenLightbox, onViewAllGallery }: HorizontalGalleryProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-[#070D1E] text-white relative overflow-hidden border-t border-b border-white/10">
      
      {/* Background Lighting Accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#1E3A8A]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] uppercase font-bold tracking-[0.2em]">
              <span>Verified Photography Collection</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
              Actual Hotel & Suites Showcase
            </h2>
            <p className="text-slate-300 text-sm max-w-xl font-light">
              Swipe horizontally to explore genuine photographs of our illuminated exterior, rooftop sign, executive suite, and secured grounds.
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll('left')}
              className="p-3 rounded-full bg-white/5 hover:bg-[#D4AF37] hover:text-[#0B132B] text-white border border-white/20 transition-all duration-200 shadow-sm"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-3 rounded-full bg-white/5 hover:bg-[#D4AF37] hover:text-[#0B132B] text-white border border-white/20 transition-all duration-200 shadow-sm"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              onClick={onViewAllGallery}
              className="ml-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold uppercase tracking-wider text-[#D4AF37] border border-[#D4AF37]/40 transition-colors"
            >
              View Full Gallery
            </button>
          </div>
        </div>

        {/* Horizontal Scroll Track (Natural touch swiping with snap scroll) */}
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-6 pt-2 snap-x snap-mandatory scroll-smooth focus:outline-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {FEATURED_SHOTS.map((item) => (
            <div
              key={item.id}
              onClick={() => onOpenLightbox(item)}
              className="min-w-[300px] sm:min-w-[360px] md:min-w-[400px] snap-start rounded-3xl overflow-hidden bg-[#0E1838] border border-white/15 hover:border-[#D4AF37]/60 shadow-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer flex flex-col group"
            >
              <div className="relative h-72 sm:h-80 overflow-hidden bg-slate-900">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  style={{ objectPosition: item.objectPosition }}
                  referrerPolicy="no-referrer"
                />
                
                {/* Gradient Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent"></div>

                {/* Top Badge: Verified Actual Photo */}
                <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0B132B]/90 text-[#D4AF37] border border-[#D4AF37]/50 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md shadow-md">
                    <CheckCircle2 className="w-3 h-3 text-[#D4AF37]" />
                    <span>Actual Photo</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 text-white border border-white/20 text-[10px] font-medium backdrop-blur-md">
                    <MapPin className="w-2.5 h-2.5 text-[#D4AF37]" />
                    <span>{item.tag}</span>
                  </span>
                </div>

                {/* Top Right Maximize Icon */}
                <div className="absolute top-3.5 right-3.5 p-2 rounded-xl bg-[#0B132B]/80 text-white/80 group-hover:text-white group-hover:bg-[#D4AF37] group-hover:text-[#0B132B] transition-colors border border-white/20">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>

                {/* Bottom Overlay Title on Hover */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold block mb-0.5">
                    {item.category}
                  </span>
                  <h3 className="text-base sm:text-lg font-serif font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                    {item.title}
                  </h3>
                </div>
              </div>

              {/* Card Footer Detail */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between bg-gradient-to-b from-[#0E1838] to-[#0A122A]">
                <p className="text-xs text-slate-300 font-light leading-relaxed mb-3">
                  {item.caption}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[11px] text-[#D4AF37] font-semibold uppercase tracking-wider">
                  <span>Advent Luxury Hotel & Suites</span>
                  <span className="group-hover:translate-x-1 transition-transform">Click to Expand &rarr;</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
