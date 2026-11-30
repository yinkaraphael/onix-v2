import React, { useState, useEffect } from 'react';
import { PageRoute } from '../utils/routes';
import { EntranceSection } from '../components/EntranceSection';
import {
  OnixLocationMap,
  ONIX_LOCATIONS,
  OnixSiteLocation,
} from '../components/OnixLocationMap';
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
  Headphones,
  Building2,
  Mail,
  Phone,
} from 'lucide-react';

interface ContactPageProps {
  initialNotes?: string;
  onNavigate: (page: PageRoute) => void;
  onOpenTourModal: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  initialNotes = '',
  onOpenTourModal,
}) => {
  const [selectedSite, setSelectedSite] = useState<OnixSiteLocation>(ONIX_LOCATIONS[0]);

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

  const jumpToFormWithTopic = (topic: string) => {
    setFormData((prev) => ({ ...prev, interest: topic }));
    setSubmitted(false);
    const el = document.getElementById('contact-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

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
    <div className="space-y-0">
      {/* 1. Top Split Map & Locations Section (equal height columns, borderless cards) */}
      <section className="bg-[#F4F5F7] py-14 sm:py-18 lg:py-24">
        <EntranceSection className="max-w-7xl 2xl:max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left: Google Maps View + Floating Card + Site Switcher matching right column height */}
            <div className="lg:col-span-6 flex flex-col">
              <OnixLocationMap
                selectedSite={selectedSite}
                onSelectSite={setSelectedSite}
              />
            </div>

            {/* Right: Find our hubs + Clickable Site Details */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-sm sm:text-base font-bold text-[#B12D24] tracking-wide">
                  Accra &amp; Dakar
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-[52px] font-extrabold text-slate-900 font-['Montserrat',sans-serif] tracking-tight text-balance leading-[1.1]">
                  Find our data centre hubs
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Visit our Uptime Institute Tier IV Constructed Facility in Amrahia-Katamanso, meet our team at our Accra head office, or connect with our Dakar 2Africa landing station operation.
                </p>
              </div>

              <div className="space-y-3 pt-1">
                {ONIX_LOCATIONS.map((site) => {
                  const isSelected = selectedSite.id === site.id;
                  return (
                    <button
                      key={site.id}
                      type="button"
                      onClick={() => setSelectedSite(site)}
                      className={`w-full text-left flex items-start gap-4 p-4 rounded-2xl transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B12D24] ${
                        isSelected
                          ? 'bg-white shadow-sm'
                          : 'bg-white/65 hover:bg-white'
                      }`}
                    >
                      <div
                        className="w-10 h-10 rounded-xl bg-[#F4F5F7] flex items-center justify-center shrink-0 mt-0.5"
                        style={{ color: site.accentColor }}
                      >
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div className="space-y-0.5 min-w-0">
                        <div className="font-bold text-slate-900 text-sm sm:text-base font-['Montserrat',sans-serif]">
                          {site.title}
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {site.address}
                        </p>
                        {site.phone && (
                          <div className="text-xs sm:text-sm font-semibold text-slate-800 pt-0.5">
                            {site.phone}
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </EntranceSection>
      </section>

      {/* 2. "We're here to help" 3-Card Triage + Enquiry Form (borderless cards) */}
      <section className="py-16 sm:py-20 lg:py-28 bg-white">
        <EntranceSection className="max-w-7xl 2xl:max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-12 space-y-14 lg:space-y-18">
          {/* Header Block */}
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-bold text-[#B12D24] tracking-wide">
              Contact
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 font-['Montserrat',sans-serif] tracking-tight text-balance">
              We&apos;re here to help
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Reach the right Onix team directly — whether you need remote hands support, colocation scoping, or a guided facility walkthrough.
            </p>
          </div>

          {/* 3 Clean Action Cards (no outlines) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Technical Support */}
            <div className="bg-[#F8F9FA] rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-white text-[#243F87] flex items-center justify-center">
                  <Headphones className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-['Montserrat',sans-serif]">
                    Engineering &amp; Remote Hands
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Coordinate power cycles, Meet-Me Room fiber patching, and physical rack support with our on-site engineers.
                  </p>
                </div>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => jumpToFormWithTopic('Remote hands & operations')}
                  className="min-h-[44px] px-5 py-2.5 bg-[#243F87] hover:bg-black text-white rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#243F87]"
                >
                  Request support
                </button>
              </div>
            </div>

            {/* Card 2: Colocation & Commercial */}
            <div className="bg-[#F8F9FA] rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-white text-[#B12D24] flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-['Montserrat',sans-serif]">
                    Colocation &amp; Sales
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Scope single locking racks, multi-rack pods, or private cages in Accra, or 2Africa capacity in Dakar.
                  </p>
                </div>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => jumpToFormWithTopic('Colocation (racks and cages)')}
                  className="min-h-[44px] px-5 py-2.5 bg-[#B12D24] hover:bg-black text-white rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B12D24]"
                >
                  Scope a deployment
                </button>
              </div>
            </div>

            {/* Card 3: Facility Walkthrough */}
            <div className="bg-[#F8F9FA] rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-white text-slate-900 flex items-center justify-center">
                  <Calendar className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-['Montserrat',sans-serif]">
                    Facility &amp; Audit Tours
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Schedule a guided walkthrough at Onix Accra #1 in person or via live video for your technical and audit teams.
                  </p>
                </div>
              </div>
              <div>
                <button
                  type="button"
                  onClick={onOpenTourModal}
                  className="min-h-[44px] px-5 py-2.5 bg-[#151515] hover:bg-[#B12D24] text-white rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                >
                  Request a tour
                </button>
              </div>
            </div>
          </div>

          {/* Direct Reach Strip (no outline) */}
          <div className="bg-[#F4F5F7] rounded-2xl p-6 sm:p-7 flex flex-wrap items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-6 sm:gap-8 text-sm sm:text-base">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#B12D24] shrink-0" />
                <span className="text-slate-600 font-medium">Accra:</span>
                <a
                  href={ACCRA_TEL}
                  className="font-bold text-slate-900 hover:text-[#B12D24] transition-colors"
                >
                  {ACCRA_PHONE}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#243F87] shrink-0" />
                <span className="text-slate-600 font-medium">Dakar:</span>
                <a
                  href={DAKAR_TEL}
                  className="font-bold text-slate-900 hover:text-[#B12D24] transition-colors"
                >
                  {DAKAR_PHONE}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-700 shrink-0" />
                <a
                  href="mailto:info@onixdatacentres.com"
                  className="font-semibold text-slate-900 hover:text-[#B12D24] transition-colors"
                >
                  info@onixdatacentres.com
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={ACCRA_WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-full text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp Accra</span>
              </a>
              <a
                href={DAKAR_WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#243F87] hover:bg-slate-900 text-white rounded-full text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp Dakar</span>
              </a>
            </div>
          </div>

          {/* Enquiry Form + What Happens Next (no card outlines) */}
          <div id="contact-form" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Form */}
            <div className="lg:col-span-7 bg-[#F8F9FA] rounded-3xl p-7 sm:p-10">
              {submitted ? (
                <div className="py-10 text-center space-y-5">
                  <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-700">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 font-['Montserrat',sans-serif]">
                    Enquiry recorded in preview
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto leading-relaxed">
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
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="min-h-[44px] px-7 py-3 bg-slate-900 hover:bg-black text-white rounded-full text-sm font-semibold transition-colors cursor-pointer"
                    >
                      Edit or start another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 font-['Montserrat',sans-serif]">
                      Send an enquiry
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 mt-1">
                      Share your facility, rack, or interconnection goals and our team will follow up.
                    </p>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="p-4 bg-red-50 text-sm text-red-800 rounded-xl"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-800 mb-1.5">
                        Full Name <span className="text-[#B12D24]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Ama Darko"
                        className="w-full min-h-[44px] px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B12D24]"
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
                        className="w-full min-h-[44px] px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B12D24]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-semibold text-slate-800 mb-1.5">
                        Work Email <span className="text-[#B12D24]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full min-h-[44px] px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B12D24]"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-sm font-semibold text-slate-800 mb-1.5">
                        Phone or WhatsApp <span className="text-slate-500 font-normal">(Optional)</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+233 50 000 0000"
                        className="w-full min-h-[44px] px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B12D24]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-interest" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Topic <span className="text-[#B12D24]">*</span>
                    </label>
                    <select
                      id="contact-interest"
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full min-h-[44px] px-4 py-2.5 border border-slate-300 rounded-xl text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B12D24] bg-white cursor-pointer"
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
                      Project requirements or questions
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share what you want to discuss (site preference, estimated racks, connectivity, compliance review)..."
                      className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B12D24] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[48px] py-3.5 px-6 bg-[#B12D24] hover:bg-black text-white font-semibold rounded-full text-base transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4 shrink-0" />
                    <span>Talk to our team</span>
                  </button>
                </form>
              )}
            </div>

            {/* Right Sidebar: What happens next (no outline) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#F8F9FA] rounded-3xl p-7 sm:p-8 space-y-5">
                <p className="text-xs font-bold tracking-wide text-[#B12D24]">
                  What happens next
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-['Montserrat',sans-serif]">
                  How an enquiry moves forward
                </h3>
                <ol className="space-y-4 text-sm sm:text-base">
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      1
                    </span>
                    <span className="text-slate-700 leading-relaxed">
                      Our team reviews your message and routes it to the appropriate engineering or commercial lead for Accra or Dakar.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      2
                    </span>
                    <span className="text-slate-700 leading-relaxed">
                      We schedule a discovery conversation and, if useful, an in-person or live video walkthrough of the facility.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#B12D24] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      3
                    </span>
                    <span className="text-slate-700 leading-relaxed">
                      You receive a scoped proposal reflecting your requested site, rack footprint, power requirements, and SLA terms.
                    </span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </EntranceSection>
      </section>
    </div>
  );
};
