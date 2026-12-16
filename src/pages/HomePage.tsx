import Hero from '../components/Hero';
import HorizontalGallery from '../components/HorizontalGallery';
import { HOTEL_INFO, FACILITIES, GALLERY_ITEMS } from '../data/hotelData';
import { Bed, Home, Utensils, Coffee, Users, Waves, Wifi, Music, MapPin, Phone, Calendar, ArrowRight, ExternalLink, CheckCircle2 } from 'lucide-react';

interface HomePageProps {
  setCurrentPage: (page: string) => void;
  onOpenBooking: (accommodation?: string) => void;
  onOpenLightbox: (item: any) => void;
}

export default function HomePage({ setCurrentPage, onOpenBooking, onOpenLightbox }: HomePageProps) {
  
  const getFacilityIcon = (iconName: string) => {
    switch (iconName) {
      case 'Bed': return <Bed className="w-6 h-6 text-[#D4AF37]" />;
      case 'Home': return <Home className="w-6 h-6 text-[#D4AF37]" />;
      case 'Utensils': return <Utensils className="w-6 h-6 text-[#D4AF37]" />;
      case 'Coffee': return <Coffee className="w-6 h-6 text-[#D4AF37]" />;
      case 'Users': return <Users className="w-6 h-6 text-[#D4AF37]" />;
      case 'Waves': return <Waves className="w-6 h-6 text-[#D4AF37]" />;
      case 'Wifi': return <Wifi className="w-6 h-6 text-[#D4AF37]" />;
      case 'Music': return <Music className="w-6 h-6 text-[#D4AF37]" />;
      default: return <Bed className="w-6 h-6 text-[#D4AF37]" />;
    }
  };

  return (
    <div className="bg-white text-slate-900">
      
      {/* A. ANIMATED HERO CAROUSEL */}
      <Hero onOpenBooking={() => onOpenBooking()} onOpenLightbox={onOpenLightbox} />

      {/* B. EDITORIAL TWO-IMAGE WELCOME SECTION (Inspired by Nwoke Attire) */}
      <section className="py-24 bg-[#FAF7F2] border-t border-[#EADBCA]/60 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Narrative */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B132B]/5 border border-[#D4AF37]/50 text-[#0B132B] text-[11px] font-bold tracking-[0.2em] uppercase">
                <span>Welcome to Advent Luxury Hotel & Suites</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#0B132B] leading-[1.12]">
                A Refined Sanctuary of Comfort and Distinction in Lagos
              </h2>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base font-light">
                Discover a welcoming hospitality destination designed to bring comfort, relaxation and convenience together. From luxury accommodation to dining, entertainment and private relaxation spaces, Advent Luxury Hotel & Suites offers a range of facilities for different occasions.
              </p>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base font-light">
                Conveniently situated at 21, Ekoro Road, Abule Egba, Lagos, we provide 24-hour dedicated service, ensuring every guest enjoys a seamless and memorable stay.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span className="text-xs sm:text-sm font-medium text-slate-800">24-Hour Availability</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span className="text-xs sm:text-sm font-medium text-slate-800">Free High-Speed Wi-Fi</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span className="text-xs sm:text-sm font-medium text-slate-800">Restaurant & Bar</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span className="text-xs sm:text-sm font-medium text-slate-800">Private Lounge & Club</span>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-6">
                <button
                  onClick={() => { setCurrentPage('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#0B132B] hover:text-[#D4AF37] transition-colors border-b-2 border-[#D4AF37] pb-1"
                >
                  <span>Learn more about our heritage</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Column: Editorial Asymmetric Two-Image Composition */}
            <div className="lg:col-span-6 relative pt-4 pb-12 sm:pb-16">
              
              {/* Primary Large Frame: Actual Daytime Front View */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white group">
                <img
                  src="/assets/aistudio/IMG-20261215-WA0039_22cfc710.jpg"
                  alt="Advent Luxury Hotel & Suites Daytime Exterior View"
                  className="w-full h-[420px] sm:h-[480px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0B132B]/85 text-[#D4AF37] border border-[#D4AF37]/50 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md shadow-md">
                    <CheckCircle2 className="w-3 h-3 text-[#D4AF37]" />
                    <span>Actual Front View</span>
                  </span>
                </div>
              </div>

              {/* Secondary Overlapping Inset Card: Actual Bedroom Suite */}
              <div 
                onClick={() => onOpenLightbox({
                  id: 4,
                  title: "Executive Luxury Room",
                  category: "Accommodation",
                  image: "/assets/aistudio/IMG-20261215-WA0038_503c5fb4.jpg",
                  caption: "Actual executive suite interior styling with plush king-sized bed and ambient lighting."
                })}
                className="absolute -bottom-6 -right-2 sm:-right-6 w-56 sm:w-64 rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900 cursor-pointer group/inset hover:scale-105 transition-transform duration-300 z-20"
              >
                <div className="relative h-36 sm:h-40 overflow-hidden">
                  <img
                    src="/assets/aistudio/IMG-20261215-WA0038_503c5fb4.jpg"
                    alt="Actual Executive Suite Interior"
                    className="w-full h-full object-cover group-hover/inset:scale-110 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 left-2">
                    <span className="px-2 py-0.5 rounded-full bg-[#0B132B]/90 text-[#D4AF37] text-[9px] font-bold uppercase tracking-wider border border-[#D4AF37]/40 backdrop-blur-md">
                      Plush Suite
                    </span>
                  </div>
                </div>
                <div className="p-3 bg-[#0B132B] text-white">
                  <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-semibold block">Accommodation</span>
                  <h4 className="text-xs font-serif font-bold text-white truncate">Executive Suite Interior</h4>
                </div>
              </div>

              {/* Prime Location Floating Badge */}
              <div className="absolute top-8 -left-4 bg-[#0B132B] text-white p-4 rounded-2xl shadow-xl hidden sm:block max-w-[200px] border border-[#D4AF37]/40 z-10 backdrop-blur-md">
                <span className="block text-[#D4AF37] text-[10px] uppercase tracking-widest font-bold mb-0.5">Prime Location</span>
                <p className="text-[11px] text-slate-300 leading-snug">21, Ekoro Road, Abule Egba, Lagos, Nigeria.</p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* C. HORIZONTAL SWIPE-FRIENDLY VISUAL SHOWCASE (Part 4.D of Brief) */}
      <HorizontalGallery
        onOpenLightbox={onOpenLightbox}
        onViewAllGallery={() => { setCurrentPage('gallery'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
      />

      {/* C. FACILITIES SHOWCASE */}
      <section id="facilities" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">World-Class Amenities</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0B132B]">
              Explore Our Confirmed Facilities
            </h2>
            <p className="text-slate-600">
              Designed to cater to all your accommodation, dining, business, and leisure requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FACILITIES.map((fac) => (
              <div 
                key={fac.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={fac.image}
                    alt={fac.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-[#0B132B]/80 backdrop-blur-md p-2 rounded-xl text-white">
                    {getFacilityIcon(fac.icon)}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-[#0B132B] mb-2">{fac.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{fac.description}</p>
                  </div>
                  <button
                    onClick={() => {
                      if (fac.id === 'hotel-rooms' || fac.id === 'luxury-apartments') {
                        onOpenBooking(fac.title);
                      } else {
                        setCurrentPage('facilities');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B132B] hover:text-[#D4AF37] transition-colors"
                  >
                    <span>{fac.id.includes('room') || fac.id.includes('apartment') ? 'Enquire Booking' : 'View Details'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => { setCurrentPage('facilities'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="px-8 py-3.5 bg-[#0B132B] hover:bg-[#152248] text-white font-medium text-xs uppercase tracking-wider rounded-xl shadow-md transition-colors"
            >
              View All Facilities & Services
            </button>
          </div>
        </div>
      </section>

      {/* D. ACCOMMODATION SHOWCASE */}
      <section className="py-24 bg-[#FAF7F2] border-t border-[#EADBCA]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Rest & Relaxation</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0B132B]">
              Luxury Hotel Rooms & Apartments
            </h2>
            <p className="text-slate-600">
              Immaculately designed sanctuaries offering absolute comfort and modern amenities for discerning travelers.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Room Option 1 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-200 flex flex-col group">
              <div className="relative h-72 overflow-hidden">
                <img
                  src="/assets/aistudio/IMG-20261215-WA0038_503c5fb4.jpg"
                  alt="Actual Advent Luxury Hotel Room"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#0B132B]/85 text-[#D4AF37] border border-[#D4AF37]/50 text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-md">
                    Actual Guest Room
                  </span>
                </div>
                <div className="absolute top-4 right-4 bg-[#0B132B] text-white px-4 py-1.5 rounded-full text-xs font-medium tracking-wide">
                  Hotel Room
                </div>
              </div>
              <div className="p-8 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-[#0B132B] mb-2">Luxury Hotel Rooms</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Thoughtfully designed rooms featuring plush queen or king-sized beds, pristine en-suite bathrooms, high-definition television, air conditioning, and bespoke hospitality service.
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">Rates confirmed upon enquiry</span>
                  <button
                    onClick={() => onOpenBooking('Hotel Room')}
                    className="px-6 py-3 bg-[#0B132B] hover:bg-[#152248] text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors shadow-md"
                  >
                    Enquire Room
                  </button>
                </div>
              </div>
            </div>

            {/* Room Option 2 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-200 flex flex-col">
              <div className="relative h-72 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80"
                  alt="Luxury Apartment"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-[#D4AF37] text-[#0B132B] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide">
                  Executive Suite
                </div>
              </div>
              <div className="p-8 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-[#0B132B] mb-2">Luxury Apartments</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Spacious multi-room executive apartments offering private living spaces, sophisticated furnishings, kitchen facilities, and premium comfort for families and extended stays.
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">Rates confirmed upon enquiry</span>
                  <button
                    onClick={() => onOpenBooking('Luxury Apartment')}
                    className="px-6 py-3 bg-[#D4AF37] hover:bg-[#e0bc40] text-[#0B132B] text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors shadow-md"
                  >
                    Enquire Apartment
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* E. RESTAURANT & BAR / DINING SECTION */}
      <section className="py-24 bg-[#0B132B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Dining & Bar</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white leading-tight">
                A Place to Enjoy Good Food and Great Moments.
              </h2>
              <p className="text-slate-300 leading-relaxed text-base">
                Indulge your palate at our exquisite restaurant and bar. Our talented culinary team prepares an array of authentic Nigerian delicacies and continental favorites using the finest ingredients.
              </p>
              <p className="text-slate-300 leading-relaxed text-base">
                Unwind at our fully stocked bar with premium spirits, wines, and signature cocktails served in a sophisticated atmosphere.
              </p>
              <div className="pt-4">
                <button
                  onClick={() => onOpenBooking('Restaurant & Bar Enquiry')}
                  className="px-8 py-3.5 bg-[#D4AF37] hover:bg-[#e0bc40] text-[#0B132B] font-semibold text-xs uppercase tracking-wider rounded-xl transition-colors shadow-md"
                >
                  Make Dining Enquiry
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
                alt="Restaurant"
                className="rounded-2xl shadow-xl h-64 object-cover"
                referrerPolicy="no-referrer"
              />
              <img
                src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80"
                alt="Bar"
                className="rounded-2xl shadow-xl h-64 object-cover mt-8"
                referrerPolicy="no-referrer"
              />
            </div>

          </div>
        </div>
      </section>

      {/* F. CONFERENCE HALL SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="order-2 lg:order-1 relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=1000&q=80"
                alt="Conference Hall"
                className="w-full h-[400px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="order-1 lg:order-2 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Business & Events</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0B132B] leading-tight">
                A Space for Meetings and Gatherings.
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                Host your corporate seminars, workshops, executive meetings, and private celebrations in our professionally appointed conference hall. Equipped with comfortable seating and climate control, it provides the ideal productive environment for your events.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => onOpenBooking('Conference Hall Enquiry')}
                  className="px-8 py-3.5 bg-[#0B132B] hover:bg-[#152248] text-white font-semibold text-xs uppercase tracking-wider rounded-xl transition-colors shadow-md"
                >
                  Enquire About Conference Hall
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* G. GALLERY PREVIEW */}
      <section className="py-24 bg-[#FAF7F2] border-t border-[#EADBCA]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Visual Journey</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0B132B]">
              Gallery Preview
            </h2>
            <p className="text-slate-600">
              A glimpse into the luxurious ambiance, elegant interiors, and world-class facilities at Advent Luxury Hotel & Suites.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_ITEMS.slice(0, 6).map((item) => (
              <div
                key={item.id}
                onClick={() => onOpenLightbox(item)}
                className="relative group rounded-2xl overflow-hidden shadow-md cursor-pointer h-72 bg-slate-900 border border-[#EADBCA]/60"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                {'isReal' in item && item.isReal && (
                  <div className="absolute top-3 left-3 z-10">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#0B132B]/85 text-[#D4AF37] border border-[#D4AF37]/50 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md shadow-md">
                      Actual Photo
                    </span>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                  <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">{item.category}</span>
                  <h3 className="text-lg font-serif font-bold text-white">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => { setCurrentPage('gallery'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="px-8 py-3.5 bg-[#0B132B] hover:bg-[#152248] text-white font-medium text-xs uppercase tracking-wider rounded-xl shadow-md transition-colors"
            >
              View Full Gallery
            </button>
          </div>
        </div>
      </section>

      {/* H. LOCATION SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Location & Access</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0B132B] leading-tight">
                Find Us at Abule Egba, Lagos.
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                Advent Luxury Hotel & Suites is strategically located for easy accessibility within Lagos, offering a secure, serene retreat while remaining close to major business and transportation hubs.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#0B132B]/10 flex items-center justify-center text-[#0B132B] shrink-0 mt-1">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Physical Address</h4>
                    <p className="text-sm text-slate-600">{HOTEL_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#0B132B]/10 flex items-center justify-center text-[#0B132B] shrink-0 mt-1">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Telephone & WhatsApp</h4>
                    <p className="text-sm text-slate-600">{HOTEL_INFO.phone}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  href={HOTEL_INFO.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-[#0B132B] hover:bg-[#152248] text-white text-xs font-semibold uppercase tracking-wider rounded-xl shadow-md transition-colors flex items-center gap-2"
                >
                  <MapPin className="w-4 h-4 text-[#D4AF37]" />
                  <span>Get Google Maps Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="bg-slate-100 rounded-2xl overflow-hidden shadow-xl p-8 border border-slate-200 text-center space-y-6">
              <div className="w-16 h-16 bg-[#0B132B] text-[#D4AF37] rounded-full flex items-center justify-center mx-auto text-2xl font-serif font-bold">
                A
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#0B132B]">Advent Luxury Hotel & Suites</h3>
              <p className="text-sm text-slate-600">
                Open 24 hours daily, Monday through Sunday. Our front desk team is always ready to welcome you.
              </p>
              <div className="pt-2">
                <a
                  href={`tel:${HOTEL_INFO.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 w-full py-3 bg-[#D4AF37] hover:bg-[#e0bc40] text-[#0B132B] font-semibold text-sm rounded-xl shadow-md transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Front Desk Now</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* I. FINAL HOMEPAGE CTA */}
      <section className="py-20 bg-[#0B132B] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Your Next Comfortable Stay Starts Here.
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto text-sm sm:text-base">
            Get in touch with Advent Luxury Hotel & Suites to make an enquiry about accommodation, dining, relaxation or our facilities.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => { setCurrentPage('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="w-full sm:w-auto px-8 py-3.5 bg-white text-[#0B132B] hover:bg-slate-100 font-semibold text-xs uppercase tracking-wider rounded-xl transition-colors shadow-lg"
            >
              Contact Us
            </button>
            <a
              href={HOTEL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs uppercase tracking-wider rounded-xl transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              <span>WhatsApp Enquiry</span>
            </a>
            <a
              href={`tel:${HOTEL_INFO.phoneRaw}`}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#D4AF37] hover:bg-[#e0bc40] text-[#0B132B] font-semibold text-xs uppercase tracking-wider rounded-xl transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call The Hotel</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
