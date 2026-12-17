import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/hotelData';

interface GalleryPageProps {
  onOpenLightbox: (item: any) => void;
}

export default function GalleryPage({ onOpenLightbox }: GalleryPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Hotel Exterior', 'Accommodation', 'Dining', 'Lounge', 'Conference Spaces', 'Swimming Pool'];

  const filteredItems = selectedCategory === 'All' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <div className="bg-white text-slate-900">
      
      {/* Header Banner */}
      <section className="bg-[#0B132B] text-white py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src="/assets/aistudio/IMG_20261215_201404_705_f933537c.jpg"
            alt="Advent Luxury Hotel Night Exterior"
            className="w-full h-full object-cover"
            style={{ objectPosition: 'center 18%' }}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B132B]/90 via-[#0B132B]/80 to-[#0B132B]"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">Visual Collection</span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold">Photo Gallery</h1>
          <p className="text-slate-300 max-w-xl mx-auto text-sm sm:text-base">
            Explore authentic photographs of our actual hotel exterior, illuminated night facade, executive suites, and luxury amenities.
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#0B132B] text-[#D4AF37] shadow-md border border-[#D4AF37]/40'
                    : 'bg-[#F5EFEB] text-slate-700 hover:bg-[#EADBCA] hover:text-[#0B132B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => onOpenLightbox(item)}
                className="relative group rounded-2xl overflow-hidden shadow-md cursor-pointer h-80 bg-[#FAF7F2] border border-[#EADBCA]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Real Photo Tag */}
                {'isReal' in item && item.isReal && (
                  <div className="absolute top-3 left-3 z-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B132B]/85 text-[#D4AF37] border border-[#D4AF37]/40 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md shadow-md">
                      Actual Hotel Photo
                    </span>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                  <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">{item.category}</span>
                  <h3 className="text-xl font-serif font-bold text-white">{item.title}</h3>
                  <p className="text-xs text-slate-300 mt-1">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
