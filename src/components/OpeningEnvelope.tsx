import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { OPENING_CONTENT } from '../data/content';
import { AmbientLayer } from './AmbientLayer';
import { AlponaCorner, ShiuliFlower, DoodleHeart } from './BengaliMotifs';

interface OpeningEnvelopeProps {
  onOpen: () => void;
}

export const OpeningEnvelope: React.FC<OpeningEnvelopeProps> = ({ onOpen }) => {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'done'>('sealed');

  const handleOpenClick = () => {
    if (stage !== 'sealed') return;
    setStage('opening');
    // Immediately call onOpen so audio playback starts within the user gesture
    onOpen();
    window.setTimeout(() => {
      setStage('done');
    }, 1850);
  };

  return (
    <AnimatePresence>
      {stage !== 'done' && (
        <motion.div
          key="opening-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: 'easeInOut' } }}
          className="paper-texture fixed inset-0 z-50 flex flex-col items-center justify-start overflow-y-auto px-5 py-6 sm:py-8"
        >
          {/* Faded Alpona / Mandala hero background from uploaded artwork */}
          <div
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
            aria-hidden="true"
          >
            {/* Full-proportion centered mandala artwork fading smoothly into the cream paper */}
            <img
              src="/images/opening-alpona-bg.jpg"
              alt=""
              className="absolute left-1/2 top-1/2 h-[102vh] w-auto min-w-[min(100vw,740px)] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.26] mix-blend-multiply sm:opacity-[0.24]"
              style={{
                WebkitMaskImage:
                  'radial-gradient(ellipse 68% 82% at 50% 50%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.68) 62%, rgba(0,0,0,0) 100%)',
                maskImage:
                  'radial-gradient(ellipse 68% 82% at 50% 50%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.68) 62%, rgba(0,0,0,0) 100%)',
              }}
            />
            {/* Soft warm cream veil right behind center text & envelope for effortless readability */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,248,237,0.55)_0%,rgba(255,248,237,0.18)_45%,transparent_80%)]" />
          </div>

          <AmbientLayer variant="opening" />

          {/* Subtle golden sun glow */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/4 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-butter/40 blur-3xl sm:h-[520px] sm:w-[520px]"
            aria-hidden="true"
          />

          {/* Decorative Alpona corners */}
          <AlponaCorner className="pointer-events-none fixed left-3 top-3 h-12 w-12 opacity-60 sm:left-6 sm:top-6 sm:h-16 sm:w-16" />
          <AlponaCorner className="pointer-events-none fixed right-3 top-3 h-12 w-12 rotate-90 opacity-60 sm:right-6 sm:top-6 sm:h-16 sm:w-16" />
          <AlponaCorner className="pointer-events-none fixed bottom-3 left-3 h-12 w-12 -rotate-90 opacity-60 sm:bottom-6 sm:left-6 sm:h-16 sm:w-16" />
          <AlponaCorner className="pointer-events-none fixed bottom-3 right-3 h-12 w-12 rotate-180 opacity-60 sm:bottom-6 sm:right-6 sm:h-16 sm:w-16" />

          <div className="relative z-20 my-auto flex w-full max-w-lg flex-col items-center py-2 text-center">
            {/* Subtle Bengali label */}
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-1.5 inline-flex items-center gap-2 font-bengali text-sm tracking-wide text-terracotta/90 sm:text-base"
            >
              <ShiuliFlower className="h-4 w-4" />
              <span>{OPENING_CONTENT.bengaliTag}</span>
              <ShiuliFlower className="h-4 w-4" />
            </motion.p>

            {/* Recipient Title */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.12 }}
              className="whitespace-pre-line font-serif text-3xl font-semibold leading-tight text-burgundy sm:text-[44px]"
            >
              {OPENING_CONTENT.recipient}
            </motion.h1>

            {/* Envelope Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25 }}
              className="relative my-5 h-[196px] w-[294px] sm:my-6 sm:h-[214px] sm:w-[344px]"
              style={{ perspective: 1100 }}
            >
              {/* Soft ground shadow */}
              <div className="absolute -bottom-4 left-1/2 h-6 w-4/5 -translate-x-1/2 rounded-full bg-burgundy/15 blur-lg" />

              {/* Envelope Back */}
              <div className="absolute inset-0 rounded-md border border-terracotta/25 bg-gradient-to-b from-[#F5E6CE] to-[#ECD7B9] shadow-paper" />

              {/* Handwritten Letter sliding out on open */}
              <motion.div
                initial={{ y: 10, scale: 0.96, opacity: 0.9 }}
                animate={
                  stage === 'opening'
                    ? { y: -96, scale: 1.02, opacity: 1 }
                    : { y: 10, scale: 0.96, opacity: 0.95 }
                }
                transition={{ duration: 1.05, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="paper-card absolute inset-x-4 bottom-3 top-3 z-10 flex flex-col items-center justify-center rounded border border-rose/30 px-4 py-4 shadow-md"
              >
                <DoodleHeart className="mb-1.5 h-5 w-5" fill="#D99AA7" />
                <p className="font-hand text-xl font-semibold text-burgundy sm:text-2xl">
                  For my dearest Arpan,
                </p>
                <p className="mt-1 font-serif text-sm italic text-ink/80">
                  Since 09 January 2026...
                </p>
                <p className="mt-1 font-hand text-lg text-terracotta">
                  come inside our little universe ✨
                </p>
              </motion.div>

              {/* Envelope Side & Bottom Flaps with Bengali Alpona & Kolka Design */}
              <svg
                viewBox="0 0 360 240"
                className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {/* Left triangle */}
                <polygon points="0,0 180,128 0,240" fill="#F8EBD6" />
                {/* Right triangle */}
                <polygon points="360,0 180,128 360,240" fill="#F3E2C7" />
                {/* Bottom flap */}
                <polygon
                  points="0,240 180,118 360,240"
                  fill="#FBF1E0"
                  stroke="#C9785D"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />

                {/* Subtle side flap alpona vines */}
                <g fill="none" stroke="#C9785D" strokeOpacity="0.42" strokeWidth="1.05" strokeLinecap="round">
                  {/* Left side subtle paisley/kolka */}
                  <path d="M18 164 C18 144, 34 128, 52 132 C42 146, 30 156, 18 164 Z" fill="#FFE8A3" fillOpacity="0.22" />
                  <path d="M14 176 C24 166, 36 154, 48 148" strokeDasharray="2 3" />
                  <circle cx="24" cy="148" r="1.8" fill="#C9785D" fillOpacity="0.48" stroke="none" />
                  <circle cx="14" cy="116" r="1.8" fill="#713D4B" fillOpacity="0.32" stroke="none" />
                  <path d="M12 106 C20 112, 20 120, 12 126" strokeOpacity="0.35" />

                  {/* Right side mirrored paisley/kolka */}
                  <path d="M342 164 C342 144, 326 128, 308 132 C318 146, 330 156, 342 164 Z" fill="#FFE8A3" fillOpacity="0.22" />
                  <path d="M346 176 C336 166, 324 154, 312 148" strokeDasharray="2 3" />
                  <circle cx="336" cy="148" r="1.8" fill="#C9785D" fillOpacity="0.48" stroke="none" />
                  <circle cx="346" cy="116" r="1.8" fill="#713D4B" fillOpacity="0.32" stroke="none" />
                  <path d="M348 106 C340 112, 340 120, 348 126" strokeOpacity="0.35" />
                </g>

                {/* Bottom flap delicate alpona border & central lotus-kolka */}
                <g fill="none" strokeLinecap="round">
                  {/* Inner V-border */}
                  <path
                    d="M28 232 L180 130 L332 232"
                    stroke="#C9785D"
                    strokeOpacity="0.28"
                    strokeWidth="0.9"
                    strokeDasharray="3 4"
                  />
                  {/* Bottom straight alpona hairline + dots */}
                  <line x1="22" y1="228" x2="338" y2="228" stroke="#713D4B" strokeOpacity="0.24" strokeWidth="0.85" />
                  {[36, 56, 76, 96, 116, 136, 224, 244, 264, 284, 304, 324].map((x) => (
                    <circle key={x} cx={x} cy="222" r="1.4" fill="#C9785D" fillOpacity="0.42" />
                  ))}
                  {/* Scalloped alpona waves along bottom */}
                  <path
                    d="M28 228 Q46 214 64 228 T100 228 T136 228 M224 228 Q242 214 260 228 T296 228 T332 228"
                    stroke="#713D4B"
                    strokeOpacity="0.26"
                    strokeWidth="0.95"
                  />
                  {/* Central blooming alpona lotus at bottom */}
                  <g transform="translate(180 218)">
                    <path d="M0 -24 C-6 -14, -7 -6, 0 0 C7 -6, 6 -14, 0 -24 Z" fill="#F8DDE1" fillOpacity="0.65" stroke="#713D4B" strokeOpacity="0.48" strokeWidth="1" />
                    <path d="M0 -2 C-10 -8, -18 -14, -18 -20 C-10 -18, -5 -12, 0 -2 Z" fill="#FFE8A3" fillOpacity="0.55" stroke="#C9785D" strokeOpacity="0.48" strokeWidth="0.95" />
                    <path d="M0 -2 C10 -8, 18 -14, 18 -20 C10 -18, 5 -12, 0 -2 Z" fill="#FFE8A3" fillOpacity="0.55" stroke="#C9785D" strokeOpacity="0.48" strokeWidth="0.95" />
                    <path d="M-2 0 C-14 0, -24 -4, -30 -10 C-22 -12, -12 -8, -2 0 Z" stroke="#713D4B" strokeOpacity="0.38" strokeWidth="0.9" />
                    <path d="M2 0 C14 0, 24 -4, 30 -10 C22 -12, 12 -8, 2 0 Z" stroke="#713D4B" strokeOpacity="0.38" strokeWidth="0.9" />
                    <circle cx="0" cy="-12" r="2" fill="#C9785D" fillOpacity="0.7" />
                    <circle cx="0" cy="4" r="2.2" fill="#713D4B" fillOpacity="0.42" />
                    <circle cx="-11" cy="4" r="1.4" fill="#C9785D" fillOpacity="0.45" />
                    <circle cx="11" cy="4" r="1.4" fill="#C9785D" fillOpacity="0.45" />
                  </g>
                </g>
              </svg>

              {/* Top Flap (opens in 3D) with Bengali Kolka & Alpona Design */}
              <motion.div
                initial={{ rotateX: 0 }}
                animate={stage === 'opening' ? { rotateX: -175 } : { rotateX: 0 }}
                transition={{ duration: 0.72, ease: [0.4, 0, 0.2, 1] }}
                style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
                className="absolute inset-x-0 top-0 z-30 h-[56%]"
              >
                <svg
                  viewBox="0 0 360 135"
                  className="h-full w-full drop-shadow-[0_6px_10px_rgba(113,61,75,0.14)]"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <polygon
                    points="0,0 360,0 180,132"
                    fill="#F5E3C6"
                    stroke="#C9785D"
                    strokeOpacity="0.32"
                    strokeWidth="1"
                  />

                  {/* Inner dashed gold-terracotta trim following the top flap */}
                  <polyline
                    points="26,8 180,121 334,8"
                    fill="none"
                    stroke="#C9785D"
                    strokeOpacity="0.36"
                    strokeWidth="0.95"
                    strokeDasharray="3 4"
                  />
                  {/* Delicate top edge hairline */}
                  <line x1="20" y1="6" x2="340" y2="6" stroke="#713D4B" strokeOpacity="0.22" strokeWidth="0.8" />

                  {/* Symmetrical Bengali Kolka (Paisley) & Vine Flourishes */}
                  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                    {/* Left sweeping kolka vine */}
                    <path
                      d="M42 16 C64 10, 88 18, 102 36 C112 49, 124 58, 140 62"
                      stroke="#713D4B"
                      strokeOpacity="0.44"
                      strokeWidth="1.2"
                    />
                    {/* Left main kolka teardrop */}
                    <path
                      d="M78 24 C66 22, 58 32, 64 42 C70 50, 84 48, 92 40 C98 34, 96 26, 90 22 C86 20, 82 24, 78 24 Z"
                      fill="#FFE8A3"
                      fillOpacity="0.45"
                      stroke="#C9785D"
                      strokeOpacity="0.62"
                      strokeWidth="1.15"
                    />
                    <path
                      d="M73 36 C77 32, 83 32, 85 37 C83 41, 76 41, 73 36 Z"
                      fill="#D99AA7"
                      fillOpacity="0.48"
                      stroke="#713D4B"
                      strokeOpacity="0.4"
                      strokeWidth="0.8"
                    />
                    {/* Left tiny leaf petals & dots */}
                    <path d="M108 42 C116 34, 124 34, 126 42 C120 46, 113 46, 108 42 Z" fill="#FFFDF8" fillOpacity="0.65" stroke="#C9785D" strokeOpacity="0.48" strokeWidth="0.85" />
                    <path d="M118 52 C122 60, 128 65, 134 65" stroke="#C9785D" strokeOpacity="0.42" strokeWidth="0.9" />
                    <circle cx="52" cy="18" r="2" fill="#C9785D" fillOpacity="0.55" />
                    <circle cx="102" cy="24" r="1.6" fill="#713D4B" fillOpacity="0.42" />
                    <circle cx="128" cy="54" r="1.7" fill="#C9785D" fillOpacity="0.5" />
                    <circle cx="144" cy="68" r="1.5" fill="#713D4B" fillOpacity="0.42" />

                    {/* Right mirrored sweeping kolka vine */}
                    <path
                      d="M318 16 C296 10, 272 18, 258 36 C248 49, 236 58, 220 62"
                      stroke="#713D4B"
                      strokeOpacity="0.44"
                      strokeWidth="1.2"
                    />
                    {/* Right main kolka teardrop */}
                    <path
                      d="M282 24 C294 22, 302 32, 296 42 C290 50, 276 48, 268 40 C262 34, 264 26, 270 22 C274 20, 278 24, 282 24 Z"
                      fill="#FFE8A3"
                      fillOpacity="0.45"
                      stroke="#C9785D"
                      strokeOpacity="0.62"
                      strokeWidth="1.15"
                    />
                    <path
                      d="M287 36 C283 32, 277 32, 275 37 C277 41, 284 41, 287 36 Z"
                      fill="#D99AA7"
                      fillOpacity="0.48"
                      stroke="#713D4B"
                      strokeOpacity="0.4"
                      strokeWidth="0.8"
                    />
                    {/* Right tiny leaf petals & dots */}
                    <path d="M252 42 C244 34, 236 34, 234 42 C240 46, 247 46, 252 42 Z" fill="#FFFDF8" fillOpacity="0.65" stroke="#C9785D" strokeOpacity="0.48" strokeWidth="0.85" />
                    <path d="M242 52 C238 60, 232 65, 226 65" stroke="#C9785D" strokeOpacity="0.42" strokeWidth="0.9" />
                    <circle cx="308" cy="18" r="2" fill="#C9785D" fillOpacity="0.55" />
                    <circle cx="258" cy="24" r="1.6" fill="#713D4B" fillOpacity="0.42" />
                    <circle cx="232" cy="54" r="1.7" fill="#C9785D" fillOpacity="0.5" />
                    <circle cx="216" cy="68" r="1.5" fill="#713D4B" fillOpacity="0.42" />

                    {/* Delicate crown lotus / alpona motif centered at top of flap */}
                    <g transform="translate(180 34)">
                      <path d="M0 -18 C-6 -10, -6 -2, 0 4 C6 -2, 6 -10, 0 -18 Z" fill="#FFFDF8" fillOpacity="0.72" stroke="#713D4B" strokeOpacity="0.46" strokeWidth="1" />
                      <path d="M-2 2 C-10 -2, -16 -9, -16 -15 C-9 -12, -4 -6, -2 2 Z" fill="#FFE8A3" fillOpacity="0.6" stroke="#C9785D" strokeOpacity="0.5" strokeWidth="0.9" />
                      <path d="M2 2 C10 -2, 16 -9, 16 -15 C9 -12, 4 -6, 2 2 Z" fill="#FFE8A3" fillOpacity="0.6" stroke="#C9785D" strokeOpacity="0.5" strokeWidth="0.9" />
                      <path d="M-24 2 Q-12 10 0 8 Q12 10 24 2" stroke="#713D4B" strokeOpacity="0.34" strokeWidth="0.9" />
                      <circle cx="0" cy="-7" r="2" fill="#C9785D" fillOpacity="0.75" />
                      <circle cx="-26" cy="0" r="1.5" fill="#C9785D" fillOpacity="0.5" />
                      <circle cx="26" cy="0" r="1.5" fill="#C9785D" fillOpacity="0.5" />
                      <circle cx="0" cy="14" r="1.8" fill="#713D4B" fillOpacity="0.42" />
                    </g>

                    {/* Tiny scalloped dots curving around where the wax seal sits */}
                    {[
                      [140, 82], [148, 92], [158, 100], [170, 106], [190, 106], [202, 100], [212, 92], [220, 82],
                    ].map(([cx, cy], i) => (
                      <circle key={i} cx={cx} cy={cy} r="1.35" fill="#C9785D" fillOpacity="0.46" />
                    ))}
                  </g>
                </svg>
              </motion.div>

              {/* Centered wrapper so Framer Motion scale never overrides Tailwind translate */}
              <div className="absolute left-1/2 top-[53%] z-40 -translate-x-1/2 -translate-y-1/2">
                <motion.button
                  type="button"
                  onClick={handleOpenClick}
                  aria-label="Break wax seal and open letter"
                  animate={
                    stage === 'opening'
                      ? { scale: 0.4, opacity: 0, rotate: -25 }
                      : { scale: [1, 1.05, 1], opacity: 1, rotate: 0 }
                  }
                  transition={
                    stage === 'opening'
                      ? { duration: 0.4 }
                      : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className="flex h-16 w-16 cursor-pointer items-center justify-center rounded-full border-2 border-[#9B5969]/60 bg-gradient-to-br from-[#8F4E5F] via-burgundy to-[#542834] shadow-[0_8px_20px_rgba(74,44,53,0.4),inset_0_2px_6px_rgba(255,232,163,0.28)] transition-shadow hover:shadow-[0_10px_24px_rgba(74,44,53,0.52)] focus:outline-none focus-visible:ring-4 focus-visible:ring-butter sm:h-[68px] sm:w-[68px]"
                >
                  <span className="font-script text-3xl font-bold text-butter drop-shadow sm:text-4xl">
                    A
                  </span>
                </motion.button>
              </div>

              {/* Little shiuli corner sticker */}
              <ShiuliFlower className="pointer-events-none absolute -bottom-2 -right-2 z-30 h-9 w-9 rotate-12 drop-shadow-sm" />
              <ShiuliFlower className="pointer-events-none absolute -left-3 -top-3 z-30 h-7 w-7 -rotate-12 opacity-90" />
            </motion.div>

            {/* Subtext */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.4 }}
              className="max-w-md space-y-1 text-ink/85"
            >
              <p className="font-hand text-2xl font-semibold text-terracotta sm:text-[26px]">
                {OPENING_CONTENT.greeting}
              </p>
              <p className="whitespace-pre-line font-serif text-base italic leading-relaxed text-ink/90 sm:text-lg">
                {OPENING_CONTENT.subtext}
              </p>
            </motion.div>

            {/* CTA Button */}
            <motion.button
              type="button"
              onClick={handleOpenClick}
              disabled={stage !== 'sealed'}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-burgundy/20 bg-gradient-to-r from-burgundy via-[#87495A] to-terracotta px-8 py-3 font-sans text-sm font-medium tracking-wide text-ivory shadow-[0_12px_28px_-8px_rgba(113,61,75,0.5)] transition-all hover:shadow-[0_16px_34px_-8px_rgba(113,61,75,0.62)] focus:outline-none focus-visible:ring-4 focus-visible:ring-butter disabled:opacity-70 sm:text-base"
            >
              <span>{OPENING_CONTENT.buttonLabel}</span>
            </motion.button>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ duration: 0.8, delay: 0.75 }}
              className="mt-2.5 text-xs text-ink/60"
            >
              Click to open the envelope &amp; gently start our song ♫
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
