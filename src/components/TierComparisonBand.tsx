import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface TierComparisonBandProps {
  onNavigateToFacility: () => void;
}

interface TierBandItem {
  id: 'office' | 'tier-1' | 'tier-2' | 'tier-3' | 'tier-4';
  kicker?: string;
  name: string;
  subtitle?: string;
  multiplierLabel?: string;
  value: string;
  detail: string;
  barPercent: number | null;
  minWidthPx?: number;
  isUnpredictable?: boolean;
  isTierFour?: boolean;
}

const TIER_BAND_ITEMS: TierBandItem[] = [
  {
    id: 'office',
    kicker: 'no tier',
    name: 'Office server room',
    value: 'Unpredictable',
    detail: 'No design target, so nothing to plan around',
    barPercent: null,
    isUnpredictable: true,
  },
  {
    id: 'tier-1',
    name: 'Tier I',
    subtitle: 'The baseline',
    value: '28.8 hours',
    detail: 'a year · more than a full day',
    barPercent: 2,
    minWidthPx: 16,
  },
  {
    id: 'tier-2',
    name: 'Tier II',
    subtitle: '1.3× less than Tier I',
    value: '22 hours',
    detail: 'a year · almost a full day',
    barPercent: 3,
    minWidthPx: 22,
  },
  {
    id: 'tier-3',
    name: 'Tier III',
    subtitle: '18× less than Tier I',
    value: '1.6 hours',
    detail: 'a year · one football match',
    barPercent: 27,
  },
  {
    id: 'tier-4',
    name: 'Tier IV',
    subtitle: 'Onix Accra #1, Phase 1 · Accra only',
    multiplierLabel: '66× less than Tier I',
    value: '26 minutes',
    detail: 'a year · a lunch break',
    barPercent: 100,
    isTierFour: true,
  },
];

