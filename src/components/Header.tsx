import { useEffect, useState } from 'react';
import { Menu, Play, X } from 'lucide-react';
import { LabelRoll, ScrollProgressBar } from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Leaders', href: '#leaders' },
  { label: 'Stories', href: '#stories' },
  { label: 'FAQ', href: '#faq' },
];

export function Header({ onWatchClick }: { onWatchClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? 'px-3 pt-2.5 sm:px-4' : 'px-5 pt-5 sm:px-7'
        }`}
      >
        <div
          className={`mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-8 rounded-full px-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-7 ${
            scrolled
              ? 'border border-[#E2E6F0] bg-[#FFFFFF]/90 text-[#1C1A45] shadow-[0_12px_34px_-16px_rgba(28,26,69,0.18)] backdrop-blur-xl'
              : 'border border-white/18 bg-[#1E1B4B]/55 text-[#FFFFFF] backdrop-blur-md'
          }`}
        >
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-display whitespace-nowrap shrink-0 text-[21px] font-medium leading-none tracking-[-0.02em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B35]"
          >
            LifeThruFaith
          </a>

          {/* Zone 2: Navigation matching lifethrufaith */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="attune-underline whitespace-nowrap shrink-0 text-[15px] font-medium leading-none tracking-[-0.015em] opacity-90 transition-opacity duration-200 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B35]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary CTA renamed to Watch Videos */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={onWatchClick}
              className={`group hidden h-10 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-[14px] font-semibold leading-none tracking-[-0.01em] whitespace-nowrap shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35] md:inline-flex ${
                scrolled
                  ? 'bg-[#FF6B35] text-[#1C1A45]'
                  : 'bg-[#FFD36E] text-[#1C1A45]'
              }`}
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <LabelRoll>Watch Videos</LabelRoll>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          className={`mx-auto mt-1 max-w-[1360px] overflow-hidden rounded-full px-4 transition-opacity duration-300 ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <ScrollProgressBar />
        </div>
      </header>

      {/* Full-screen mobile navigation */}
      <div
        className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#1E1B4B] p-6 text-[#FFFFFF] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          mobileOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-2xl tracking-[-0.02em]">LifeThruFaith</span>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 text-[#FFFFFF]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex flex-col gap-5" aria-label="Mobile navigation">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-display border-b border-white/14 pb-4 text-4xl leading-tight tracking-[-0.02em] transition-transform duration-300 hover:translate-x-2"
              style={{ transitionDelay: `${idx * 40}ms` }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onWatchClick();
          }}
          className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF6B35] text-[15px] font-semibold text-[#1C1A45]"
        >
          <Play className="h-4 w-4 fill-current" />
          Watch Videos
        </button>
      </div>
    </>
  );
}
