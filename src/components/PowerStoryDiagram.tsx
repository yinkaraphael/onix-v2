import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import {
  Sun,
  Zap,
  GitBranch,
  Fuel,
  BatteryCharging,
  Server,
  RotateCcw,
} from 'lucide-react';

type BeatIndex = 0 | 1 | 2;

interface BeatMeta {
  label: string;
  caption: string;
}

const BEATS: BeatMeta[] = [
  {
    label: 'Normal',
    caption: 'Solar feeds the site by day alongside the utility grid.',
  },
  {
    label: 'Grid fails',
    caption:
      'Transfer switches isolate the hall and the static UPS carries your racks with no break.',
  },
  {
    label: 'Generators start',
    caption: 'Generators start, synchronise and take over the steady load.',
  },
];

const LIVE_COLOR = '#0F766E';
const FAULT_COLOR = '#B12D24';
const TRACK_COLOR = '#CBD5E1';

interface BoxMetrics {
  left: number;
  right: number;
  top: number;
  bottom: number;
  centerX: number;
  centerY: number;
}

interface DesktopGeometry {
  width: number;
  height: number;
  solar: BoxMetrics;
  grid: BoxMetrics;
  transfer: BoxMetrics;
  generator: BoxMetrics;
  ups: BoxMetrics;
  racks: BoxMetrics;
}

function measureBox(el: HTMLElement, rootRect: DOMRect): BoxMetrics {
  const rect = el.getBoundingClientRect();
  const left = rect.left - rootRect.left;
  const right = rect.right - rootRect.left;
  const top = rect.top - rootRect.top;
  const bottom = rect.bottom - rootRect.top;
  return {
    left,
    right,
    top,
    bottom,
    centerX: (left + right) / 2,
    centerY: (top + bottom) / 2,
  };
}