export const TierComparisonBand: React.FC<TierComparisonBandProps> = ({
  onNavigateToFacility,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [hasAnimated, setHasAnimated] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setPrefersReducedMotion(true);
      setHasAnimated(true);
      return;
    }

    const handleChange = () => {
      if (mediaQuery.matches) {
        setPrefersReducedMotion(true);
        setHasAnimated(true);
      }
    };
    mediaQuery.addEventListener('change', handleChange);

    const node = sectionRef.current;
    if (!node) {
      setHasAnimated(true);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  const renderBar = (item: TierBandItem, staggerIndex: number, isMobile = false) => {
    const barHeight = isMobile ? 'h-3.5' : 'h-5';

    if (item.isUnpredictable) {
      return (
        <div
          className={`relative ${barHeight} w-full rounded-full overflow-hidden flex items-center bg-gradient-to-r from-[#E2E8F0] via-[#E8EDF3]/65 to-transparent`}
          aria-label="No design target figure"
        >
          <span
            aria-hidden="true"
            className="ml-[36%] text-xs font-bold text-[#B45309] select-none leading-none"
          >
            ?
          </span>
        </div>
      );
    }

    const trackColor = item.isTierFour ? 'bg-[#D7EFE1]' : 'bg-[#E8EDF3]';
    const fillColor = item.isTierFour ? 'bg-[#1F7A4D]' : 'bg-[#94A3B8]';

    return (
      <div className={`${barHeight} w-full rounded-full ${trackColor} overflow-hidden flex items-center`}>
        <div
          className={`h-full rounded-full ${fillColor} origin-left ${
            prefersReducedMotion
              ? 'transition-none'
              : 'transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]'
          }`}
          style={{
            width: `${item.barPercent ?? 0}%`,
            minWidth: item.minWidthPx ? `${item.minWidthPx}px` : undefined,
            transform: hasAnimated ? 'scaleX(1)' : 'scaleX(0)',
            transitionDelay: prefersReducedMotion ? '0ms' : `${staggerIndex * 65}ms`,
          }}
        />
      </div>
    );
  };

  return (
    <div
      ref={sectionRef}
      className="bg-white border border-slate-200 rounded-3xl px-5 py-9 sm:px-8 sm:py-12 lg:px-10 lg:py-14 space-y-9"
    >
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-2 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight font-['Montserrat',sans-serif] text-balance">
            Downtime you can plan for
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-[#64748B] leading-relaxed">
            Every Uptime Institute tier has a design target you can put in a risk register. An office server room doesn&apos;t.
          </p>
        </div>

        <button
          type="button"
          onClick={onNavigateToFacility}
          className="min-h-[44px] px-7 py-3 bg-[#B12D24] hover:bg-black active:bg-neutral-900 text-white font-semibold rounded-full transition-colors text-sm sm:text-base shrink-0 self-start inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B12D24] focus-visible:ring-offset-2 cursor-pointer"
        >
          <span>See what that means</span>
          <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>

      {/* DESKTOP: 5-column aligned baseline comparison */}
      <div className="hidden lg:grid lg:grid-cols-[1.02fr_0.88fr_0.88fr_0.94fr_1.22fr] gap-4 xl:gap-5 items-stretch pt-2">
        {TIER_BAND_ITEMS.map((item, idx) => (
          <div
            key={item.id}
            className={`flex flex-col justify-between transition-colors rounded-2xl p-4 xl:p-5 ${
              item.isTierFour
                ? 'bg-[#ECF7F0] border border-[#86C9A0]'
                : 'border border-slate-200'
            }`}
          >
            {/* Top Baseline Zone: all 5 tier names align on one horizontal baseline */}
            <div>
              <div className="min-h-[16px] text-[11px] font-medium text-[#64748B] leading-4">
                {item.kicker ?? ''}
              </div>

              <h3
                className={`text-lg xl:text-xl font-bold font-['Montserrat',sans-serif] leading-snug ${
                  item.isTierFour ? 'text-[#166534]' : 'text-slate-900'
                }`}
              >
                {item.name}
              </h3>

              <div
                className={`min-h-[20px] mt-1 leading-snug ${
                  item.isTierFour
                    ? 'text-[11px] xl:text-xs font-medium text-[#166534] whitespace-nowrap'
                    : 'text-xs text-[#64748B]'
                }`}
              >
                {item.subtitle ?? ''}
              </div>
            </div>

            {/* Bottom Metric & Bar Zone */}
            <div className="mt-10 flex flex-col">
              <div className="min-h-[18px] text-xs font-medium text-[#166534] leading-4 mb-1">
                {item.multiplierLabel ?? ''}
              </div>

              <div
                className={`text-xl xl:text-2xl font-extrabold font-['Montserrat',sans-serif] tracking-tight tabular-nums leading-tight ${
                  item.isUnpredictable
                    ? 'text-[#B45309]'
                    : item.isTierFour
                    ? 'text-[#166534]'
                    : 'text-slate-900'
                }`}
              >
                {item.value}
              </div>

              <p
                className={`text-xs leading-snug mt-1 min-h-[34px] ${
                  item.isTierFour ? 'text-[#166534]' : 'text-[#64748B]'
                }`}
              >
                {item.detail}
              </p>

              <div className="mt-3">{renderBar(item, idx, false)}</div>
            </div>
          </div>
        ))}
      </div>

      {/* MOBILE / TABLET: Stacked layout (name, bar, number per tier) */}
      <div className="lg:hidden space-y-3">
        {TIER_BAND_ITEMS.map((item, idx) => (
          <div
            key={item.id}
            className={`rounded-2xl p-4 space-y-3 ${
              item.isTierFour
                ? 'bg-[#ECF7F0] border border-[#86C9A0]'
                : 'bg-[#F8FAFC] border border-slate-200/80'
            }`}
          >
            {/* 1. Name */}
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2">
                  <h3
                    className={`text-base sm:text-lg font-bold font-['Montserrat',sans-serif] ${
                      item.isTierFour ? 'text-[#166534]' : 'text-slate-900'
                    }`}
                  >
                    {item.name}
                  </h3>
                  {item.kicker && (
                    <span className="text-xs text-[#64748B] font-medium">
                      ({item.kicker})
                    </span>
                  )}
                </div>

                {item.multiplierLabel && (
                  <span className="text-xs font-medium text-[#166534]">
                    {item.multiplierLabel}
                  </span>
                )}
              </div>

              {item.subtitle && (
                <p
                  className={`text-xs mt-0.5 ${
                    item.isTierFour ? 'text-[#166534] font-medium' : 'text-[#64748B]'
                  }`}
                >
                  {item.subtitle}
                </p>
              )}
            </div>

            {/* 2. Bar */}
            <div>{renderBar(item, idx, true)}</div>

            {/* 3. Number */}
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 tabular-nums">
              <span
                className={`text-lg font-extrabold font-['Montserrat',sans-serif] tracking-tight ${
                  item.isUnpredictable
                    ? 'text-[#B45309]'
                    : item.isTierFour
                    ? 'text-[#166534]'
                    : 'text-slate-900'
                }`}
              >
                {item.value}
              </span>
              <span
                className={`text-xs ${
                  item.isTierFour ? 'text-[#166534]' : 'text-[#64748B]'
                }`}
              >
                {item.detail}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Direction Line */}
      <div className="flex items-center gap-4 pt-1" aria-hidden="true">
        <div className="flex-1 flex items-center">
          <span className="w-px h-2 bg-slate-300 shrink-0" />
          <div className="h-px flex-1 bg-slate-200" />
        </div>
        <span className="text-xs sm:text-sm font-medium text-[#64748B] text-center shrink-0">
          More predictable → (longer bar = less downtime)
        </span>
        <div className="flex-1 flex items-center">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="text-slate-400 text-xs leading-none -ml-1">›</span>
        </div>
      </div>

      {/* Screen-reader accessible direction line */}
      <p className="sr-only">More predictable → (longer bar = less downtime)</p>

      {/* Footnote */}
      <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed border-t border-slate-100 pt-4">
        Commonly quoted design targets for each Uptime Institute tier (99.671%, 99.741%, 99.982%, 99.995%), not guarantees. &quot;Times less&quot; is calculated against Tier I&apos;s 28.8 hours. An office server room has no tier rating, so no figure is shown.
      </p>
    </div>
  );
};
