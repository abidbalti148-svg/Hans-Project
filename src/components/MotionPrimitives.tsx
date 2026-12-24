import React, { useEffect, useRef, useState } from 'react';

export function ScrollFill({
  text,
  className = '',
  as: Tag = 'p',
}: {
  text: string;
  className?: string;
  as?: 'p' | 'h2' | 'div';
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const words = text.split(' ');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.9;
      const end = vh * 0.42 - rect.height * 0.35;
      const raw = (start - rect.top) / Math.max(1, start - end);
      setProgress(Math.min(1, Math.max(0, raw)));
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const filledCount = progress * words.length;

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {words.map((word, idx) => {
          const wordProgress = Math.min(1, Math.max(0, filledCount - idx));
          const opacity = 0.16 + 0.84 * wordProgress;
          return (
            <span
              key={`${word}-${idx}`}
              style={{
                opacity,
                transition: 'opacity 0.25s linear',
              }}
              className="inline"
            >
              {word}
              {idx < words.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </Tag>
    </div>
  );
}

export function ScrollProgressBar({
  targetRef,
  className = '',
}: {
  targetRef?: React.RefObject<HTMLElement | null>;
  className?: string;
}) {
  const [scale, setScale] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setScale(1);
      return;
    }

    let rafId = 0;
    const targetEl = targetRef?.current ?? null;
    const scrollHost: Window | HTMLElement = targetEl ?? window;

    const update = () => {
      rafId = 0;
      if (targetEl) {
        const max = Math.max(1, targetEl.scrollHeight - targetEl.clientHeight);
        setScale(Math.min(1, Math.max(0, targetEl.scrollTop / max)));
      } else {
        const doc = document.documentElement;
        const max = Math.max(1, doc.scrollHeight - window.innerHeight);
        setScale(Math.min(1, Math.max(0, window.scrollY / max)));
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    scrollHost.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      scrollHost.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [targetRef]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none h-[2px] w-full origin-left bg-[#FF6B35] ${className}`}
      style={{ transform: `scaleX(${scale})`, willChange: 'transform' }}
    />
  );
}

export function VerticalScrollTrack({
  containerRef,
  className = '',
}: {
  containerRef: React.RefObject<HTMLElement | null>;
  className?: string;
}) {
  const [scale, setScale] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setScale(1);
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const raw = (window.innerHeight * 0.62 - rect.top) / Math.max(1, rect.height);
      setScale(Math.min(1, Math.max(0, raw)));
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [containerRef]);

  return (
    <div className={`relative w-px bg-[#E2E6F0] ${className}`} aria-hidden="true">
      <div
        className="absolute inset-0 origin-top bg-[#FF6B35]"
        style={{ transform: `scaleY(${scale})`, willChange: 'transform' }}
      />
    </div>
  );
}

export type RevealVariant = 'up' | 'left' | 'right' | 'scale' | 'mask';

export function Reveal({
  children,
  className = '',
  delay = 0,
  blur = false,
  variant = 'up',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  blur?: boolean;
  variant?: RevealVariant;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-item ${className}`}
      data-visible={visible ? 'true' : 'false'}
      data-blur={blur ? 'true' : 'false'}
      data-variant={variant}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function ScrollHairline({
  className = '',
  color = 'bg-[#E2E6F0]',
}: {
  className?: string;
  color?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`scroll-hairline h-px w-full ${color} ${className}`}
      data-visible={visible ? 'true' : 'false'}
    />
  );
}

export function ScrollScaleFrame({
  children,
  className = '',
  fromScale = 0.94,
  yOffset = 26,
}: {
  children: React.ReactNode;
  className?: string;
  fromScale?: number;
  yOffset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 1.02;
      const end = vh * 0.42;
      const raw = (start - rect.top) / Math.max(1, start - end);
      setProgress(Math.min(1, Math.max(0, raw)));
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const eased = 1 - Math.pow(1 - progress, 3);
  const scale = fromScale + (1 - fromScale) * eased;
  const translateY = yOffset * (1 - eased);

  return (
    <div
      ref={ref}
      className={`will-change-transform ${className}`}
      style={{
        transform: `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`,
      }}
    >
      {children}
    </div>
  );
}

export function ScrollParallaxLayer({
  children,
  className = '',
  speed = 0.14,
  fadeOut = false,
}: {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  fadeOut?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ y: 0, opacity: 1 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const scrolled = Math.max(0, -rect.top);
      const y = scrolled * speed;
      const opacity = fadeOut
        ? Math.max(0.25, 1 - scrolled / Math.max(1, vh * 0.9))
        : 1;
      setState({ y, opacity });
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
  }, [speed, fadeOut]);

  return (
    <div
      ref={ref}
      className={`will-change-transform ${className}`}
      style={{
        transform: `translate3d(0, ${state.y.toFixed(1)}px, 0)`,
        opacity: state.opacity,
      }}
    >
      {children}
    </div>
  );
}

export function ParallaxFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  strength = 48,
  objectPosition = '50% 50%',
  children,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  strength?: number;
  objectPosition?: string;
  children?: React.ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = (rect.top + rect.height / 2 - vh / 2) / (vh + rect.height);
      setOffset(progress * strength * -1);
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
  }, [strength]);

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${className}`}>
      <div
        className="h-[116%] w-full -mt-[8%] will-change-transform"
        style={{ transform: `translate3d(0, ${offset}px, 0)` }}
      >
        <SafeImage
          src={src}
          alt={alt}
          objectPosition={objectPosition}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </div>
      {children}
    </div>
  );
}

export function LabelRoll({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`label-roll ${className}`}>
      <span className="label-roll-inner">{children}</span>
      <span className="label-roll-clone" aria-hidden="true">
        {children}
      </span>
    </span>
  );
}

export function SafeImage({
  src,
  alt,
  className = '',
  objectPosition = '50% 50%',
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  style?: React.CSSProperties;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`bg-sunrise flex items-center justify-center text-[#1C1A45] ${className}`}
        style={style}
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-lg tracking-tight opacity-80">LifeThruFaith</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={{ objectPosition, ...style }}
      loading="eager"
    />
  );
}
