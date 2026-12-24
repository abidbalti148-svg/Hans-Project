import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Play, Plus } from 'lucide-react';
import { FAQS, IMAGES } from '../data/lifethrufaithData';
import {
  LabelRoll,
  ParallaxFrame,
  Reveal,
  SafeImage,
  ScrollScaleFrame,
} from './MotionPrimitives';

export function ConsultationSection({
  prefillFocus,
  onClearPrefill,
}: {
  prefillFocus: string;
  onClearPrefill: () => void;
}) {
  const [mode, setMode] = useState<'prayer' | 'plan'>('prayer');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [series, setSeries] = useState('Morning Reflection — Sunday 9:00 AM');
  const [privacy, setPrivacy] = useState('Pastors only, keep it private');
  const [message, setMessage] = useState('');
  const [kids, setKids] = useState<'Just adults' | 'Yes, kids watch'>('Just adults');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const effectiveMessage =
    message || (prefillFocus ? `Interested in: ${prefillFocus}` : '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'plan' && !name.trim()) {
      setError('Please enter your name to save your watch plan.');
      return;
    }
    if (mode === 'plan' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (mode === 'prayer' && !effectiveMessage.trim()) {
      setError('Please share how we can pray or support you.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      id="prayer"
      className="relative z-10 w-full bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <ScrollScaleFrame fromScale={0.95} yOffset={28}>
        <div className="grid grid-cols-1 gap-10 overflow-hidden rounded-[28px] bg-[#1E1B4B] p-7 text-[#FFFFFF] sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
        {/* Left copy + crisis note */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#FFD36E]">
              Faith &amp; support
            </p>
            <h2 className="font-display text-balance text-[30px] font-medium leading-[1.08] tracking-[-0.02em] sm:text-[38px]">
              You don’t have to face it alone.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.6] text-[#F4F7FC]/82">
              Share your prayer requests or plan your first watch. Our caring
              team prays over every message within 24 hours and pastors are
              available to talk if you wish.
            </p>

            <div className="mt-7 rounded-[16px] border border-white/15 bg-white/8 p-4 text-[14px] leading-[1.55] text-[#F4F7FC]/88">
              <p className="font-semibold text-[#FFD36E]">Need urgent help?</p>
              <p className="mt-1">
                Call or text <strong className="text-[#FFFFFF]">988</strong>{' '}
                (Suicide &amp; Crisis Lifeline) anytime. For emergencies, dial{' '}
                <strong className="text-[#FFFFFF]">911</strong> immediately.
              </p>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-3.5 border-t border-white/15 pt-6">
            <SafeImage
              src={IMAGES.marisol}
              alt="Jamie Lee, Community Guide"
              objectPosition="50% 18%"
              className="h-12 w-12 shrink-0 rounded-full object-cover"
            />
            <div>
              <p className="text-[15px] font-semibold text-[#FFFFFF]">Jamie Lee</p>
              <p className="text-[13px] text-[#A9D8FF]">
                Community Guide · Replies within 24 hours
              </p>
            </div>
          </div>
        </div>

        {/* Right Form with Prayer / Plan Your Watch toggle */}
        <div className="rounded-[22px] bg-[#FFFFFF] p-6 text-[#1C1A45] sm:p-8 lg:col-span-7">
          <div className="mb-6 inline-flex w-full gap-1 rounded-[12px] bg-[#F4F7FC] p-1">
            <button
              type="button"
              onClick={() => { setMode('prayer'); setSubmitted(false); setError(''); }}
              className={`h-10 flex-1 cursor-pointer rounded-[9px] text-[13px] font-semibold transition-colors ${
                mode === 'prayer'
                  ? 'bg-[#1C1A45] text-[#FFFFFF]'
                  : 'text-[#555A77] hover:text-[#1C1A45]'
              }`}
            >
              Prayer &amp; support
            </button>
            <button
              type="button"
              onClick={() => { setMode('plan'); setSubmitted(false); setError(''); }}
              className={`h-10 flex-1 cursor-pointer rounded-[9px] text-[13px] font-semibold transition-colors ${
                mode === 'plan'
                  ? 'bg-[#1C1A45] text-[#FFFFFF]'
                  : 'text-[#555A77] hover:text-[#1C1A45]'
              }`}
            >
              Plan your watch
            </button>
          </div>

          {submitted ? (
            <div className="flex min-h-[290px] flex-col items-start justify-center">
              <CheckCircle2 className="h-8 w-8 text-[#1F6FC5]" />
              <h3 className="font-display mt-4 text-[28px] leading-tight">
                {mode === 'prayer' ? 'Request received.' : 'Your watch is set.'}
              </h3>
              <p className="mt-3 max-w-[440px] text-[15px] leading-[1.6] text-[#555A77]">
                {mode === 'prayer'
                  ? 'Thank you for trusting us. Someone is praying for you and will connect soon.'
                  : `See you soon, ${name || 'friend'}. Tune in for ${series} and enjoy the latest video and devotional content.`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                  onClearPrefill();
                }}
                className="mt-6 h-10 cursor-pointer rounded-full border border-[#E2E6F0] px-5 text-[14px] font-medium text-[#1C1A45] hover:bg-[#F4F7FC]"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ltf-name" className="mb-1.5 block text-[13px] font-medium text-[#555A77]">
                    {mode === 'prayer' ? 'Your name (optional)' : 'Your name'}
                  </label>
                  <input
                    id="ltf-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="First name"
                    className="h-11 w-full rounded-[12px] border border-[#E2E6F0] bg-[#F4F7FC]/70 px-4 text-[15px] text-[#1C1A45] outline-none focus:border-[#1F6FC5] focus:bg-[#FFFFFF]"
                  />
                </div>
                <div>
                  <label htmlFor="ltf-contact" className="mb-1.5 block text-[13px] font-medium text-[#555A77]">
                    {mode === 'prayer' ? 'Email or phone (optional)' : 'Email'}
                  </label>
                  <input
                    id="ltf-contact"
                    type={mode === 'plan' ? 'email' : 'text'}
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="you@example.com"
                    className="h-11 w-full rounded-[12px] border border-[#E2E6F0] bg-[#F4F7FC]/70 px-4 text-[15px] text-[#1C1A45] outline-none focus:border-[#1F6FC5] focus:bg-[#FFFFFF]"
                  />
                </div>
              </div>

              {mode === 'prayer' ? (
                <>
                  <div>
                    <label htmlFor="ltf-prayer" className="mb-1.5 block text-[13px] font-medium text-[#555A77]">
                      How can we pray or support you?
                    </label>
                    <textarea
                      id="ltf-prayer"
                      rows={3}
                      value={effectiveMessage}
                      onChange={(e) => {
                        if (prefillFocus) onClearPrefill();
                        setMessage(e.target.value);
                      }}
                      placeholder="Share as little or as much as you wish..."
                      className="w-full resize-none rounded-[12px] border border-[#E2E6F0] bg-[#F4F7FC]/70 px-4 py-3 text-[15px] text-[#1C1A45] outline-none focus:border-[#1F6FC5] focus:bg-[#FFFFFF]"
                    />
                  </div>
                  <div>
                    <label htmlFor="ltf-privacy" className="mb-1.5 block text-[13px] font-medium text-[#555A77]">
                      Who can view this?
                    </label>
                    <select
                      id="ltf-privacy"
                      value={privacy}
                      onChange={(e) => setPrivacy(e.target.value)}
                      className="h-11 w-full rounded-[12px] border border-[#E2E6F0] bg-[#F4F7FC]/70 px-4 text-[14px] text-[#1C1A45] outline-none focus:border-[#1F6FC5]"
                    >
                      <option>Pastors only, keep it private</option>
                      <option>Prayer team (first name only)</option>
                      <option>Please have someone contact me</option>
                    </select>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label htmlFor="ltf-series" className="mb-1.5 block text-[13px] font-medium text-[#555A77]">
                      Choose a series
                    </label>
                    <select
                      id="ltf-series"
                      value={series}
                      onChange={(e) => setSeries(e.target.value)}
                      className="h-11 w-full rounded-[12px] border border-[#E2E6F0] bg-[#F4F7FC]/70 px-4 text-[14px] text-[#1C1A45] outline-none focus:border-[#1F6FC5]"
                    >
                      <option>Morning Reflection — Sunday 9:00 AM</option>
                      <option>Community Discussion — Sunday 7:00 PM</option>
                      <option>Midweek Connect — Thursday 6:30 PM</option>
                    </select>
                  </div>
                  <div>
                    <p className="mb-2 text-[13px] font-medium text-[#555A77]">
                      Watching with kids?
                    </p>
                    <div className="inline-flex gap-1 rounded-[10px] bg-[#F4F7FC] p-1">
                      {(['Just adults', 'Yes, kids watch'] as const).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setKids(opt)}
                          className={`h-9 cursor-pointer rounded-[8px] px-4 text-[13px] font-medium ${
                            kids === opt
                              ? 'bg-[#1C1A45] text-[#FFFFFF]'
                              : 'text-[#555A77]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {error && (
                <p role="alert" className="text-[13px] font-medium text-[#C2410C]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="group inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF6B35] px-7 text-[15px] font-semibold text-[#1C1A45] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
              >
                <LabelRoll>{mode === 'prayer' ? 'Send request' : 'Save my spot'}</LabelRoll>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </form>
          )}
        </div>
        </div>
      </ScrollScaleFrame>
      </div>
    </section>
  );
}

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative z-10 w-full border-t border-[#E2E6F0] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-[1400px] px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
            Common questions
          </p>
          <h2 className="font-display text-balance text-[28px] font-medium leading-[1.08] tracking-[-0.02em] text-[#1C1A45] sm:text-[34px] lg:text-[42px]">
            Faith and life, answered kindly.
          </h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-[#555A77]">
            Wondering how faith fits into daily life? Find answers here or reach
            out—real people will respond personally.
          </p>
        </Reveal>

        <div className="lg:col-span-8">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <Reveal key={item.q} delay={idx * 65} variant="right">
                <div
                  className={`border-b border-[#E2E6F0] ${idx === 0 ? 'border-t' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="font-display text-[21px] font-medium leading-[1.25] tracking-[-0.01em] text-[#1C1A45] sm:text-[23px]">
                      {item.q}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2E6F0] text-[#1C1A45] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? 'rotate-45 border-[#1C1A45] bg-[#1C1A45] text-[#FFFFFF]' : ''
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <div className="accordion-panel" data-open={isOpen ? 'true' : 'false'}>
                    <div className="accordion-panel-inner">
                      <p className="max-w-[640px] pb-6 text-[15px] leading-[1.65] text-[#555A77]">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
      </div>
    </section>
  );
}

export function Footer({ onWatchClick }: { onWatchClick: () => void }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="location" className="relative z-10 bg-[#FFFFFF] px-2 pb-2 pt-8 sm:px-3 sm:pb-3">
      <div className="relative overflow-hidden rounded-[24px] bg-[#1E1B4B] text-[#FFFFFF] sm:rounded-[28px]">
        <ParallaxFrame
          src={IMAGES.goldenGroup}
          alt="At Maple Avenue, doors open daily"
          className="!absolute inset-0 h-full w-full"
          strength={28}
          objectPosition="50% 32%"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141236] via-[#1E1B4B]/90 to-[#1E1B4B]/78"
        />

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 pb-10 pt-20 sm:px-10 lg:px-12 lg:pt-24">
          <div className="flex flex-col gap-8 border-b border-white/15 pb-14 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[540px]">
              <p className="font-display text-[36px] font-medium leading-[1.06] tracking-[-0.025em] sm:text-[48px]">
                LifeThruFaith
              </p>
              <p className="mt-4 text-[16px] leading-[1.6] text-[#F4F7FC]/85">
                Linking everyday life with Christian wisdom through videos and
                devotionals. At Maple Avenue, doors open daily.
              </p>
            </div>

            <button
              type="button"
              onClick={onWatchClick}
              className="group inline-flex h-12 w-fit cursor-pointer items-center gap-2 rounded-full bg-[#FF6B35] px-7 text-[15px] font-semibold text-[#1C1A45] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.05]"
            >
              <Play className="h-4 w-4 fill-current" />
              <LabelRoll>Watch Videos</LabelRoll>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#FFD36E]">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#F4F7FC]/84">
                <li><a href="#top" className="attune-underline">Home</a></li>
                <li><a href="#leaders" className="attune-underline">Leaders</a></li>
                <li><a href="#stories" className="attune-underline">Stories</a></li>
                <li><a href="#faq" className="attune-underline">FAQ</a></li>
              </ul>
            </div>

            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#FFD36E]">
                Visit us
              </p>
              <p className="mt-4 text-[14px] leading-[1.65] text-[#F4F7FC]/84">
                123 Maple Ave
                <br />
                Springfield, IL 62704
                <br />
                Mon–Fri, 9:00 AM – 5:00 PM
                <br />
                (217) 555-0123 · (910) 386-1083
              </p>
            </div>

            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#FFD36E]">
                Discover
              </p>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#F4F7FC]/84">
                <li><a href="#talks" className="attune-underline">Watch videos</a></li>
                <li><a href="#groups" className="attune-underline">Groups &amp; devotionals</a></li>
                <li><a href="#events" className="attune-underline">Upcoming events</a></li>
                <li><a href="#prayer" className="attune-underline">Support &amp; prayer</a></li>
              </ul>
            </div>

            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#FFD36E]">
                Weekly updates
              </p>
              <p className="mt-4 text-[14px] leading-[1.55] text-[#F4F7FC]/82">
                Receive new video series and monthly devotional reflections.
              </p>
              {subscribed ? (
                <p className="mt-3 text-[13px] font-medium text-[#FFD36E]">
                  Thank you—you are subscribed.
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-label="Email for weekly updates"
                    className="h-10 min-w-0 flex-1 rounded-full border border-white/20 bg-white/10 px-4 text-[13px] text-[#FFFFFF] outline-none placeholder:text-white/55 focus:border-[#FFD36E]"
                  />
                  <button
                    type="submit"
                    className="h-10 shrink-0 cursor-pointer rounded-full bg-[#FFD36E] px-4 text-[13px] font-semibold text-[#1C1A45] transition-transform duration-200 hover:scale-[1.04]"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-white/14 pt-6 text-[13px] text-[#F4F7FC]/68 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 LifeThruFaith · All rights reserved</p>
            <p>Privacy policy · Terms of use · Accessibility</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
