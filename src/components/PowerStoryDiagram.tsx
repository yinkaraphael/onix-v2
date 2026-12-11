import React, { useState, useEffect, useRef } from 'react';
import { Sun, Zap, Fuel, BatteryCharging, RotateCcw } from 'lucide-react';

type SimulationState = 'grid-cut' | 'daytime' | 'generator-running';

interface StepItem {
  step: string;
  title: string;
  detail: string;
}

const SCENARIO_STEPS: Record<SimulationState, StepItem[]> = {
  'grid-cut': [
    {
      step: '1',
      title: 'Solar',
      detail: 'Ground-mounted panels feed the site by day.',
    },
    {
      step: '2',
      title: 'Utility grid',
      detail:
        'Monitored feeders, with automatic transfer switches that keep grid instability out of the hall.',
    },
    {
      step: '3',
      title: 'Static UPS',
      detail:
        'Carries your racks immediately, with no break, while generators start.',
    },
    {
      step: '4',
      title: 'Standby generators',
      detail: 'Diesel units start, synchronise and take over the steady load.',
    },
  ],
  daytime: [
    {
      step: '1',
      title: 'Solar',
      detail:
        'Ground-mounted panels feed the site by day, reducing draw from external feeders.',
    },
    {
      step: '2',
      title: 'Utility grid',
      detail:
        'Monitored feeders, with automatic transfer switches that keep grid instability out of the hall.',
    },
    {
      step: '3',
      title: 'Static UPS',
      detail:
        'Conditions power inline and carries your racks with no break if the grid drops.',
    },
    {
      step: '4',
      title: 'Standby generators',
      detail: 'Diesel units stay ready to start and synchronise on demand.',
    },
  ],
  'generator-running': [
    {
      step: '1',
      title: 'Solar',
      detail:
        'Ground-mounted panels feed daytime generation alongside site distribution when sunlight is present.',
    },
    {
      step: '2',
      title: 'Utility grid',
      detail:
        'Automatic transfer switches isolate the hall until utility feeders return and verify stable.',
    },
    {
      step: '3',
      title: 'Static UPS',
      detail:
        'Carries every transition cleanly so racks experience no break during extended outages.',
    },
    {
      step: '4',
      title: 'Standby generators',
      detail:
        'Synchronised diesel units carry steady power for racks and cooling until grid power returns.',
    },
  ],
};

const LAYER_ICONS = [Sun, Zap, BatteryCharging, Fuel];

// Auto-play sequence on initial scroll into view:
// Grid cut (index 1: Utility grid) -> Static UPS (index 2) -> Generators (index 3) -> Steady power (index 3)
const AUTO_SEQUENCE: { cardIndex: number; label: string }[] = [
  { cardIndex: 1, label: 'Grid cut — transfer switches isolate the hall' },
  { cardIndex: 2, label: 'Static UPS — carries racks with no break' },
  { cardIndex: 3, label: 'Standby generators — start and synchronise' },
  { cardIndex: 3, label: 'Steady power — generators carrying the steady load' },
];

