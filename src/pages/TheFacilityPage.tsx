import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { PageRoute } from '../utils/routes';
import { getAssetUrl } from '../utils/assets';
import { ProofStrip } from '../components/ProofStrip';
import { PageEndBlock } from '../components/PageEndBlock';
import { EntranceSection } from '../components/EntranceSection';
import {
  FACILITY_SPECS,
  UPTIME_ACCRA_URL,
  LINX_ACCRA_URL,
  TIER_COMPARISON_ROWS,
} from '../data/siteContent';
import { PowerStoryDiagram } from '../components/PowerStoryDiagram';
import {
  ShieldCheck,
  Wind,
  Lock,
  Network,
  Droplet,
  Maximize2,
  Calendar,
  MessageSquare,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  X,
  Expand,
} from 'lucide-react';

interface TheFacilityPageProps {
  onNavigate: (page: PageRoute, hash?: string, notes?: string) => void;
  onOpenTourModal: () => void;
  targetHash?: string;
}

type GalleryCategory = 'all' | 'hall-security' | 'power-solar' | 'fire-campus';

interface FacilityPhoto {
  id: string;
  src: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
}

const FACILITY_GALLERY: FacilityPhoto[] = [
  {
    id: 'hall-corridor-61',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-61_2abbcde5.jpg',
    title: 'Data hall server rack corridor and overhead dual-path cable trays',
    category: 'hall-security',
    categoryLabel: 'Data Hall & Security',
  },
  {
    id: 'cold-aisle-62',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-62_4acb453c.jpg',
    title: 'Cold-aisle containment corridor with perforated raised-floor airflow',
    category: 'hall-security',
    categoryLabel: 'Data Hall & Security',
  },
  {
    id: 'mantrap-91',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-91_82ca0222.jpg',
    title: 'Single-person security man-trap airlock and alarmed emergency exit',
    category: 'hall-security',
    categoryLabel: 'Data Hall & Security',
  },
  {
    id: 'mantrap-88',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-88_ce9b0223.jpg',
    title: 'Controlled biometric access airlock portal into technical zones',
    category: 'hall-security',
    categoryLabel: 'Data Hall & Security',
  },
  {
    id: 'cctv-28',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-28_fb772926.jpg',
    title: 'Perimeter CCTV surveillance mast and energised boundary security fence',
    category: 'hall-security',
    categoryLabel: 'Data Hall & Security',
  },
  {
    id: 'hall-safety-66',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-66_5387de73.jpg',
    title: 'Data hall perimeter fire point and continuous rack line',
    category: 'hall-security',
    categoryLabel: 'Data Hall & Security',
  },
  {
    id: 'ups-80',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-80_3d08c0db.jpg',
    title: 'Eaton static UPS unit feeding critical IT load paths',
    category: 'power-solar',
    categoryLabel: 'Power & Solar',
  },
  {
    id: 'batteries-83',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-83_53cecf0d.jpg',
    title: 'Dedicated static UPS battery bank for zero-break handover bridging',
    category: 'power-solar',
    categoryLabel: 'Power & Solar',
  },
  {
    id: 'switchgear-85',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-85_f46d3fb9.jpg',
    title: 'Protected high-capacity power distribution enclosure',
    category: 'power-solar',
    categoryLabel: 'Power & Solar',
  },
  {
    id: 'busbar-86',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-86_adfc544d.jpg',
    title: 'Main switchboard busbar terminations and feeder cabling',
    category: 'power-solar',
    categoryLabel: 'Power & Solar',
  },
  {
    id: 'solar-50',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-50_1df3707e.jpg',
    title: 'Ground-mounted solar PV array beside the Accra facility building',
    category: 'power-solar',
    categoryLabel: 'Power & Solar',
  },
  {
    id: 'solar-58',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-58_a3b9f071.jpg',
    title: 'Elevated view across the on-site solar generation field',
    category: 'power-solar',
    categoryLabel: 'Power & Solar',
  },
  {
    id: 'inverter-44',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-44_ee837156.jpg',
    title: 'Solar inverter room and yellow main AC distribution switchboards',
    category: 'power-solar',
    categoryLabel: 'Power & Solar',
  },
  {
    id: 'dc-strings-25',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-25_ea8fd2a1.jpg',
    title: 'Labelled DC solar string combiner terminations',
    category: 'power-solar',
    categoryLabel: 'Power & Solar',
  },
  {
    id: 'generators-4',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-4_fe776dc2.jpg',
    title: 'Separated Kohler-SDMO standby diesel generator bays',
    category: 'power-solar',
    categoryLabel: 'Power & Solar',
  },
  {
    id: 'argonite-75',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-75_102ed612.jpg',
    title: 'Caged Argonite inert-gas fire suppression cylinder banks',
    category: 'fire-campus',
    categoryLabel: 'Fire & Campus',
  },
  {
    id: 'argonite-92',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-92_bcc35cc4.jpg',
    title: 'Argonite suppression manifold piping and cylinder pressure gauges',
    category: 'fire-campus',
    categoryLabel: 'Fire & Campus',
  },
  {
    id: 'kidde-76',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-76_833f752e.jpg',
    title: 'Kidde fire suppression zone controls and armed maintenance switches',
    category: 'fire-campus',
    categoryLabel: 'Fire & Campus',
  },
  {
    id: 'campus-3',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-3_a13d367f.jpg',
    title: 'Onix Accra campus courtyard, operations block, and perimeter gatehouse',
    category: 'fire-campus',
    categoryLabel: 'Fire & Campus',
  },
  {
    id: 'exterior-12',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-12_6fc916a1.jpg',
    title: 'Raised campus building entrance and loading access ramp',
    category: 'fire-campus',
    categoryLabel: 'Fire & Campus',
  },
  {
    id: 'plant-main',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS_f1f614e8.jpg',
    title: 'Technical plant facade and isolated power enclosures',
    category: 'fire-campus',
    categoryLabel: 'Fire & Campus',
  },
  {
    id: 'courtyard-2',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-2_364fee3f.jpg',
    title: 'Accra campus exterior linking data hall wing and operations offices',
    category: 'fire-campus',
    categoryLabel: 'Fire & Campus',
  },
  {
    id: 'sensors-40',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-40_af70b63d.jpg',
    title: 'Exterior security sensor, ventilation louvre, and weatherproof conduit',
    category: 'fire-campus',
    categoryLabel: 'Fire & Campus',
  },
  {
    id: 'earthing-10',
    src: '/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-10_d22991c4.jpg',
    title: 'Static grounding and earthing reel at fuel and plant delivery bay',
    category: 'fire-campus',
    categoryLabel: 'Fire & Campus',
  },
];

