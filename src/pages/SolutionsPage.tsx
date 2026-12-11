import React, { useEffect } from 'react';
import { PageRoute } from '../utils/routes';
import { getAssetUrl } from '../utils/assets';
import { PageEndBlock } from '../components/PageEndBlock';
import { CostEstimator } from '../components/CostEstimator';
import { EntranceSection } from '../components/EntranceSection';
import { LINX_ACCRA_URL, UPTIME_ACCRA_URL } from '../data/siteContent';
import {
  Server,
  Network,
  Shuffle,
  Headphones,
  Briefcase,
  Sun,
  ExternalLink,
  Calendar,
  ArrowDown,
} from 'lucide-react';

interface SolutionsPageProps {
  onNavigate: (page: PageRoute, hash?: string, notes?: string) => void;
  onOpenTourModal: () => void;
  targetHash?: string;
}

const HERO_FACILITY_SLIDES = [
  {
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-62_4acb453c.jpg',
    alt: 'Cold-aisle containment corridor with perforated raised-floor airflow inside Onix Accra',
  },
  {
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-61_2abbcde5.jpg',
    alt: 'Data hall server rack corridor and overhead dual-path cable trays at Onix Accra',
  },
  {
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-50_1df3707e.jpg',
    alt: 'Ground-mounted solar PV array beside the Onix Accra facility building',
  },
  {
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-80_3d08c0db.jpg',
    alt: 'Eaton static UPS unit feeding critical IT load paths at Onix Accra',
  },
  {
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-88_ce9b0223.jpg',
    alt: 'Controlled biometric access airlock portal into technical zones at Onix Accra',
  },
  {
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-3_a13d367f.jpg',
    alt: 'Onix Accra campus courtyard, operations block, and perimeter gatehouse',
  },
];

