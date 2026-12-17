import React from 'react';
import { HOTEL_INFO } from '../data/hotelData';
import { MapPin, Phone, Clock, ShieldCheck, Award, Heart, CheckCircle2 } from 'lucide-react';

interface AboutPageProps {
  onOpenBooking: () => void;
}

export default function AboutPage({ onOpenBooking }: AboutPageProps) {
  return (
    <div className="bg-white text-slate-900">
      
      {/* Header Banner */}
      <section className="bg-[#0B132B] text-white py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src="/assets/aistudio/IMG_20261215_201404_705_f933537c.jpg"
            alt="Advent Luxury Hotel Night View"
            className="w-full h-full object-cover"
            style={{ objectPosition: 'center 18%' }}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B132B]/90 via-[#0B132B]/85 to-[#0B132B]"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">About Our Brand</span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold">Advent Luxury Hotel & Suites</h1>
          <p className="text-slate-300 max-w-xl mx-auto text-sm sm:text-base">
            Where comfort, professional hospitality, and relaxation come together in Abule Egba, Lagos.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Hospitality Positioning</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0B132B] leading-tight">
                A Premier Destination for Comfort & Relaxation
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                Advent Luxury Hotel & Suites is an established hospitality landmark located at 21, Ekoro Road, Abule Egba, Lagos. We are dedicated to providing guests with an exceptional lodging and leisure experience characterized by refined comfort, immaculate cleanliness, and attentive service.
              </p>
              <p className="text-slate-600 leading-relaxed text-base">
                Whether you are visiting Lagos for business, seeking a peaceful weekend getaway, hosting an executive seminar, or looking forward to fine dining and vibrant evening entertainment, our comprehensive facilities are tailored to your needs.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <span className="text-sm font-medium text-slate-800">Prime location at 21, Ekoro Road, Abule Egba, Lagos</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <span className="text-sm font-medium text-slate-800">24 hours daily professional operation</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <span className="text-sm font-medium text-slate-800">Uncompromising commitment to guest comfort and privacy</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white group relative">
                <img
                  src="/assets/aistudio/IMG-20261215-WA0039_22cfc710.jpg"
                  alt="Advent Hotel Front Exterior"
                  className="w-full h-[460px] object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#0B132B]/85 text-[#D4AF37] border border-[#D4AF37]/50 text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-md">
                    Actual Front View
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Core Values / Pillars */}
      <section className="py-24 bg-[#FAF7F2] border-t border-[#EADBCA]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Our Core Standards</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0B132B]">
              The Advent Hospitality Experience
            </h2>
            <p className="text-slate-600">
              Built on pillars of excellence, comfort, and reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#EADBCA] space-y-4">
              <div className="w-12 h-12 bg-[#0B132B] text-[#D4AF37] rounded-xl flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#0B132B]">Absolute Comfort</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                From our luxuriously appointed hotel rooms and apartments to climate control and plush bedding, your rest is our highest priority.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="w-12 h-12 bg-[#0B132B] text-[#D4AF37] rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#0B132B]">Professional Service</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our courteous 24-hour front desk and hospitality staff ensure every requirement is met with promptness and professionalism.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <div className="w-12 h-12 bg-[#0B132B] text-[#D4AF37] rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#0B132B]">Holistic Facilities</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Enjoy a restaurant & bar, private lounge, swimming pool, conference hall, and exclusive club all within one secure destination.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#0B132B] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl font-serif font-bold">Experience Advent Hospitality Today</h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Contact us or make an enquiry for your next stay or event at Advent Luxury Hotel & Suites.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenBooking}
              className="px-8 py-3.5 bg-[#D4AF37] hover:bg-[#e0bc40] text-[#0B132B] font-semibold text-xs uppercase tracking-wider rounded-xl transition-colors shadow-lg"
            >
              Make an Enquiry
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
