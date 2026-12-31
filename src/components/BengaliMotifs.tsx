import React from 'react';
import type { BucketItem } from '../data/content';

/** Delicate Shiuli (Night-flowering Jasmine) — white petals with warm orange-terracotta stem */
export const ShiuliFlower: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
    <g transform="translate(20 20)">
      {[0, 51, 102, 154, 206, 257, 309].map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy="-9.5"
          rx="4"
          ry="7.5"
          fill="#FFFDF8"
          stroke="#F3AD75"
          strokeOpacity="0.45"
          strokeWidth="0.6"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="3.8" fill="#E96D3B" />
      <circle cx="0" cy="0" r="2.1" fill="#F3AD75" />
    </g>
  </svg>
);

/** Subtle Alpona-inspired horizontal divider */
export const AlponaDivider: React.FC<{ className?: string }> = ({ className = 'w-56 h-7' }) => (
  <svg viewBox="0 0 260 32" className={className} fill="none" aria-hidden="true">
    <path
      d="M8 16 H94 M166 16 H252"
      stroke="#C9785D"
      strokeOpacity="0.45"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <path
      d="M94 16 C104 8, 114 8, 122 16 C114 24, 104 24, 94 16 Z"
      stroke="#713D4B"
      strokeOpacity="0.45"
      strokeWidth="1"
      fill="#FFE8A3"
      fillOpacity="0.4"
    />
    <path
      d="M166 16 C156 8, 146 8, 138 16 C146 24, 156 24, 166 16 Z"
      stroke="#713D4B"
      strokeOpacity="0.45"
      strokeWidth="1"
      fill="#FFE8A3"
      fillOpacity="0.4"
    />
    <circle cx="130" cy="16" r="5" fill="#FFFDF8" stroke="#C9785D" strokeWidth="1.2" />
    <circle cx="130" cy="16" r="2" fill="#E96D3B" />
    <circle cx="88" cy="16" r="1.7" fill="#D99AA7" />
    <circle cx="172" cy="16" r="1.7" fill="#D99AA7" />
  </svg>
);

/** Delicate corner Alpona flourish for Pujo & Love Letter frames */
export const AlponaCorner: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
    <path
      d="M6 58 V18 C6 11, 11 6, 18 6 H58"
      stroke="#C9785D"
      strokeOpacity="0.5"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M14 40 C14 24, 24 14, 40 14"
      stroke="#713D4B"
      strokeOpacity="0.32"
      strokeWidth="1"
      strokeDasharray="2 4"
    />
    <circle cx="14" cy="14" r="3" fill="#E96D3B" fillOpacity="0.7" />
    <circle cx="24" cy="10" r="1.6" fill="#FFE8A3" stroke="#C9785D" strokeWidth="0.6" />
    <circle cx="10" cy="24" r="1.6" fill="#FFE8A3" stroke="#C9785D" strokeWidth="0.6" />
  </svg>
);

/** Cute tiny hand-drawn heart doodle */
export const DoodleHeart: React.FC<{ className?: string; fill?: string }> = ({
  className = 'w-5 h-5',
  fill = '#D99AA7',
}) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
    <path
      d="M16 27 C15.4 26.5 5 18.7 5 11.4 C5 7.4 8.2 4.5 11.8 4.5 C13.9 4.5 15.2 5.6 16 7.1 C16.8 5.6 18.1 4.5 20.2 4.5 C23.8 4.5 27 7.4 27 11.4 C27 18.7 16.6 26.5 16 27 Z"
      fill={fill}
      fillOpacity="0.9"
    />
  </svg>
);

/** Cute little smiley doodle for the Silly chapter */
export const DoodleSmiley: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
    <circle cx="20" cy="20" r="16" fill="#FFE8A3" stroke="#C9785D" strokeWidth="1.5" />
    <circle cx="14.5" cy="17" r="1.8" fill="#713D4B" />
    <circle cx="25.5" cy="17" r="1.8" fill="#713D4B" />
    <path
      d="M13 23.5 C15.5 27.5, 24.5 27.5, 27 23.5"
      stroke="#713D4B"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <ellipse cx="10.5" cy="22" rx="2.6" ry="1.4" fill="#F8DDE1" />
    <ellipse cx="29.5" cy="22" rx="2.6" ry="1.4" fill="#F8DDE1" />
  </svg>
);

