'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { MEDIA } from '@/lib/constants';

/**
 * Urvashi Rautela campaign film.
 * Auto-plays muted while at least 5% of the window is on screen and pauses otherwise.
 * Viewers can pause (respected until they press play again) and turn sound on.
 */
export default function S02_CampaignArtwork() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [hasPlayed, setHasPlayed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Reduced motion: never autoplay; the viewer starts the film themselves.
    if (reduce) userPausedRef.current = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.05) {
          if (video.paused && !userPausedRef.current) video.play().catch(() => {});
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: [0, 0.05, 0.1] }
    );
    observer.observe(video);

    const onPlay = () => {
      setPlaying(true);
      setHasPlayed(true);
    };
    const onPause = () => setPlaying(false);
    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);

    return () => {
      observer.disconnect();
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      video.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (!video.muted && video.paused) {
      userPausedRef.current = false;
      video.play().catch(() => {});
    }
  };

  return (
    <section
      id="campaign-video"
      data-section="campaign-video"
      aria-label="Campaign film featuring Urvashi Rautela"
      className="relative w-full min-h-[85vh] md:min-h-screen bg-[#070A10] flex items-center justify-center py-10 md:py-16 px-3 sm:px-6 md:px-8"
    >
      {/* Soft gold glow behind the window for depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(55%_45%_at_50%_50%,rgba(192,154,107,0.16),transparent_70%)]"
      />

      <div className="video-window-container relative w-full max-w-[1520px] aspect-[16/9] max-h-[86vh] rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 shadow-[0_25px_70px_rgba(0,0,0,0.85)] bg-black will-change-transform">
        <video
          ref={videoRef}
          src={MEDIA.urvashiVideo}
          className="video-player-element absolute inset-0 w-full h-full object-cover object-center will-change-transform"
          muted
          playsInline
          loop
          preload="metadata"
          aria-label="Harmony Harikesh campaign film with Urvashi Rautela"
        />
        {/* Optimised poster, faded out once the film is playing */}
        <Image
          src={MEDIA.campaignArtwork}
          alt=""
          fill
          className={`object-cover object-center pointer-events-none transition-opacity duration-700 ${hasPlayed ? 'opacity-0' : 'opacity-100'}`}
          sizes="(max-width: 1520px) 100vw, 1520px"
        />

        {/* Cinematic vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none" />

        {/* Live badge */}
        <div className="video-live-badge absolute top-4 sm:top-8 left-4 sm:left-10 z-20 pointer-events-none flex items-center gap-2 px-3 py-1.5 rounded-full glass-dark">
          <span className={`w-2 h-2 rounded-full ${playing ? 'bg-red-500 animate-pulse' : 'bg-white/50'}`} />
          <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-white uppercase">
            Cinematic Campaign Preview
          </span>
        </div>

        {/* Player controls */}
        <div className="absolute bottom-3 sm:bottom-6 right-3 sm:right-6 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full glass-dark text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors"
            aria-label={playing ? 'Pause campaign film' : 'Play campaign film'}
          >
            {playing ? (
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 translate-x-px" aria-hidden="true">
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            )}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            className="h-10 sm:h-11 px-4 rounded-full glass-dark text-white flex items-center gap-2 hover:bg-white hover:text-black transition-colors"
            aria-pressed={!muted}
            aria-label={muted ? 'Turn sound on' : 'Mute sound'}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="w-4 h-4" aria-hidden="true">
              <path strokeLinejoin="round" d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
              {muted ? (
                <path strokeLinecap="round" d="M16 9.5l5 5m0-5l-5 5" />
              ) : (
                <path strokeLinecap="round" d="M15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11" />
              )}
            </svg>
            <span className="hidden sm:inline text-[10px] tracking-[0.2em] uppercase">{muted ? 'Sound On' : 'Mute'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
