import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Heart } from 'lucide-react';
import type { PhotoItem } from '../data/photoManifest';

interface LightboxProps {
  photos: PhotoItem[];
  currentIndex: number | null;
  chapterTitle?: string;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  photos,
  currentIndex,
  chapterTitle,
  onClose,
  onChangeIndex,
}) => {
  const touchStartX = useRef<number | null>(null);
  const [imgError, setImgError] = useState(false);

  const isOpen = currentIndex !== null && photos.length > 0;
  const current = isOpen ? photos[currentIndex] : null;

  useEffect(() => {
    setImgError(false);
  }, [currentIndex, current?.src]);

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((currentIndex + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, currentIndex, photos.length, onClose, onChangeIndex]);

  const handlePrev = () => {
    if (currentIndex === null) return;
    onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    if (currentIndex === null) return;
    onChangeIndex((currentIndex + 1) % photos.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 45) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && current && currentIndex !== null && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#2E1A20]/90 p-3 backdrop-blur-md sm:p-6"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="fixed right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 bg-burgundy/75 text-ivory shadow-lg transition hover:bg-burgundy focus:outline-none focus-visible:ring-2 focus-visible:ring-butter"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Previous button */}
          {photos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous photo"
              className="fixed left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 bg-burgundy/70 text-ivory shadow-lg transition hover:bg-burgundy sm:left-6 sm:h-12 sm:w-12 focus:outline-none focus-visible:ring-2 focus-visible:ring-butter"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          {/* Next button */}
          {photos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next photo"
              className="fixed right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 bg-burgundy/70 text-ivory shadow-lg transition hover:bg-burgundy sm:right-6 sm:h-12 sm:w-12 focus:outline-none focus-visible:ring-2 focus-visible:ring-butter"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}

          {/* Polaroid image card */}
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="paper-card relative flex max-h-[90vh] w-full max-w-3xl flex-col items-center rounded-md p-3 pb-5 shadow-2xl sm:p-4 sm:pb-6"
          >
            <div className="relative flex max-h-[72vh] w-full items-center justify-center overflow-hidden rounded-sm bg-[#F5EADC]">
              {!imgError ? (
                <img
                  src={current.src}
                  alt={`${chapterTitle ?? 'Memory'} ${currentIndex + 1}`}
                  onError={() => setImgError(true)}
                  className="max-h-[72vh] w-auto max-w-full object-contain"
                />
              ) : (
                <div className="flex h-64 w-full flex-col items-center justify-center gap-2 px-6 text-center text-burgundy/75">
                  <Heart className="h-8 w-8 text-rose" />
                  <p className="font-hand text-2xl">A precious memory</p>
                  <p className="text-xs text-ink/60">
                    This photograph could not be displayed right now.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-3 flex w-full items-center justify-between px-1 sm:mt-4">
              <div className="min-w-0">
                <p className="truncate font-hand text-xl font-semibold text-burgundy sm:text-2xl">
                  {chapterTitle || 'Our little memory'}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-blush/80 px-3 py-1 text-xs font-medium text-burgundy">
                {currentIndex + 1} / {photos.length}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
