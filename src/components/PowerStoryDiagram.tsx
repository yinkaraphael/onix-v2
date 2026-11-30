import React, { useState, useEffect, useRef } from 'react';
import { Sun, Zap, Fuel } from 'lucide-react';
import { animate, stagger } from 'animejs';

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
      title: 'Grid feed drops or fluctuates',
      detail:
        'Automatic transfer switches isolate the utility line so grid instability does not enter the hall.',
    },
    {
      step: '2',
      title: 'Static UPS bridges the load',
      detail:
        'The static UPS carries critical IT racks immediately, keeping power continuous with no break while generators spin up.',
    },
    {
      step: '3',
      title: 'Generators start and take over',
      detail:
        'Standby diesel generators start, synchronise, and assume the steady facility load from the UPS.',
    },
  ],
  daytime: [
    {
      step: '1',
      title: 'On-site solar offsets daytime load',
      detail:
        'When daylight is available, the facility solar array feeds directly into the building power distribution.',
    },
    {
      step: '2',
      title: 'Utility grid supports baseload',
      detail:
        'Dual utility feeders carry remaining demand while standby generators stay ready for automatic takeover.',
    },
    {
      step: '3',
      title: 'Static UPS stays inline',
      detail:
        'The UPS conditions power continuously and stands ready to bridge any sudden grid interruption.',
    },
  ],
  'generator-running': [
    {
      step: '1',
      title: 'Utility feeders isolated',
      detail:
        'During extended utility outages, the facility runs isolated from the external electricity grid.',
    },
    {
      step: '2',
      title: 'Synchronised generators carry the site',
      detail:
        'On-site diesel generators supply both IT equipment and cooling plant until stable utility power returns.',
    },
    {
      step: '3',
      title: 'UPS protects every transition',
      detail:
        'When grid power is restored and verified stable, the UPS bridges the return handover without interrupting servers.',
    },
  ],
};

export const PowerStoryDiagram: React.FC = () => {
  const [activeScenario, setActiveScenario] = useState<SimulationState>('grid-cut');
  const [hasEntered, setHasEntered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !containerRef.current) {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          const tiles = containerRef.current?.querySelectorAll('.bento-animate-tile');
          if (tiles && tiles.length > 0) {
            animate(tiles, {
              y: [22, 0],
              opacity: [0, 1],
              duration: 520,
              ease: 'outCubic',
              delay: stagger(80),
            });
          }
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEntered || !containerRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const tiles = containerRef.current.querySelectorAll('.bento-step-tile');
    if (tiles.length > 0) {
      animate(tiles, {
        y: [14, 0],
        opacity: [0.45, 1],
        duration: 280,
        ease: 'outQuad',
        delay: stagger(55),
      });
    }
  }, [activeScenario, hasEntered]);

  const handoverSteps = SCENARIO_STEPS[activeScenario];
  const [step1, step2, step3] = handoverSteps;

  const anchorBadgeColor =
    activeScenario === 'grid-cut'
      ? 'bg-[#B12D24] text-white'
      : activeScenario === 'daytime'
      ? 'bg-amber-500 text-slate-950'
      : 'bg-[#243F87] text-white';

  const ScenarioIcon =
    activeScenario === 'grid-cut' ? Zap : activeScenario === 'daytime' ? Sun : Fuel;

  return (
    <div ref={containerRef} className="space-y-6">
      {/* Top Bento Intro + Interactive Scenario Selector */}
      <div className="bento-animate-tile bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10">
        <div className="max-w-3xl space-y-3">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 font-['Montserrat',sans-serif] leading-tight text-balance">
            Four layers of power protection between a grid cut and your servers
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed">
            Solar generation, utility grid feeds, standby diesel generators, and static UPS bridging work in sequence. When utility power drops in Accra, the UPS bridges the handover immediately until generators take over the load.
          </p>
        </div>

        {/* Scenario Tabs - Grid Cut active by default */}
        <div
          role="tablist"
          aria-label="Power scenario selector"
          className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl sm:rounded-full shrink-0 self-start lg:self-end"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeScenario === 'grid-cut'}
            onClick={() => setActiveScenario('grid-cut')}
            className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl sm:rounded-full transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B12D24] ${
              activeScenario === 'grid-cut'
                ? 'bg-[#B12D24] text-white'
                : 'text-slate-700 hover:text-slate-900 hover:bg-white/70'
            }`}
          >
            <Zap className="w-4 h-4 shrink-0" />
            <span>Grid Cut</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeScenario === 'daytime'}
            onClick={() => setActiveScenario('daytime')}
            className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl sm:rounded-full transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B12D24] ${
              activeScenario === 'daytime'
                ? 'bg-slate-900 text-white'
                : 'text-slate-700 hover:text-slate-900 hover:bg-white/70'
            }`}
          >
            <Sun className="w-4 h-4 shrink-0" />
            <span>Solar Daytime</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeScenario === 'generator-running'}
            onClick={() => setActiveScenario('generator-running')}
            className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl sm:rounded-full transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B12D24] ${
              activeScenario === 'generator-running'
                ? 'bg-[#243F87] text-white'
                : 'text-slate-700 hover:text-slate-900 hover:bg-white/70'
            }`}
          >
            <Fuel className="w-4 h-4 shrink-0" />
            <span>Generator Backup</span>
          </button>
        </div>
      </div>

      {/* Asymmetric Bento Grid for Steps 1, 2, 3 */}
      <div
        role="tabpanel"
        aria-label="Power protection sequence"
        className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5"
      >
        {/* Step 1: Tall Primary Bento Anchor Tile */}
        <div className="bento-animate-tile bento-step-tile lg:col-span-5 lg:row-span-2 bg-[#151515] text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-10 border border-slate-800">
          <div className="flex items-center justify-between gap-4">
            <span
              className={`w-10 h-10 rounded-xl font-bold text-base flex items-center justify-center tabular-nums shrink-0 transition-colors ${anchorBadgeColor}`}
            >
              {step1.step}
            </span>
            <ScenarioIcon className="w-6 h-6 text-slate-400 shrink-0" aria-hidden="true" />
          </div>

          <div className="space-y-3">
            <h3 className="text-xl sm:text-2xl font-bold text-white font-['Montserrat',sans-serif] leading-snug text-balance">
              {step1.title}
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {step1.detail}
            </p>
          </div>
        </div>

        {/* Step 2: Wide Upper-Right Bento Tile */}
        <div className="bento-animate-tile bento-step-tile lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 flex flex-col sm:flex-row sm:items-start gap-5">
          <span className="w-10 h-10 rounded-xl bg-slate-900 text-white font-bold text-base flex items-center justify-center tabular-nums shrink-0">
            {step2.step}
          </span>
          <div className="space-y-2">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-['Montserrat',sans-serif] leading-snug">
              {step2.title}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {step2.detail}
            </p>
          </div>
        </div>

        {/* Step 3: Wide Lower-Right Bento Tile */}
        <div className="bento-animate-tile bento-step-tile lg:col-span-7 bg-[#F8F9FA] rounded-3xl p-6 sm:p-8 border border-slate-200/90 flex flex-col sm:flex-row sm:items-start gap-5">
          <span className="w-10 h-10 rounded-xl bg-slate-200 text-slate-900 font-bold text-base flex items-center justify-center tabular-nums shrink-0">
            {step3.step}
          </span>
          <div className="space-y-2">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-['Montserrat',sans-serif] leading-snug">
              {step3.title}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {step3.detail}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