export const PowerStoryDiagram: React.FC = () => {
  const [beat, setBeat] = useState<BeatIndex>(0);
  const [gridFaultRed, setGridFaultRed] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [desktopGeometry, setDesktopGeometry] = useState<DesktopGeometry | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const desktopGridRef = useRef<HTMLDivElement>(null);
  const solarRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const transferRef = useRef<HTMLDivElement>(null);
  const generatorRef = useRef<HTMLDivElement>(null);
  const upsRef = useRef<HTMLDivElement>(null);
  const racksRef = useRef<HTMLDivElement>(null);

  const updateGeometry = useCallback(() => {
    const root = desktopGridRef.current;
    const solarEl = solarRef.current;
    const gridEl = gridRef.current;
    const transferEl = transferRef.current;
    const generatorEl = generatorRef.current;
    const upsEl = upsRef.current;
    const racksEl = racksRef.current;

    if (
      !root ||
      !solarEl ||
      !gridEl ||
      !transferEl ||
      !generatorEl ||
      !upsEl ||
      !racksEl
    ) {
      return;
    }

    const rootRect = root.getBoundingClientRect();
    if (rootRect.width === 0 || rootRect.height === 0) return;

    setDesktopGeometry({
      width: rootRect.width,
      height: rootRect.height,
      solar: measureBox(solarEl, rootRect),
      grid: measureBox(gridEl, rootRect),
      transfer: measureBox(transferEl, rootRect),
      generator: measureBox(generatorEl, rootRect),
      ups: measureBox(upsEl, rootRect),
      racks: measureBox(racksEl, rootRect),
    });
  }, []);

  useLayoutEffect(() => {
    updateGeometry();
    const root = desktopGridRef.current;
    if (!root) return;

    const observer = new ResizeObserver(() => {
      updateGeometry();
    });
    observer.observe(root);
    window.addEventListener('resize', updateGeometry);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateGeometry);
    };
  }, [updateGeometry]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsReducedMotion(true);
      setBeat(2);
      setGridFaultRed(false);
      setHasStarted(true);
      return;
    }

    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setBeat(0);
          setGridFaultRed(false);
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasStarted]);

  // Sequence timer: 2.8s per beat (plays once on scroll into view)
  useEffect(() => {
    if (isReducedMotion || !hasStarted || isPaused) return;
    if (beat >= 2) return;

    const timer = setTimeout(() => {
      const nextBeat = (beat + 1) as BeatIndex;
      setBeat(nextBeat);
      if (nextBeat === 1) {
        setGridFaultRed(true);
      } else {
        setGridFaultRed(false);
      }
    }, 2800);

    return () => clearTimeout(timer);
  }, [beat, hasStarted, isPaused, isReducedMotion]);

  // Beat 2 ("Grid fails"): turn grid line red first, then fade to grey as transfer switches isolate it
  useEffect(() => {
    if (isReducedMotion) return;
    if (beat !== 1 || !gridFaultRed || isPaused) return;

    const fadeTimer = setTimeout(() => {
      setGridFaultRed(false);
    }, 800);

    return () => clearTimeout(fadeTimer);
  }, [beat, gridFaultRed, isPaused, isReducedMotion]);

  const handleReplay = () => {
    if (isReducedMotion) {
      setBeat(2);
      setGridFaultRed(false);
      return;
    }
    setIsPaused(false);
    setHasStarted(true);
    setGridFaultRed(false);
    setBeat(0);
  };

  // Visual states per beat
  const solarLive = true; // Solar feeds the site by day across all beats
  const gridLive = beat === 0;
  const gridRed = beat === 1 && gridFaultRed;
  const gridIsolated = beat >= 1 && !gridRed;
  const generatorLive = beat === 2;
  const upsBridging = beat === 1;
  const upsLive = true; // Output to racks never breaks across all 3 beats

  const gridLineStroke = gridLive
    ? LIVE_COLOR
    : gridRed
    ? FAULT_COLOR
    : TRACK_COLOR;

  const gridCardClasses = gridLive
    ? 'bg-white border-[#0F766E]/45 text-slate-900'
    : gridRed
    ? 'bg-red-50/70 border-[#B12D24] text-slate-900'
    : 'bg-slate-50 border-slate-200 text-slate-500';

  const gridIconClasses = gridLive
    ? 'bg-[#0F766E]/10 text-[#0F766E]'
    : gridRed
    ? 'bg-red-100 text-[#B12D24]'
    : 'bg-slate-200/70 text-slate-400';

  const generatorCardClasses = generatorLive
    ? 'bg-white border-[#0F766E]/45 text-slate-900'
    : 'bg-slate-50 border-slate-200 text-slate-500';

  const generatorIconClasses = generatorLive
    ? 'bg-[#0F766E]/10 text-[#0F766E]'
    : 'bg-slate-200/70 text-slate-400';

  const currentMeta = BEATS[beat];

  // Computed desktop connector paths anchored to exact card centers
  const renderDesktopOverlayPaths = () => {
    if (!desktopGeometry) return null;
    const { width, height, solar, grid, transfer, generator, ups, racks } =
      desktopGeometry;

    const srcMidX = (solar.right + transfer.left) / 2;
    const transferInSolarY = transfer.centerY - 12;
    const transferInGridY = transfer.centerY + 12;

    const solarPath = `M ${solar.right} ${solar.centerY} C ${srcMidX} ${solar.centerY}, ${srcMidX} ${transferInSolarY}, ${transfer.left} ${transferInSolarY}`;
    const gridPath = `M ${grid.right} ${grid.centerY} C ${srcMidX} ${grid.centerY}, ${srcMidX} ${transferInGridY}, ${transfer.left} ${transferInGridY}`;

    const genPath = `M ${generator.centerX} ${generator.top} L ${transfer.centerX} ${transfer.bottom}`;

    // Starts at centre of Transfer switches and curves down smoothly to centre of Static UPS
    const transferUpsMidX = (transfer.right + ups.left) / 2;
    const transferToUpsPath = `M ${transfer.right} ${transfer.centerY} C ${transferUpsMidX} ${transfer.centerY}, ${transferUpsMidX} ${ups.centerY}, ${ups.left} ${ups.centerY}`;

    // Centralised line connecting centre of Static UPS to centre of Your racks
    const upsRacksMidX = (ups.right + racks.left) / 2;
    const upsToRacksPath = `M ${ups.right} ${ups.centerY} C ${upsRacksMidX} ${ups.centerY}, ${upsRacksMidX} ${racks.centerY}, ${racks.left} ${racks.centerY}`;

    return (
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        {/* Base tracks */}
        <path d={solarPath} fill="none" stroke={TRACK_COLOR} strokeWidth="2.5" />
        <path d={gridPath} fill="none" stroke={TRACK_COLOR} strokeWidth="2.5" />
        <path d={genPath} fill="none" stroke={TRACK_COLOR} strokeWidth="2.5" />
        <path d={transferToUpsPath} fill="none" stroke={TRACK_COLOR} strokeWidth="2.5" />

        {/* Active Solar -> Transfer switches */}
        <path
          d={solarPath}
          fill="none"
          stroke={LIVE_COLOR}
          strokeWidth="3"
          pathLength={100}
          strokeDasharray="100"
          strokeDashoffset={solarLive ? 0 : 100}
          className="transition-all duration-500 ease-out"
        />

        {/* Active / Failed / Isolated Utility grid -> Transfer switches */}
        <path
          d={gridPath}
          fill="none"
          stroke={gridLineStroke}
          strokeWidth={gridIsolated ? '2' : '3'}
          strokeDasharray={gridIsolated ? '4 4' : undefined}
          className="transition-colors duration-500 ease-out"
        />

        {/* Standby generators -> Transfer switches */}
        <path
          d={genPath}
          fill="none"
          stroke={LIVE_COLOR}
          strokeWidth="3"
          pathLength={100}
          strokeDasharray="100"
          strokeDashoffset={generatorLive ? 0 : 100}
          className="transition-all duration-500 ease-out"
        />

        {/* Transfer switches (centre) -> curves down to Static UPS (centre) */}
        <path
          d={transferToUpsPath}
          fill="none"
          stroke={LIVE_COLOR}
          strokeWidth="3"
          pathLength={100}
          strokeDasharray="100"
          strokeDashoffset={upsLive ? 0 : 100}
          className="transition-all duration-500 ease-out"
        />

        {/* Static UPS (centre) -> Your racks (centre) */}
        <path
          d={upsToRacksPath}
          fill="none"
          stroke={LIVE_COLOR}
          strokeWidth="3.5"
        />
      </svg>
    );
  };

  return (
    <div
      ref={containerRef}
      className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 space-y-6 sm:space-y-8"
      onPointerEnter={(e) => {
        if (e.pointerType === 'touch') return;
        if (hasStarted && beat < 2 && !isReducedMotion) {
          setIsPaused(true);
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'touch') return;
        if (hasStarted && beat < 2 && !isReducedMotion) {
          setIsPaused(false);
        }
      }}
      onPointerDown={(e) => {
        if (e.pointerType === 'mouse') return;
        if ((e.target as HTMLElement).closest('button')) return;
        if (hasStarted && beat < 2 && !isReducedMotion) {
          setIsPaused((prev) => !prev);
        }
      }}
    >
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="max-w-3xl space-y-2.5">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 font-['Montserrat',sans-serif] leading-tight text-balance">
            Four layers of power protection between a grid cut and your servers
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed">
            Ground-mounted solar, monitored utility feeders, static UPS bridging, and standby diesel generators work in sequence so critical equipment stays powered.
          </p>
        </div>

        {/* Single Replay control + word-based step label */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="text-sm sm:text-base font-semibold text-slate-900">
            <span className={beat === 1 && gridRed ? 'text-[#B12D24]' : 'text-[#0F766E]'}>
              {currentMeta.label}
            </span>
            {isPaused && beat < 2 && (
              <span className="ml-2 text-xs font-medium text-slate-500">(Paused)</span>
            )}
          </div>

          <button
            type="button"
            onClick={handleReplay}
            className="min-h-[42px] px-4 py-2 rounded-full border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-800 text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            <span>Replay</span>
          </button>
        </div>
      </div>

      {/* Beat Caption */}
      <div className="border-y border-slate-100 py-3">
        <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed transition-opacity duration-300">
          {currentMeta.caption}
        </p>
      </div>

      {/* DESKTOP: Left-to-right drawn flow */}
      <div className="hidden lg:block py-2" aria-label="Power flow diagram">
        <div
          ref={desktopGridRef}
          className="relative grid grid-cols-[195px_64px_205px_64px_195px_64px_1fr] items-stretch"
        >
          {/* Measured pixel-exact SVG connector layer */}
          {renderDesktopOverlayPaths()}

          {/* Column 1: Solar & Utility grid sources */}
          <div className="relative z-10 flex flex-col justify-between gap-6 py-2">
            {/* Solar */}
            <div
              ref={solarRef}
              className="rounded-2xl border border-[#0F766E]/45 bg-white p-4 space-y-2 transition-colors duration-500"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="w-9 h-9 rounded-xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center shrink-0">
                  <Sun className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-[#0F766E]">Live</span>
              </div>
              <div className="font-bold text-slate-900 text-base font-['Montserrat',sans-serif]">
                Solar
              </div>
              <p className="text-xs text-slate-600 leading-snug">
                Ground-mounted panels feed daytime power
              </p>
            </div>

            {/* Utility grid */}
            <div
              ref={gridRef}
              className={`rounded-2xl border p-4 space-y-2 transition-colors duration-500 ${gridCardClasses}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-500 ${gridIconClasses}`}
                >
                  <Zap className="w-5 h-5" aria-hidden="true" />
                </span>
                <span
                  className={`text-xs font-semibold transition-colors duration-500 ${
                    gridLive
                      ? 'text-[#0F766E]'
                      : gridRed
                      ? 'text-[#B12D24]'
                      : 'text-slate-500'
                  }`}
                >
                  {gridLive ? 'Live' : gridRed ? 'Grid cut' : 'Isolated'}
                </span>
              </div>
              <div className="font-bold text-base font-['Montserrat',sans-serif]">
                Utility grid
              </div>
              <p className="text-xs leading-snug opacity-90">
                {gridLive
                  ? 'Monitored utility feeders online'
                  : 'Utility cut isolated from the hall'}
              </p>
            </div>
          </div>

          {/* Gap 1 */}
          <div aria-hidden="true" />

          {/* Column 2: Transfer switches + Standby generators below */}
          <div className="relative z-10 flex flex-col justify-center items-stretch py-2 gap-10">
            {/* Transfer switches */}
            <div
              ref={transferRef}
              className="rounded-2xl border border-[#0F766E]/45 bg-white p-4 space-y-2 transition-colors duration-500"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="w-9 h-9 rounded-xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center shrink-0">
                  <GitBranch className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-[#0F766E]">
                  {beat === 0 ? 'Active' : beat === 1 ? 'Isolated' : 'Synced'}
                </span>
              </div>
              <div className="font-bold text-slate-900 text-base font-['Montserrat',sans-serif]">
                Transfer switches
              </div>
              <p className="text-xs text-slate-600 leading-snug">
                Keep grid instability out of the hall
              </p>
            </div>

            {/* Standby generators */}
            <div
              ref={generatorRef}
              className={`rounded-2xl border p-4 space-y-2 transition-colors duration-500 ${generatorCardClasses}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-500 ${generatorIconClasses}`}
                >
                  <Fuel className="w-5 h-5" aria-hidden="true" />
                </span>
                <span
                  className={`text-xs font-semibold transition-colors duration-500 ${
                    generatorLive ? 'text-[#0F766E]' : 'text-slate-500'
                  }`}
                >
                  {generatorLive ? 'Running' : 'Standby'}
                </span>
              </div>
              <div className="font-bold text-base font-['Montserrat',sans-serif]">
                Standby generators
              </div>
              <p className="text-xs leading-snug opacity-90">
                {generatorLive
                  ? 'Carrying steady building load'
                  : 'Diesel units ready on demand'}
              </p>
            </div>
          </div>

          {/* Gap 2 */}
          <div aria-hidden="true" />

          {/* Column 3: Static UPS */}
          <div className="relative z-10 flex flex-col justify-center py-2">
            <div
              ref={upsRef}
              className={`rounded-2xl border p-4 space-y-2 transition-colors duration-500 ${
                upsBridging
                  ? 'bg-teal-50/60 border-[#0F766E] text-slate-900'
                  : 'bg-white border-[#0F766E]/45 text-slate-900'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="w-9 h-9 rounded-xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center shrink-0">
                  <BatteryCharging className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-[#0F766E]">
                  {upsBridging ? 'Carrying load' : 'Online'}
                </span>
              </div>
              <div className="font-bold text-slate-900 text-base font-['Montserrat',sans-serif]">
                Static UPS
              </div>
              <p className="text-xs text-slate-600 leading-snug">
                Carries racks with no break while generators start
              </p>
            </div>
          </div>

          {/* Gap 3 */}
          <div aria-hidden="true" />

          {/* Column 4: Your racks: powered (constant across all 3 beats) */}
          <div className="relative z-10 flex flex-col justify-center py-2">
            <div
              ref={racksRef}
              className="rounded-2xl border-2 border-[#0F766E] bg-[#0F766E]/8 p-5 space-y-2.5"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0F766E] text-white flex items-center justify-center">
                <Server className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="font-extrabold text-slate-900 text-lg font-['Montserrat',sans-serif] leading-snug">
                Your racks: powered
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-snug">
                Continuous clean power with zero break across every transition.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET: Top-to-bottom drawn flow */}
      <div className="lg:hidden space-y-0" aria-label="Power flow diagram">
        {/* 1. Sources (Solar + Utility grid) */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-[#0F766E]/45 bg-white p-3.5 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="w-8 h-8 rounded-xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center shrink-0">
                <Sun className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-semibold text-[#0F766E]">Live</span>
            </div>
            <div className="font-bold text-slate-900 text-sm font-['Montserrat',sans-serif]">
              Solar
            </div>
            <p className="text-xs text-slate-600 leading-snug">Daytime panels</p>
          </div>

          <div className={`rounded-2xl border p-3.5 space-y-1.5 transition-colors duration-500 ${gridCardClasses}`}>
            <div className="flex items-center justify-between gap-2">
              <span className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-500 ${gridIconClasses}`}>
                <Zap className="w-4 h-4" aria-hidden="true" />
              </span>
              <span
                className={`text-[11px] font-semibold transition-colors duration-500 ${
                  gridLive
                    ? 'text-[#0F766E]'
                    : gridRed
                    ? 'text-[#B12D24]'
                    : 'text-slate-500'
                }`}
              >
                {gridLive ? 'Live' : gridRed ? 'Grid cut' : 'Isolated'}
              </span>
            </div>
            <div className="font-bold text-sm font-['Montserrat',sans-serif]">
              Utility grid
            </div>
            <p className="text-xs leading-snug opacity-90">
              {gridLive ? 'Feeders online' : 'Cut isolated'}
            </p>
          </div>
        </div>

        {/* Vertical converging connector: Sources -> Transfer switches (left column center ~72 in 320) */}
        <div className="h-9 w-full">
          <svg
            viewBox="0 0 320 36"
            preserveAspectRatio="none"
            className="w-full h-full"
            aria-hidden="true"
          >
            <path d="M 80 0 C 80 18, 66 18, 66 36" fill="none" stroke={TRACK_COLOR} strokeWidth="2.5" />
            <path d="M 240 0 C 240 18, 82 18, 82 36" fill="none" stroke={TRACK_COLOR} strokeWidth="2.5" />
            <path
              d="M 80 0 C 80 18, 66 18, 66 36"
              fill="none"
              stroke={LIVE_COLOR}
              strokeWidth="3"
              pathLength={100}
              strokeDasharray="100"
              strokeDashoffset={solarLive ? 0 : 100}
              className="transition-all duration-500 ease-out"
            />
            <path
              d="M 240 0 C 240 18, 82 18, 82 36"
              fill="none"
              stroke={gridLineStroke}
              strokeWidth={gridIsolated ? '2' : '3'}
              strokeDasharray={gridIsolated ? '4 4' : undefined}
              className="transition-colors duration-500 ease-out"
            />
          </svg>
        </div>

        {/* 2. Transfer switches + Standby generators side branch */}
        <div className="grid grid-cols-[1fr_28px_1fr] items-center">
          <div className="rounded-2xl border border-[#0F766E]/45 bg-white p-3.5 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="w-8 h-8 rounded-xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center shrink-0">
                <GitBranch className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-semibold text-[#0F766E]">
                {beat === 0 ? 'Active' : beat === 1 ? 'Isolated' : 'Synced'}
              </span>
            </div>
            <div className="font-bold text-slate-900 text-sm font-['Montserrat',sans-serif]">
              Transfer switches
            </div>
            <p className="text-xs text-slate-600 leading-snug">Isolate grid faults</p>
          </div>

          <svg viewBox="0 0 28 24" className="w-7 h-6" aria-hidden="true">
            <line x1="28" y1="12" x2="0" y2="12" stroke={TRACK_COLOR} strokeWidth="2.5" />
            <line
              x1="28"
              y1="12"
              x2="0"
              y2="12"
              stroke={LIVE_COLOR}
              strokeWidth="3"
              pathLength={100}
              strokeDasharray="100"
              strokeDashoffset={generatorLive ? 0 : 100}
              className="transition-all duration-500 ease-out"
            />
          </svg>

          <div className={`rounded-2xl border p-3.5 space-y-1.5 transition-colors duration-500 ${generatorCardClasses}`}>
            <div className="flex items-center justify-between gap-2">
              <span className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-500 ${generatorIconClasses}`}>
                <Fuel className="w-4 h-4" aria-hidden="true" />
              </span>
              <span
                className={`text-[11px] font-semibold transition-colors duration-500 ${
                  generatorLive ? 'text-[#0F766E]' : 'text-slate-500'
                }`}
              >
                {generatorLive ? 'Running' : 'Standby'}
              </span>
            </div>
            <div className="font-bold text-sm font-['Montserrat',sans-serif]">
              Standby generators
            </div>
            <p className="text-xs leading-snug opacity-90">
              {generatorLive ? 'Steady load' : 'Diesel backup'}
            </p>
          </div>
        </div>

        {/* Vertical connector: Transfer switches (left center ~74) -> Static UPS (center 160) */}
        <div className="h-9 w-full">
          <svg
            viewBox="0 0 320 36"
            preserveAspectRatio="none"
            className="w-full h-full"
            aria-hidden="true"
          >
            <path
              d="M 74 0 C 74 18, 160 18, 160 36"
              fill="none"
              stroke={LIVE_COLOR}
              strokeWidth="3"
            />
          </svg>
        </div>

        {/* 3. Static UPS */}
        <div
          className={`rounded-2xl border p-4 flex items-center gap-3.5 transition-colors duration-500 ${
            upsBridging
              ? 'bg-teal-50/60 border-[#0F766E] text-slate-900'
              : 'bg-white border-[#0F766E]/45 text-slate-900'
          }`}
        >
          <span className="w-9 h-9 rounded-xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center shrink-0">
            <BatteryCharging className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-slate-900 text-sm font-['Montserrat',sans-serif]">
                Static UPS
              </div>
              <span className="text-xs font-semibold text-[#0F766E]">
                {upsBridging ? 'Carrying load' : 'Online'}
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-snug mt-0.5">
              Carries your racks with no break while generators start
            </p>
          </div>
        </div>

        {/* Vertical connector: Static UPS (center) -> Your racks (center) */}
        <div className="h-8 flex justify-center">
          <svg viewBox="0 0 24 32" className="w-6 h-8" aria-hidden="true">
            <line x1="12" y1="0" x2="12" y2="32" stroke={LIVE_COLOR} strokeWidth="3.5" />
          </svg>
        </div>

        {/* 4. Your racks: powered */}
        <div className="rounded-2xl border-2 border-[#0F766E] bg-[#0F766E]/8 p-4 flex items-center gap-3.5">
          <span className="w-10 h-10 rounded-xl bg-[#0F766E] text-white flex items-center justify-center shrink-0">
            <Server className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <div className="font-extrabold text-slate-900 text-base font-['Montserrat',sans-serif]">
              Your racks: powered
            </div>
            <p className="text-xs text-slate-700 leading-snug mt-0.5">
              Continuous clean power across every transition.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

