import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Images, Sparkles, Heart, Camera } from 'lucide-react';
import { MEMORY_CHAPTERS, type ChapterMeta } from '../data/content';
import {
  CHAPTER_PHOTOS,
  EXTRA_ROOT_PHOTOS,
  TOTAL_UNIQUE_PHOTOS,
  type PhotoItem,
} from '../data/photoManifest';
import {
  AlponaCorner,
  AlponaDivider,
  DoodleHeart,
  DoodleSmiley,
  PujoMotif,
  ShiuliFlower,
  TravelStamp,
} from './BengaliMotifs';
import { Lightbox } from './Lightbox';

const ROTATIONS = [-3.5, 2.2, -1.8, 3.1, -2.6, 1.8];

interface SafePhotoProps {
  photo: PhotoItem;
  alt: string;
  className?: string;
}

const SafePhoto: React.FC<SafePhotoProps> = ({ photo, alt, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-blush/70 to-butter/50 p-4 text-center text-burgundy">
        <Heart className="mb-1.5 h-6 w-6 text-terracotta/70" />
        <span className="font-hand text-lg leading-tight">Our memory</span>
      </div>
    );
  }

  return (
    <img
      src={photo.src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

const ChapterDecor: React.FC<{ theme: ChapterMeta['theme'] }> = ({ theme }) => {
  switch (theme) {
    case 'silly':
      return (
        <>
          <DoodleSmiley className="pointer-events-none absolute -right-2 -top-4 h-10 w-10 rotate-12 drop-shadow-sm sm:h-12 sm:w-12" />
          <DoodleHeart
            className="pointer-events-none absolute bottom-3 left-3 h-6 w-6 -rotate-12 opacity-75"
            fill="#F3AD75"
          />
        </>
      );
    case 'couple':
      return (
        <>
          <DoodleHeart
            className="pointer-events-none absolute right-4 top-4 h-7 w-7 opacity-80"
            fill="#D99AA7"
          />
          <AlponaCorner className="pointer-events-none absolute bottom-1 right-1 h-11 w-11 rotate-180 opacity-45" />
        </>
      );
    case 'trip':
      return (
        <>
          <TravelStamp className="pointer-events-none absolute -right-2 top-3 h-16 w-20 rotate-6 opacity-90 sm:h-20 sm:w-24" />
        </>
      );
    case 'first-meet':
      return (
        <>
          <span className="pointer-events-none absolute right-4 top-4 rounded-full border border-dashed border-terracotta/50 bg-butter/40 px-3 py-1 font-serif text-xs italic text-burgundy">
            First chapter
          </span>
        </>
      );
    case 'first-pujo':
      return (
        <>
          <PujoMotif className="pointer-events-none absolute right-3 top-3 h-12 w-12 opacity-85 sm:h-14 sm:w-14" />
          <ShiuliFlower className="pointer-events-none absolute bottom-3 right-3 h-7 w-7 opacity-90" />
          <ShiuliFlower className="pointer-events-none absolute left-3 top-3 h-5 w-5 -rotate-12 opacity-80" />
          {/* Subtle fairy light string along top edge */}
          <div
            className="pointer-events-none absolute inset-x-6 top-0 flex justify-between"
            aria-hidden="true"
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="h-2.5 w-2.5 rounded-b-full bg-butter shadow-[0_0_10px_rgba(243,173,117,0.95)]"
              />
            ))}
          </div>
        </>
      );
    case 'special':
      return (
        <>
          <Sparkles className="pointer-events-none absolute right-4 top-4 h-6 w-6 text-terracotta/70" />
          <ShiuliFlower className="pointer-events-none absolute bottom-3 left-3 h-6 w-6 opacity-80" />
        </>
      );
  }
};

