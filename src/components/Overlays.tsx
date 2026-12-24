import { useEffect, useRef } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import type { Leader, StoryItem, TalkVideo } from '../data/lifethrufaithData';
import { LabelRoll, SafeImage, ScrollProgressBar } from './MotionPrimitives';

export function LeaderModal({
  leader,
  onClose,
  onConnect,
}: {
  leader: Leader | null;
  onClose: () => void;
  onConnect: (l: Leader) => void;
}) {
  useEffect(() => {
    if (!leader) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [leader, onClose]);

  if (!leader) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B4B]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Profile for ${leader.name}`}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative grid max-h-[90vh] w-full max-w-[860px] grid-cols-1 overflow-y-auto rounded-[24px] bg-[#FFFFFF] text-[#1C1A45] shadow-2xl md:grid-cols-12"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close profile"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E2E6F0] bg-[#FFFFFF]/90 text-[#1C1A45] backdrop-blur-md transition-colors hover:bg-[#1C1A45] hover:text-[#FFFFFF]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-[3/4] md:col-span-5 md:aspect-auto">
          <SafeImage
            src={leader.image}
            alt={`Portrait of ${leader.name}`}
            objectPosition={leader.objectPosition ?? '50% 18%'}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
              {leader.role}
            </p>
            <h3 className="font-display mt-2 text-[32px] font-medium leading-tight tracking-[-0.02em]">
              {leader.name}
            </h3>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#555A77]">
              {leader.bio}
            </p>
            {leader.quote && (
              <blockquote className="mt-5 rounded-[14px] bg-[#F4F7FC] p-4 font-display text-[17px] italic leading-snug text-[#1C1A45]">
                “{leader.quote}”
              </blockquote>
            )}

            <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[#E2E6F0] py-5 text-[14px]">
              <div>
                <dt className="text-[12px] uppercase tracking-[0.06em] text-[#555A77]">
                  Availability
                </dt>
                <dd className="mt-1 font-semibold text-[#1C1A45]">
                  {leader.formats.join(' & ')}
                </dd>
              </div>
              <div>
                <dt className="text-[12px] uppercase tracking-[0.06em] text-[#555A77]">
                  Schedule
                </dt>
                <dd className="mt-1 font-semibold text-[#1F6FC5]">
                  {leader.schedule}
                </dd>
              </div>
            </dl>

            <p className="mt-5 text-[14px] leading-[1.55] text-[#555A77]">
              <span className="font-semibold text-[#1C1A45]">Focus:</span>{' '}
              {leader.ministryArea}
            </p>
          </div>

          <div className="mt-7">
            <button
              type="button"
              onClick={() => onConnect(leader)}
              className="group inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#FF6B35] px-6 text-[14px] font-semibold text-[#1C1A45] transition-transform duration-300 hover:scale-[1.03]"
            >
              <LabelRoll>Send a message or prayer request</LabelRoll>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function VideoIntroModal({
  leader,
  talk,
  onClose,
  onOpenProfile,
}: {
  leader: Leader | null;
  talk: TalkVideo | null;
  onClose: () => void;
  onOpenProfile?: (l: Leader) => void;
}) {
  const active = leader || talk;

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [active, onClose]);

  if (!active) return null;

  const title = talk ? talk.title : leader!.name;
  const subtitle = talk
    ? `${talk.speaker} · ${talk.date} · ${talk.duration}`
    : `${leader!.role} · ${leader!.schedule}`;
  const note = talk ? talk.scriptureNote : leader!.focus;
  const image = talk ? talk.image : leader!.image;
  const duration = talk ? talk.duration : leader!.videoDuration;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B4B]/78 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[700px] overflow-hidden rounded-[24px] bg-[#1E1B4B] text-[#FFFFFF] shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video preview"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#1E1B4B]/80 text-[#FFFFFF] backdrop-blur-md transition-colors hover:bg-[#FF6B35] hover:text-[#1C1A45]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <SafeImage
            src={image}
            alt={title}
            objectPosition="50% 25%"
            className="h-full w-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B4B] via-[#1E1B4B]/28 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FF6B35] text-[#1C1A45] shadow-lg">
              <Play className="ml-0.5 h-6 w-6 fill-current" />
            </span>
            <p className="text-[13px] font-medium tracking-[0.04em] text-[#FFD36E]">
              LifeThruFaith Video Preview · {duration}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div>
            <h3 className="font-display text-[24px] leading-snug">{title}</h3>
            <p className="mt-1 text-[13px] text-[#A9D8FF]">{subtitle}</p>
            <p className="mt-2 text-[14px] text-[#F4F7FC]/80">{note}</p>
          </div>
          {leader && onOpenProfile && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenProfile(leader);
              }}
              className="inline-flex h-10 shrink-0 cursor-pointer items-center rounded-full bg-[#FFD36E] px-5 text-[13px] font-semibold text-[#1C1A45]"
            >
              View bio
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function StoryReaderModal({
  story,
  onClose,
}: {
  story: StoryItem | null;
  onClose: () => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!story) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [story, onClose]);

  if (!story) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B4B]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={story.title}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90vh] w-full max-w-[740px] flex-col overflow-hidden rounded-[24px] bg-[#FFFFFF] text-[#1C1A45] shadow-2xl"
      >
        <div className="relative flex items-center justify-between border-b border-[#E2E6F0] px-6 py-4">
          <p className="text-[13px] font-medium text-[#555A77]">
            {story.topic} · {story.meta}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close story"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E2E6F0] text-[#1C1A45] transition-colors hover:bg-[#1C1A45] hover:text-[#FFFFFF]"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute inset-x-0 bottom-0">
            <ScrollProgressBar targetRef={scrollRef} />
          </div>
        </div>

        <div ref={scrollRef} className="overflow-y-auto px-6 py-8 sm:px-10">
          <h2 className="font-display text-balance text-[28px] font-medium leading-[1.12] tracking-[-0.02em] sm:text-[36px]">
            {story.title}
          </h2>
          <p className="mt-3 text-[14px] text-[#C2410C]">
            {story.author} · {story.role}
          </p>

          <div className="mt-7 aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#F4F7FC]">
            <SafeImage
              src={story.image}
              alt={story.author}
              objectPosition="50% 25%"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-8 space-y-5 text-[16px] leading-[1.75] text-[#3a3d5c]">
            {story.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