export const SolutionsPage: React.FC<SolutionsPageProps> = ({
  onNavigate,
  onOpenTourModal,
  targetHash,
}) => {
  const [activeSlideIndex, setActiveSlideIndex] = React.useState(0);

  useEffect(() => {
    if (targetHash) {
      const el = document.getElementById(targetHash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [targetHash]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const interval = setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % HERO_FACILITY_SLIDES.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-0 bg-white">
      {/* Full-Screen Hero Header with Facility Slideshow */}
      <section className="relative -mt-16 sm:-mt-20 min-h-screen flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 bg-[#0B1222] text-white overflow-hidden">
        {HERO_FACILITY_SLIDES.map((slide, index) => {
          const isActive = index === activeSlideIndex;
          return (
            <img
              key={slide.src}
              src={getAssetUrl(slide.src)}
              alt={slide.alt}
              referrerPolicy="no-referrer"
              aria-hidden={!isActive}
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 hero-ken-burns' : 'opacity-0 pointer-events-none'
              }`}
            />
          );
        })}

        {/* Measured dark scrims ensuring WCAG AA contrast for white typography */}
        <div className="absolute inset-0 bg-[#09101D]/45" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#09101D]/88 via-[#09101D]/60 to-[#09101D]/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#09101D]/82 via-transparent to-[#09101D]/45"
          aria-hidden="true"
        />

        <EntranceSection className="relative z-10 w-full max-w-7xl 2xl:max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-12">
          <div className="max-w-4xl space-y-6">
            <p className="text-sm sm:text-base font-semibold tracking-wide text-slate-200">
              Colocation &amp; Infrastructure · Accra &amp; Dakar
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-[58px] font-extrabold text-white font-['Montserrat',sans-serif] tracking-tight text-balance leading-[1.08]">
              What you can deploy at Onix
            </h1>

            <p className="text-base sm:text-xl lg:text-2xl text-slate-100/90 leading-relaxed max-w-3xl">
              Colocation, carrier-neutral interconnection, remote hands, and business continuity space in Accra — plus carrier-neutral colocation at the 2Africa cable landing station in Dakar.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={onOpenTourModal}
                className="min-h-[48px] px-7 py-3.5 bg-[#B12D24] hover:bg-white text-white hover:text-black font-semibold rounded-full transition-colors text-base flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1222]"
              >
                <Calendar className="w-5 h-5 shrink-0" />
                <span>Request a tour</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('pricing')}
                className="min-h-[48px] px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-sm font-semibold rounded-full transition-colors text-base flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1222]"
              >
                <span>Scope a commercial quote</span>
                <ArrowDown className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </EntranceSection>

        {/* Subtle slideshow indicators */}
        <div
          className="absolute bottom-6 right-6 sm:bottom-8 sm:right-10 z-10 flex items-center gap-2"
          aria-label="Facility slideshow controls"
        >
          {HERO_FACILITY_SLIDES.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setActiveSlideIndex(index)}
              aria-label={`Show facility photo ${index + 1} of ${HERO_FACILITY_SLIDES.length}`}
              aria-current={index === activeSlideIndex ? 'true' : undefined}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                index === activeSlideIndex
                  ? 'w-7 bg-white'
                  : 'w-2.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Main Stacked Infrastructure Sections (+30% section height & padding, icons aligned directly to heading, alternating light grey / white) */}
      {/* 1. Colocation (Light Grey) */}
      <section
        id="colocation"
        className="scroll-mt-24 bg-[#F4F5F7] py-28 sm:py-32 lg:py-40 border-b border-slate-200/80"
      >
        <EntranceSection className="max-w-7xl 2xl:max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-12 space-y-10 sm:space-y-12">
          {/* Top Header Block: Icon aligned directly to Heading */}
          <div className="flex items-center gap-3.5 sm:gap-4 max-w-4xl">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-red-100 text-[#B12D24] flex items-center justify-center shrink-0">
              <Server className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 font-['Montserrat',sans-serif] tracking-tight leading-none">
              Colocation
            </h2>
          </div>

          {/* Content Below */}
          <div className="space-y-10">
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-4xl">
              Deploy single locking racks, multi-rack suites, or private cages in Onix Accra #1 (Phase 1 certified Tier IV Constructed Facility by Uptime Institute), or scope carrier-neutral colocation at the 2Africa cable landing station in Dakar. Applicable service-level agreements are agreed per facility and deployment contract.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 bg-white rounded-2xl border border-slate-200 divide-y md:divide-y-0 md:divide-x divide-slate-200 overflow-hidden">
              <div className="p-7 sm:p-10 space-y-3">
                <div className="text-xs font-semibold tracking-wide text-[#B12D24]">
                  Accra, Ghana
                </div>
                <h3 className="text-lg font-bold text-slate-900 font-['Montserrat',sans-serif]">
                  Onix Accra #1 · Phase 1 Tier IV Constructed Facility
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Single racks, contiguous rack pods, and dedicated cages engineered for fault-tolerant primary hosting and disaster recovery across West Africa.
                </p>
              </div>

              <div className="p-7 sm:p-10 space-y-3">
                <div className="text-xs font-semibold tracking-wide text-[#243F87]">
                  Dakar, Senegal
                </div>
                <h3 className="text-lg font-bold text-slate-900 font-['Montserrat',sans-serif]">
                  Carrier-neutral colocation at the 2Africa landing station
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Direct colocation footprint co-located with international subsea landing infrastructure in Dakar.
                </p>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 pt-2">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={onOpenTourModal}
                  className="min-h-[48px] px-7 py-3.5 bg-[#B12D24] hover:bg-black text-white border border-[#B12D24] hover:border-black font-semibold rounded-full transition-colors text-base flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B12D24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F5F7]"
                >
                  <Calendar className="w-5 h-5 shrink-0" />
                  <span>Request a tour</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('pricing')}
                  className="min-h-[48px] px-7 py-3.5 bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-semibold rounded-full transition-colors text-base flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F5F7]"
                >
                  <span>Scope a commercial quotation</span>
                  <ArrowDown className="w-4 h-4 shrink-0" />
                </button>
              </div>

              <a
                href={UPTIME_ACCRA_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[#B12D24] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B12D24] rounded"
              >
                <span>View Uptime Institute Tier IV record for Onix Accra #1, Phase 1</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </EntranceSection>
      </section>

      {/* 2. Interconnection (White) */}
      <section
        id="interconnection"
        className="scroll-mt-24 bg-white py-28 sm:py-32 lg:py-40 border-b border-slate-200/80"
      >
        <EntranceSection className="max-w-7xl 2xl:max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-12 space-y-10 sm:space-y-12">
          {/* Top Header Block: Icon aligned directly to Heading */}
          <div className="flex items-center gap-3.5 sm:gap-4 max-w-4xl">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-blue-100 text-[#243F87] flex items-center justify-center shrink-0">
              <Network className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 font-['Montserrat',sans-serif] tracking-tight leading-none">
              Interconnection
            </h2>
          </div>

          {/* Content Below */}
          <div className="space-y-10">
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-4xl">
              Our carrier-neutral Meet-Me Room lets you select your preferred network providers rather than relying on a single carrier. Dual diverse underground fiber duct entries connect external fiber routes cleanly into your rack.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 bg-[#F8F9FA] rounded-2xl border border-slate-200 divide-y md:divide-y-0 md:divide-x divide-slate-200 overflow-hidden">
              <div className="p-7 sm:p-9 space-y-2">
                <div className="text-base font-bold text-slate-900 font-['Montserrat',sans-serif]">
                  Carrier neutrality
                </div>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Direct commercial relationship with your chosen terrestrial and subsea network providers.
                </p>
              </div>

              <div className="p-7 sm:p-9 space-y-2">
                <div className="text-base font-bold text-slate-900 font-['Montserrat',sans-serif]">
                  Diverse paths
                </div>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Separated physical fiber entry vaults routing into the Accra facility and Meet-Me Room.
                </p>
              </div>

              <div className="p-7 sm:p-9 space-y-2">
                <div className="text-base font-bold text-slate-900 font-['Montserrat',sans-serif]">
                  Provisioning lead times
                </div>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Confirmed directly with engineering per cross-connect order and carrier circuit readiness.
                </p>
              </div>
            </div>
          </div>
        </EntranceSection>
      </section>

      {/* 3. Solar & layered power (Light Grey) */}
      <section
        id="solar-power"
        className="scroll-mt-24 bg-[#F4F5F7] py-28 sm:py-32 lg:py-40 border-b border-slate-200/80"
      >
        <EntranceSection className="max-w-7xl 2xl:max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-12 space-y-10 sm:space-y-12">
          {/* Top Header Block: Icon aligned directly to Heading */}
          <div className="flex items-center gap-3.5 sm:gap-4 max-w-4xl">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <Sun className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 font-['Montserrat',sans-serif] tracking-tight leading-none">
              Solar &amp; layered power
            </h2>
          </div>

          {/* Content Below */}
          <div className="space-y-10">
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-4xl">
              Ground-mounted solar panels on our Accra site feed into building power distribution alongside utility grid feeders, static UPS bridging, and standby diesel generators. Inspect the power plant and switchboards directly on your facility tour.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white rounded-2xl border border-slate-200 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 overflow-hidden">
              <div className="p-7 sm:p-8 space-y-2">
                <div className="text-sm sm:text-base font-bold text-slate-900">On-site solar</div>
                <p className="text-sm text-slate-600 leading-relaxed">Ground-mounted array feeding site power distribution.</p>
              </div>
              <div className="p-7 sm:p-8 space-y-2">
                <div className="text-sm sm:text-base font-bold text-slate-900">Utility feeders</div>
                <p className="text-sm text-slate-600 leading-relaxed">Monitored grid intake with automated disturbance detection.</p>
              </div>
              <div className="p-7 sm:p-8 space-y-2">
                <div className="text-sm sm:text-base font-bold text-slate-900">Static UPS</div>
                <p className="text-sm text-slate-600 leading-relaxed">Continuous clean power bridging with zero transfer gap to racks.</p>
              </div>
              <div className="p-7 sm:p-8 space-y-2">
                <div className="text-sm sm:text-base font-bold text-slate-900">Standby generators</div>
                <p className="text-sm text-slate-600 leading-relaxed">On-site diesel generation for extended grid outage endurance.</p>
              </div>
            </div>
          </div>
        </EntranceSection>
      </section>

      {/* 4. Internet exchange & peering (White) */}
      <section
        id="peering"
        className="scroll-mt-24 bg-white py-28 sm:py-32 lg:py-40 border-b border-slate-200/80"
      >
        <EntranceSection className="max-w-7xl 2xl:max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-12 space-y-10 sm:space-y-12">
          {/* Top Header Block: Icon aligned directly to Heading */}
          <div className="flex items-center gap-3.5 sm:gap-4 max-w-4xl">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-slate-200/80 text-slate-800 flex items-center justify-center shrink-0">
              <Shuffle className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 font-['Montserrat',sans-serif] tracking-tight leading-none">
              Internet exchange &amp; peering
            </h2>
          </div>

          {/* Content Below */}
          <div className="bg-[#F8F9FA] rounded-2xl border border-slate-200 p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl">
              With LINX Accra present at Onix, participating networks can keep domestic and regional traffic local inside Ghana instead of hair-pinning packets over international transit.
            </p>

            <a
              href={LINX_ACCRA_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-slate-200 hover:bg-slate-100 text-sm font-semibold text-[#243F87] transition-colors whitespace-nowrap shrink-0 self-start lg:self-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#243F87]"
            >
              <span>View LINX Accra page</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </EntranceSection>
      </section>

      {/* 5. Remote hands (Light Grey) */}
      <section
        id="remote-hands"
        className="scroll-mt-24 bg-[#F4F5F7] py-28 sm:py-32 lg:py-40 border-b border-slate-200/80"
      >
        <EntranceSection className="max-w-7xl 2xl:max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-12 space-y-10 sm:space-y-12">
          {/* Top Header Block: Icon aligned directly to Heading */}
          <div className="flex items-center gap-3.5 sm:gap-4 max-w-4xl">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <Headphones className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 font-['Montserrat',sans-serif] tracking-tight leading-none">
              Remote hands
            </h2>
          </div>

          {/* Content Below */}
          <div className="space-y-10">
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-4xl">
              Most clients visit during initial rack setup and then handle routine hardware interventions through authorised remote-hands requests with our Accra engineering team.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white rounded-2xl border border-slate-200 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 overflow-hidden">
              <div className="p-7 sm:p-8 space-y-2">
                <div className="text-base font-bold text-slate-900 font-['Montserrat',sans-serif]">
                  Power cycles
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Authorised hardware reboots and PDU port checks
                </p>
              </div>
              <div className="p-7 sm:p-8 space-y-2">
                <div className="text-base font-bold text-slate-900 font-['Montserrat',sans-serif]">
                  Component swaps
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Drives, PSUs, transceivers, and optical modules
                </p>
              </div>
              <div className="p-7 sm:p-8 space-y-2">
                <div className="text-base font-bold text-slate-900 font-['Montserrat',sans-serif]">
                  Patch checks
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Structured copper and fiber cabling verification
                </p>
              </div>
              <div className="p-7 sm:p-8 space-y-2">
                <div className="text-base font-bold text-slate-900 font-['Montserrat',sans-serif]">
                  Visual status
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Port status, front-panel alerts, and LED checks
                </p>
              </div>
            </div>
          </div>
        </EntranceSection>
      </section>

      {/* 6. Business continuity office (White — blends seamlessly into "What will it cost?" below) */}
      <section
        id="recovery-office"
        className="scroll-mt-24 bg-white pt-28 pb-24 sm:pt-32 sm:pb-28 lg:pt-40 lg:pb-32"
      >
        <EntranceSection className="max-w-7xl 2xl:max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-12 space-y-10 sm:space-y-12">
          {/* Top Header Block: Icon aligned directly to Heading */}
          <div className="flex items-center gap-3.5 sm:gap-4 max-w-4xl">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
              <Briefcase className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 font-['Montserrat',sans-serif] tracking-tight leading-none">
              Business continuity office
            </h2>
          </div>

          {/* Content Below */}
          <div className="bg-[#F8F9FA] rounded-2xl border border-slate-200 p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl">
              Dedicated business continuity office space at our Accra campus allows banking, fintech, and enterprise operations teams to work physically alongside their hosted infrastructure if a primary corporate office is disrupted. Workspace capacity and availability are scoped on tour.
            </p>

            <button
              type="button"
              onClick={onOpenTourModal}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 hover:bg-[#B12D24] text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 self-start lg:self-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
            >
              <span>Inspect continuity workspace on tour</span>
            </button>
          </div>

          <div className="pt-8 border-b border-slate-200" aria-hidden="true" />
        </EntranceSection>
      </section>

      {/* 7. Scoped Commercial Quotation on matching White canvas */}
      <section className="bg-white pt-4 pb-24 sm:pb-28 lg:pb-32">
        <EntranceSection className="max-w-7xl 2xl:max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-12">
          <CostEstimator
            onOpenTourModal={onOpenTourModal}
            onOpenContact={(notes) => onNavigate('contact', undefined, notes)}
          />
        </EntranceSection>
      </section>

      {/* Page-End Block */}
      <PageEndBlock
        onOpenTourModal={onOpenTourModal}
        onOpenContact={() => onNavigate('contact')}
        secondaryLabel="Talk to our team"
      />
    </div>
  );
};
