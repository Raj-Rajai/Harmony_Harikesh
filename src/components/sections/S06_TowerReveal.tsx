import Image from 'next/image';
import { MEDIA } from '@/lib/constants';

export default function S06_TowerReveal() {
  return (
    <section
      id="tower-reveal"
      data-section="tower-reveal"
      aria-labelledby="tower-reveal-heading"
      className="relative w-full h-svh min-h-[560px] overflow-hidden bg-[#FAF7F2]"
    >
      {/*
        Tower reveal layer. Fully visible in the markup (for no-JS, SEO and reduced motion);
        CinematicScrollController sets the starting circle mask and expands it on scroll.
      */}
      <div className="tower-reveal-mask relative w-full h-full overflow-hidden will-change-transform">
        <div className="relative w-full h-full scale-105 tower-img-container">
          <Image
            src={MEDIA.towers.front}
            alt="Harmony Harikesh — the three iconic towers"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 pb-10 md:pb-16 z-20">
          <div className="content-max">
            <div className="inline-block px-3 py-1 rounded-full bg-[#C09A6B] text-[#1A1A1A] text-[9px] sm:text-[10px] tracking-[0.25em] uppercase font-mono font-medium mb-4">
              Act 01 — The Elevation
            </div>
            <h2
              id="tower-reveal-heading"
              className="heading-editorial text-white text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-tight max-w-3xl"
            >
              Three Iconic Towers, <br />
              <span className="italic font-light text-[#E6CFA8]">One Singular Skyline.</span>
            </h2>
            <p className="text-white/75 text-sm sm:text-base font-light tracking-wide max-w-xl mt-4">
              Standing tall at Science City Road — 31 storeys of refined vertical grandeur.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
