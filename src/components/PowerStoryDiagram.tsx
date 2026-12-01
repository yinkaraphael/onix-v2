import React, { useState, useEffect, useRef } from 'react';
import { Sun, Zap, Fuel, BatteryCharging } from 'lucide-react';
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
        'Ground-mounted panels supply clean daytime generation directly into site distribution.',
    },
    {
      step: '2',
      title: 'Utility grid',
      detail:
        'Monitored feeders carry remaining baseload demand through automatic transfer switches.',
    },
    {
      step: '3',
      title: 'Static UPS',
      detail:
        'Conditions power continuously and stands inline to bridge any sudden grid interruption.',
    },
    {
      step: '4',
      title: 'Standby generators',
      detail:
        'Diesel units remain ready for automatic start and synchronisation whenever grid feeds drop.',
    },
  ],
  'generator-running': [
    {
      step: '1',
      title: 'Solar',
      detail:
        'Feeds daytime generation into site power controls alongside backup generation when sunlight is available.',
    },
    {
      step: '2',
      title: 'Utility grid',
      detail:
        'Automatic transfer switches keep the data hall isolated until utility feeders return and verify stable.',
    },
    {
      step: '3',
      title: 'Static UPS',
      detail:
        'Bridges every handover between diesel generation and restored utility power with no break.',
    },
    {
      step: '4',
      title: 'Standby generators',
      detail:
        'Synchronised diesel units supply steady power for IT racks and cooling until grid power returns.',
    },
  ],
};

const LAYER_ICONS = [Sun, Zap, BatteryCharging, Fuel];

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

  const primaryBadgeColor =
    activeScenario === 'grid-cut'
      ? 'bg-[#B12D24] text-white'
      : activeScenario === 'daytime'
      ? 'bg-amber-500 text-slate-950'
      : 'bg-[#243F87] text-white';

  return (
    <div ref={containerRef} className="space-y-6">
      {/* Top Intro + Interactive Scenario Selector */}
      <div className="bento-animate-tile bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10">
        <div className="max-w-3xl space-y-2.5">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 font-['Montserrat',sans-serif] leading-tight text-balance">
            Four layers of power protection between a grid cut and your servers
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed">
            Ground-mounted solar, monitored utility feeders, static UPS bridging, and standby diesel generators operate in sequence to keep critical equipment powered.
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

      {/* Balanced 4-Layer Bento Grid (Steps 1, 2, 3, 4) */}
      <div
        role="tabpanel"
        aria-label="Power protection sequence"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
      >
        {handoverSteps.map((layer, index) => {
          const Icon = LAYER_ICONS[index];
          const isHighlighted =
            (activeScenario === 'grid-cut' && index === 2) ||
            (activeScenario === 'daytime' && index === 0) ||
            (activeScenario === 'generator-running' && index === 3);

          return (
            <div
              key={layer.step}
              className={`bento-animate-tile bento-step-tile rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 border transition-colors ${
                isHighlighted
                  ? 'bg-[#151515] text-white border-slate-800'
                  : 'bg-white text-slate-900 border-slate-200/90'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`w-10 h-10 rounded-xl font-bold text-base flex items-center justify-center tabular-nums shrink-0 ${
                    isHighlighted
                      ? primaryBadgeColor
                      : 'bg-slate-100 text-slate-900'
                  }`}
                >
                  {layer.step}
                </span>
                <Icon
                  className={`w-5 h-5 shrink-0 ${
                    isHighlighted ? 'text-slate-300' : 'text-slate-400'
                  }`}
                  aria-hidden="true"
                />
              </div>

              <div className="space-y-2">
                <h3
                  className={`text-lg sm:text-xl font-bold font-['Montserrat',sans-serif] leading-snug ${
                    isHighlighted ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {layer.title}
                </h3>
                <p
                  className={`text-sm sm:text-base leading-relaxed ${
                    isHighlighted ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {layer.detail}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