export const PowerStoryDiagram: React.FC = () => {
  const [activeScenario, setActiveScenario] = useState<SimulationState>('grid-cut');
  const [sequenceStep, setSequenceStep] = useState<number | null>(null);
  const [hasPlayedIntro, setHasPlayedIntro] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsReducedMotion(true);
      setSequenceStep(AUTO_SEQUENCE.length - 1);
      setHasPlayedIntro(true);
      return;
    }

    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasPlayedIntro) {
          setSequenceStep(0);
          setHasPlayedIntro(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasPlayedIntro]);

  useEffect(() => {
    if (isReducedMotion) return;
    if (sequenceStep === null) return;
    if (isPaused) return;
    if (sequenceStep >= AUTO_SEQUENCE.length - 1) return;

    const timer = setTimeout(() => {
      setSequenceStep((prev) =>
        prev !== null && prev < AUTO_SEQUENCE.length - 1 ? prev + 1 : prev
      );
    }, 1800);

    return () => clearTimeout(timer);
  }, [sequenceStep, isPaused, isReducedMotion]);

  const handleSelectScenario = (scenario: SimulationState) => {
    setSequenceStep(null);
    setHasPlayedIntro(true);
    setIsPaused(false);
    setActiveScenario(scenario);
  };

  const handleReplaySequence = () => {
    setActiveScenario('grid-cut');
    setIsPaused(false);
    setHasPlayedIntro(true);
    setSequenceStep(0);
  };

  const handoverSteps = SCENARIO_STEPS[activeScenario];

  // Determine which card is black (carrying the load)
  const activeCardIndex =
    sequenceStep !== null
      ? AUTO_SEQUENCE[sequenceStep].cardIndex
      : activeScenario === 'grid-cut'
      ? 2
      : activeScenario === 'daytime'
      ? 0
      : 3;

  const statusText =
    sequenceStep !== null
      ? AUTO_SEQUENCE[sequenceStep].label
      : activeScenario === 'grid-cut'
      ? 'Static UPS carrying the load between grid failure and generator takeover'
      : activeScenario === 'daytime'
      ? 'Solar panels feeding site distribution during daylight hours'
      : 'Standby generators carrying the steady load during an extended outage';

  // Progress along 1 -> 2 -> 3 -> 4 track (0%, 33.3%, 66.6%, 100%)
  const progressPercent = (activeCardIndex / 3) * 100;

  return (
    <div
      ref={containerRef}
      className="space-y-6"
      onMouseEnter={() => {
        if (sequenceStep !== null && sequenceStep < AUTO_SEQUENCE.length - 1) {
          setIsPaused(true);
        }
      }}
      onMouseLeave={() => {
        if (sequenceStep !== null && sequenceStep < AUTO_SEQUENCE.length - 1) {
          setIsPaused(false);
        }
      }}
      onPointerDown={() => {
        if (sequenceStep !== null && sequenceStep < AUTO_SEQUENCE.length - 1) {
          setIsPaused(true);
        }
      }}
    >
      {/* Top Intro + Interactive Situation Selector */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10">
        <div className="max-w-3xl space-y-2.5">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 font-['Montserrat',sans-serif] leading-tight text-balance">
            Four layers of power protection between a grid cut and your servers
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed">
            Ground-mounted solar, monitored utility feeders, static UPS bridging, and standby diesel generators work in sequence so critical equipment stays powered.
          </p>
        </div>

        <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
          <p className="text-xs sm:text-sm font-medium text-slate-600">
            Choose a situation to see which layer is carrying the load.
          </p>

          <div
            role="tablist"
            aria-label="Power situation selector"
            className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl sm:rounded-full"
          >
            <button
              type="button"
              role="tab"
              aria-selected={sequenceStep === null && activeScenario === 'grid-cut'}
              onClick={() => handleSelectScenario('grid-cut')}
              className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl sm:rounded-full transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B12D24] ${
                (sequenceStep !== null || activeScenario === 'grid-cut')
                  ? 'bg-[#151515] text-white'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-white/70'
              }`}
            >
              <Zap className="w-4 h-4 shrink-0" />
              <span>The grid fails</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={sequenceStep === null && activeScenario === 'daytime'}
              onClick={() => handleSelectScenario('daytime')}
              className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl sm:rounded-full transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B12D24] ${
                sequenceStep === null && activeScenario === 'daytime'
                  ? 'bg-[#151515] text-white'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-white/70'
              }`}
            >
              <Sun className="w-4 h-4 shrink-0" />
              <span>It&apos;s daytime</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={sequenceStep === null && activeScenario === 'generator-running'}
              onClick={() => handleSelectScenario('generator-running')}
              className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl sm:rounded-full transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B12D24] ${
                sequenceStep === null && activeScenario === 'generator-running'
                  ? 'bg-[#151515] text-white'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-white/70'
              }`}
            >
              <Fuel className="w-4 h-4 shrink-0" />
              <span>The outage runs long</span>
            </button>
          </div>
        </div>
      </div>

      {/* Status Readout + Replay Control */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-2">
        <p className="text-sm sm:text-base font-medium text-slate-800 transition-opacity duration-300">
          {statusText}
        </p>

        {!isReducedMotion && (
          <button
            type="button"
            onClick={handleReplaySequence}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#B12D24] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B12D24] rounded"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span>Replay sequence</span>
          </button>
        )}
      </div>

      {/* Desktop Horizontal 1-to-4 Connecting Line & Dots */}
      <div aria-hidden="true" className="hidden lg:block px-12 pt-1 pb-1">
        <div className="relative flex items-center justify-between">
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-slate-200 rounded-full" />
          <div
            className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-[#B12D24] rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
          {handoverSteps.map((layer, idx) => {
            const isReached = idx <= activeCardIndex;
            const isCurrent = idx === activeCardIndex;
            return (
              <div
                key={layer.step}
                className={`relative z-10 w-3.5 h-3.5 rounded-full border-2 transition-all duration-500 ${
                  isCurrent
                    ? 'bg-[#B12D24] border-[#B12D24] scale-110'
                    : isReached
                    ? 'bg-[#B12D24] border-[#B12D24]'
                    : 'bg-white border-slate-300'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Mobile Vertical Stack with Connector Line & Desktop 4-Column Bento */}
      <div
        role="tabpanel"
        aria-label="Power protection sequence"
        className="relative"
      >
        {/* Mobile vertical line connecting stacked cards 1 to 4 */}
        <div
          aria-hidden="true"
          className="sm:hidden absolute left-[23px] top-10 bottom-10 w-0.5 bg-slate-200 pointer-events-none"
        >
          <div
            className="w-full bg-[#B12D24] transition-all duration-500 ease-out"
            style={{ height: `${progressPercent}%` }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {handoverSteps.map((layer, index) => {
            const Icon = LAYER_ICONS[index];
            const isBlackCard = index === activeCardIndex;
            const isReached = index <= activeCardIndex;

            return (
              <div
                key={layer.step}
                className="relative flex items-stretch gap-3 sm:block"
              >
                {/* Mobile timeline node */}
                <div
                  aria-hidden="true"
                  className="sm:hidden flex flex-col items-center pt-8 z-10 shrink-0 w-12"
                >
                  <div
                    className={`w-3.5 h-3.5 rounded-full border-2 transition-colors duration-500 ${
                      isReached
                        ? 'bg-[#B12D24] border-[#B12D24]'
                        : 'bg-white border-slate-300'
                    }`}
                  />
                </div>

                <div
                  className={`flex-1 rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 border transition-all duration-500 ease-out h-full ${
                    isBlackCard
                      ? 'bg-[#151515] text-white border-slate-800 sm:-translate-y-0.5'
                      : 'bg-white text-slate-900 border-slate-200/90 translate-y-0'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`w-10 h-10 rounded-xl font-bold text-base flex items-center justify-center tabular-nums shrink-0 transition-colors duration-500 ${
                        isBlackCard
                          ? 'bg-[#B12D24] text-white'
                          : 'bg-slate-100 text-slate-900'
                      }`}
                    >
                      {layer.step}
                    </span>
                    <Icon
                      className={`w-5 h-5 shrink-0 transition-colors duration-500 ${
                        isBlackCard ? 'text-slate-300' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`text-lg sm:text-xl font-bold font-['Montserrat',sans-serif] leading-snug transition-colors duration-500 ${
                          isBlackCard ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        {layer.title}
                      </h3>
                    </div>
                    <p
                      className={`text-sm sm:text-base leading-relaxed transition-colors duration-500 ${
                        isBlackCard ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {layer.detail}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
