import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import {
  LEADERS,
  type AccessMode,
  type Leader,
} from '../data/lifethrufaithData';
import { LabelRoll, Reveal, SafeImage, ScrollHairline } from './MotionPrimitives';

type FilterValue = 'All' | AccessMode;

const FILTERS: FilterValue[] = ['All', 'Online', 'In person'];

export function TherapistsSection({
  onSelectTherapist,
  onPlayIntro,
}: {
  onSelectTherapist: (l: Leader) => void;
  onPlayIntro: (l: Leader) => void;
}) {
  const [filter, setFilter] = useState<FilterValue>('All');

  const visibleLeaders =
    filter === 'All'
      ? LEADERS
      : LEADERS.filter((l) => l.formats.includes(filter));

  return (
    <section
      id="leaders"
      className="relative z-10 rounded-t-[28px] border-y border-[#E2E6F0] bg-[#F4F7FC] shadow-[0_-24px_64px_-20px_rgba(30,27,75,0.28)] sm:rounded-t-[36px]"
    >
      <div className="mx-auto max-w-[1400px] px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal variant="left" className="max-w-[580px]">
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
              Meet our team
            </p>
            <h2 className="font-display text-balance text-[28px] font-medium leading-[1.08] tracking-[-0.02em] text-[#1C1A45] sm:text-[34px] lg:text-[42px]">
              People who live our mission
            </h2>
          </Reveal>

          <div
            role="tablist"
            aria-label="Filter team by availability"
            className="inline-flex w-fit items-center gap-1 rounded-full border border-[#E2E6F0] bg-[#FFFFFF] p-1"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`h-9 cursor-pointer whitespace-nowrap shrink-0 rounded-full px-4 text-[14px] font-medium leading-none tracking-[-0.01em] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    active
                      ? 'bg-[#1C1A45] text-[#FFFFFF] shadow-sm'
                      : 'text-[#555A77] hover:text-[#1C1A45]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <ScrollHairline className="mt-8" />

        <div className="mt-10 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {visibleLeaders.map((leader, idx) => (
            <Reveal key={leader.id} delay={idx * 90} variant="scale">
              <article className="group flex h-full flex-col">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-[#E2E6F0]">
                  <button
                    type="button"
                    onClick={() => onSelectTherapist(leader)}
                    className="block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35]"
                    aria-label={`View profile for ${leader.name}`}
                  >
                    <SafeImage
                      src={leader.image}
                      alt={`Portrait of ${leader.name}, ${leader.role}`}
                      objectPosition={leader.objectPosition ?? '50% 18%'}
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1E1B4B]/65 to-transparent opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onPlayIntro(leader);
                    }}
                    aria-label={`Play intro video for ${leader.name}`}
                    className="absolute bottom-3.5 left-3.5 flex h-9 cursor-pointer items-center gap-2 rounded-full bg-[#1E1B4B]/82 px-3.5 text-[13px] font-medium text-[#FFFFFF] backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.05] hover:bg-[#FF6B35] hover:text-[#1C1A45]"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span className="tabular-nums">Intro · {leader.videoDuration}</span>
                  </button>
                </div>

                <div className="mt-4 flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectTherapist(leader)}
                      className="cursor-pointer text-left"
                    >
                      <h3 className="text-[19px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#1C1A45]">
                        {leader.name}
                      </h3>
                      <p className="text-[13px] font-medium text-[#C2410C]">
                        {leader.role}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectTherapist(leader)}
                      aria-label={`Open ${leader.name} profile`}
                      className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E2E6F0] bg-[#FFFFFF] text-[#1C1A45] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08] group-hover:border-[#1C1A45] group-hover:bg-[#1C1A45] group-hover:text-[#FFFFFF]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="mt-2 text-[14px] leading-[1.5] text-[#555A77]">
                    {leader.focus}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1 pt-3 text-[13px] text-[#555A77]">
                    <span>{leader.formats.join(' / ')}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#1F6FC5]">{leader.schedule}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectTherapist(leader)}
                    className="label-roll-trigger mt-3 inline-flex w-fit cursor-pointer items-center gap-1.5 text-[14px] font-semibold text-[#1C1A45]"
                  >
                    <LabelRoll>Read bio</LabelRoll>
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
