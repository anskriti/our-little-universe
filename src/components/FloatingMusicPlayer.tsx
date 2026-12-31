import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Pause,
  Play,
  Volume2,
  VolumeX,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Music2,
} from 'lucide-react';
import { SONG } from '../data/content';

export interface MusicPlayerHandle {
  playFromGesture: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        options: {
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayer }) => void;
            onStateChange?: (event: { data: number }) => void;
            onError?: (event: { data: number }) => void;
          };
        }
      ) => YTPlayer;
      PlayerState: {
        UNSTARTED: number;
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
        BUFFERING: number;
        CUED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  setVolume: (vol: number) => void;
  getPlayerState: () => number;
  destroy: () => void;
}

export const FloatingMusicPlayer = forwardRef<MusicPlayerHandle, { visible: boolean }>(
  ({ visible }, ref) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const playerRef = useRef<YTPlayer | null>(null);
    const pendingPlayRef = useRef(false);

    const [isReady, setIsReady] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [autoplayBlocked, setAutoplayBlocked] = useState(false);
    const [showVideo, setShowVideo] = useState(false);
    const [hasInteracted, setHasInteracted] = useState(false);

    const attemptPlay = useCallback(() => {
      const player = playerRef.current;
      if (!player) {
        pendingPlayRef.current = true;
        return;
      }
      try {
        setAutoplayBlocked(false);
        player.unMute?.();
        setIsMuted(false);
        player.setVolume?.(70);
        player.playVideo();

        // Check after a moment if playback was blocked by browser autoplay policy
        window.setTimeout(() => {
          try {
            const state = player.getPlayerState?.();
            if (state !== 1 && state !== 3) {
              setAutoplayBlocked(true);
              setShowVideo(true);
            }
          } catch {
            // ignore
          }
        }, 1600);
      } catch {
        setAutoplayBlocked(true);
      }
    }, []);

    useImperativeHandle(
      ref,
      () => ({
        playFromGesture: () => {
          setHasInteracted(true);
          setShowVideo(true);
          attemptPlay();
        },
      }),
      [attemptPlay]
    );

    useEffect(() => {
      let cancelled = false;

      const initPlayer = () => {
        if (cancelled || !containerRef.current || !window.YT?.Player || playerRef.current) {
          return;
        }
        try {
          playerRef.current = new window.YT.Player(containerRef.current, {
            videoId: SONG.videoId,
            playerVars: {
              autoplay: 0,
              controls: 1,
              rel: 0,
              modestbranding: 1,
              playsinline: 1,
              loop: 1,
              playlist: SONG.videoId,
              origin: window.location.origin,
            },
            events: {
              onReady: () => {
                if (cancelled) return;
                setIsReady(true);
                if (pendingPlayRef.current) {
                  pendingPlayRef.current = false;
                  attemptPlay();
                }
              },
              onStateChange: (event) => {
                if (cancelled) return;
                // 1 = PLAYING, 2 = PAUSED, 0 = ENDED, 3 = BUFFERING
                if (event.data === 1) {
                  setIsPlaying(true);
                  setAutoplayBlocked(false);
                } else if (event.data === 2 || event.data === 0) {
                  setIsPlaying(false);
                }
              },
              onError: () => {
                if (cancelled) return;
                setHasError(true);
                setIsPlaying(false);
                setShowVideo(false);
              },
            },
          });
        } catch {
          setHasError(true);
        }
      };

      if (window.YT?.Player) {
        initPlayer();
      } else {
        const existingScript = document.querySelector<HTMLScriptElement>(
          'script[src="https://www.youtube.com/iframe_api"]'
        );
        const prevCallback = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          prevCallback?.();
          initPlayer();
        };
        if (!existingScript) {
          const script = document.createElement('script');
          script.src = 'https://www.youtube.com/iframe_api';
          script.async = true;
          script.onerror = () => {
            if (!cancelled) setHasError(true);
          };
          document.head.appendChild(script);
        }
      }

      return () => {
        cancelled = true;
        try {
          playerRef.current?.destroy();
        } catch {
          // ignore
        }
        playerRef.current = null;
      };
    }, [attemptPlay]);

    const handleTogglePlay = () => {
      setHasInteracted(true);
      const player = playerRef.current;
      if (!player || hasError) {
        window.open(SONG.youtubeMusicUrl, '_blank', 'noopener,noreferrer');
        return;
      }
      try {
        if (isPlaying) {
          player.pauseVideo();
        } else {
          setAutoplayBlocked(false);
          player.playVideo();
        }
      } catch {
        setAutoplayBlocked(true);
      }
    };

    const handleToggleMute = () => {
      const player = playerRef.current;
      if (!player) return;
      try {
        if (isMuted) {
          player.unMute();
          setIsMuted(false);
        } else {
          player.mute();
          setIsMuted(true);
        }
      } catch {
        // ignore
      }
    };

    return (
      <div
        className={`fixed bottom-3 right-3 z-40 flex flex-col items-end gap-2 transition-all duration-500 sm:bottom-5 sm:right-5 ${
          visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
        }`}
        aria-label="Music player"
      >
        {/* Expandable official YouTube embed card — stays mounted so song never restarts */}
      <div
        className={`overflow-hidden rounded-2xl border border-rose/45 bg-ivory/95 shadow-warm backdrop-blur-md transition-all duration-300 ${
          showVideo
            ? 'h-[168px] w-[264px] p-2 opacity-100 sm:h-[180px] sm:w-[290px]'
            : 'pointer-events-none h-[1px] w-[1px] overflow-hidden opacity-0'
        }`}
      >
          <div className="mb-1 flex items-center justify-between px-1">
            <span className="text-[11px] font-medium text-burgundy">
              Now playing on YouTube
            </span>
            <a
              href={SONG.youtubeMusicUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[10px] text-terracotta hover:underline"
            >
              YouTube Music <ExternalLink className="h-2.5 w-2.5" />
            </a>
          </div>
          <div className="relative h-[132px] w-full overflow-hidden rounded-xl bg-burgundy/10 sm:h-[144px]">
            <div ref={containerRef} className="h-full w-full" />
          </div>
        </div>

        {/* Fallback prompt badge if autoplay was blocked or unavailable */}
        <AnimatePresence>
          {(hasError || (autoplayBlocked && hasInteracted && !isPlaying)) && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="paper-card flex max-w-[275px] items-center gap-2 rounded-2xl border border-terracotta/35 px-3.5 py-2 text-xs text-ink shadow-paper"
            >
              {hasError ? (
                <a
                  href={SONG.youtubeMusicUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-burgundy hover:underline"
                >
                  <Music2 className="h-3.5 w-3.5 text-terracotta" />
                  <span>Open on YouTube Music ❤️</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="inline-flex items-center gap-1.5 font-medium text-burgundy hover:text-terracotta"
                >
                  <Play className="h-3.5 w-3.5 fill-current text-terracotta" />
                  <span>Play our song ❤️</span>
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Floating Vinyl Control Pill */}
        <div className="flex items-center gap-2.5 rounded-full border border-rose/50 bg-ivory/92 py-1.5 pl-2 pr-2.5 shadow-[0_12px_30px_-10px_rgba(113,61,75,0.34)] backdrop-blur-md">
          {/* Rotating vinyl disc */}
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? 'Pause song' : 'Play our song'}
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#3B2128] via-[#5C323E] to-[#2C181E] shadow-inner focus:outline-none focus-visible:ring-2 focus-visible:ring-butter"
          >
            <span
              className={`flex h-full w-full items-center justify-center rounded-full ${
                isPlaying ? 'animate-vinyl' : ''
              }`}
            >
              <span className="h-8 w-8 rounded-full border border-white/15 flex items-center justify-center">
                <span className="h-4 w-4 rounded-full bg-gradient-to-br from-butter to-sunset flex items-center justify-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-ivory" />
                </span>
              </span>
            </span>
          </button>

          {/* Track details */}
          <div className="min-w-0 max-w-[140px] sm:max-w-[170px]">
            <p className="truncate font-serif text-sm font-semibold leading-tight text-burgundy">
              {SONG.title}
            </p>
            <p className="truncate text-[10px] text-ink/70">
              {hasError
                ? 'Tap to open YouTube Music'
                : !isReady
                ? 'Loading our song...'
                : isPlaying
                ? `${SONG.artist} • playing`
                : SONG.artist}
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-burgundy text-ivory transition hover:bg-terracotta focus:outline-none focus-visible:ring-2 focus-visible:ring-butter"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
              )}
            </button>

            <button
              type="button"
              onClick={handleToggleMute}
              disabled={hasError || !isReady}
              aria-label={isMuted ? 'Unmute' : 'Mute'}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-rose/40 bg-white/70 text-burgundy transition hover:bg-blush/70 disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
            >
              {isMuted ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowVideo((v) => !v)}
              aria-label={showVideo ? 'Hide YouTube player' : 'Show YouTube player'}
              title={showVideo ? 'Minimize player' : 'Show YouTube video'}
              className="flex h-7 w-7 items-center justify-center rounded-full text-ink/65 transition hover:bg-butter/50 hover:text-burgundy focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
            >
              {showVideo ? (
                <ChevronDown className="h-3.5 w-3.5" />
              ) : (
                <ChevronUp className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }
);

FloatingMusicPlayer.displayName = 'FloatingMusicPlayer';
