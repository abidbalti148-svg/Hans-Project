import { ArrowUpRight, BookOpen, MessageCircleQuestion } from 'lucide-react';
import {
  DEVOTIONALS,
  LIVE_QA_TOPICS,
  type StoryItem,
} from '../data/lifethrufaithData';
import {
  LabelRoll,
  Reveal,
  SafeImage,
  ScrollHairline,
  ScrollScaleFrame,
} from './MotionPrimitives';

export function DevotionalsAndQASection({
  onReadDevotional,
  onAskQuestion,
}: {
  onReadDevotional: (item: StoryItem) => void;
  onAskQuestion: (topic: string) => void;
}) {
  return (
    <section
      id="devotionals"
      className="relative z-10 border-t border-[#E2E6F0] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-[1400px] px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
        {/* Part 1: Weekly Devotionals */}
        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-[560px]">
            <p className="mb-3 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
              <BookOpen className="h-3.5 w-3.5" />
              Weekly Devotionals
            </p>
            <h2 className="font-display text-balance text-[32px] font-normal leading-[1.08] tracking-[-0.02em] text-[#1C1A45] sm:text-[40px] lg:text-[46px]">
              Quiet readings for{' '}
              <em className="font-normal italic text-[#555A77]">
                everyday faith.
              </em>
            </h2>
          </Reveal>
          <p className="max-w-[340px] text-[15px] leading-[1.55] text-[#555A77]">
            15 accessible devotionals released every month—read in under five
            minutes, alone or with your small group.
          </p>
        </div>

        <ScrollHairline className="mb-10" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {DEVOTIONALS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 100} variant="scale">
              <article
                onClick={() => onReadDevotional(item)}
                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-[20px] border border-[#E2E6F0] bg-[#F4F7FC]/65 transition-all duration-300 hover:border-[#C2410C]/35 hover:bg-[#FFFFFF] hover:shadow-[0_18px_40px_-24px_rgba(28,26,69,0.2)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E2E6F0]">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    objectPosition="50% 30%"
                    className="h-full w-full object-cover transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[12px] font-medium text-[#C2410C]">
                    {item.meta}
                  </p>
                  <h3 className="font-display mt-2 text-[22px] font-medium leading-[1.2] tracking-[-0.015em] text-[#1C1A45] transition-colors group-hover:text-[#1F6FC5]">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[14px] leading-[1.55] text-[#555A77]">
                    {item.quote}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#E2E6F0] pt-3.5 text-[13px] text-[#555A77]">
                    <span>{item.author}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#1C1A45]">
                      <LabelRoll>Read</LabelRoll>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Part 2: Live Q&A Sessions */}
        <ScrollScaleFrame fromScale={0.95} yOffset={28} className="mt-20">
          <div
            id="qa"
            className="bg-sunrise grid grid-cols-1 gap-10 rounded-[24px] border border-[#FFD9C4] p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12"
          >
            <Reveal variant="left" className="lg:col-span-5">
              <p className="mb-3 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
                <MessageCircleQuestion className="h-3.5 w-3.5" />
                Live Q&amp;A Sessions
              </p>
              <h3 className="font-display text-balance text-[28px] font-normal leading-[1.12] tracking-[-0.02em] text-[#1C1A45] sm:text-[34px]">
                Honest answers to real questions,{' '}
                <em className="font-normal italic text-[#555A77]">live.</em>
              </h3>
              <p className="mt-4 text-[15px] leading-[1.6] text-[#1C1A45]/82">
                Regular interactive video sessions answering faith questions from
                teens, young adults, and families—no topic is off limits.
              </p>

              <button
                type="button"
                onClick={() => onAskQuestion('a question for the next Live Q&A session')}
                className="group mt-6 inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#1C1A45] px-6 text-[14px] font-semibold text-[#FFFFFF] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04]"
              >
                <LabelRoll>Ask a question for Live Q&amp;A</LabelRoll>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </Reveal>

            <div className="divide-y divide-[#1C1A45]/14 lg:col-span-7">
              {LIVE_QA_TOPICS.map((qa, idx) => (
                <Reveal key={qa.id} delay={idx * 90} variant="right">
                  <button
                    type="button"
                    onClick={() => onAskQuestion(`Live Q&A: "${qa.question}"`)}
                    className={`group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left ${
                      idx === 0 ? 'pt-0' : ''
                    } ${idx === LIVE_QA_TOPICS.length - 1 ? 'pb-0' : ''}`}
                  >
                    <div className="min-w-0">
                      <p className="text-[12px] font-medium text-[#1F6FC5]">
                        {qa.when} · {qa.audience}
                      </p>
                      <p className="font-display mt-1 text-[20px] font-normal leading-snug text-[#1C1A45] transition-colors group-hover:text-[#C2410C]">
                        “{qa.question}”
                      </p>
                      <p className="mt-1 text-[13px] text-[#1C1A45]/75">{qa.host}</p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#1C1A45]/18 bg-[#FFFFFF]/80 text-[#1C1A45] transition-all duration-300 group-hover:border-[#FF6B35] group-hover:bg-[#FF6B35]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </ScrollScaleFrame>
      </div>
    </section>
  );
}
