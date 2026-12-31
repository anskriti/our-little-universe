import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { NEW_YEAR_FINALE, PROPOSAL } from '../data/content';
import { FEATURED_NEW_YEAR_PHOTO } from '../data/photoManifest';
import { AlponaCorner, AlponaDivider, DoodleHeart, ShiuliFlower } from './BengaliMotifs';
import { HeartConfetti } from './HeartConfetti';

export const ProposalAndFinale: React.FC = () => {
  const [accepted, setAccepted] = useState(false);
  const [confettiCount, setConfettiCount] = useState(0);
  const [photoError, setPhotoError] = useState(false);

  const handleAccept = () => {
    setAccepted(true);
    setConfettiCount((c) => c + 1);
  };

  return (
    <>
      <HeartConfetti trigger={confettiCount} />

      {/* 6. THE CINEMATIC MOUNTAIN PROPOSAL */}
      <section
        id="proposal"
        className="relative flex min-h-screen flex-col justify-between overflow-hidden px-4 pb-16 pt-24 sm:px-6"
        style={{
          background:
            'linear-gradient(180deg, #5F3D54 0%, #9E5E6F 18%, #D99AA7 38%, #F3AD75 58%, #FFE8A3 72%, #E5A98A 86%, #713D4B 100%)',
        }}
      >
        {/* Twinkling Stars emerging at twilight */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[42%]" aria-hidden="true">
          {[
            [12, 16, 2.5], [24, 34, 2], [35, 12, 3], [48, 28, 2], [62, 14, 2.8],
            [74, 31, 2.2], [85, 19, 3], [92, 38, 1.8], [18, 48, 2], [68, 46, 2.2],
            [42, 42, 1.8], [55, 8, 2.4], [8, 32, 2], [79, 10, 2], [30, 24, 1.8],
          ].map(([left, top, size], i) => (
            <span
              key={i}
              className="animate-sparkle absolute rounded-full bg-ivory shadow-[0_0_8px_rgba(255,248,237,0.9)]"
              style={
                {
                  left: `${left}%`,
                  top: `${top}%`,
                  width: size,
                  height: size,
                  '--duration': `${2.4 + (i % 4) * 0.7}s`,
                  '--delay': `${(i * 0.3) % 2.5}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {/* Soft drifting clouds */}
        <div className="pointer-events-none absolute inset-x-0 top-[20%] h-40 overflow-hidden" aria-hidden="true">
          <svg
            viewBox="0 0 1200 180"
            className="animate-cloud-slow absolute -left-24 top-0 w-[125%] opacity-55"
            preserveAspectRatio="none"
          >
            <ellipse cx="210" cy="80" rx="140" ry="26" fill="#FFF1DC" />
            <ellipse cx="270" cy="68" rx="90" ry="24" fill="#FFF8ED" />
            <ellipse cx="860" cy="60" rx="160" ry="24" fill="#F8DDE1" />
            <ellipse cx="930" cy="48" rx="95" ry="22" fill="#FFF8ED" />
          </svg>
          <svg
            viewBox="0 0 1200 180"
            className="animate-cloud-slower absolute -left-16 top-14 w-[120%] opacity-40"
            preserveAspectRatio="none"
          >
            <ellipse cx="520" cy="80" rx="170" ry="22" fill="#FFE8A3" />
            <ellipse cx="590" cy="70" rx="100" ry="18" fill="#FFF8ED" />
          </svg>
        </div>

        {/* Poetic Narrative Text (Top-Center over Sunset Sky) */}
        <div className="relative z-20 mx-auto max-w-2xl text-center">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.95 }}
            viewport={{ once: true, amount: 0.3 }}
            className="inline-block font-bengali text-sm tracking-wide text-butter sm:text-base"
          >
            আমাদের ভবিষ্যতের একটি বিকেল
          </motion.span>

          <div className="mt-5 space-y-2.5 sm:space-y-3">
            {PROPOSAL.stanzas.map((line, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.75, delay: idx * 0.16 }}
                className="font-serif text-xl italic leading-snug text-ivory drop-shadow-[0_2px_10px_rgba(74,44,53,0.45)] sm:text-3xl"
              >
                {line}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 1.25 }}
            className="mt-8 space-y-1.5 font-serif text-xl font-medium text-butter drop-shadow-[0_2px_12px_rgba(74,44,53,0.55)] sm:text-2xl"
          >
            <p>{PROPOSAL.bridge[0]}</p>
            <p>{PROPOSAL.bridge[1]}</p>
          </motion.div>

          {/* The Proposal Question & Buttons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 1.65 }}
            className="mt-10 rounded-3xl border border-ivory/35 bg-ivory/18 px-5 py-8 shadow-[0_20px_50px_-15px_rgba(58,28,39,0.42)] backdrop-blur-md sm:px-9 sm:py-10"
          >
            <h2 className="font-script text-4xl font-bold leading-tight text-ivory drop-shadow-[0_2px_14px_rgba(74,44,53,0.5)] sm:text-6xl">
              {PROPOSAL.question}
            </h2>

            <div className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleAccept}
                className="w-full rounded-full border border-butter/70 bg-gradient-to-r from-butter via-[#FFD584] to-sunset px-6 py-3.5 font-sans text-xs font-bold tracking-wider text-burgundy shadow-[0_12px_28px_-8px_rgba(74,44,53,0.45)] transition hover:shadow-[0_16px_34px_-6px_rgba(255,232,163,0.6)] focus:outline-none focus-visible:ring-4 focus-visible:ring-ivory sm:w-auto sm:text-sm"
              >
                {PROPOSAL.buttonYes}
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleAccept}
                className="w-full rounded-full border border-ivory/60 bg-burgundy/85 px-6 py-3.5 font-sans text-xs font-bold tracking-wider text-ivory shadow-[0_12px_28px_-8px_rgba(58,28,39,0.5)] transition hover:bg-burgundy focus:outline-none focus-visible:ring-4 focus-visible:ring-butter sm:w-auto sm:text-sm"
              >
                {PROPOSAL.buttonObviously}
              </motion.button>
            </div>

            <AnimatePresence>
              {accepted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.85, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-7 flex flex-col items-center gap-2 rounded-2xl border border-butter/60 bg-ivory/92 px-5 py-5 text-burgundy shadow-warm"
                >
                  <div className="flex items-center gap-1.5 text-terracotta">
                    <Sparkles className="h-5 w-5" />
                    <Heart className="h-6 w-6 fill-[#C95C6E] text-[#C95C6E]" />
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <p className="font-hand text-3xl font-bold text-burgundy sm:text-4xl">
                    {PROPOSAL.celebration}
                  </p>
                  <button
                    type="button"
                    onClick={() => setConfettiCount((c) => c + 1)}
                    className="mt-1 text-xs font-medium text-terracotta underline decoration-rose underline-offset-4 hover:text-burgundy"
                  >
                    More hearts please! ✨
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Lush Illustrated Himalayan Landscape + Reflective Lake + Couple + Cabin */}
        <div
          className="pointer-events-none relative -mx-4 -mb-16 mt-12 sm:-mx-6"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 500"
            className="block h-[300px] w-full sm:h-[400px] md:h-[460px]"
            preserveAspectRatio="xMidYMax slice"
          >
            <defs>
              <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFDF2" />
                <stop offset="35%" stopColor="#FFE8A3" stopOpacity="0.95" />
                <stop offset="70%" stopColor="#F3AD75" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#F3AD75" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="lakeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F3AD75" stopOpacity="0.72" />
                <stop offset="28%" stopColor="#D99AA7" stopOpacity="0.78" />
                <stop offset="70%" stopColor="#7C4D61" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#4F2B38" />
              </linearGradient>
              <linearGradient id="sunReflect" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFF8D6" stopOpacity="0.88" />
                <stop offset="50%" stopColor="#F3AD75" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#F3AD75" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="mtnFar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C38594" />
                <stop offset="100%" stopColor="#8E586B" />
              </linearGradient>
              <linearGradient id="mtnMid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7B4859" />
                <stop offset="100%" stopColor="#56303E" />
              </linearGradient>
            </defs>

            {/* Setting golden sun */}
            <circle cx="720" cy="215" r="155" fill="url(#sunGlow)" />
            <circle cx="720" cy="215" r="56" fill="#FFF8DC" opacity="0.95" />

            {/* Distant snow-kissed Himalayan range */}
            <path
              d="M0 295 L130 220 L230 265 L370 165 L495 255 L615 190 L720 250 L840 175 L965 255 L1100 155 L1245 245 L1350 205 L1440 265 V320 H0 Z"
              fill="url(#mtnFar)"
              opacity="0.82"
            />
            {/* Sunlit snow highlights */}
            <path d="M370 165 L418 202 L385 196 L362 212 L348 188 Z" fill="#FFE8A3" opacity="0.55" />
            <path d="M1100 155 L1150 192 L1115 186 L1092 204 L1075 180 Z" fill="#FFE8A3" opacity="0.5" />
            <path d="M840 175 L882 208 L850 204 L832 216 Z" fill="#FFE8A3" opacity="0.45" />

            {/* Mid mountain ridge */}
            <path
              d="M0 320 L165 245 L325 292 L505 225 L665 305 L780 288 L925 232 L1120 302 L1295 235 L1440 295 V330 H0 Z"
              fill="url(#mtnMid)"
            />

            {/* Warm cozy cabin on the distant left hillside */}
            <g transform="translate(278, 250)">
              {/* Smoke curl */}
              <path
                d="M36 0 C32 -12 42 -20 38 -32"
                stroke="#FFF8ED"
                strokeOpacity="0.5"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
              />
              <rect x="29" y="1" width="7" height="14" fill="#4A2C35" />
              <polygon points="0,16 24,2 48,16" fill="#4A2C35" />
              <rect x="5" y="15" width="38" height="24" fill="#5D3542" />
              {/* Warm glowing windows */}
              <rect x="12" y="21" width="9" height="9" rx="1" fill="#FFE8A3" />
              <rect x="27" y="21" width="9" height="9" rx="1" fill="#FFE8A3" />
              <circle cx="24" cy="25" r="24" fill="#FFE8A3" opacity="0.18" />
            </g>

            {/* Reflective Mountain Lake */}
            <rect x="0" y="318" width="1440" height="182" fill="url(#lakeGrad)" />

            {/* Inverted faint reflection of peaks */}
            <path
              d="M0 318 L165 380 L325 342 L505 398 L665 332 L780 348 L925 392 L1120 336 L1295 386 L1440 340 V318 Z"
              fill="#4F2B38"
              opacity="0.28"
            />

            {/* Sun shimmer reflection on water */}
            <g className="animate-water-shimmer" style={{ transformOrigin: '720px 350px' }}>
              <ellipse cx="720" cy="340" rx="110" ry="12" fill="url(#sunReflect)" />
              <rect x="640" y="356" width="160" height="5" rx="2.5" fill="#FFE8A3" opacity="0.65" />
              <rect x="665" y="370" width="110" height="4" rx="2" fill="#FFF8DC" opacity="0.55" />
              <rect x="682" y="384" width="76" height="3.5" rx="2" fill="#FFE8A3" opacity="0.45" />
              <rect x="698" y="398" width="44" height="3" rx="1.5" fill="#F3AD75" opacity="0.38" />
              <rect x="620" y="346" width="200" height="2" rx="1" fill="#FFFDF2" opacity="0.45" />
            </g>

            {/* Foreground grassy hill & meadow */}
            <path
              d="M0 438 Q260 398 540 422 Q720 438 920 412 Q1190 382 1440 424 V500 H0 Z"
              fill="#41242E"
            />

            {/* Picnic blanket */}
            <path d="M645 452 Q720 442 795 452 L808 468 L632 468 Z" fill="#C9785D" opacity="0.88" />
            <path d="M652 456 Q720 448 788 456" stroke="#FFE8A3" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="6 6" fill="none" />

            {/* Two tiny wine glasses beside them */}
            <g transform="translate(766, 428)">
              <path d="M0 0 H10 L8 10 Q5 13 2 10 Z" fill="#FFF8ED" fillOpacity="0.45" stroke="#FFE8A3" strokeWidth="0.9" />
              <path d="M2.2 6 Q5 11.5 7.8 6 Z" fill="#8F4E5F" />
              <line x1="5" y1="12" x2="5" y2="21" stroke="#FFE8A3" strokeWidth="0.9" />
              <line x1="1" y1="21" x2="9" y2="21" stroke="#FFE8A3" strokeWidth="1" />
            </g>
            <g transform="translate(781, 431)">
              <path d="M0 0 H10 L8 10 Q5 13 2 10 Z" fill="#FFF8ED" fillOpacity="0.45" stroke="#FFE8A3" strokeWidth="0.9" />
              <path d="M2.2 6 Q5 11.5 7.8 6 Z" fill="#8F4E5F" />
              <line x1="5" y1="12" x2="5" y2="21" stroke="#FFE8A3" strokeWidth="0.9" />
              <line x1="1" y1="21" x2="9" y2="21" stroke="#FFE8A3" strokeWidth="1" />
            </g>

            {/* Illustrated couple sitting close together watching sunset */}
            <g transform="translate(684, 378)">
              {/* Arpan (left) */}
              <ellipse cx="22" cy="52" rx="19" ry="26" fill="#2E1820" />
              <circle cx="22" cy="18" r="13" fill="#2E1820" />
              {/* Warm golden rim light on hair/shoulders */}
              <path d="M12 10 Q22 3 32 10" stroke="#F3AD75" strokeWidth="1.5" fill="none" opacity="0.7" />
              {/* Sanskriti (right, leaning gently on shoulder) */}
              <ellipse cx="52" cy="56" rx="17" ry="23" fill="#3B1E28" />
              <circle cx="46" cy="24" r="11.5" fill="#2E1820" />
              <path d="M48 26 Q60 36 58 58 Q50 56 44 48" fill="#2B161E" />
              <path d="M38 17 Q48 11 55 18" stroke="#FFE8A3" strokeWidth="1.4" fill="none" opacity="0.7" />
              {/* Tiny glowing heart floating right above them */}
              <path
                d="M36 -2 C35 -3 29 -7 29 -11 C29 -13.5 31 -15 33 -15 C34.5 -15 35.5 -14 36 -13 C36.5 -14 37.5 -15 39 -15 C41 -15 43 -13.5 43 -11 C43 -7 37 -3 36 -2 Z"
                fill="#FFE8A3"
                opacity="0.88"
              />
            </g>

            {/* Wild mountain flowers in foreground */}
            {[
              [110, 444, '#FFE8A3'], [138, 456, '#F8DDE1'], [210, 434, '#F3AD75'],
              [420, 438, '#F8DDE1'], [452, 448, '#FFE8A3'], [940, 438, '#FFE8A3'],
              [1010, 428, '#F8DDE1'], [1045, 445, '#F3AD75'], [1180, 430, '#FFE8A3'],
              [1235, 442, '#F8DDE1'], [1320, 436, '#F3AD75'], [1370, 450, '#FFE8A3'],
            ].map(([x, y, color], idx) => (
              <g key={idx}>
                <line
                  x1={Number(x)}
                  y1={Number(y)}
                  x2={Number(x)}
                  y2={Number(y) + 22}
                  stroke="#A8B59A"
                  strokeOpacity="0.65"
                  strokeWidth="1.5"
                />
                <circle cx={Number(x)} cy={Number(y)} r="4" fill={String(color)} />
                <circle cx={Number(x)} cy={Number(y)} r="1.5" fill="#C9785D" />
              </g>
            ))}
          </svg>
        </div>
      </section>

      {/* FINAL NEW YEAR 2027 MESSAGE */}
      <section className="paper-texture relative overflow-hidden px-4 pb-28 pt-24 sm:px-6 sm:pb-32 sm:pt-32">
        {/* Soft sunshine radial glow */}
        <div
          className="pointer-events-none absolute left-1/2 top-20 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-butter/45 blur-3xl sm:h-[580px] sm:w-[580px]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="inline-flex items-center gap-2 font-serif text-lg font-medium italic tracking-[0.12em] text-terracotta sm:text-xl"
          >
            <ShiuliFlower className="h-5 w-5" />
            <span>{NEW_YEAR_FINALE.bengali}</span>
            <ShiuliFlower className="h-5 w-5" />
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="mt-2 font-serif text-4xl font-semibold text-burgundy sm:text-5xl md:text-6xl"
          >
            {NEW_YEAR_FINALE.heading}
          </motion.h2>
          <AlponaDivider className="mx-auto mt-3 h-7 w-56" />

          {/* Most beautiful photograph from Special memories */}
          {FEATURED_NEW_YEAR_PHOTO && (
            <motion.div
              initial={{ opacity: 0, y: 24, rotate: -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9 }}
              className="relative mx-auto my-10 max-w-sm sm:max-w-md"
            >
              <div className="washi-tape absolute -top-3.5 left-1/2 z-10 h-6 w-28 -translate-x-1/2 rotate-1 rounded-sm" />
              <div className="polaroid">
                <div className="aspect-[4/4] overflow-hidden rounded-[2px] bg-[#F5EADC]">
                  {!photoError ? (
                    <img
                      src={FEATURED_NEW_YEAR_PHOTO.src}
                      alt="Our special memory together"
                      loading="lazy"
                      onError={() => setPhotoError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-blush/60">
                      <Heart className="h-10 w-10 text-burgundy/60" />
                    </div>
                  )}
                </div>
                <p className="mt-3 font-hand text-xl text-burgundy">
                  to more mornings, sunsets &amp; forever with you ☕❤️
                </p>
              </div>
              <ShiuliFlower className="absolute -bottom-3 -right-3 h-9 w-9 rotate-12 drop-shadow-sm" />
            </motion.div>
          )}

          {/* Message Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85 }}
            className="paper-card relative mx-auto mt-10 max-w-2xl rounded-3xl border border-rose/40 px-6 py-10 shadow-paper sm:px-12 sm:py-12"
          >
            <AlponaCorner className="pointer-events-none absolute left-2 top-2 h-10 w-10 opacity-45" />
            <AlponaCorner className="pointer-events-none absolute right-2 top-2 h-10 w-10 rotate-90 opacity-45" />
            <AlponaCorner className="pointer-events-none absolute bottom-2 left-2 h-10 w-10 -rotate-90 opacity-45" />
            <AlponaCorner className="pointer-events-none absolute bottom-2 right-2 h-10 w-10 rotate-180 opacity-45" />

            <div className="space-y-4 font-serif text-xl leading-relaxed text-ink/90 sm:text-2xl">
              {NEW_YEAR_FINALE.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mx-auto my-8 flex items-center justify-center gap-3">
              <DoodleHeart className="h-4 w-4" fill="#F3AD75" />
              <span className="h-px w-16 bg-rose/55" />
              <DoodleHeart className="h-5 w-5" fill="#D99AA7" />
              <span className="h-px w-16 bg-rose/55" />
              <DoodleHeart className="h-4 w-4" fill="#F3AD75" />
            </div>

            <h3 className="font-display text-3xl font-bold leading-tight text-burgundy sm:text-4xl md:text-5xl">
              {NEW_YEAR_FINALE.headline}
            </h3>

            <p className="mt-4 font-hand text-2xl text-terracotta sm:text-3xl">
              {NEW_YEAR_FINALE.closing}
            </p>

            <div className="mt-8">
              <p className="font-serif text-base italic text-ink/75">
                {NEW_YEAR_FINALE.signatureLine1}
              </p>
              <p className="font-script text-4xl font-bold text-burgundy sm:text-5xl">
                {NEW_YEAR_FINALE.signatureLine2}
              </p>
            </div>
          </motion.div>

          {/* Footer */}
          <footer className="mt-14 flex flex-col items-center gap-2 text-center">
            <ShiuliFlower className="h-5 w-5 opacity-80" />
            <p className="font-serif text-base italic text-burgundy/80 sm:text-lg">
              {NEW_YEAR_FINALE.footer}
            </p>
            <p className="text-[11px] uppercase tracking-[0.22em] text-ink/50">
              Sanskriti ❤️ Arpan
            </p>
          </footer>
        </div>
      </section>
    </>
  );
};
