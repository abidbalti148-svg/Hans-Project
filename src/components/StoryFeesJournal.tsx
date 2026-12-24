import { useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, HeartHandshake, Sparkles, Users } from 'lucide-react';
import {
  EVENTS,
  FIRST_VISIT_INFO,
  GIVING_BREAKDOWN,
  IMAGES,
  STORIES,
  WEEKLY_GATHERINGS,
  type StoryItem,
} from '../data/lifethrufaithData';
import {
  LabelRoll,
  ParallaxFrame,
  Reveal,
  ScrollHairline,
  VerticalScrollTrack,
} from './MotionPrimitives';

export function HowItStartsSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="gatherings"
      className="relative z-10 border-y border-[#E2E6F0] bg-[#F4F7FC]"
    >
      <div className="mx-auto max-w-[1400px] px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Sticky Header Column matching reference */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <Reveal>
              <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
                Weekly gatherings
              </p>
              <h2 className="font-display text-balance text-[36px] font-normal leading-[1.06] tracking-[-0.025em] text-[#1C1A45] sm:text-[44px] lg:text-[50px]">
                Connect and reflect,{' '}
                <em className="font-normal italic text-[#555A77]">
                  every week.
                </em>
              </h2>
              <p className="mt-5 max-w-[360px] text-[15px] leading-[1.6] text-[#555A77]">
                Each gathering offers a welcoming space to explore faith and
                life questions—join in person or stream live online all week.
              </p>
            </Reveal>
          </div>

          {/* Right Scrolling 01 / 02 / 03 Timeline with Photos */}
          <div ref={trackRef} className="relative lg:col-span-7">
            {/* Background & scroll-filled vertical connecting line */}
            <div
              aria-hidden="true"
              className="absolute bottom-16 left-[21px] top-6 hidden w-px sm:block"
            >
              <VerticalScrollTrack containerRef={trackRef} className="h-full" />
            </div>

            <div className="flex flex-col gap-16 sm:gap-20">
              {WEEKLY_GATHERINGS.map((item, idx) => (
                <Reveal key={item.number} delay={idx * 70} variant="up">
                  <article className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-7">
                    {/* Number circle node */}
                    <div className="relative z-10 flex h-[43px] w-[43px] shrink-0 items-center justify-center rounded-full border border-[#D4DAE8] bg-[#F4F7FC] font-display tabular-nums text-[15px] text-[#555A77]">
                      {item.number}
                    </div>

                    {/* Photo card with live scroll parallax + clean caption below */}
                    <div className="min-w-0 flex-1">
                      <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-[#1E1B4B]">
                        <ParallaxFrame
                          src={item.image}
                          alt={item.title}
                          strength={34}
                          objectPosition={item.objectPosition}
                          className="h-full w-full"
                          imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                        >
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1E1B4B]/65 to-transparent"
                          />
                          <div className="absolute bottom-4 left-4 inline-flex items-center rounded-full border border-white/20 bg-[#1E1B4B]/62 px-4 py-1.5 text-[13px] font-medium text-[#FFFFFF] backdrop-blur-md">
                            {item.day} · {item.time}
                          </div>
                        </ParallaxFrame>
                      </div>

                      <h3 className="mt-5 text-[19px] font-semibold leading-snug tracking-[-0.015em] text-[#1C1A45]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 max-w-[540px] text-[15px] leading-[1.6] text-[#555A77]">
                        {item.body}
                      </p>
                      <p className="mt-2.5 text-[13px] font-medium text-[#1F6FC5]">
                        {item.tags}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BentoSection() {
  return (
    <section className="relative z-10 w-full bg-[#FFFFFF]">
      <div className="mx-auto max-w-[1400px] px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
      <Reveal className="mb-12 max-w-[580px]">
        <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
          Faith in daily life
        </p>
        <h2 className="font-display text-balance text-[28px] font-medium leading-[1.08] tracking-[-0.02em] text-[#1C1A45] sm:text-[34px] lg:text-[42px]">
          Clear insight, no pressure. Beyond the pews.
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Deep Night Indigo Feature Card (col-span-2) */}
        <Reveal variant="left" className="flex flex-col justify-between rounded-[24px] bg-[#1E1B4B] p-8 text-[#FFFFFF] md:col-span-2 lg:min-h-[300px]">
          <div className="flex items-center gap-2 text-[13px] text-[#FFD36E]">
            <HeartHandshake className="h-4 w-4" />
            <span>First time visiting?</span>
          </div>
          <div className="mt-10">
            <h3 className="font-display text-[26px] font-medium leading-[1.15] tracking-[-0.015em] sm:text-[31px]">
              “We’re here to listen, share stories, and walk beside you—no pressure, just support.”
            </h3>
            <p className="mt-4 text-[14px] text-[#A9D8FF]">
              Jamie Lee · Community Guide
            </p>
          </div>
        </Reveal>

        {/* Community Encouragement Photo Card (col-span-2) */}
        <Reveal variant="right" delay={90} className="relative overflow-hidden rounded-[24px] bg-[#F4F7FC] md:col-span-2 lg:min-h-[300px]">
          <ParallaxFrame
            src={IMAGES.encouragement}
            alt="Community members warmly encouraging a friend in a bright room"
            strength={28}
            objectPosition="50% 22%"
            className="h-full max-h-[320px] min-h-[280px] w-full"
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1B4B]/70 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-x-6 gap-y-2 p-6 text-[#FFFFFF]">
              <div>
                <p className="font-display text-[24px] leading-none text-[#FFD36E]">Thousands</p>
                <p className="mt-1 text-[12px] text-[#F4F7FC]/85">viewers joined this year</p>
              </div>
              <div>
                <p className="font-display text-[24px] leading-none text-[#FFD36E]">Dozens</p>
                <p className="mt-1 text-[12px] text-[#F4F7FC]/85">interactive group sessions</p>
              </div>
              <div>
                <p className="font-display text-[24px] leading-none text-[#FFD36E]">Five</p>
                <p className="mt-1 text-[12px] text-[#F4F7FC]/85">community partners</p>
              </div>
            </div>
          </ParallaxFrame>
        </Reveal>

        {/* First visit practical details across 4 clean cards — sunrise gradient on all 4 */}
        {FIRST_VISIT_INFO.map((info, idx) => (
          <Reveal
            key={info.label}
            delay={idx * 80}
            variant="scale"
            className="bg-sunrise flex flex-col justify-between rounded-[22px] border border-[#FFD9C4] p-6 text-[#1C1A45]"
          >
            {idx % 2 === 0 ? (
              <Sparkles className="h-5 w-5 text-[#C2410C]" />
            ) : (
              <Users className="h-5 w-5 text-[#1F6FC5]" />
            )}
            <div className="mt-6">
              <h3 className="text-[16px] font-semibold tracking-[-0.01em] text-[#1C1A45]">
                {info.label}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.55] text-[#1C1A45]/80">
                {info.text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
      </div>
    </section>
  );
}

export function FeesSection() {
  const [frequency, setFrequency] = useState<'One time' | 'Monthly'>('One time');
  const [amount, setAmount] = useState<number>(50);
  const [fund, setFund] = useState('General Support');
  const [coverFees, setCoverFees] = useState(false);
  const [donated, setDonated] = useState(false);

  const total = coverFees ? amount * 1.03 : amount;

  return (
    <section
      id="events"
      className="relative z-10 border-y border-[#E2E6F0] bg-[#F4F7FC]"
    >
      <div className="mx-auto max-w-[1400px] px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Upcoming Events Schedule Table */}
          <div className="flex flex-col lg:col-span-7">
            <Reveal>
              <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
                Upcoming
              </p>
              <h2 className="font-display text-balance text-[28px] font-medium leading-[1.08] tracking-[-0.02em] text-[#1C1A45] sm:text-[34px] lg:text-[42px]">
                On the schedule
              </h2>
            </Reveal>

            <Reveal className="mt-8 flex flex-1 flex-col overflow-hidden rounded-[24px] border border-[#E2E6F0] bg-[#FFFFFF]">
              <div className="flex h-full flex-col divide-y divide-[#E2E6F0]">
                {EVENTS.map((ev) => (
                  <div
                    key={ev.title}
                    className="flex flex-1 flex-col justify-center gap-3 px-6 py-4 transition-colors hover:bg-[#F4F7FC]/70 sm:flex-row sm:items-center sm:gap-6"
                  >
                    <div className="shrink-0 sm:w-[92px]">
                      <p className="font-display tabular-nums text-[30px] leading-none text-[#1C1A45]">
                        {ev.day}
                      </p>
                      <p className="mt-1 text-[12px] font-medium text-[#C2410C]">
                        {ev.month}
                      </p>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-[17px] font-semibold leading-snug text-[#1C1A45]">
                        {ev.title}
                      </h3>
                      <p className="mt-1 text-[14px] leading-[1.45] text-[#555A77]">
                        {ev.detail}
                      </p>
                      <p className="mt-1.5 text-[13px] font-medium text-[#1F6FC5]">
                        {ev.when} · {ev.where}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Interactive Give Online Card */}
          <div id="give" className="flex flex-col lg:col-span-5">
            <Reveal>
              <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
                Give
              </p>
              <h2 className="font-display text-balance text-[28px] font-medium leading-[1.08] tracking-[-0.02em] text-[#1C1A45] sm:text-[34px] lg:text-[42px]">
                Support our mission
              </h2>
            </Reveal>

            <Reveal className="mt-8 flex flex-1 flex-col justify-between rounded-[24px] border border-[#E2E6F0] bg-[#FFFFFF] p-7 shadow-[0_18px_46px_-26px_rgba(28,26,69,0.2)]">
              <div>
                <p className="text-[14px] leading-[1.5] text-[#555A77]">
                  Support our mission with your generosity—every gift helps keep
                  videos and devotionals open to all.
                </p>

                {/* Breakdown bars */}
                <div className="mt-5 space-y-2.5 border-y border-[#E2E6F0] py-4">
                  {GIVING_BREAKDOWN.map((row) => (
                    <div key={row.label} className="space-y-1">
                      <div className="flex justify-between text-[12px] text-[#555A77]">
                        <span>{row.label}</span>
                        <span className="tabular-nums font-semibold text-[#1C1A45]">{row.pct}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F4F7FC]">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${row.pct}%`, backgroundColor: row.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {donated ? (
                <div className="mt-6 rounded-[16px] bg-[#F4F7FC] p-5 text-[#1C1A45]">
                  <CheckCircle2 className="h-6 w-6 text-[#1F6FC5]" />
                  <p className="font-display mt-2 text-[22px]">Thank you for your gift.</p>
                  <p className="mt-1 text-[14px] text-[#555A77]">
                    Demo gift summary: <strong className="tabular-nums text-[#1C1A45]">${total.toFixed(2)}</strong> ({frequency}) toward {fund}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setDonated(false)}
                    className="mt-4 h-9 cursor-pointer rounded-full border border-[#E2E6F0] bg-[#FFFFFF] px-4 text-[13px] font-medium text-[#1C1A45]"
                  >
                    Adjust gift
                  </button>
                </div>
              ) : (
                <div className="mt-5 space-y-4">
                  <div className="inline-flex w-full gap-1 rounded-[12px] bg-[#F4F7FC] p-1">
                    {(['One time', 'Monthly'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setFrequency(opt)}
                        className={`h-9 flex-1 cursor-pointer rounded-[9px] text-[13px] font-semibold transition-colors ${
                          frequency === opt
                            ? 'bg-[#1C1A45] text-[#FFFFFF]'
                            : 'text-[#555A77] hover:text-[#1C1A45]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {[25, 50, 100, 250].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setAmount(val)}
                        className={`tabular-nums h-10 cursor-pointer rounded-[10px] border text-[14px] font-semibold transition-colors ${
                          amount === val
                            ? 'border-[#FF6B35] bg-[#FF6B35] text-[#1C1A45]'
                            : 'border-[#E2E6F0] bg-[#FFFFFF] text-[#1C1A45] hover:bg-[#F4F7FC]'
                        }`}
                      >
                        ${val}
                      </button>
                    ))}
                  </div>

                  <select
                    value={fund}
                    onChange={(e) => setFund(e.target.value)}
                    aria-label="Give toward"
                    className="h-10 w-full rounded-[10px] border border-[#E2E6F0] bg-[#FFFFFF] px-3 text-[14px] text-[#1C1A45] outline-none focus:border-[#1F6FC5]"
                  >
                    <option>General Support</option>
                    <option>Outreach &amp; Faith Resources</option>
                    <option>Youth Programs</option>
                    <option>Facility Fund</option>
                    <option>Neighbor Assistance Fund</option>
                  </select>

                  <label className="flex cursor-pointer items-start gap-2.5 text-[12px] text-[#555A77]">
                    <input
                      type="checkbox"
                      checked={coverFees}
                      onChange={(e) => setCoverFees(e.target.checked)}
                      className="mt-0.5 accent-[#FF6B35]"
                    />
                    <span>Add 3% to cover processing fees so your full gift supports our mission</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => setDonated(true)}
                    className="group inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-full bg-[#1C1A45] text-[14px] font-semibold text-[#FFFFFF] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02]"
                  >
                    <LabelRoll>Give ${total.toFixed(2)}</LabelRoll>
                  </button>

                  <p className="text-[11px] leading-relaxed text-[#555A77]">
                    Text GIVE to (910) 386-1083 · 501(c)(3) tax-exempt (EIN 12-3456789). Demo UI only—no payment is charged.
                  </p>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function JournalSection({
  onSelectArticle,
}: {
  onSelectArticle: (story: StoryItem) => void;
}) {
  return (
    <section
      id="stories"
      className="relative z-10 w-full bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-[1400px] px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
      <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
            Real-life faith moments
          </p>
          <h2 className="font-display text-balance text-[28px] font-medium leading-[1.08] tracking-[-0.02em] text-[#1C1A45] sm:text-[34px] lg:text-[42px]">
            Everyday people, finding hope
          </h2>
        </Reveal>
        <p className="max-w-[380px] text-[15px] leading-[1.55] text-[#555A77]">
          Many arrive uncertain, seeking answers. Here are real stories from
          those who found guidance here.
        </p>
      </div>

      <ScrollHairline className="mb-10" />

      {/* 3-Column 4:3 Stories Grid */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-3">
        {STORIES.map((story, idx) => (
          <Reveal key={story.id} delay={idx * 100} variant="scale">
            <article
              onClick={() => onSelectArticle(story)}
              className="group flex h-full cursor-pointer flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#F4F7FC]">
                <ParallaxFrame
                  src={story.image}
                  alt={story.author}
                  strength={24}
                  objectPosition="50% 22%"
                  className="h-full w-full"
                  imgClassName="transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
              </div>

              <div className="mt-4 flex items-center gap-2 text-[13px] text-[#555A77]">
                <span className="font-medium text-[#C2410C]">{story.topic}</span>
                <span aria-hidden="true">·</span>
                <span>{story.meta}</span>
              </div>

              <h3 className="font-display mt-2.5 text-[23px] font-medium leading-[1.2] tracking-[-0.015em] text-[#1C1A45] transition-colors group-hover:text-[#1F6FC5]">
                {story.title}
              </h3>

              <p className="mt-2.5 flex-1 text-[14px] leading-[1.55] text-[#555A77]">
                “{story.quote}”
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-[#E2E6F0] pt-3.5 text-[13px] text-[#555A77]">
                <span>{story.author}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#1C1A45]">
                  <LabelRoll>Read story</LabelRoll>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      </div>
    </section>
  );
}
