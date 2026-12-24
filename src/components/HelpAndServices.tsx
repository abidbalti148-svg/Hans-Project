import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import {
  FOUR_LIGHTS,
  GROUPS,
  LEADERS,
  TALKS,
  type TalkVideo,
} from '../data/lifethrufaithData';
import {
  LabelRoll,
  Reveal,
  SafeImage,
  ScrollHairline,
  ScrollScaleFrame,
} from './MotionPrimitives';

export function WhatWeHelpWithSection({
  onSelectArea,
}: {
  onSelectArea: (groupTitle: string) => void;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [cursorY, setCursorY] = useState(0);

  return (
    <section
      id="groups"
      className="relative z-10 overflow-x-clip bg-[#1E1B4B] text-[#FFFFFF]"
    >
      {/* Subtle sunrise ambient glow inside dark indigo band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_20%,rgba(255,107,53,0.08),transparent_42%),radial-gradient(circle_at_90%_85%,rgba(169,216,255,0.07),transparent_46%)]"
      />

      <div className="relative mx-auto max-w-[1400px] px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Sticky Column matching reference */}
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <Reveal variant="left">
              <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#FFD36E]">
                Groups for every journey
              </p>
              <h2 className="font-display text-balance text-[36px] font-normal leading-[1.06] tracking-[-0.025em] text-[#FFFFFF] sm:text-[44px] lg:text-[50px]">
                Big questions,{' '}
                <em className="font-normal italic text-[#FFB591]">real talk</em>
                .
              </h2>
              <p className="mt-5 max-w-[320px] text-[15px] leading-[1.6] text-[#F4F7FC]/78">
                You don’t need all the answers to walk in. Start with the group
                that feels closest, and we’ll take it from there.
              </p>

              <button
                type="button"
                onClick={() => onSelectArea('finding the right group')}
                className="group mt-8 inline-flex h-12 cursor-pointer items-center justify-center rounded-full border border-white/30 px-7 text-[14px] font-medium text-[#FFFFFF] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#FF6B35] hover:bg-[#FF6B35] hover:text-[#1C1A45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD36E]"
              >
                <LabelRoll>Find my group now</LabelRoll>
              </button>
            </Reveal>
          </div>

          {/* Right Column: Editorial Quote Rows with Label + Circular Arrow */}
          <div
            className="relative lg:col-span-8"
            onMouseLeave={() => setHoveredIdx(null)}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              setCursorY(e.clientY - rect.top);
            }}
          >
            {GROUPS.map((group, idx) => {
              const isHovered = hoveredIdx === idx;
              const isDimmed = hoveredIdx !== null && !isHovered;

              return (
                <Reveal key={group.id} delay={idx * 70} variant="right">
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onFocus={() => setHoveredIdx(idx)}
                    onClick={() => onSelectArea(`${group.title} (${group.audience})`)}
                    className={`group flex w-full cursor-pointer items-center justify-between gap-6 border-b border-white/15 py-7 text-left transition-opacity duration-300 sm:py-8 lg:py-9 ${
                      idx === 0 ? 'border-t' : ''
                    } ${
                      isDimmed ? 'opacity-45' : 'opacity-100'
                    }`}
                  >
                    <div className="min-w-0 flex-1 pr-2">
                      <h3
                        className={`font-display text-[22px] font-normal leading-[1.22] tracking-[-0.015em] text-[#FFFFFF] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-[26px] lg:text-[28px] ${
                          isHovered ? 'translate-x-2 text-[#FFD36E]' : ''
                        }`}
                      >
                        {group.prompt}
                      </h3>
                      <p
                        className={`mt-1.5 text-[13px] text-[#A9D8FF]/80 transition-all duration-300 ${
                          isHovered
                            ? 'translate-x-2 opacity-100'
                            : 'opacity-0 max-h-0 overflow-hidden sm:max-h-none sm:opacity-65'
                        }`}
                      >
                        {group.audience} · {group.when}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-4 sm:gap-6">
                      <span className="hidden text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F4F7FC]/68 transition-colors duration-300 group-hover:text-[#FFD36E] sm:inline-block">
                        {group.shortLabel}
                      </span>
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isHovered
                            ? 'scale-[1.08] border-[#FF6B35] bg-[#FF6B35] text-[#1C1A45]'
                            : 'border-white/25 bg-transparent text-[#FFFFFF]'
                        }`}
                      >
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </button>
                </Reveal>
              );
            })}

            {/* Subtle floating hover preview image on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-52 top-0 z-10 hidden h-[184px] w-[140px] overflow-hidden rounded-[16px] border border-white/15 bg-[#1C1A45] shadow-[0_24px_48px_-14px_rgba(0,0,0,0.55)] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] xl:block"
              style={{
                opacity: hoveredIdx !== null ? 0.96 : 0,
                transform: `translate3d(0, ${Math.max(0, Math.min(cursorY - 92, 430))}px, 0) scale(${
                  hoveredIdx !== null ? 1 : 0.92
                }) rotate(${hoveredIdx !== null && hoveredIdx % 2 === 0 ? -2 : 2}deg)`,
              }}
            >
              {GROUPS.map((group, idx) => (
                <SafeImage
                  key={group.id}
                  src={group.image}
                  alt={group.title}
                  objectPosition={group.objectPosition ?? '50% 25%'}
                  className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
                  style={{ opacity: hoveredIdx === idx ? 1 : 0 }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection({
  onSelectTalk,
}: {
  onSelectTalk: (talk: TalkVideo) => void;
}) {
  const featured = TALKS[0];
  const rest = TALKS.slice(1);

  return (
    <section
      id="talks"
      className="relative z-10 w-full border-t border-[#E2E6F0] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-[1400px] px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
      <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
            Watch &amp; reflect
          </p>
          <h2 className="font-display text-balance text-[28px] font-medium leading-[1.08] tracking-[-0.02em] text-[#1C1A45] sm:text-[34px] lg:text-[42px]">
            Join us weekly, available anytime
          </h2>
        </Reveal>
        <p className="max-w-[380px] text-[15px] leading-[1.55] text-[#555A77]">
          Join five minutes early for music. Closed captions and live chat
          welcome you—plus every talk stays on demand.
        </p>
      </div>

      <ScrollHairline className="mb-10" />

      {/* Featured + 2-column Life Talks Cards with ScrollScaleFrame depth */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <ScrollScaleFrame fromScale={0.93} yOffset={24} className="lg:col-span-7">
          <article
            onClick={() => onSelectTalk(featured)}
            className="group relative aspect-[4/3] h-full min-h-[420px] w-full cursor-pointer overflow-hidden rounded-[24px] bg-[#1E1B4B]"
          >
            <SafeImage
              src={featured.image}
              alt={featured.title}
              objectPosition={featured.objectPosition ?? '50% 40%'}
              className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1B4B]/92 via-[#1E1B4B]/32 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <div className="rounded-[18px] border border-white/16 bg-[#FFFFFF]/12 p-5 text-[#FFFFFF] backdrop-blur-xl sm:p-6">
                <div className="flex items-center justify-between text-[13px] text-[#A9D8FF]">
                  <span>{featured.series} · {featured.duration}</span>
                  <span className="font-semibold text-[#FFD36E]">Streaming now</span>
                </div>
                <h3 className="font-display mt-2.5 text-[26px] font-medium leading-[1.15] tracking-[-0.015em] sm:text-[32px]">
                  {featured.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.55] text-[#F4F7FC]/88">
                  {featured.description}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4">
                  <span className="text-[13px] text-[#F4F7FC]/80">
                    {featured.speaker} · {featured.date}
                  </span>
                  <span className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-[#FF6B35] px-4 text-[13px] font-semibold text-[#1C1A45] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]">
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <LabelRoll>Watch now</LabelRoll>
                  </span>
                </div>
              </div>
            </div>
          </article>
        </ScrollScaleFrame>

        <div className="grid grid-cols-1 gap-5 lg:col-span-5">
          {rest.map((talk, idx) => (
            <Reveal key={talk.id} delay={idx * 110} variant="right">
              <article
                onClick={() => onSelectTalk(talk)}
                className="group relative flex h-full min-h-[240px] cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] bg-[#1E1B4B] p-6 text-[#FFFFFF]"
              >
                <SafeImage
                  src={talk.image}
                  alt={talk.title}
                  objectPosition={talk.objectPosition ?? '50% 45%'}
                  className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1E1B4B]/92 via-[#1E1B4B]/55 to-[#1E1B4B]/30"
                />

                <div className="relative z-10 flex items-center justify-between text-[13px] text-[#FFD36E]">
                  <span>{talk.series}</span>
                  <span className="tabular-nums text-[#F4F7FC]/85">{talk.duration}</span>
                </div>

                <div className="relative z-10 mt-8">
                  <h3 className="font-display text-[24px] font-medium leading-[1.15] tracking-[-0.015em]">
                    {talk.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.5] text-[#F4F7FC]/85">
                    {talk.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3.5 text-[13px] text-[#F4F7FC]/80">
                    <span>{talk.speaker} · {talk.date}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#FFD36E]">
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Play
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}

export function ApproachesSection() {
  const [activeId, setActiveId] = useState(FOUR_LIGHTS[0].id);

  return (
    <section className="relative z-10 w-full border-t border-[#E2E6F0] bg-[#FFFFFF]">
      <div className="mx-auto max-w-[1400px] px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
      <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
            Four lights
          </p>
          <h2 className="font-display text-balance text-[34px] font-normal leading-[1.06] tracking-[-0.025em] text-[#1C1A45] sm:text-[42px] lg:text-[48px]">
            What a visit,{' '}
            <em className="font-normal italic text-[#555A77]">
              feels like.
            </em>
          </h2>
        </Reveal>
        <p className="max-w-[330px] text-[15px] leading-[1.55] text-[#555A77]">
          Explore each light to see how we welcome newcomers, families, and
          curious seekers.
        </p>
      </div>

      {/* Desktop horizontal expanding full-bleed PHOTO panels */}
      <ScrollScaleFrame fromScale={0.95} yOffset={28}>
        <div className="hidden h-[520px] gap-3.5 lg:flex">
        {FOUR_LIGHTS.map((item) => {
          const active = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              aria-expanded={active}
              className={`approach-panel group relative cursor-pointer overflow-hidden rounded-[24px] bg-[#1E1B4B] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35] ${
                active ? 'grow-[5.2] basis-0' : 'grow basis-0'
              }`}
            >
              {/* Full-bleed photograph visible on BOTH expanded and collapsed panels */}
              <SafeImage
                src={item.image}
                alt={item.label}
                objectPosition={item.objectPosition ?? '50% 35%'}
                className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  active ? 'scale-100' : 'scale-105 group-hover:scale-110'
                }`}
              />
              <div
                aria-hidden="true"
                className={`absolute inset-0 transition-opacity duration-500 ${
                  active
                    ? 'bg-gradient-to-t from-[#1E1B4B]/92 via-[#1E1B4B]/38 to-[#1E1B4B]/12'
                    : 'bg-gradient-to-t from-[#1E1B4B]/88 via-[#1E1B4B]/34 to-[#1E1B4B]/24'
                }`}
              />

              {active ? (
                <div className="relative z-10 flex h-full flex-col justify-end p-8 text-[#FFFFFF] xl:p-10">
                  <div className="max-w-[500px]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFD36E]">
                      {item.code} · {item.label}
                    </p>
                    <h3 className="font-display mt-2.5 text-[42px] font-normal leading-[1.04] tracking-[-0.025em] xl:text-[50px]">
                      {item.label}
                    </h3>
                    <p className="mt-3 text-[16px] leading-[1.55] text-[#F4F7FC]/92">
                      {item.headline} {item.fullDesc}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-white/22 pt-4 text-[13px] text-[#F4F7FC]/90">
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-2">
                        <SafeImage
                          src={LEADERS[0].image}
                          alt={LEADERS[0].name}
                          objectPosition="50% 18%"
                          className="h-8 w-8 rounded-full border-2 border-[#1E1B4B] object-cover"
                        />
                        <SafeImage
                          src={LEADERS[3].image}
                          alt={LEADERS[3].name}
                          objectPosition="50% 18%"
                          className="h-8 w-8 rounded-full border-2 border-[#1E1B4B] object-cover"
                        />
                      </div>
                      <span className="font-medium text-[#FFFFFF]">
                        Michael &amp; Jamie
                      </span>
                    </div>
                    <span className="text-[#FFD36E]">{item.highlight}</span>
                  </div>
                </div>
              ) : (
                <div className="relative z-10 flex h-full flex-col items-center justify-between p-5 text-[#FFFFFF]">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/32 bg-[#1E1B4B]/40 text-[18px] font-light leading-none backdrop-blur-md transition-all duration-300 group-hover:border-[#FF6B35] group-hover:bg-[#FF6B35] group-hover:text-[#1C1A45]">
                    +
                  </span>

                  <span
                    className="font-display mb-2 whitespace-nowrap text-[21px] font-normal tracking-[-0.01em] text-[#FFFFFF]/95"
                    style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                  >
                    {item.label}
                  </span>
                </div>
              )}
            </button>
          );
        })}
        </div>
      </ScrollScaleFrame>

      {/* Tablet / Mobile vertical accordion fallback */}
      <div className="flex flex-col gap-3 lg:hidden">
        {FOUR_LIGHTS.map((item) => {
          const active = activeId === item.id;
          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-[20px] border border-[#E2E6F0] bg-[#FFFFFF]"
            >
              <button
                type="button"
                onClick={() => setActiveId(item.id)}
                className="flex w-full cursor-pointer items-center justify-between px-5 py-4 text-left"
              >
                <div className="flex items-baseline gap-3">
                  <span className="tabular-nums text-[12px] font-semibold text-[#C2410C]">
                    {item.code}
                  </span>
                  <span className="font-display text-[20px] text-[#1C1A45]">
                    {item.label}
                  </span>
                </div>
                <span className="text-[20px] text-[#555A77]">
                  {active ? '−' : '+'}
                </span>
              </button>
              <div className="accordion-panel" data-open={active ? 'true' : 'false'}>
                <div className="accordion-panel-inner">
                  <div className="px-5 pb-5">
                    <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden rounded-[14px]">
                      <SafeImage
                        src={item.image}
                        alt={item.label}
                        objectPosition={item.objectPosition ?? '50% 35%'}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="font-display text-[20px] text-[#1C1A45]">{item.headline}</p>
                    <p className="mt-2 text-[15px] leading-[1.6] text-[#555A77]">
                      {item.fullDesc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      </div>
    </section>
  );
}
