import React from 'react';
import { PageRoute } from '../utils/routes';
import { getAssetUrl } from '../utils/assets';
import {
  LEADERSHIP_OVERVIEW,
  UPTIME_ACCRA_URL,
  LINX_ACCRA_URL,
} from '../data/siteContent';
import { PageEndBlock } from '../components/PageEndBlock';
import { EntranceSection } from '../components/EntranceSection';
import {
  ExternalLink,
  Calendar,
  MessageSquare,
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  Globe,
  Sun,
  Network,
  Briefcase,
  User,
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenTourModal: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onOpenTourModal,
}) => {
  const heroBgUrl = getAssetUrl('/assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-2_364fee3f.jpg');

  return (
    <div className="space-y-0 bg-white">
      {/* Full-Screen Hero matching Facility Hero Style */}
      <section className="relative -mt-16 sm:-mt-20 min-h-screen flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 bg-[#0B1222] text-white overflow-hidden">
        <img
          src={heroBgUrl}
          alt="Full exterior view of the Onix Data Centres campus building in Accra, Ghana"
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
              About Onix Data Centres
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-[58px] font-extrabold text-white font-['Montserrat',sans-serif] tracking-tight text-balance leading-[1.08]">
              Tier IV colocation in Accra and carrier-neutral colocation in Dakar.
            </h1>

            <p className="text-base sm:text-xl lg:text-2xl text-slate-100/90 leading-relaxed max-w-3xl">
              Ghanaian and African owned and operated. Onix builds and runs critical infrastructure across two West African sites: Onix Accra #1, Phase 1 (an Uptime Institute Tier IV Constructed Facility) and carrier-neutral colocation at the 2Africa cable landing station in Dakar.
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
                onClick={() => onNavigate('contact')}
                className="min-h-[48px] px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-sm font-semibold rounded-full transition-colors text-base flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1222]"
              >
                <MessageSquare className="w-5 h-5 shrink-0" />
                <span>Talk to our team</span>
              </button>
            </div>
          </div>
        </EntranceSection>
      </section>

      {/* Accra and Dakar Overview — Clean Bento Grid (+25% section height) */}
      <section className="py-24 sm:py-28 lg:py-36 bg-slate-50 border-b border-slate-200">
        <EntranceSection className="max-w-7xl 2xl:max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-12 space-y-10 sm:space-y-12">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 font-['Montserrat',sans-serif] tracking-tight text-balance">
              Two West African hubs, clearly defined
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
            {/* Bento Card 1 (Featured Wide Tile): Accra */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-10 lg:p-11 flex flex-col justify-between gap-7">
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-red-50 text-[#B12D24] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-['Montserrat',sans-serif]">
                        Onix Accra, Tier IV Constructed Facility
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                  In Greater Accra, Onix operates Onix Accra #1 at Amrahia-Katamanso on raised ground outside central city congestion, pairing layered power protection with on-site solar generation, business continuity workspace, and carrier-neutral Meet-Me Room connectivity including{' '}
                  <a
                    href={LINX_ACCRA_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#243F87] hover:underline inline-flex items-center gap-1"
                  >
                    <span>LINX Accra</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  . Phase 1 is certified by{' '}
                  <a
                    href={UPTIME_ACCRA_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#B12D24] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Uptime Institute as a Tier IV Constructed Facility</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  .
                </p>
              </div>

              <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('the-facility')}
                  className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-slate-900 hover:text-[#B12D24] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B12D24] rounded"
                >
                  <span>Explore the Accra facility</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </button>
                <span className="text-xs sm:text-sm text-slate-500 font-medium">
                  Amrahia-Katamanso · Greater Accra
                </span>
              </div>
            </div>

            {/* Bento Card 2: Dakar */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-7 sm:p-10 lg:p-11 flex flex-col justify-between gap-7">
              <div className="space-y-5">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#243F87] flex items-center justify-center shrink-0">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-['Montserrat',sans-serif]">
                      Carrier-neutral colocation at 2Africa landing
                    </h3>
                  </div>
                </div>

                <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                  In Dakar, Senegal, Onix provides carrier-neutral colocation at the 2Africa subsea cable landing station. For deployments that specifically require the Tier IV Constructed Facility award, our Accra facility serves that workload.
                </p>
              </div>

              <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('fr-senegal')}
                  className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#243F87] hover:text-slate-900 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#243F87] rounded"
                >
                  <span>View Dakar page (FR)</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </button>
                <span className="text-xs sm:text-sm text-slate-500 font-medium">
                  2Africa landing station
                </span>
              </div>
            </div>

            {/* Bento Card 3: Layered Power & Solar */}
            <button
              type="button"
              onClick={() => onNavigate('sustainability')}
              className="lg:col-span-4 bg-white rounded-3xl p-7 sm:p-8 lg:p-9 text-left flex flex-col justify-between gap-6 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B12D24]"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                    <Sun className="w-5 h-5" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-['Montserrat',sans-serif]">
                  On-site solar &amp; layered power
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Ground-mounted solar generation integrated with utility feeders, static UPS bridging, and standby diesel generators.
                </p>
              </div>
            </button>

            {/* Bento Card 4: Carrier-Neutral Meet-Me Room */}
            <button
              type="button"
              onClick={() => onNavigate('solutions')}
              className="lg:col-span-4 bg-white rounded-3xl p-7 sm:p-8 lg:p-9 text-left flex flex-col justify-between gap-6 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#243F87]"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#243F87] flex items-center justify-center">
                    <Network className="w-5 h-5" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-['Montserrat',sans-serif]">
                  Meet-Me Room &amp; LINX Accra
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Carrier-neutral interconnection with diverse underground fiber entry routes and local exchange peering.
                </p>
              </div>
            </button>

            {/* Bento Card 5: Business Continuity Workspace */}
            <button
              type="button"
              onClick={() => onNavigate('banks-fintech')}
              className="lg:col-span-4 bg-white rounded-3xl p-7 sm:p-8 lg:p-9 text-left flex flex-col justify-between gap-6 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B12D24]"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-['Montserrat',sans-serif]">
                  Business continuity workspace
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  On-site recovery office space at our raised Amrahia-Katamanso campus alongside hosted production racks.
                </p>
              </div>
            </button>
          </div>
        </EntranceSection>
      </section>

      {/* How We Work With Buyer Teams — Dark Blue Sequential Process (+50% section height) */}
      <section className="py-24 sm:py-28 lg:py-36 bg-[#243F87] text-white border-b border-white/10">
        <EntranceSection className="max-w-7xl 2xl:max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-12">
          <div className="max-w-3xl mb-12 sm:mb-16 space-y-3">
            <h2 className="text-2xl sm:text-4xl font-bold font-['Montserrat',sans-serif] text-white">
              How we work with buyer teams
            </h2>
            <p className="text-base sm:text-lg text-blue-100 leading-relaxed">
              Four direct steps from inspecting the physical plant to a clearly scoped service agreement.
            </p>
          </div>

          <div className="relative">
            {/* Desktop continuous process rail behind step nodes */}
            <div
              className="hidden lg:block absolute top-6 left-12 right-12 h-0.5 bg-white/25"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
              {[
                {
                  step: '01',
                  title: 'Show the plant in person',
                  body: 'We encourage procurement, IT, and risk teams to inspect our power rooms, data halls, and Meet-Me Room directly or via live video.',
                },
                {
                  step: '02',
                  title: 'Direct engineering conversations',
                  body: 'Speak directly with technical staff about rack densities, fiber entry, and facility operations via phone, email, or WhatsApp.',
                },
                {
                  step: '03',
                  title: 'Clear site scope',
                  body: 'Accra and Dakar are presented distinctly so buyers see clearly where the Tier IV Constructed Facility award applies and where carrier-neutral landing access applies.',
                },
                {
                  step: '04',
                  title: 'Scoped commercial quotes',
                  body: 'Contract terms, service-level agreements, and recurring charges are scoped against your exact rack and connectivity requirements.',
                },
              ].map((item, idx, list) => (
                <div key={item.step} className="relative flex flex-col">
                  {/* Process Step Marker + Connector Arrow */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="relative z-10 w-12 h-12 rounded-full bg-white text-[#243F87] font-extrabold text-base font-['Montserrat',sans-serif] tabular-nums flex items-center justify-center shrink-0 shadow-sm">
                      {item.step}
                    </div>
                    {idx < list.length - 1 && (
                      <div className="hidden lg:flex flex-1 items-center justify-end pr-2 text-blue-200/90" aria-hidden="true">
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    )}
                    {idx < list.length - 1 && (
                      <div className="lg:hidden h-0.5 flex-1 bg-white/20" aria-hidden="true" />
                    )}
                  </div>

                  {/* Step Content Card */}
                  <div className="flex-1 bg-white/10 border border-white/15 rounded-3xl p-7 sm:p-8 flex flex-col justify-start lg:min-h-[290px]">
                    <div className="space-y-3">
                      <h3 className="text-lg sm:text-xl font-bold font-['Montserrat',sans-serif] text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </EntranceSection>
      </section>

      {/* Leadership & Functional Teams (+20% section height) */}
      <section className="py-20 sm:py-24 lg:py-28 bg-white border-b border-slate-200">
        <EntranceSection className="max-w-7xl 2xl:max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-12">
          <div className="max-w-3xl mb-12 sm:mb-14">
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 font-['Montserrat',sans-serif]">
              Leadership &amp; operations teams
            </h2>
            <p className="text-base sm:text-lg text-slate-600 mt-3 leading-relaxed">
              Verified leadership and operational teams you will meet when requesting a facility walkthrough or engineering review.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {LEADERSHIP_OVERVIEW.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-50 rounded-3xl p-7 sm:p-8 lg:min-h-[375px] flex flex-col justify-between space-y-6 border border-slate-200/80"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    {item.photo ? (
                      <img
                        src={item.photo}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-14 h-14 rounded-2xl object-cover shrink-0 bg-white"
                      />
                    ) : (
                      <div
                        aria-label="Portrait photo placeholder"
                        className="w-14 h-14 rounded-2xl bg-white border border-slate-200/80 flex items-center justify-center text-slate-400 shrink-0"
                      >
                        <User className="w-6 h-6" />
                      </div>
                    )}
                    {item.isDraft && (
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Draft
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900 text-lg sm:text-xl font-['Montserrat',sans-serif]">
                      {item.name}
                    </h3>
                    <p className="text-sm text-[#B12D24] font-semibold mt-0.5">
                      {item.role}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    <span className="font-semibold text-slate-900">Ask me about: </span>
                    {item.askMeAbout}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 text-xs font-medium text-slate-500">
                  {item.statusNote}
                </div>
              </div>
            ))}
          </div>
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
