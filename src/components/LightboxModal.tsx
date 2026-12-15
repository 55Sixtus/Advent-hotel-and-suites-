import React from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface LightboxItem {
  id: number;
  title: string;
  category: string;
  image: string;
  caption: string;
}

interface LightboxModalProps {
  item: LightboxItem | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function LightboxModal({ item, onClose, onNext, onPrev }: LightboxModalProps) {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-fadeIn">
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-3 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10"
        aria-label="Close lightbox"
      >
        <X className="w-6 h-6" />
      </button>

      <button
        onClick={onPrev}
        className="absolute left-4 md:left-8 p-3 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10"
        aria-label="Previous image"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={onNext}
        className="absolute right-4 md:right-8 p-3 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10"
        aria-label="Next image"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <div className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center">
        <div className="relative overflow-hidden rounded-xl shadow-2xl max-h-[70vh] flex items-center justify-center">
          <img
            src={item.image}
            alt={item.title}
            className="max-h-[70vh] w-auto object-contain rounded-xl"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="mt-4 text-center text-white space-y-1">
          <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">{item.category}</span>
          <h3 className="text-xl font-serif font-bold">{item.title}</h3>
          <p className="text-sm text-slate-300 max-w-lg">{item.caption}</p>
        </div>
      </div>
    </div>
  );
}
