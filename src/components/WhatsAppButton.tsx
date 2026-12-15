import React from 'react';
import { HOTEL_INFO } from '../data/hotelData';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const handleClick = () => {
    window.open(HOTEL_INFO.whatsappUrl, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full shadow-2xl flex items-center justify-center transition-transform hover:scale-110 focus:outline-none group"
      aria-label="Chat with us on WhatsApp"
    >
      <span className="absolute -top-10 right-0 bg-white text-slate-900 text-xs font-semibold py-1 px-3 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Chat on WhatsApp
      </span>
      <MessageCircle className="w-7 h-7 fill-white text-emerald-600" />
    </button>
  );
}
