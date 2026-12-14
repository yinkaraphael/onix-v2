import React, { useState, useEffect } from 'react';
import { PageRoute } from '../utils/routes';
import { EntranceSection } from '../components/EntranceSection';
import {
  ACCRA_PHONE,
  ACCRA_TEL,
  ACCRA_WHATSAPP,
  DAKAR_PHONE,
  DAKAR_TEL,
  DAKAR_WHATSAPP,
} from '../data/siteContent';
import {
  MessageCircle,
  Send,
  CheckCircle2,
  Calendar,
  MapPin,
  Phone,
  ArrowUpRight,
} from 'lucide-react';

interface ContactPageProps {
  initialNotes?: string;
  onNavigate: (page: PageRoute) => void;
  onOpenTourModal: () => void;
}

const HUB_LOCATIONS = [
  {
    id: 'accra-facility',
    label: 'Accra Facility',
    title: 'Onix Accra #1 (Tier IV Facility)',
    address: 'Amrahia-Katamanso, towards Dodowa, Greater Accra, Ghana',
    phone: ACCRA_PHONE,
    tel: ACCRA_TEL,
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      'Onix Data Centre Amrahia-Katamanso Dodowa Road Accra Ghana'
    )}`,
  },
  {
    id: 'accra-office',
    label: 'Head Office',
    title: 'Onix Data Centres Head Office',
    address: 'Shalom Villas, 3d, Onyasia Crescent, Accra, Ghana',
    phone: ACCRA_PHONE,
    tel: ACCRA_TEL,
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      'Shalom Villas Onyasia Crescent Accra Ghana'
    )}`,
  },
  {
    id: 'dakar-station',
    label: 'Dakar (2Africa)',
    title: 'Onix Dakar · 2Africa Cable Landing',
    address: '2Africa Cable Landing Station, Dakar, Senegal',
    phone: DAKAR_PHONE,
    tel: DAKAR_TEL,
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      'Dakar Senegal'
    )}`,
  },
];

export const ContactPage: React.FC<ContactPageProps> = ({
  initialNotes = '',
  onOpenTourModal,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    organisation: '',
    email: '',
    phone: '',
    interest: 'Colocation (racks and cages)',
    message: initialNotes || '',
  });

  useEffect(() => {
    if (initialNotes) {
      setFormData((prev) => ({ ...prev, message: initialNotes }));
    }
  }, [initialNotes]);

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.organisation.trim() || !formData.email.trim()) {
      setErrorMsg('Please complete all required fields.');
      return;
    }
    if (!formData.email.includes('@')) {
      setErrorMsg('Please provide a valid work email.');
      return;
    }

    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <div className="bg-white">
      {/* 1. Minimalistic Flat Contact Panel */}
      <section className="bg-white pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24">
        <EntranceSection className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="bg-[#F4F5F7] border border-slate-200/80 rounded-3xl p-6 sm:p-10 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left Column: Direct Contact Info */}
              <div className="lg:col-span-5 space-y-8">
                <div className="space-y-4">
                  <span className="inline-flex items-center px-3.5 py-1 rounded-full border border-[#B12D24]/35 bg-white text-xs font-bold tracking-wide text-[#B12D24]">
                    Contact Us
                  </span>

                  <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-slate-900 font-['Montserrat',sans-serif] tracking-tight leading-[1.08] text-balance">
                    We&apos;re here to help
                  </h1>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Questions about Tier IV colocation in Accra, 2Africa landing capacity in Dakar, or remote hands support? Reach our team directly.
                  </p>
                </div>

                {/* Flat Vertical Contact Methods */}
                <div className="space-y-6 pt-1">
                  {/* Chat with us */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-white border border-slate-200/90 text-slate-800 flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="font-bold text-slate-900 font-['Montserrat',sans-serif]">
                        Chat with us
                      </div>
                      <p className="text-slate-600 leading-snug">
                        <a
                          href="mailto:info@onixdatacentres.com"
                          className="hover:text-[#B12D24] transition-colors font-medium text-slate-700"
                        >
                          info@onixdatacentres.com
                        </a>
                      </p>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-xs font-semibold">
                        <a
                          href={ACCRA_WHATSAPP}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#B12D24] hover:text-black transition-colors"
                        >
                          WhatsApp Accra
                        </a>
                        <span className="text-slate-300" aria-hidden="true">·</span>
                        <a
                          href={DAKAR_WHATSAPP}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#243F87] hover:text-black transition-colors"
                        >
                          WhatsApp Dakar
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Call us */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-white border border-slate-200/90 text-slate-800 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="space-y-1 text-sm tabular-nums">
                      <div className="font-bold text-slate-900 font-['Montserrat',sans-serif]">
                        Call us
                      </div>
                      <p className="text-slate-600 leading-snug">
                        Accra:{' '}
                        <a
                          href={ACCRA_TEL}
                          className="font-semibold text-slate-800 hover:text-[#B12D24] transition-colors"
                        >
                          {ACCRA_PHONE}
                        </a>
                      </p>
                      <p className="text-slate-600 leading-snug">
                        Dakar:{' '}
                        <a
                          href={DAKAR_TEL}
                          className="font-semibold text-slate-800 hover:text-[#B12D24] transition-colors"
                        >
                          {DAKAR_PHONE}
                        </a>
                      </p>
                    </div>
                  </div>

                  {/* Visit us */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-white border border-slate-200/90 text-slate-800 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5 text-sm">
                      <div className="font-bold text-slate-900 font-['Montserrat',sans-serif]">
                        Visit us
                      </div>
                      <p className="text-slate-600 leading-relaxed">
                        Amrahia-Katamanso, Accra · 2Africa Landing, Dakar
                      </p>
                      <button
                        type="button"
                        onClick={onOpenTourModal}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B12D24] hover:text-black transition-colors cursor-pointer"
                      >
                        <Calendar className="w-3.5 h-3.5 shrink-0" />
                        <span>Request a guided tour</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Clean Minimalist Enquiry Form */}
              <div id="contact-form" className="lg:col-span-7 scroll-mt-24">
                {submitted ? (
                  <div className="bg-white border border-slate-200/90 rounded-2xl p-8 sm:p-10 text-center space-y-5">
                    <div className="w-14 h-14 bg-emerald-50 border border-emerald-200/70 rounded-full flex items-center justify-center mx-auto text-emerald-700">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 font-['Montserrat',sans-serif]">
                      Enquiry recorded in preview
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
                      Thank you, <span className="font-semibold text-slate-900">{formData.name}</span>. When connected to Onix&apos;s live form backend, our team will reply to <span className="font-semibold text-slate-900">{formData.email}</span> to follow up on your requirements. This preview site does not send or store form submissions.
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600">
                      To reach us directly now, email{' '}
                      <a href="mailto:info@onixdatacentres.com" className="font-semibold text-[#B12D24] hover:underline">
                        info@onixdatacentres.com
                      </a>{' '}
                      or call{' '}
                      <a href={ACCRA_TEL} className="font-semibold text-slate-900 hover:underline">
                        {ACCRA_PHONE}
                      </a>
                      .
                    </p>
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="min-h-[44px] px-7 py-3 bg-[#151515] hover:bg-[#B12D24] text-white rounded-full text-sm font-semibold transition-colors cursor-pointer"
                      >
                        Edit or start another enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    {errorMsg && (
                      <div
                        role="alert"
                        className="p-4 bg-red-50 border border-red-200 text-sm text-red-800 rounded-xl"
                      >
                        {errorMsg}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-800 mb-1.5">
                          Your Name <span className="text-[#B12D24]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Ama Darko"
                          className="w-full min-h-[46px] px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#B12D24]"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-org" className="block text-sm font-semibold text-slate-800 mb-1.5">
                          Organisation <span className="text-[#B12D24]">*</span>
                        </label>
                        <input
                          id="contact-org"
                          type="text"
                          required
                          value={formData.organisation}
                          onChange={(e) => setFormData({ ...formData, organisation: e.target.value })}
                          placeholder="Company or Institution"
                          className="w-full min-h-[46px] px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#B12D24]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-email" className="block text-sm font-semibold text-slate-800 mb-1.5">
                          Email <span className="text-[#B12D24]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@company.com"
                          className="w-full min-h-[46px] px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#B12D24]"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-phone" className="block text-sm font-semibold text-slate-800 mb-1.5">
                          Phone <span className="text-slate-500 font-normal">(optional)</span>
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+233 50 000 0000"
                          className="w-full min-h-[46px] px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#B12D24]"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-interest" className="block text-sm font-semibold text-slate-800 mb-1.5">
                        Subject
                      </label>
                      <select
                        id="contact-interest"
                        value={formData.interest}
                        onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                        className="w-full min-h-[46px] px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm sm:text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B12D24] cursor-pointer"
                      >
                        <option value="Colocation (racks and cages)">Colocation (racks and cages)</option>
                        <option value="Interconnection (Meet-Me Room)">Interconnection (Meet-Me Room &amp; LINX Accra)</option>
                        <option value="Remote hands & operations">Remote hands &amp; operations</option>
                        <option value="Dakar 2Africa colocation">Dakar (Senegal) 2Africa landing station colocation</option>
                        <option value="Compliance or audit tour">Compliance or audit walkthrough</option>
                        <option value="General enquiry">General enquiry</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-sm font-semibold text-slate-800 mb-1.5">
                        Your Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Share what you would like to discuss (site preference, estimated racks, connectivity, compliance review)..."
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#B12D24] resize-none"
                      />
                    </div>

                    <div className="pt-1">
                      <button
                        type="submit"
                        className="min-h-[46px] px-7 py-3 bg-[#B12D24] hover:bg-black text-white font-semibold rounded-full text-sm sm:text-base transition-colors inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B12D24] focus-visible:ring-offset-2"
                      >
                        <span>Send message</span>
                        <Send className="w-4 h-4 shrink-0" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </EntranceSection>
      </section>

      {/* 2. Flat Locations Overview */}
      <section className="bg-white pb-16 sm:pb-24">
        <EntranceSection className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-['Montserrat',sans-serif]">
              Our locations
            </h2>
            <p className="text-sm text-slate-500">
              Tier IV Constructed Facility applies to Onix Accra #1, Phase 1 only.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HUB_LOCATIONS.map((site) => (
              <div
                key={site.id}
                className="bg-[#F8F9FA] border border-slate-200/80 rounded-2xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {site.label}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 font-['Montserrat',sans-serif] leading-snug">
                    {site.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {site.address}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between gap-3 text-xs sm:text-sm">
                  <a
                    href={site.tel}
                    className="font-semibold text-slate-800 hover:text-[#B12D24] transition-colors tabular-nums"
                  >
                    {site.phone}
                  </a>
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#B12D24] hover:text-black transition-colors whitespace-nowrap"
                  >
                    <span>Directions</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </EntranceSection>
      </section>
    </div>
  );
};