const GALLERY_FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All photos' },
  { id: 'hall-security', label: 'Data Hall & Security' },
  { id: 'power-solar', label: 'Power & Solar' },
  { id: 'fire-campus', label: 'Fire & Campus' },
];

export const TheFacilityPage: React.FC<TheFacilityPageProps> = ({
  onNavigate,
  onOpenTourModal,
  targetHash,
}) => {
  const heroBgUrl = getAssetUrl('/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-61_2abbcde5.jpg');

  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [openAccordions, setOpenAccordions] = useState<number[]>([0]);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'all') return FACILITY_GALLERY;
    return FACILITY_GALLERY.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (targetHash) {
      const el = document.getElementById(targetHash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [targetHash]);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrevPhoto = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  const showNextPhoto = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev + 1) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        showPrevPhoto();
      } else if (e.key === 'ArrowRight') {
        showNextPhoto();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrevPhoto, showNextPhoto]);

  const toggleAccordion = (index: number) => {
    setOpenAccordions((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]
    );
  };

  const allExpanded = openAccordions.length === FACILITY_SPECS.length;

  const toggleAllAccordions = () => {
    if (allExpanded) {
      setOpenAccordions([]);
    } else {
      setOpenAccordions(FACILITY_SPECS.map((_, idx) => idx));
    }
  };

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <div className="space-y-0 bg-white">
      {/* 1. Full-Screen Hero matching Solutions Hero Style */}
      <section className="relative -mt-16 sm:-mt-20 min-h-screen flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 bg-[#0B1222] text-white overflow-hidden">
        <img
          src={heroBgUrl}
          alt="Inside the Tier IV Constructed Facility server rack corridor at Onix Accra"
          referrerPolicy="no-referrer"
          className="hero-ken-burns absolute inset-0 w-full h-full object-cover object-center"
        />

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
              Onix Accra #1, Phase 1 · Uptime Institute Tier IV Constructed Facility
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-[58px] font-extrabold text-white tracking-tight leading-[1.08] font-['Montserrat',sans-serif] text-balance">
              Inside our Tier IV Constructed Facility in Accra
            </h1>

            <p className="text-base sm:text-xl lg:text-2xl text-slate-100/90 leading-relaxed max-w-3xl">
              Onix Accra #1, Phase 1 holds an Uptime Institute Tier IV Constructed Facility award, meaning critical power and cooling paths have independent fault-tolerant redundancy. Inspect the building in person or by live video with the engineers who run it.
            </p>

            <div>
              <a
                href={UPTIME_ACCRA_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-slate-200 hover:text-white underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
              >
                <span>Verify award record on uptimeinstitute.com (Onix Accra #1, Phase 1)</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            </div>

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
                onClick={() => onNavigate('contact')}
                className="min-h-[48px] px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-sm font-semibold rounded-full transition-colors text-base flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1222]"
              >
                <MessageSquare className="w-5 h-5 shrink-0" />
                <span>Talk to an engineer</span>
              </button>
            </div>
          </div>
        </EntranceSection>
      </section>

      {/* Proof Strip */}
      <ProofStrip
        className="pt-10 sm:pt-12"
        onNavigateToCertification={() =>
          onNavigate('certification', 'accra-dakar-distinction')
        }
      />

      {/* Facility Deep Dive Sections */}
      <div className="max-w-7xl 2xl:max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-12 py-14 lg:py-20 space-y-16 lg:space-y-20">
        <EntranceSection id="power">
          <PowerStoryDiagram />
        </EntranceSection>

        {/* 6 Engineering Pillars */}
        <EntranceSection className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          <div className="bg-white rounded-3xl p-7 lg:p-8 space-y-3.5 border border-slate-200/80">
            <div className="w-12 h-12 rounded-xl bg-red-50 text-[#B12D24] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-['Montserrat',sans-serif]">
              Sited outside Accra flood basins
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Built on raised ground along the Dodowa Road corridor at Amrahia-Katamanso to reduce exposure to central city flooding and urban road congestion.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-7 lg:p-8 space-y-3.5 border border-slate-200/80">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#243F87] flex items-center justify-center">
              <Wind className="w-6 h-6" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-['Montserrat',sans-serif]">
              Cold-aisle cooling
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Cold-aisle containment and redundant precision cooling units keep warm exhaust air separated from server intake paths without relying on municipal water.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-7 lg:p-8 space-y-3.5 border border-slate-200/80">
            <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center">
              <Lock className="w-6 h-6" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-['Montserrat',sans-serif]">
              Multi-stage physical security
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Biometric access checks, man-trap airlocks, CCTV surveillance, logged visitor escorting, and early-warning smoke detection with gas fire suppression.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-7 lg:p-8 space-y-3.5 border border-slate-200/80">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
              <Network className="w-6 h-6" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-['Montserrat',sans-serif]">
              Carrier-neutral connectivity
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              A carrier-neutral Meet-Me Room served by diverse underground fiber entries and{' '}
              <a
                href={LINX_ACCRA_URL}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#243F87] hover:underline"
              >
                LINX Accra interconnection
              </a>
              .
            </p>
          </div>

          <div className="bg-white rounded-3xl p-7 lg:p-8 space-y-3.5 border border-slate-200/80">
            <div className="w-12 h-12 rounded-xl bg-cyan-50 text-cyan-800 flex items-center justify-center">
              <Droplet className="w-6 h-6" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-['Montserrat',sans-serif]">
              Independent water supply
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              On-site deep borehole groundwater treated through reverse osmosis supports closed-loop cooling independent of municipal water supply interruptions.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-7 lg:p-8 space-y-3.5 border border-slate-200/80">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center">
              <Maximize2 className="w-6 h-6" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-['Montserrat',sans-serif]">
              Expandable West Africa footprint
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Scale from single racks to dedicated cages in Accra, or pair your Ghana deployment with carrier-neutral colocation at the 2Africa cable landing station in Dakar.
            </p>
          </div>
        </EntranceSection>

        {/* Tier IV in Minutes & Scope Boundary Comparison */}
        <EntranceSection className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* What Tier IV means in minutes */}
          <div
            id="tier-iv-minutes"
            className="scroll-mt-24 lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-7 sm:p-9 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-['Montserrat',sans-serif]">
                What Tier IV means in minutes
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Uptime Institute&apos;s Tier IV standard is associated with 99.995% availability for a building&apos;s critical power and cooling. Over a year, that leaves about 26 minutes. This describes how the facility is designed, not your applications, so your service agreement sets the commitment that applies to you. This applies to Onix Accra #1, Phase 1 only.
              </p>
            </div>

            {/* Clean Tier Comparison Table + Visual Bars */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-2.5 pr-4">Setup</th>
                    <th className="py-2.5 pr-4">Availability</th>
                    <th className="py-2.5">Downtime per year</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm sm:text-base tabular-nums">
                  {TIER_COMPARISON_ROWS.map((row) => (
                    <tr
                      key={row.id}
                      className={row.isHighlighted ? 'bg-[#ECF7F0]' : undefined}
                    >
                      <td
                        className={`py-3.5 pr-4 ${
                          row.isHighlighted
                            ? 'pl-3 font-bold text-[#166534] rounded-l-xl'
                            : 'font-semibold text-slate-800'
                        }`}
                      >
                        <div>{row.setup}</div>
                        {row.highlightNote && (
                          <div className="text-xs font-medium text-[#166534] mt-0.5">
                            {row.highlightNote}
                          </div>
                        )}
                      </td>
                      <td
                        className={`py-3.5 pr-4 ${
                          row.isHighlighted
                            ? 'font-bold text-[#166534]'
                            : row.isUnrated
                            ? 'font-medium text-[#B45309]'
                            : 'text-slate-700'
                        }`}
                      >
                        {row.availability}
                      </td>
                      <td
                        className={`py-3.5 ${
                          row.isHighlighted
                            ? 'pr-3 font-semibold text-[#166534] rounded-r-xl'
                            : 'text-slate-700'
                        }`}
                      >
                        <div className="flex flex-col gap-1.5">
                          <span className={row.isUnrated ? 'font-semibold text-[#B45309]' : undefined}>
                            {row.downtime}
                          </span>
                          <span
                            className={`text-xs ${
                              row.isHighlighted ? 'text-[#166534]' : 'text-[#64748B]'
                            }`}
                          >
                            {row.comparisonNote}
                          </span>
                          {row.isUnrated ? (
                            <div
                              className="h-3.5 w-full max-w-[180px] rounded-full overflow-hidden flex items-center bg-gradient-to-r from-[#E2E8F0] via-[#E8EDF3]/65 to-transparent"
                              aria-label="No standard downtime figure"
                            >
                              <span
                                aria-hidden="true"
                                className="ml-[36%] text-[10px] font-bold text-[#B45309] leading-none"
                              >
                                ?
                              </span>
                            </div>
                          ) : (
                            <div
                              className={`h-2.5 w-full max-w-[180px] rounded-full overflow-hidden ${
                                row.isHighlighted ? 'bg-[#D7EFE1]' : 'bg-[#E8EDF3]'
                              }`}
                            >
                              <div
                                className={`h-full rounded-full ${
                                  row.isHighlighted ? 'bg-[#1F7A4D]' : 'bg-[#94A3B8]'
                                }`}
                                style={{
                                  width: `${row.predictabilityBarPercent ?? 0}%`,
                                  minWidth:
                                    row.id === 'tier-1'
                                      ? '10px'
                                      : row.id === 'tier-2'
                                      ? '14px'
                                      : undefined,
                                }}
                              />
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed pt-2 border-t border-slate-100">
              Commonly quoted design targets for each Uptime Institute tier (99.671%, 99.741%, 99.982%, 99.995%), not guarantees. &quot;Times less&quot; is calculated against Tier I&apos;s 28.8 hours. An office server room has no tier rating, so no figure is shown.
            </p>
          </div>

          {/* Scope boundary callout */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-3xl p-7 sm:p-9 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-900 font-semibold text-lg sm:text-xl">
                <ShieldCheck className="w-6 h-6 text-[#B12D24] shrink-0" />
                <h2 className="font-['Montserrat',sans-serif]">What a Tier IV facility does not do</h2>
              </div>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                The Tier IV Constructed Facility award applies specifically to physical infrastructure fault tolerance for Onix Accra #1, Phase 1 — continuous power paths, concurrent maintainability, cooling, and facility resilience.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                It does not replace application-level high availability, database clustering, off-site backups, or contractual SLA terms negotiated in your service agreement.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-200/80 text-xs sm:text-sm text-slate-500">
              Applies to Onix Accra #1, Phase 1 only.
            </div>
          </div>
        </EntranceSection>

        {/* Facility Photo Gallery (placed directly after "What a Tier IV facility does not do") */}
        <EntranceSection id="gallery" className="scroll-mt-24 space-y-8 pt-2">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 font-['Montserrat',sans-serif] tracking-tight text-balance">
                Facility gallery
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Explore the data halls, static UPS and battery rooms, ground-mounted solar array, diesel standby generation, and physical security controls in Accra. Select any photograph to inspect it full screen.
              </p>
            </div>

            {/* Functional Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter facility photographs"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-2xl self-start lg:self-auto"
            >
              {GALLERY_FILTERS.map((filter) => {
                const isActive = activeCategory === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCategory(filter.id);
                      setLightboxIndex(null);
                    }}
                    className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B12D24] ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {filteredPhotos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/80 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B12D24] focus-visible:ring-offset-2"
                aria-label={`Open photo: ${photo.title}`}
              >
                <img
                  src={getAssetUrl(photo.src)}
                  alt={photo.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-200"
                  aria-hidden="true"
                />
                <span
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 backdrop-blur-sm"
                  aria-hidden="true"
                >
                  <Expand className="w-4 h-4" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4 space-y-1">
                  <div className="text-[11px] font-medium text-slate-300">
                    {photo.categoryLabel}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-white leading-snug line-clamp-2">
                    {photo.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </EntranceSection>

        {/* Architecture & Facility Overview Accordion */}
        <EntranceSection id="specs" className="scroll-mt-24 pt-2 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 font-['Montserrat',sans-serif] tracking-tight text-balance">
                Architecture &amp; Facility Overview
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Select any infrastructure domain to expand verified design and operational details.
              </p>
            </div>

            <button
              type="button"
              onClick={toggleAllAccordions}
              className="min-h-[40px] px-4 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs sm:text-sm font-semibold text-slate-700 transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B12D24]"
            >
              {allExpanded ? 'Collapse all' : 'Expand all'}
            </button>
          </div>

          <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 divide-y divide-slate-200">
            {FACILITY_SPECS.map((spec, i) => {
              const isOpen = openAccordions.includes(i);
              const panelId = `facility-spec-panel-${i}`;
              const triggerId = `facility-spec-trigger-${i}`;

              return (
                <div key={spec.item} className={isOpen ? 'bg-slate-50/60' : 'bg-white'}>
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleAccordion(i)}
                      className="w-full min-h-[60px] px-5 sm:px-8 py-5 flex items-center justify-between gap-4 text-left hover:bg-slate-50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B12D24]"
                    >
                      <span className="flex items-center gap-4 min-w-0">
                        <span className="text-xs font-semibold text-slate-400 tabular-nums shrink-0">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="text-base sm:text-lg font-bold text-slate-900 font-['Montserrat',sans-serif]">
                          {spec.item}
                        </span>
                      </span>

                      <ChevronDown
                        className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#B12D24]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="px-5 sm:px-8 pb-6 pt-1 pl-12 sm:pl-16 text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl"
                    >
                      {spec.detail}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </EntranceSection>
      </div>

      {/* Page-End Block */}
      <PageEndBlock
        onOpenTourModal={onOpenTourModal}
        onOpenContact={() => onNavigate('contact')}
        secondaryLabel="Talk to an engineer"
      />

      {/* Lightbox Modal (Click outside or Close button to close, Left/Right buttons to navigate) */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          {/* Top-right Close Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
            aria-label="Close gallery lightbox"
            className="fixed top-4 right-4 sm:top-6 sm:right-6 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Navigation Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrevPhoto();
            }}
            aria-label="Previous image"
            className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/15 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right Navigation Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNextPhoto();
            }}
            aria-label="Next image"
            className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/15 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Centered Image & Caption Wrapper (clicking outside the image/caption closes lightbox) */}
          <div className="relative max-w-5xl max-h-[85vh] flex flex-col items-center gap-4 mx-12 sm:mx-16 pointer-events-none">
            <img
              src={getAssetUrl(activePhoto.src)}
              alt={activePhoto.title}
              referrerPolicy="no-referrer"
              onClick={(e) => e.stopPropagation()}
              className="pointer-events-auto max-w-full max-h-[72vh] w-auto h-auto object-contain rounded-xl shadow-2xl select-none"
            />

            <div
              onClick={(e) => e.stopPropagation()}
              className="pointer-events-auto text-center space-y-1 px-4"
            >
              <p className="text-sm sm:text-base font-semibold text-white">
                {activePhoto.title}
              </p>
              <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-300 tabular-nums">
                <span>{activePhoto.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {lightboxIndex + 1} of {filteredPhotos.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
