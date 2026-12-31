import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PROMISES } from '../data/content';
import { AlponaCorner, AlponaDivider, DoodleHeart, ShiuliFlower } from './BengaliMotifs';

export const PromisesSection: React.FC = () => {
  const [revealedCount, setRevealedCount] = useState(1);
  const [interactiveMode, setInteractiveMode] = useState(true);

  const visibleItems = interactiveMode
    ? PROMISES.items.slice(0, revealedCount)
    : PROMISES.items;

  const startOneByOne = () => {
    setInteractiveMode(true);
    setRevealedCount(1);
  };

  return (
    <section id="promises" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-4xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <span className="font-bengali text-sm tracking-wide text-terracotta/90 sm:text-base">
            {PROMISES.bengali}
          </span>
          <h2 className="mt-1 font-serif text-4xl font-semibold text-burgundy sm:text-5xl md:text-6xl">
            {PROMISES.heading}
          </h2>
          <AlponaDivider className="mx-auto mt-3 h-7 w-56" />

          <div className="mt-4">
            {!interactiveMode ? (
              <button
                type="button"
                onClick={startOneByOne}
                className="rounded-full border border-rose/50 bg-ivory/90 px-4 py-1.5 text-xs font-medium text-burgundy shadow-sm transition hover:bg-blush/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
              >
                Turn the pages one by one ✨
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setInteractiveMode(false);
                  setRevealedCount(PROMISES.items.length);
                }}
                className="rounded-full border border-rose/50 bg-ivory/90 px-4 py-1.5 text-xs font-medium text-burgundy shadow-sm transition hover:bg-blush/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
              >
                Show all promises
              </button>
            )}
          </div>
        </motion.div>

        {/* Handwritten journal cards */}
        <div className="relative space-y-5">
          {/* Vertical subtle notebook spine */}
          <div
            className="pointer-events-none absolute bottom-6 left-7 top-6 hidden w-px border-l-2 border-dashed border-rose/50 sm:block"
            aria-hidden="true"
          />

          {visibleItems.map((promise, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -18 : 18, y: 12 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: interactiveMode ? 0 : 0.04 }}
              className="paper-card relative flex items-start gap-4 rounded-2xl border border-rose/35 p-5 shadow-paper transition-transform hover:-translate-y-0.5 sm:gap-6 sm:p-6"
            >
              {/* Numbered wax-dot badge */}
              <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-terracotta/35 bg-gradient-to-br from-butter/80 to-blush/80 font-serif text-lg font-bold text-burgundy shadow-sm sm:h-11 sm:w-11">
                {idx + 1}
              </div>

              <div className="min-w-0 flex-1 pt-0.5">
                <p className="font-hand text-[23px] font-medium leading-snug text-ink/95 sm:text-[26px]">
                  {promise}
                </p>
              </div>

              <DoodleHeart
                className="mt-1 hidden h-4 w-4 shrink-0 opacity-55 sm:block"
                fill={idx % 2 === 0 ? '#D99AA7' : '#F3AD75'}
              />
            </motion.div>
          ))}

          {interactiveMode && revealedCount < PROMISES.items.length && (
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() =>
                  setRevealedCount((c) => Math.min(c + 1, PROMISES.items.length))
                }
                className="inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-2.5 text-sm font-medium text-ivory shadow-paper transition hover:bg-terracotta focus:outline-none focus-visible:ring-2 focus-visible:ring-butter"
              >
                Reveal promise {revealedCount + 1} of {PROMISES.items.length} ❤️
              </button>
            </div>
          )}
        </div>

        {/* Closing note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="relative mt-12 overflow-hidden rounded-3xl border border-terracotta/30 bg-gradient-to-br from-butter/35 via-ivory to-blush/45 px-6 py-9 text-center shadow-paper sm:px-10 sm:py-11"
        >
          <AlponaCorner className="pointer-events-none absolute left-2 top-2 h-10 w-10 opacity-45" />
          <AlponaCorner className="pointer-events-none absolute right-2 top-2 h-10 w-10 rotate-90 opacity-45" />
          <ShiuliFlower className="mx-auto mb-3 h-7 w-7 opacity-90" />
          <div className="space-y-3 font-serif text-xl italic leading-relaxed text-burgundy sm:text-2xl">
            <p>{PROMISES.closingLines[0]}</p>
            <p className="font-semibold text-terracotta">
              {PROMISES.closingLines[1]}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
