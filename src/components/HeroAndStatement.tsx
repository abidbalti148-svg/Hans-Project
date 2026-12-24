import { useEffect, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { IMAGES } from '../data/lifethrufaithData';
import {
  LabelRoll,
  ParallaxFrame,
  Reveal,
  ScrollFill,
} from './MotionPrimitives';

function getNextSundayCountdown() {
  const now = new Date();
  const next = new Date(now);
  const daysUntilSunday = (7 - now.getDay()) % 7;
  next.setDate(now.getDate() + (daysUntilSunday === 0 && now.getHours() >= 9 ? 7 : daysUntilSunday));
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
        {/* Background parallax photograph */}
        <ParallaxFrame
          src={IMAGES.heroBanner}
          alt="Families and community members gathered together in warm wooden sanctuary pews"
          className="!absolute inset-0 h-full w-full"
          strength={36}
          objectPosition="50% 34%"
        />

        {/* Progressive blur stack matching Attune hero fade */}
        <div className="progressive-blur-bottom">
          <div className="progressive-blur-layer-1 absolute inset-0" />
          <div className="progressive-blur-layer-2 absolute inset-0" />
          <div className="progressive-blur-layer-3 absolute inset-0" />
        </div>

        {/* Indigo + subtle sunrise contrast scrim for WCAG AA legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1B4B]/94 via-[#1E1B4B]/50 to-[#1E1B4B]/38"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_18%,rgba(255,211,110,0.22),transparent_42%),radial-gradient(circle_at_12%_86%,rgba(255,107,53,0.18),transparent_45%)]"
        />

        {/* Content container */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col justify-end gap-10 px-6 pb-8 pt-36 sm:px-10 sm:pb-12 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:pb-14">
          <div className="max-w-[680px]">
            <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#FFD36E]">
              Answers for life’s toughest questions
            </p>
            <h1 className="font-display text-balance text-[38px] font-medium leading-[1.03] tracking-[-0.025em] text-[#FFFFFF] sm:text-[48px] lg:text-[62px]">
              How Should We Live?
            </h1>
            <p className="mt-5 max-w-[540px] text-[16px] leading-[1.6] tracking-[-0.01em] text-[#F4F7FC]/90 sm:text-[17px]">
              Explore honest stories and Bible-based guidance on relationships,
              work, and purpose. Whether new or seeking deeper faith, find
              support and connection here.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-5">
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
                className="attune-underline cursor-pointer text-[15px] font-medium tracking-[-0.01em] text-[#FFFFFF]/92 transition-opacity hover:text-[#FFD36E]"
              >
                Watch Live
              </button>
            </div>
          </div>

          {/* Next Video Release Glass Card (mirrors Attune Next Opening card) */}
          <div className="w-full max-w-[360px] rounded-[20px] border border-white/18 bg-[#FFFFFF]/12 p-5 text-[#FFFFFF] backdrop-blur-2xl lg:mb-1">
            <div className="flex items-center justify-between text-[12px] font-medium tracking-[0.04em] text-[#A9D8FF]">
              <span>Next video release</span>
              <span className="text-[#FFD36E]">Streaming now</span>
            </div>

            <div className="mt-3">
              <p className="font-display text-[22px] font-medium leading-tight">
                Morning Reflection
              </p>
              <p className="mt-1 text-[13px] text-[#F4F7FC]/80">
                Sunday · 9:00 AM · Live &amp; On Demand
              </p>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-2 border-y border-white/15 py-3.5 text-center">
              {[
                { v: countdown.days, l: 'Days' },
                { v: countdown.hrs, l: 'Hrs' },
                { v: countdown.min, l: 'Min' },
                { v: countdown.sec, l: 'Sec' },
              ].map((cell) => (
                <div key={cell.l}>
                  <p className="tabular-nums font-display text-[22px] leading-none text-[#FFFFFF]">
                    {cell.v}
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.06em] text-[#F4F7FC]/68">
                    {cell.l}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-3.5 space-y-1.5 text-[12px] text-[#F4F7FC]/82">
              <div className="flex justify-between">
                <span>Sun · 9:00 AM</span>
                <span className="text-[#FFFFFF]">Morning Reflection</span>
              </div>
              <div className="flex justify-between">
                <span>Sun · 7:00 PM</span>
                <span className="text-[#FFFFFF]">Community Discussion</span>
              </div>
              <div className="flex justify-between">
                <span>Thu · 6:30 PM</span>
                <span className="text-[#FFFFFF]">Midweek Connect</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onWatchLive}
              className="group mt-4 flex w-full cursor-pointer items-center justify-between border-t border-white/15 pt-3.5 text-[14px] font-medium text-[#FFD36E] transition-opacity hover:opacity-90"
            >
              <LabelRoll>Watch live videos</LabelRoll>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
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
        <div className="lg:col-span-3">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
            Four lights
          </p>
        </div>

        <div className="lg:col-span-9">
          <ScrollFill
            as="h2"
            text="Many come with questions about faith, purpose, or life’s challenges. You don’t need all the answers to start your journey here—honest stories and Bible-based insights meet you right where you are."
            className="font-display text-balance text-[28px] font-medium leading-[1.16] tracking-[-0.015em] text-[#1C1A45] sm:text-[34px] lg:text-[42px]"
          />

          <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#E2E6F0] pt-10 sm:grid-cols-3">
            {stats.map((item, idx) => (
              <Reveal key={item.label} delay={idx * 80}>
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
