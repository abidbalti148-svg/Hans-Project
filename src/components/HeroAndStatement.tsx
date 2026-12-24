import { useEffect, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { IMAGES } from '../data/lifethrufaithData';
import {
  LabelRoll,
  ParallaxFrame,
  Reveal,
  ScrollFill,
  ScrollHairline,
  ScrollParallaxLayer,
} from './MotionPrimitives';

function getNextSundayCountdown() {
  const now = new Date();
  const next = new Date(now);
  const daysUntilSunday = (7 - now.getDay()) % 7;
  next.setDate(
    now.getDate() + (daysUntilSunday === 0 && now.getHours() >= 9 ? 7 : daysUntilSunday),
  );
  next.setHours(9, 0, 0, 0);
  const diff = Math.max(0, next.getTime() - now.getTime());
  const days = Math.floor(diff / 86400000);
  const hrs = Math.floor((diff % 86400000) / 3600000);
  const min = Math.floor((diff % 3600000) / 60000);
  const sec = Math.floor((diff % 60000) / 1000);
  const pad = (n: number) => String(n).padStart(2, '0');
  return { days: pad(days), hrs: pad(hrs), min: pad(min), sec: pad(sec) };
}

export function HeroSection({
  onWatchVideos,
  onWatchLive,
}: {
  onWatchVideos: () => void;
  onWatchLive: () => void;
}) {
  const [countdown, setCountdown] = useState(getNextSundayCountdown);

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(getNextSundayCountdown()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="top" className="px-2 pt-2 sm:px-3 sm:pt-3">
      <div className="relative flex min-h-[88vh] w-full flex-col justify-end overflow-hidden rounded-[24px] bg-[#1E1B4B] sm:min-h-[92vh] sm:rounded-[28px]">
        {/* Crisp full-bleed parallax photograph with clear upper canvas */}
        <ParallaxFrame
          src={IMAGES.heroBanner}
          alt="Diverse circle of people holding hands together looking toward warm light"
          className="!absolute inset-0 h-full w-full"
          strength={30}
          objectPosition="50% 48%"
        />

        {/* Progressive blur stack strictly concentrated near the bottom edge (Attune match) */}
        <div className="progressive-blur-bottom !h-[42%]">
          <div className="progressive-blur-layer-1 absolute inset-0" />
          <div className="progressive-blur-layer-2 absolute inset-0" />
          <div className="progressive-blur-layer-3 absolute inset-0" />
        </div>

        {/* Measured scrim: preserves brightness of the circle of hands while guaranteeing AA text contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1B4B]/90 via-[#1E1B4B]/24 to-[#1E1B4B]/22"
        />

        {/* Editorial Hero Footer Stack with scroll-linked depth */}
        <ScrollParallaxLayer
          speed={-0.12}
          className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col justify-end gap-8 px-6 pb-8 pt-44 sm:px-10 sm:pb-11 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:pb-12"
        >
          <div className="max-w-[660px]">
            <p className="hero-enter mb-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#FFD36E]">
              Answers for life’s toughest questions
            </p>
            <h1
              className="hero-enter font-display text-balance text-[40px] font-normal leading-[1.03] tracking-[-0.025em] text-[#FFFFFF] sm:text-[52px] lg:text-[64px]"
              style={{ animationDelay: '90ms' }}
            >
              How should we{' '}
              <em className="font-normal italic text-[#FFB591]">live?</em>
            </h1>
            <p
              className="hero-enter mt-4 max-w-[500px] text-[16px] leading-[1.58] tracking-[-0.01em] text-[#F4F7FC]/92 sm:text-[17px]"
              style={{ animationDelay: '180ms' }}
            >
              Honest stories and Bible-based guidance on relationships, work,
              and purpose—open to anyone asking real questions.
            </p>

            <div
              className="hero-enter mt-6 flex flex-wrap items-center gap-5"
              style={{ animationDelay: '260ms' }}
            >
              <button
                type="button"
                onClick={onWatchVideos}
                className="group inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[#FF6B35] px-6 text-[15px] font-semibold leading-none tracking-[-0.01em] text-[#1C1A45] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.05] hover:bg-[#FFB591] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD36E]"
              >
                <Play className="h-4 w-4 fill-current" />
                <LabelRoll>Watch Videos</LabelRoll>
              </button>

              <button
                type="button"
                onClick={onWatchLive}
                className="attune-underline cursor-pointer text-[15px] font-medium tracking-[-0.01em] text-[#FFFFFF]/95 transition-opacity hover:text-[#FFD36E]"
              >
                Watch Live
              </button>
            </div>

            {/* Quiet single-line weekly rhythm strip (keeps card clean like Attune) */}
            <div
              className="hero-enter mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#F4F7FC]/78"
              style={{ animationDelay: '340ms' }}
            >
              <span>Sun 9:00 AM · Morning Reflection</span>
              <span aria-hidden="true" className="opacity-45">·</span>
              <span>Sun 7:00 PM · Discussion</span>
              <span aria-hidden="true" className="opacity-45">·</span>
              <span>Thu 6:30 PM · Midweek</span>
            </div>
          </div>

          {/* Compact Next Release Glass Card (closer match to Attune Next Opening card) */}
          <div
            className="hero-enter w-full max-w-[320px] rounded-[20px] border border-white/20 bg-[#1E1B4B]/42 p-5 text-[#FFFFFF] backdrop-blur-2xl lg:mb-1"
            style={{ animationDelay: '220ms' }}
          >
            <div className="flex items-center justify-between text-[12px] font-medium text-[#A9D8FF]">
              <span>Next release</span>
              <span className="text-[#FFD36E]">Streaming now</span>
            </div>

            <div className="mt-2.5 flex items-baseline justify-between gap-2">
              <p className="font-display text-[21px] font-normal leading-tight text-[#FFFFFF]">
                Morning Reflection
              </p>
            </div>
            <p className="mt-0.5 text-[13px] text-[#F4F7FC]/78">
              Sunday · 9:00 AM · Live &amp; On Demand
            </p>

            <div className="mt-4 grid grid-cols-4 gap-2 border-y border-white/15 py-3 text-center">
              {[
                { v: countdown.days, l: 'Days' },
                { v: countdown.hrs, l: 'Hrs' },
                { v: countdown.min, l: 'Min' },
                { v: countdown.sec, l: 'Sec' },
              ].map((cell) => (
                <div key={cell.l}>
                  <p className="tabular-nums font-display text-[20px] leading-none text-[#FFFFFF]">
                    {cell.v}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.08em] text-[#F4F7FC]/66">
                    {cell.l}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onWatchLive}
              className="group mt-3.5 flex w-full cursor-pointer items-center justify-between text-[13px] font-medium text-[#FFD36E] transition-opacity hover:opacity-90"
            >
              <LabelRoll>Watch live session</LabelRoll>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </ScrollParallaxLayer>
      </div>
    </section>
  );
}

export function StatementSection() {
  const stats = [
    { value: '3', label: 'Weekly video series released online' },
    { value: '15', label: 'Devotionals released every month' },
    { value: 'Countless', label: 'Space opened for questions & seekers' },
  ];

  return (
    <section className="mx-auto max-w-[1400px] px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal variant="left" className="lg:col-span-3">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
            Four lights
          </p>
        </Reveal>

        <div className="lg:col-span-9">
          <ScrollFill
            as="h2"
            text="Many come with questions about faith, purpose, or life’s challenges. You don’t need all the answers to start your journey here—honest stories and Bible-based insights meet you right where you are."
            className="font-display text-balance text-[28px] font-medium leading-[1.16] tracking-[-0.015em] text-[#1C1A45] sm:text-[34px] lg:text-[42px]"
          />

          <ScrollHairline className="mt-14" />

          <div className="grid grid-cols-1 gap-8 pt-10 sm:grid-cols-3">
            {stats.map((item, idx) => (
              <Reveal key={item.label} delay={idx * 110} blur variant="scale">
                <p className="font-display tabular-nums text-[36px] font-medium leading-none tracking-[-0.02em] text-[#1C1A45] sm:text-[42px]">
                  {item.value}
                </p>
                <p className="mt-2.5 max-w-[240px] text-[14px] leading-[1.5] text-[#555A77]">
                  {item.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
