import React, { useState } from 'react';
import { X, Calendar, User, Phone, Home, MessageSquare, CheckCircle, ExternalLink } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultAccommodation?: string;
}

export default function BookingModal({ isOpen, onClose, defaultAccommodation = "Hotel Room" }: BookingModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [accommodation, setAccommodation] = useState(defaultAccommodation);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('1 Guest');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [whatsappGeneratedUrl, setWhatsappGeneratedUrl] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!phone.trim()) {
      setError('Please enter your phone number.');
      return;
    }
    if (!checkIn) {
      setError('Please select a check-in date.');
      return;
    }
    if (!checkOut) {
      setError('Please select a check-out date.');
      return;
    }

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    if (checkOutDate <= checkInDate) {
      setError('Check-out date must be later than check-in date.');
      return;
    }

    const text = `Hello Advent Luxury Hotel & Suites. I would like to make an accommodation enquiry.\n\nName: ${fullName}\nPhone: ${phone}\nAccommodation: ${accommodation}\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}\nNumber of guests: ${guests}\nAdditional information: ${message || 'None'}\n\nKindly provide information about availability and applicable rates. Thank you.`;

    const encoded = encodeURIComponent(text);
    const url = `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encoded}`;
    setWhatsappGeneratedUrl(url);
    setSubmitted(true);
  };

  const handleOpenWhatsApp = () => {
    if (whatsappGeneratedUrl) {
      window.open(whatsappGeneratedUrl, '_blank');
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    setFullName('');
    setPhone('');
    setMessage('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100">
        {/* Header */}
        <div className="bg-[#0B132B] px-6 py-5 text-white flex items-center justify-between">
          <div>
            <h3 className="text-xl font-serif font-bold text-[#D4AF37]">Make a Booking Enquiry</h3>
            <p className="text-xs text-slate-300 mt-0.5">Advent Luxury Hotel & Suites — Abule Egba, Lagos</p>
          </div>
          <button 
            onClick={resetAndClose}
            className="p-2 text-slate-300 hover:text-white rounded-full hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full pl-10 pr-4 py-2.5 bg-[#FAF7F2] border border-[#EADBCA] rounded-lg text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 ..."
                    className="w-full pl-10 pr-4 py-2.5 bg-[#FAF7F2] border border-[#EADBCA] rounded-lg text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Accommodation *
                  </label>
                  <div className="relative">
                    <Home className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                    <select
                      value={accommodation}
                      onChange={(e) => setAccommodation(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-[#FAF7F2] border border-[#EADBCA] rounded-lg text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    >
                      <option value="Hotel Room">Luxury Hotel Room</option>
                      <option value="Luxury Apartment">Luxury Apartment</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#FAF7F2] border border-[#EADBCA] rounded-lg text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  >
                    <option value="1 Guest">1 Guest</option>
                    <option value="2 Guests">2 Guests</option>
                    <option value="3 Guests">3 Guests</option>
                    <option value="4+ Guests">4+ Guests / Family</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Check-In Date *
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                    <input
                      type="date"
                      required
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-[#FAF7F2] border border-[#EADBCA] rounded-lg text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Check-Out Date *
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                    <input
                      type="date"
                      required
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-[#FAF7F2] border border-[#EADBCA] rounded-lg text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  Additional Information or Special Requests
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Any specific requests or questions..."
                    className="w-full pl-10 pr-4 py-2.5 bg-[#FAF7F2] border border-[#EADBCA] rounded-lg text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  ></textarea>
                </div>
              </div>

              <p className="text-xs text-slate-500 italic">
                Note: This is an enquiry-based booking system. Hotel management will confirm availability and applicable rates upon receiving your WhatsApp enquiry.
              </p>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 px-6 bg-[#0B132B] hover:bg-[#152248] text-white font-medium text-sm rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
                >
                  <span>Generate WhatsApp Enquiry</span>
                  <ExternalLink className="w-4 h-4 text-[#D4AF37]" />
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-serif font-bold text-slate-900">Enquiry Ready!</h4>
              <p className="text-sm text-slate-600 max-w-sm mx-auto">
                Your booking enquiry message has been formatted successfully for Advent Luxury Hotel & Suites. Click below to open WhatsApp and send it directly to management.
              </p>

              <div className="bg-[#FAF7F2] p-4 rounded-xl text-left text-xs font-mono text-slate-700 border border-[#EADBCA] max-h-40 overflow-y-auto">
                {decodeURIComponent(whatsappGeneratedUrl.split('?text=')[1] || '')}
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleOpenWhatsApp}
                  className="flex-1 py-3 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open WhatsApp Now</span>
                </button>
                <button
                  onClick={resetAndClose}
                  className="py-3 px-6 bg-slate-200 hover:bg-slate-300 text-slate-800 font-medium text-sm rounded-xl transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