/** Travel postage stamp for Adventures chapter */
export const TravelStamp: React.FC<{ className?: string; label?: string }> = ({
  className = 'w-20 h-16',
  label = 'OUR TRIP',
}) => (
  <svg viewBox="0 0 96 72" className={className} fill="none" aria-hidden="true">
    <rect
      x="6"
      y="6"
      width="84"
      height="60"
      rx="4"
      fill="#FFFDF8"
      stroke="#C9785D"
      strokeWidth="1.3"
      strokeDasharray="4 3"
    />
    <rect x="12" y="12" width="72" height="48" rx="2" fill="#FFE8A3" fillOpacity="0.28" />
    <path d="M18 46 L36 26 L48 39 L58 29 L78 46 Z" fill="#A8B59A" fillOpacity="0.7" />
    <circle cx="64" cy="23" r="5" fill="#F3AD75" fillOpacity="0.85" />
    <text
      x="48"
      y="56"
      textAnchor="middle"
      fontSize="8"
      fontWeight="600"
      letterSpacing="1.6"
      fill="#713D4B"
      fontFamily="DM Sans, sans-serif"
    >
      {label}
    </text>
  </svg>
);

/** Subtle Dhak-inspired rhythmic motif for Pujo chapter */
export const PujoMotif: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 56 56" className={className} fill="none" aria-hidden="true">
    <circle cx="28" cy="28" r="22" stroke="#C9785D" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3 3" />
    {/* Minimalist stylized dhak drum */}
    <ellipse cx="28" cy="28" rx="14" ry="8" fill="#FFE8A3" stroke="#713D4B" strokeWidth="1.2" transform="rotate(-12 28 28)" />
    <path d="M15 24 L20 35 M41 19 L36 30 M23 22 L28 34 M32 20 L36 31" stroke="#C9785D" strokeWidth="1" strokeOpacity="0.7" />
    <path d="M13 18 L18 26 M43 16 L39 24" stroke="#713D4B" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="13" cy="18" r="1.5" fill="#C9785D" />
    <circle cx="43" cy="16" r="1.5" fill="#C9785D" />
  </svg>
);

