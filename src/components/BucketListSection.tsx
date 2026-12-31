import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { BUCKET_LIST } from '../data/content';
import { AlponaDivider, BucketIllustration } from './BengaliMotifs';

const STORAGE_KEY = 'olu-bucket-hearts-v1';

export const BucketListSection: React.FC = () => {
  const [hearted, setHearted] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(hearted));
    } catch {
      // ignore storage errors
    }
  }, [hearted]);

  const toggleHeart = (id: string) => {
    setHearted((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="dreams" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="mb-14 text-center"
        >
          <span className="font-bengali text-sm tracking-wide text-terracotta/90 sm:text-base">
            {BUCKET_LIST.bengali}
          </span>
          <h2 className="mt-1 font-serif text-4xl font-semibold text-burgundy sm:text-5xl md:text-6xl">
            {BUCKET_LIST.heading}
          </h2>
          <p className="mt-3 font-hand text-xl text-ink/75 sm:text-2xl">
            tap the little hearts on the ones you want to do first ✨
          </p>
          <AlponaDivider className="mx-auto mt-3 h-7 w-56" />
        </motion.div>

        {/* Dream cards grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BUCKET_LIST.items.map((item, idx) => {
            const isHearted = Boolean(hearted[item.id]);
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: (idx % 4) * 0.08 }}
                whileHover={{ y: -6 }}
                className={`group relative flex flex-col justify-between rounded-3xl border ${item.borderClass} ${item.bgClass} p-6 shadow-paper transition-shadow hover:shadow-warm`}
              >
                {/* Heart toggle button */}
                <button
                  type="button"
                  onClick={() => toggleHeart(item.id)}
                  aria-label={
                    isHearted
                      ? `Remove heart from ${item.title}`
                      : `Heart ${item.title}`
                  }
                  aria-pressed={isHearted}
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/80 text-rose shadow-sm transition hover:scale-110 hover:text-burgundy focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
                >
                  <motion.span
                    key={isHearted ? 'on' : 'off'}
                    initial={{ scale: 0.7 }}
                    animate={{ scale: isHearted ? [1, 1.35, 1] : 1 }}
                    transition={{ duration: 0.35 }}
                  >
                    <Heart
                      className={`h-4 w-4 transition-colors ${
                        isHearted
                          ? 'fill-[#C95C6E] text-[#C95C6E]'
                          : 'text-burgundy/55'
                      }`}
                    />
                  </motion.span>
                </button>

                <div>
                  {/* Custom pastel illustration */}
                  <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-ivory/75 shadow-inner ring-1 ring-white/70 transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105">
                    <BucketIllustration
                      type={item.illustration}
                      className="h-16 w-16"
                    />
                  </div>

                  {/* Title with exact emoji */}
                  <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-burgundy">
                    <span className="mr-1.5 text-sm">{item.emoji}</span>
                    {item.title}
                  </h3>

                  {/* Exact description */}
                  <p className="mt-3 font-serif text-[17px] leading-relaxed text-ink/90">
                    {item.description}
                  </p>
                </div>

                {/* Handwritten caption */}
                <p className="mt-5 border-t border-burgundy/10 pt-3 font-hand text-xl text-terracotta">
                  {item.caption}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
