import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

interface LightboxItem {
  id: number;
  title: string;
  category: string;
  image: string;
  caption: string;
  isReal?: boolean;
}

interface LightboxModalProps {
  item: LightboxItem | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function LightboxModal({ item, onClose, onNext, onPrev }: LightboxModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!item) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose, onNext, onPrev]);

  if (!item) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 animate-fadeIn"
      onClick={onClose}
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-3 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors z-20"
        aria-label="Close lightbox"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev Button */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 md:left-8 p-3 text-white/80 hover:text-white bg-white/10 hover:bg-[#D4AF37] hover:text-[#0B132B] rounded-full transition-colors z-20"
        aria-label="Previous image"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next Button */}
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 md:right-8 p-3 text-white/80 hover:text-white bg-white/10 hover:bg-[#D4AF37] hover:text-[#0B132B] rounded-full transition-colors z-20"
        aria-label="Next image"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <div 
        className="max-w-5xl w-full max-h-[90vh] flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative overflow-hidden rounded-2xl shadow-2xl max-h-[72vh] flex items-center justify-center bg-black/50 border border-white/10">
          <img
            src={item.image}
            alt={item.title}
            className="max-h-[72vh] w-auto max-w-full object-contain rounded-2xl"
            loading="eager"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="mt-4 text-center text-white space-y-1.5 max-w-2xl px-4">
          <div className="flex items-center justify-center gap-2">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold">
              {item.category}
            </span>
            {(item.isReal || item.image.includes('aistudio')) && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#0B132B] text-[#D4AF37] border border-[#D4AF37]/40 text-[10px] font-semibold">
                <CheckCircle2 className="w-3 h-3 text-[#D4AF37]" />
                <span>Actual Hotel Photo</span>
              </span>
            )}
          </div>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">{item.title}</h3>
          <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">{item.caption}</p>
        </div>
      </div>
    </div>
  );
}