/** Custom charming pastel SVG illustrations for each of the 8 Bucket List cards */
export const BucketIllustration: React.FC<{ type: BucketItem['illustration']; className?: string }> = ({
  type,
  className = 'w-16 h-16',
}) => {
  switch (type) {
    case 'mountain':
      return (
        <svg viewBox="0 0 72 72" className={className} fill="none" aria-hidden="true">
          <circle cx="36" cy="34" r="14" fill="#F3AD75" fillOpacity="0.85" />
          <circle cx="36" cy="34" r="20" fill="#FFE8A3" fillOpacity="0.4" />
          <path d="M8 54 L26 28 L39 45 L49 32 L64 54 Z" fill="#713D4B" fillOpacity="0.78" />
          <path d="M26 28 L20 36 L26 34 L31 38 Z" fill="#FFF8ED" fillOpacity="0.9" />
          <path d="M49 32 L44 39 L49 37 L53 40 Z" fill="#FFF8ED" fillOpacity="0.9" />
          <path d="M8 54 H64" stroke="#C9785D" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'phd':
      return (
        <svg viewBox="0 0 72 72" className={className} fill="none" aria-hidden="true">
          <rect x="16" y="42" width="40" height="9" rx="2" fill="#D99AA7" fillOpacity="0.75" />
          <rect x="19" y="34" width="34" height="8" rx="2" fill="#A8B59A" fillOpacity="0.8" />
          <path d="M36 16 L58 26 L36 35 L14 26 Z" fill="#713D4B" />
          <path d="M24 29 V36 C24 38 30 40 36 40 C42 40 48 38 48 36 V29" fill="#713D4B" fillOpacity="0.85" />
          <path d="M54 27 V38" stroke="#F3AD75" strokeWidth="2" strokeLinecap="round" />
          <circle cx="54" cy="39" r="2.5" fill="#FFE8A3" stroke="#C9785D" strokeWidth="1" />
        </svg>
      );
    case 'music':
      return (
        <svg viewBox="0 0 72 72" className={className} fill="none" aria-hidden="true">
          <circle cx="34" cy="40" r="18" fill="#4A2C35" fillOpacity="0.88" />
          <circle cx="34" cy="40" r="12" stroke="#D99AA7" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="34" cy="40" r="6" fill="#F3AD75" />
          <circle cx="34" cy="40" r="1.8" fill="#FFF8ED" />
          <path d="M48 16 V30 M48 16 L58 13 V26" stroke="#C9785D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="45" cy="31" r="3.2" fill="#713D4B" />
          <circle cx="55" cy="27" r="3.2" fill="#713D4B" />
        </svg>
      );
    case 'puppy':
      return (
        <svg viewBox="0 0 72 72" className={className} fill="none" aria-hidden="true">
          <ellipse cx="19" cy="35" rx="7" ry="12" fill="#C9785D" fillOpacity="0.75" transform="rotate(14 19 35)" />
          <ellipse cx="53" cy="35" rx="7" ry="12" fill="#C9785D" fillOpacity="0.75" transform="rotate(-14 53 35)" />
          <circle cx="36" cy="36" r="17" fill="#FFE8A3" stroke="#C9785D" strokeWidth="1.2" />
          <circle cx="30" cy="33" r="2.2" fill="#4A2C35" />
          <circle cx="42" cy="33" r="2.2" fill="#4A2C35" />
          <ellipse cx="36" cy="39" rx="3.4" ry="2.4" fill="#713D4B" />
          <path d="M36 41.5 V44 M32 44 C33.5 46.5 34.8 46.5 36 44 M36 44 C37.2 46.5 38.5 46.5 40 44" stroke="#713D4B" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M34 45.5 Q36 50 38 45.5" fill="#D99AA7" />
        </svg>
      );
    case 'biryani':
      return (
        <svg viewBox="0 0 72 72" className={className} fill="none" aria-hidden="true">
          <path d="M26 24 C26 19 29 19 29 14 M36 22 C36 17 39 17 39 12 M46 24 C46 19 49 19 49 14" stroke="#C9785D" strokeOpacity="0.65" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M16 34 C16 49 24 54 36 54 C48 54 56 49 56 34 Z" fill="#C9785D" fillOpacity="0.88" />
          <ellipse cx="36" cy="34" rx="20" ry="6" fill="#FFE8A3" stroke="#713D4B" strokeWidth="1.2" />
          <circle cx="30" cy="34" r="1.4" fill="#E96D3B" />
          <circle cx="38" cy="33" r="1.4" fill="#A8B59A" />
          <circle cx="43" cy="35" r="1.2" fill="#E96D3B" />
          <circle cx="33" cy="36" r="1.2" fill="#C9785D" />
          <path d="M12 37 C10 37 10 42 14 42 M60 37 C62 37 62 42 58 42" stroke="#713D4B" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'evening':
      return (
        <svg viewBox="0 0 72 72" className={className} fill="none" aria-hidden="true">
          <circle cx="36" cy="24" r="14" fill="#FFE8A3" fillOpacity="0.5" />
          <path d="M36 15 C39 20 41 24 36 28 C31 24 33 20 36 15 Z" fill="#F3AD75" />
          <path d="M36 20 C37.5 22.5 38 24.5 36 26 C34 24.5 34.5 22.5 36 20 Z" fill="#FFF8ED" />
          <rect x="27" y="29" width="18" height="24" rx="3" fill="#FFFDF8" stroke="#D99AA7" strokeWidth="1.2" />
          <ellipse cx="36" cy="54" rx="14" ry="3.5" fill="#713D4B" fillOpacity="0.22" />
          <path d="M52 46 C50 38 56 35 53 28 C51 24 55 21 53 16" stroke="#A8B59A" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7" />
          <rect x="49" y="47" width="6" height="5" rx="1" fill="#C9785D" />
        </svg>
      );
    case 'fifa':
      return (
        <svg viewBox="0 0 72 72" className={className} fill="none" aria-hidden="true">
          <path
            d="M22 30 H50 C57 30 61 38 59 48 C58 53 53 55 50 51 L45 45 H27 L22 51 C19 55 14 53 13 48 C11 38 15 30 22 30 Z"
            fill="#FFFDF8"
            stroke="#713D4B"
            strokeWidth="1.6"
          />
          <path d="M23 35 V41 M20 38 H26" stroke="#713D4B" strokeWidth="2" strokeLinecap="round" />
          <circle cx="46" cy="35" r="1.8" fill="#D99AA7" />
          <circle cx="51" cy="38" r="1.8" fill="#A8B59A" />
          <circle cx="46" cy="41" r="1.8" fill="#F3AD75" />
          <circle cx="41" cy="38" r="1.8" fill="#713D4B" />
          <circle cx="36" cy="21" r="6" fill="#FFE8A3" stroke="#713D4B" strokeWidth="1.2" />
          <path d="M36 16 L39 19 L37.5 23 H34.5 L33 19 Z" fill="#713D4B" fillOpacity="0.7" />
        </svg>
      );
    case 'lifetime':
      return (
        <svg viewBox="0 0 72 72" className={className} fill="none" aria-hidden="true">
          <circle cx="36" cy="36" r="21" fill="#FFE8A3" fillOpacity="0.35" />
          <path
            d="M29 49 C28 48 16 39 16 30 C16 25 20 21 24.5 21 C27 21 28.4 22.4 29 24.2 C29.6 22.4 31 21 33.5 21 C38 21 42 25 42 30 C42 39 30 48 29 49 Z"
            fill="#D99AA7"
            fillOpacity="0.9"
          />
          <path
            d="M44 51 C43 50 32 42 32 34 C32 29.5 35.5 26 39.5 26 C42 26 43.3 27.3 44 29 C44.7 27.3 46 26 48.5 26 C52.5 26 56 29.5 56 34 C56 42 45 50 44 51 Z"
            fill="#C9785D"
            fillOpacity="0.88"
          />
        </svg>
      );
  }
};
