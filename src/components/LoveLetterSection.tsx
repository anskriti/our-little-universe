import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { LOVE_LETTER } from '../data/content';
import { AlponaCorner, AlponaDivider, ShiuliFlower } from './BengaliMotifs';

interface LoveLetterSectionProps {
  ready: boolean;
}

export const LoveLetterSection: React.FC<LoveLetterSectionProps> = ({ ready }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const fullText = useMemo(() => LOVE_LETTER.paragraphs.join('\n\n'), []);
  const [typedCount, setTypedCount] = useState(0);
  const [skipped, setSkipped] = useState(false);

  const started = ready && isInView;
  const isDone = skipped || typedCount >= fullText.length;

  useEffect(() => {
    if (!started || skipped || typedCount >= fullText.length) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setSkipped(true);
      return;
    }

    const timer = window.setTimeout(() => {
      // Smooth reading pace, slightly faster for punctuation-less runs
      const ch = fullText[typedCount];
      setTypedCount((prev) => prev + (ch === '\n' ? 1 : 2));
    }, fullText[typedCount] === '.' || fullText[typedCount] === ',' ? 55 : 22);

    return () => window.clearTimeout(timer);
  }, [started, skipped, typedCount, fullText]);

  const visibleText = isDone ? fullText : fullText.slice(0, typedCount);
  const renderedParagraphs = visibleText.split('\n\n');

  return (
    <section
      id="letter"
      ref={sectionRef}
      className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Dreamy autumn mountain sunset hero background (revealed after opening the envelope) */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <img
          src="/images/opening-mountain-bg.jpg"
          alt=""
          className="h-full w-full scale-[1.04] object-cover object-[50%_38%] opacity-[0.42] blur-[1.5px]"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.95) 75%, rgba(0,0,0,0) 100%)',
            maskImage:
              'linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.95) 75%, rgba(0,0,0,0) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ivory/48 via-ivory/35 to-ivory" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <span className="font-bengali text-sm tracking-wide text-terracotta/90 sm:text-base">
            {LOVE_LETTER.bengaliAccent}
          </span>
          <h2 className="mt-1 font-serif text-4xl font-semibold text-burgundy sm:text-5xl md:text-6xl">
            {LOVE_LETTER.heading}
          </h2>
          <AlponaDivider className="mx-auto mt-3 h-7 w-56" />
        </motion.div>

        {/* Diary Calendar + Letter layout */}
        <div className="grid items-start gap-8 md:grid-cols-[240px_1fr] md:gap-10">
          {/* Illustrated Diary Calendar Page */}
          <motion.div
            initial={{ opacity: 0, y: 24, rotate: -3 }}
            whileInView={{ opacity: 1, y: 0, rotate: -2 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85 }}
            className="relative mx-auto w-full max-w-[260px] md:sticky md:top-24"
          >
            {/* Washi tape top */}
            <div className="washi-tape absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-2 rounded-sm" />

            <div className="paper-card overflow-hidden rounded-xl border border-terracotta/25 shadow-paper">
              {/* Calendar Top Banner */}
              <div className="flex items-center justify-between bg-gradient-to-r from-burgundy to-[#8A4D5E] px-4 py-3 text-ivory">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-butter/90 ring-2 ring-burgundy/50" />
                  <span className="h-2.5 w-2.5 rounded-full bg-butter/90 ring-2 ring-burgundy/50" />
                </div>
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-butter">
                  January 2026
                </span>
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-butter/90 ring-2 ring-burgundy/50" />
                </div>
              </div>

              {/* Main Date Display */}
              <div className="relative px-5 py-7 text-center">
                <ShiuliFlower className="absolute right-3 top-3 h-7 w-7 opacity-80" />
                <div className="mx-auto inline-flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-rose/80 bg-butter/25">
                  <span className="font-display text-6xl font-bold leading-none text-burgundy">
                    09
                  </span>
                </div>
                <p className="mt-4 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-terracotta">
                  {LOVE_LETTER.dateLabel}
                </p>
                <div className="mx-auto my-3 h-px w-14 bg-rose/60" />
                <p className="font-hand text-xl leading-snug text-ink/90">
                  {LOVE_LETTER.dateSubtitle}
                </p>

                {/* Cute mini heart-circled calendar hint */}
                <div className="mt-5 grid grid-cols-7 gap-1 text-[10px] text-ink/45" aria-hidden="true">
                  {[5, 6, 7, 8, 9, 10, 11].map((d) => (
                    <span
                      key={d}
                      className={`flex h-6 w-6 items-center justify-center rounded-full ${
                        d === 9
                          ? 'bg-blush font-bold text-burgundy ring-1 ring-terracotta/50'
                          : ''
                      }`}
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Handwritten Letter Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="paper-card relative overflow-hidden rounded-2xl border border-rose/35 p-6 shadow-paper sm:p-10 md:p-12"
          >
            {/* Delicate corners */}
            <AlponaCorner className="pointer-events-none absolute left-2 top-2 h-10 w-10 opacity-45" />
            <AlponaCorner className="pointer-events-none absolute right-2 top-2 h-10 w-10 rotate-90 opacity-45" />
            <AlponaCorner className="pointer-events-none absolute bottom-2 left-2 h-10 w-10 -rotate-90 opacity-45" />
            <AlponaCorner className="pointer-events-none absolute bottom-2 right-2 h-10 w-10 rotate-180 opacity-45" />

            {/* Subtle soft warm wash */}
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-butter/30 blur-2xl" />

            {/* Read all button while typing */}
            <div className="relative z-10 mb-5 flex items-center justify-between border-b border-rose/25 pb-3">
              <span className="font-serif text-sm italic text-terracotta">
                A letter from my heart
              </span>
              {!isDone && started && (
                <button
                  type="button"
                  onClick={() => setSkipped(true)}
                  className="rounded-full border border-rose/40 bg-ivory px-3 py-1 text-xs font-medium text-burgundy transition hover:bg-blush/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
                >
                  Read full letter
                </button>
              )}
            </div>

            {/* Letter body with ruled paper vibe */}
            <div
              className="ruled-paper relative z-10 min-h-[340px] space-y-5 font-hand text-[23px] font-medium tracking-[0.01em] text-ink/95 sm:text-[26px]"
              aria-live="polite"
            >
              {renderedParagraphs.map((para, idx) => (
                <p key={idx} className="leading-[32px]">
                  {para}
                  {!isDone && idx === renderedParagraphs.length - 1 && (
                    <span className="animate-caret ml-0.5 inline-block h-5 w-[2px] bg-terracotta align-middle" />
                  )}
                </p>
              ))}
            </div>

            {/* Signature */}
            <motion.div
              initial={false}
              animate={{ opacity: isDone ? 1 : 0, y: isDone ? 0 : 12 }}
              transition={{ duration: 0.7 }}
              className="relative z-10 mt-10 flex flex-col items-end pr-2 text-right"
            >
              <p className="font-serif text-base italic text-ink/75">
                {LOVE_LETTER.signatureLine1}
              </p>
              <p className="font-script text-4xl font-semibold text-burgundy sm:text-5xl">
                {LOVE_LETTER.signatureLine2}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
