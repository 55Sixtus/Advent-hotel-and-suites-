import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import LightboxModal from './components/LightboxModal';
import WhatsAppButton from './components/WhatsAppButton';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AccommodationPage from './pages/AccommodationPage';
import FacilitiesPage from './pages/FacilitiesPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';

import { GALLERY_ITEMS } from './data/hotelData';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedAccommodation, setSelectedAccommodation] = useState('Hotel Room');
  const [lightboxItem, setLightboxItem] = useState<any>(null);

  const handleOpenBooking = (accommodation = 'Hotel Room') => {
    setSelectedAccommodation(accommodation);
    setBookingModalOpen(true);
  };

  const handleOpenLightbox = (item: any) => {
    setLightboxItem(item);
  };

  const handleNextLightbox = () => {
    if (!lightboxItem) return;
    const currentIndex = GALLERY_ITEMS.findIndex(g => g.id === lightboxItem.id);
    if (currentIndex !== -1) {
      const nextIndex = (currentIndex + 1) % GALLERY_ITEMS.length;
      setLightboxItem(GALLERY_ITEMS[nextIndex]);
    }
  };

  const handlePrevLightbox = () => {
    if (!lightboxItem) return;
    const currentIndex = GALLERY_ITEMS.findIndex(g => g.id === lightboxItem.id);
    if (currentIndex !== -1) {
      const prevIndex = (currentIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      setLightboxItem(GALLERY_ITEMS[prevIndex]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans selection:bg-[#D4AF37] selection:text-[#0B132B]">
      
      {/* Top Navbar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            setCurrentPage={setCurrentPage}
            onOpenBooking={handleOpenBooking}
            onOpenLightbox={handleOpenLightbox}
          />
        )}
        {currentPage === 'about' && (
          <AboutPage
            onOpenBooking={() => handleOpenBooking()}
          />
        )}
        {currentPage === 'accommodation' && (
          <AccommodationPage
            onOpenBooking={handleOpenBooking}
          />
        )}
        {currentPage === 'facilities' && (
          <FacilitiesPage
            onOpenBooking={handleOpenBooking}
          />
        )}
        {currentPage === 'gallery' && (
          <GalleryPage
            onOpenLightbox={handleOpenLightbox}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage />
        )}
      </main>

      {/* Footer */}
      <Footer
        setCurrentPage={setCurrentPage}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Floating WhatsApp Button */}
      <WhatsAppButton />

      {/* Booking Enquiry Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        defaultAccommodation={selectedAccommodation}
      />

      {/* Lightbox Modal */}
      <LightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
        onNext={handleNextLightbox}
        onPrev={handlePrevLightbox}
      />

    </div>
  );
}