export const MemoriesGallery: React.FC = () => {
  const [openChapter, setOpenChapter] = useState<ChapterMeta | null>(null);
  const [showExtras, setShowExtras] = useState(false);
  const [lightboxState, setLightboxState] = useState<{
    photos: PhotoItem[];
    index: number;
    title: string;
  } | null>(null);

  useEffect(() => {
    if (!openChapter) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !lightboxState) {
        setOpenChapter(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [openChapter, lightboxState]);

  const openPhotoViewer = (photos: PhotoItem[], index: number, title: string) => {
    setLightboxState({ photos, index, title });
  };

  return (
    <section id="memories" className="relative px-4 py-20 sm:px-6 sm:py-28">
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
            আমাদের স্মৃতির অ্যালবাম
          </span>
          <h2 className="mt-1 font-serif text-4xl font-semibold text-burgundy sm:text-5xl md:text-6xl">
            Our Story in Photographs
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-serif text-lg italic text-ink/80 sm:text-xl">
            Six little memory boxes holding {TOTAL_UNIQUE_PHOTOS} pieces of our sunshine.
          </p>
          <AlponaDivider className="mx-auto mt-4 h-7 w-56" />
        </motion.div>

        {/* Six Memory Boxes */}
        <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
          {MEMORY_CHAPTERS.map((chapter, chapterIdx) => {
            const photos = CHAPTER_PHOTOS[chapter.id] || [];
            const previewPhotos = photos.slice(0, chapter.id === 'silly' || chapter.id === 'trip' ? 4 : 3);
            const hasMore = photos.length > previewPhotos.length;

            return (
              <motion.article
                key={chapter.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.75, delay: (chapterIdx % 2) * 0.1 }}
                className={`relative flex flex-col justify-between overflow-hidden rounded-3xl border border-rose/35 bg-gradient-to-br ${chapter.accentBg} p-6 shadow-paper transition-shadow duration-300 hover:shadow-warm sm:p-7`}
              >
                <ChapterDecor theme={chapter.theme} />

                {/* Chapter header */}
                <div className="relative z-10 pr-12">
                  <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-terracotta">
                    <span>Chapter {chapter.number}</span>
                    <span className="text-rose">•</span>
                    <span className="font-bengali normal-case tracking-normal text-sm">
                      {chapter.bengali}
                    </span>
                  </div>
                  <h3 className="mt-1 font-serif text-3xl font-semibold text-burgundy sm:text-[34px]">
                    {chapter.title}
                  </h3>
                  <p className="mt-1.5 font-hand text-xl leading-snug text-ink/85 sm:text-[22px]">
                    {chapter.subtitle}
                  </p>
                </div>

                {/* Preview Polaroids */}
                <div
                  className={`relative z-10 mt-6 grid gap-3.5 ${
                    previewPhotos.length === 2
                      ? 'grid-cols-2'
                      : previewPhotos.length === 4
                      ? 'grid-cols-2'
                      : 'grid-cols-3'
                  }`}
                >
                  {previewPhotos.map((photo, idx) => {
                    const rot = ROTATIONS[(chapterIdx * 2 + idx) % ROTATIONS.length];
                    return (
                      <motion.button
                        key={photo.id}
                        type="button"
                        whileHover={{ y: -6, rotate: 0, scale: 1.03, zIndex: 20 }}
                        whileTap={{ scale: 0.98 }}
                        style={{ rotate: rot }}
                        onClick={() => openPhotoViewer(photos, idx, chapter.title)}
                        aria-label={`View photo ${idx + 1} from ${chapter.title}`}
                        className="polaroid group relative cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                      >
                        <div
                          className={`${chapter.tapeClass} pointer-events-none absolute -top-2.5 left-1/2 z-10 h-4 w-12 -translate-x-1/2 -rotate-2 rounded-[1px] opacity-85`}
                        />
                        <div
                          className={`overflow-hidden rounded-[2px] bg-[#F5EADC] ${
                            previewPhotos.length === 3 ? 'aspect-[3/4]' : 'aspect-[4/4]'
                          }`}
                        >
                          <SafePhoto
                            photo={photo}
                            alt={`${chapter.title} memory ${idx + 1}`}
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <span className="mt-2 block text-center font-hand text-sm text-burgundy/80">
                          memory {String(idx + 1).padStart(2, '0')}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Chapter Footer CTA */}
                <div className="relative z-10 mt-6 flex items-center justify-between border-t border-burgundy/10 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink/70">
                    <Images className="h-3.5 w-3.5 text-terracotta" />
                    {photos.length} {photos.length === 1 ? 'photograph' : 'photographs'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setOpenChapter(chapter)}
                    className="inline-flex items-center gap-2 rounded-full border border-burgundy/25 bg-ivory/90 px-4 py-2 text-xs font-medium text-burgundy shadow-sm transition hover:bg-burgundy hover:text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta sm:text-sm"
                  >
                    <span>
                      {hasMore ? `Explore all ${photos.length}` : 'Open memory box'}
                    </span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bonus roll for the unique root-level photographs so NO photo is missed */}
        {EXTRA_ROOT_PHOTOS.length > 0 && (
          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={() => setShowExtras((v) => !v)}
              className="inline-flex items-center gap-2.5 rounded-full border border-terracotta/40 bg-ivory/90 px-6 py-3 font-serif text-lg font-medium text-burgundy shadow-paper transition hover:bg-butter/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
            >
              <Camera className="h-4 w-4 text-terracotta" />
              <span>
                {showExtras
                  ? 'Fold extra Polaroid roll'
                  : `Open our extra Polaroid roll (${EXTRA_ROOT_PHOTOS.length} more memories)`}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {showExtras && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.45 }}
                  className="overflow-hidden"
                >
                  <div className="paper-card mt-8 rounded-3xl border border-rose/35 p-6 shadow-paper sm:p-8">
                    <p className="mb-6 font-hand text-2xl text-burgundy">
                      More little snapshots from our camera roll ❤️
                    </p>
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 sm:gap-5">
                      {EXTRA_ROOT_PHOTOS.map((photo, idx) => (
                        <motion.button
                          key={photo.id}
                          type="button"
                          whileHover={{ y: -4, rotate: 0, scale: 1.03 }}
                          style={{ rotate: ROTATIONS[idx % ROTATIONS.length] * 0.7 }}
                          onClick={() =>
                            openPhotoViewer(
                              EXTRA_ROOT_PHOTOS,
                              idx,
                              'Extra Polaroid Roll'
                            )
                          }
                          aria-label={`View extra memory ${idx + 1}`}
                          className="polaroid group relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                        >
                          <div className="aspect-[3/4] overflow-hidden rounded-[2px] bg-[#F5EADC]">
                            <SafePhoto
                              photo={photo}
                              alt={`Extra memory ${idx + 1}`}
                              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <span className="mt-2 block text-center font-hand text-sm text-burgundy/80">
                            snapshot {String(idx + 1).padStart(2, '0')}
                          </span>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Full Chapter Modal */}
      <AnimatePresence>
        {openChapter && (
          <motion.div
            key="chapter-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpenChapter(null)}
            role="dialog"
            aria-modal="true"
            aria-label={openChapter.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#3A2128]/70 p-3 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="paper-texture relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-rose/45 shadow-2xl"
            >
              {/* Modal header */}
              <div className="flex items-start justify-between border-b border-rose/30 bg-ivory/85 px-6 py-5 sm:px-8">
                <div>
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-terracotta">
                    Chapter {openChapter.number} • {openChapter.bengali}
                  </span>
                  <h3 className="mt-0.5 font-serif text-3xl font-semibold text-burgundy sm:text-4xl">
                    {openChapter.title}
                  </h3>
                  <p className="mt-1 font-hand text-xl text-ink/85">
                    {openChapter.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenChapter(null)}
                  aria-label="Close chapter"
                  className="ml-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-rose/45 bg-white/80 text-burgundy transition hover:bg-burgundy hover:text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Scrollable Polaroid Grid */}
              <div className="overflow-y-auto p-5 sm:p-8">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
                  {(CHAPTER_PHOTOS[openChapter.id] || []).map((photo, idx) => (
                    <motion.button
                      key={photo.id}
                      type="button"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(idx * 0.05, 0.35) }}
                      whileHover={{ y: -5, rotate: 0, scale: 1.03 }}
                      style={{ rotate: ROTATIONS[idx % ROTATIONS.length] * 0.7 }}
                      onClick={() =>
                        openPhotoViewer(
                          CHAPTER_PHOTOS[openChapter.id] || [],
                          idx,
                          openChapter.title
                        )
                      }
                      aria-label={`Open photo ${idx + 1} in ${openChapter.title}`}
                      className="polaroid group relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                    >
                      <div
                        className={`${openChapter.tapeClass} pointer-events-none absolute -top-2.5 left-1/2 z-10 h-4 w-12 -translate-x-1/2 rounded-[1px] opacity-80`}
                      />
                      <div className="aspect-[3/4] overflow-hidden rounded-[2px] bg-[#F5EADC]">
                        <SafePhoto
                          photo={photo}
                          alt={`${openChapter.title} ${idx + 1}`}
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <span className="mt-2 block text-center font-hand text-base text-burgundy/85">
                        moment {String(idx + 1).padStart(2, '0')}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Lightbox */}
      <Lightbox
        photos={lightboxState?.photos ?? []}
        currentIndex={lightboxState?.index ?? null}
        chapterTitle={lightboxState?.title}
        onClose={() => setLightboxState(null)}
        onChangeIndex={(index) =>
          setLightboxState((prev) => (prev ? { ...prev, index } : null))
        }
      />
    </section>
  );
};
