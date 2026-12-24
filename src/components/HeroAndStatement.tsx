import { useEffect, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { IMAGES } from '../data/lifethrufaithData';
import {
  LabelRoll,
  ParallaxFrame,
  Reveal,
  ScrollFill,
  ScrollHairline,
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
  const [scrollRatio, setScrollRatio] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(getNextSundayCountdown()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const ratio = Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight * 0.95)));
      setScrollRatio(ratio);
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const heroZoom = 1 + scrollRatio * 0.16;
  const blurOpacity = Math.min(0.95, Math.pow(scrollRatio, 0.95) * 1.0);
  const colorFadeOpacity = Math.min(0.68, Math.pow(scrollRatio, 1.0) * 0.72);
  const contentOpacity = Math.max(0, 1 - scrollRatio * 1.85);
  const contentLiftY = scrollRatio * -56;
  const frameInset = Math.max(0, (1 - scrollRatio * 1.3) * 12);
  const frameRadius = Math.max(0, (1 - scrollRatio * 1.3) * 28);

  return (
    <section
      id="top"
      className="sticky top-0 z-0 h-screen"
      style={{
        padding: `${frameInset.toFixed(1)}px`,
      }}
    >
      <div
        className="relative flex h-full w-full flex-col justify-end overflow-hidden bg-[#1E1B4B]"
        style={{
          borderRadius: `${frameRadius.toFixed(1)}px`,
        }}
      >
        {/* Crisp full-bleed hero photograph zooming IN smoothly on scroll */}
        <div
          className="pointer-events-none absolute inset-0 will-change-transform"
          style={{
            transform: `scale(${heroZoom.toFixed(4)})`,
            transformOrigin: '50% 44%',
          }}
        >
          <ParallaxFrame
            src={IMAGES.heroBanner}
            alt="Diverse circle of people holding hands together looking toward warm light"
            className="!absolute inset-0 h-full w-full"
            imgClassName="hero-banner-zoom"
            strength={26}
            objectPosition="50% 48%"
          />
        </div>

        {/* Attune-style Blur Copy: soft full-bleed blurred duplicate fading in on scroll */}
        <img
          src={IMAGES.heroBanner}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -inset-12 h-[calc(100%+96px)] w-[calc(100%+96px)] object-cover object-[50%_48%] will-change-transform"
          style={{
            filter: 'blur(38px) saturate(0.85)',
            opacity: blurOpacity,
            transform: `scale(${(heroZoom * 1.04).toFixed(4)})`,
          }}
        />

        {/* Attune-style Scroll Shade: deep indigo wash slowly blending over the blurred photo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#1E1B4B]"
          style={{ opacity: colorFadeOpacity }}
        />

        {/* Progressive blur stack strictly concentrated near the bottom edge (Attune match) */}
        <div
          className="progressive-blur-bottom !h-[42%]"
          style={{ opacity: Math.max(0, 1 - scrollRatio * 1.2) }}
        >
          <div className="progressive-blur-layer-1 absolute inset-0" />
          <div className="progressive-blur-layer-2 absolute inset-0" />
          <div className="progressive-blur-layer-3 absolute inset-0" />
        </div>

        {/* Measured base scrim: preserves brightness while guaranteeing AA text contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1B4B]/88 via-[#1E1B4B]/22 to-[#1E1B4B]/20"
        />

        {/* Editorial Hero Footer Stack that lifts & fades out before Statement rises */}
        <div
          className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col justify-end gap-8 px-6 pb-8 pt-36 will-change-transform sm:px-10 sm:pb-11 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:pb-12"
          style={{
            opacity: contentOpacity,
            transform: `translate3d(0, ${contentLiftY.toFixed(1)}px, 0)`,
          }}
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
        </div>
      </div>
    </section>
  );
}

export function StatementSection() {
  const stats = [
    { value: '3', unit: 'weekly', label: 'Video series released online each week' },
    { value: '15', unit: 'monthly', label: 'Devotionals released every month for reflection' },
    { value: '4', unit: 'lights', label: 'Core values guiding every story & gathering' },
    { value: 'Open', unit: 'always', label: 'Space for honest questions & curious seekers' },
  ];

  return (
    <section className="relative z-10 flex min-h-[88vh] w-full items-center bg-transparent">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal variant="left" className="lg:col-span-3 lg:pt-3">
            <p className="inline-flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#FFFFFF]/88">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B35]" aria-hidden="true" />
              Four lights
            </p>
          </Reveal>

          <div className="lg:col-span-9">
            <ScrollFill
              as="h2"
              text="Many come with questions about faith, purpose, or life’s challenges. You don’t need all the answers to start your journey here—honest stories and Bible-based insights meet you right where you are."
              className="font-display text-balance text-[30px] font-normal leading-[1.15] tracking-[-0.02em] text-[#FFFFFF] sm:text-[38px] lg:text-[46px]"
            />

            <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
              {stats.map((item, idx) => (
                <Reveal key={item.label} delay={idx * 90} blur variant="up">
                  <ScrollHairline color="bg-white/24" className="mb-5" />
                  <p className="font-display tabular-nums text-[36px] font-normal leading-none tracking-[-0.02em] text-[#FFFFFF] sm:text-[42px]">
                    {item.value}
                    <em className="ml-1 font-normal italic text-[0.58em] text-[#F4F7FC]/85">
                      {item.unit}
                    </em>
                  </p>
                  <p className="mt-3 text-[13px] leading-[1.5] text-[#F4F7FC]/78">
                    {item.label}
                  </p>
                </Reveal>
              ))}
            </div>

            <div className="mt-16 flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-3.5 text-[13px] text-[#F4F7FC]/78">
                <span className="h-px w-8 bg-white/38" aria-hidden="true" />
                <span>The LifeThruFaith team · Springfield, IL</span>
              </div>

              <a
                href="#leaders"
                className="group inline-flex h-11 items-center justify-center rounded-full border border-white/28 px-6 text-[14px] font-medium text-[#FFFFFF] backdrop-blur-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#FF6B35] hover:bg-[#FF6B35] hover:text-[#1C1A45]"
              >
                <LabelRoll>Meet our team</LabelRoll>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
