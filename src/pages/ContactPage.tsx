import React, { useState } from 'react';
import { HOTEL_INFO, WEEKLY_SCHEDULE } from '../data/hotelData';
import { MapPin, Phone, Clock, Mail, ExternalLink, Send, CheckCircle, Calendar } from 'lucide-react';

export default function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [enquiryType, setEnquiryType] = useState('Accommodation');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text = `Hello Advent Luxury Hotel & Suites. I have a general enquiry.\n\nName: ${fullName}\nPhone: ${phone}\nEmail: ${email || 'Not provided'}\nEnquiry Type: ${enquiryType}\nMessage: ${message}\n\nKindly respond at your earliest convenience. Thank you.`;

    const encoded = encodeURIComponent(text);
    const url = `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encoded}`;
    setWhatsappUrl(url);
    setSubmitted(true);
  };

  return (
    <div className="bg-white text-slate-900">
      
      {/* Header Banner */}
      <section className="bg-[#0B132B] text-white py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src="/assets/aistudio/IMG_20261215_201404_705_f933537c.jpg"
            alt="Advent Luxury Hotel Contact & Location"
            className="w-full h-full object-cover"
            style={{ objectPosition: 'center 18%' }}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B132B]/90 via-[#0B132B]/85 to-[#0B132B]"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">Get in Touch</span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold">Contact & Location</h1>
          <p className="text-slate-300 max-w-xl mx-auto text-sm sm:text-base">
            We are open 24 hours daily, Monday through Sunday, to assist you with accommodation, dining, and facility enquiries.
          </p>
        </div>
      </section>

      {/* Content Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Left: Contact Info & Schedule */}
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">Advent Luxury Hotel & Suites</span>
                <h2 className="text-3xl font-serif font-bold text-[#0B132B]">We Look Forward to Welcoming You</h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Have questions about our rooms, apartments, restaurant, or conference facilities? Reach out to our front desk team using any of the contact channels below.
                </p>
              </div>

              <div className="space-y-6 pt-2">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#0B132B] text-[#D4AF37] flex items-center justify-center shrink-0 shadow-md">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg text-slate-900">Physical Address</h3>
                    <p className="text-sm text-slate-600 mt-0.5">{HOTEL_INFO.address}</p>
                    <a
                      href={HOTEL_INFO.mapDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B132B] hover:text-[#D4AF37] mt-2"
                    >
                      <span>Get Google Maps Directions</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#0B132B] text-[#D4AF37] flex items-center justify-center shrink-0 shadow-md">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg text-slate-900">Telephone & WhatsApp</h3>
                    <p className="text-sm text-slate-600 mt-0.5">{HOTEL_INFO.phone}</p>
                    <a
                      href={`tel:${HOTEL_INFO.phoneRaw}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B132B] hover:text-[#D4AF37] mt-2"
                    >
                      <span>Call Front Desk Now</span>
                    </a>
                  </div>
                </div>

                {/* Exact Schedule Card matching verified business hours */}
                <div className="bg-[#FAF7F2] p-6 rounded-2xl border border-[#EADBCA] shadow-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#0B132B] text-[#D4AF37] flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-lg text-slate-900">Opening Hours & Schedule</h3>
                      <p className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        Open Now • 24 Hours Daily
                      </p>
                    </div>
                  </div>

                  <div className="divide-y divide-[#EADBCA] text-sm">
                    {WEEKLY_SCHEDULE.map((item) => (
                      <div key={item.day} className="py-2.5 flex items-center justify-between">
                        <span className="font-medium text-slate-800">{item.day}</span>
                        <span className="text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-md text-xs">
                          {item.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="bg-[#FAF7F2] p-8 sm:p-10 rounded-3xl border border-[#EADBCA] shadow-xl">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-[#0B132B] mb-2">Send Us an Enquiry</h3>
                    <p className="text-xs text-slate-500">Fill out the form below to connect directly with management via WhatsApp.</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B132B]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+234 ..."
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B132B]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                          Email Address (Optional)
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B132B]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Enquiry Type *
                      </label>
                      <select
                        value={enquiryType}
                        onChange={(e) => setEnquiryType(e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B132B]"
                      >
                        <option value="Accommodation">Accommodation / Hotel Room</option>
                        <option value="Luxury Apartments">Luxury Apartments</option>
                        <option value="Restaurant & Bar">Restaurant & Bar</option>
                        <option value="Private Lounge">Private Lounge</option>
                        <option value="Conference Hall">Conference Hall</option>
                        <option value="Swimming Pool">Swimming Pool</option>
                        <option value="General Enquiry">General Enquiry</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                        Message *
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Type your message or enquiry details..."
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B132B]"
                      ></textarea>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 bg-[#0B132B] hover:bg-[#152248] text-white font-medium text-xs uppercase tracking-wider rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Generate WhatsApp Message</span>
                    <Send className="w-4 h-4 text-[#D4AF37]" />
                  </button>
                </form>
              ) : (
                <div className="text-center py-12 space-y-6">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-slate-900">Enquiry Ready!</h3>
                  <p className="text-sm text-slate-600 max-w-sm mx-auto">
                    Your message has been formatted successfully for Advent Luxury Hotel & Suites. Click below to open WhatsApp and send it to management.
                  </p>

                  <div className="pt-4 flex flex-col gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Open WhatsApp Now</span>
                    </a>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="py-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
                    >
                      Send another enquiry
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
