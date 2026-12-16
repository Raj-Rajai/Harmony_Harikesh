'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';

interface CampaignVideoProps {
  src: string;
  poster?: string;
  /** Accessible name, e.g. "RJ Kunal campaign film". */
  title: string;
  className?: string;
}

/**
 * Vertical (9:16) campaign film.
 * Shows a poster with a large play button; nothing is downloaded until the viewer presses play.
 * Native controls take over once playback starts. Other campaign films pause when one starts.
 */
export default function CampaignVideo({ src, poster, title, className = '' }: CampaignVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    const video = videoRef.current;
    if (!video) return;
    setStarted(true);
    video.play().catch(() => {});
  };

  const pauseOthers = () => {
    document.querySelectorAll<HTMLVideoElement>('video[data-campaign-film]').forEach((v) => {
      if (v !== videoRef.current && !v.paused) v.pause();
    });
  };

  return (
    <div
      className={`group relative w-full max-w-[440px] aspect-[9/16] bg-[#1A1A1A] overflow-hidden rounded-[var(--radius-md)] shadow-[var(--shadow-lift)] ${className}`}
    >
      {/* Optimised, lazy-loaded poster (a <video poster> would download the full-size JPEG eagerly) */}
      {poster && !started && (
        <Image src={poster} alt="" fill className="object-cover" sizes="(max-width: 480px) 90vw, 440px" />
      )}
      <video
        ref={videoRef}
        src={src}
        className="w-full h-full object-cover"
        controls={started}
        preload="none"
        hidden={!started}
        playsInline
        data-campaign-film
        aria-label={title}
        onPlay={() => {
          setStarted(true);
          pauseOthers();
        }}
      />

      {!started && (
        <button
          type="button"
          onClick={start}
          className="absolute inset-0 flex flex-col items-center justify-end gap-4 pb-10 bg-gradient-to-t from-black/70 via-black/10 to-transparent text-white"
          aria-label={`Play ${title}`}
        >
          <span className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-white/90 text-[#1A1A1A] shadow-[0_10px_40px_rgba(0,0,0,0.35)] flex items-center justify-center transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-110">
            <span className="absolute inset-0 rounded-full border border-white animate-ping opacity-40" aria-hidden="true" />
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 translate-x-0.5" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
          </span>
          <span className="relative text-[10px] tracking-[0.25em] uppercase text-white/90">Watch the Film</span>
        </button>
      )}
    </div>
  );
}
