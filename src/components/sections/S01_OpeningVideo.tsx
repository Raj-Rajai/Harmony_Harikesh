import Image from 'next/image';
import { CONTACT, MEDIA, SITE } from '@/lib/constants';

export default function S01_Hero() {
  return (
    <section
      id="hero"
      data-section="hero"
      aria-label="Introduction"
      className="relative w-full h-svh min-h-[640px] overflow-hidden bg-[#1A1A1A] text-white"
    >
      {/* Background architectural hero image (parallax hook: .hero-bg-container) */}
      <div className="hero-bg-container absolute inset-0 w-full h-full scale-105 will-change-transform">
        <Image
          src={MEDIA.towers.front}
          alt="Harmony Harikesh — three 31-storey towers at Science City Road, Ahmedabad"
          fill
          className="object-cover object-center"
          sizes="100vw"
          preload
          fetchPriority="high"
        />
        {/* Atmospheric gradients for legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/80 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/10 to-transparent pointer-events-none" />
      </div>

      {/* Architectural grid & framing lines */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="h-full w-full max-w-[1400px] mx-auto px-6 md:px-12 flex justify-between border-x border-white/5">
          <div className="w-px h-full bg-white/5 hidden lg:block" />
          <div className="w-px h-full bg-white/5 hidden lg:block" />
        </div>
      </div>

      {/* Hero plate */}
      <div className="relative z-10 h-full flex flex-col justify-between pt-[calc(var(--header-h)+1.5rem)] pb-8 md:pb-12 content-max">
        {/* Top metadata bar */}
        <div className="flex justify-between items-start text-white/70 text-[10px] sm:text-[11px] tracking-[0.25em] uppercase font-mono">
          <span className="flex items-center gap-2">
            <span className="relative flex w-1.5 h-1.5">
              <span className="absolute inset-0 rounded-full bg-[#C09A6B] animate-ping opacity-60" />
              <span className="relative w-1.5 h-1.5 rounded-full bg-[#C09A6B]" />
            </span>
            Science City Road, Ahmedabad
          </span>
          <span className="hidden sm:inline">31-Storey Sky Living</span>
        </div>

        {/* Headline composition */}
        <div className="max-w-4xl">
          <p className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full glass mb-6">
            <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.2em] uppercase text-[#E6CFA8]">
              Gujarat&apos;s First Iconic Residential Landmark
            </span>
          </p>

          <h1 className="heading-editorial text-[2.9rem] leading-[1.02] sm:text-6xl md:text-7xl lg:text-8xl text-white font-normal tracking-tight mb-6">
            Harmony <br className="hidden sm:block" />
            <span className="italic font-light text-[#E6CFA8]">Harikesh</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-white/80 font-light max-w-2xl leading-relaxed mb-8">
            An architectural marvel of 31-storey towers crafted for pure spatial volume,
            suspended skywalks, and 360° panoramic skies over Ahmedabad.
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8">
            <a href="#enquire" className="btn btn-primary">
              Book a Private Viewing
              <ArrowIcon />
            </a>
            <a href={`tel:${CONTACT.phone}`} className="btn btn-glass">
              Call {CONTACT.phoneDisplay}
            </a>
          </div>

          {/* Feature badges */}
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-5 border-t border-white/15 text-[11px] sm:text-xs text-white/80 tracking-[0.18em] uppercase">
            {[SITE.type, SITE.features[0], 'Suspended Skywalk', SITE.status].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-[#C09A6B]" aria-hidden="true" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom bar & scroll prompt */}
        <div className="relative flex justify-between items-end pt-5 border-t border-white/10">
          <div className="text-[10px] font-mono tracking-widest text-white/55 uppercase">
            RERA: {SITE.rera}
          </div>

          <a
            href="#campaign-video"
            className="absolute left-1/2 -translate-x-1/2 bottom-0 flex flex-col items-center gap-3 text-white/75 hover:text-white text-[10px] tracking-[0.2em] uppercase transition-colors"
          >
            <span>Scroll to Explore</span>
            <span className="scroll-cue-line" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg className="btn-arrow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
    </svg>
  );
}
