import Image from 'next/image';
import { HIGHLIGHTS, MEDIA } from '@/lib/constants';

export default function S07_Architecture() {
  return (
    <section
      id="architecture"
      data-section="architecture"
      aria-labelledby="architecture-heading"
      className="relative bg-[#FAF7F2] text-[#2C2C2C] overflow-hidden"
    >
      {/* ── Section Header ────────────────────────────── */}
      <div className="content-max pt-24 md:pt-32 pb-12 md:pb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E0D8CC] pb-10">
          <div>
            <span className="eyebrow mb-4">Fig. 02 — Architectural Manifesto</span>
            <h2 id="architecture-heading" className="heading-editorial text-4xl sm:text-5xl md:text-7xl text-[#2C2C2C] font-normal tracking-tight">
              The <span className="italic text-accent-ink">Architecture</span>
            </h2>
          </div>
          <p className="text-lead max-w-md">
            Three 31-storey monolithic towers linked by Gujarat&apos;s first iconic suspended skywalk,
            crafted for boundless light, airflow, and spatial generosity.
          </p>
        </div>

        {/* Key figures */}
        <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px bg-[#E0D8CC] border border-[#E0D8CC] mt-10 rounded-[var(--radius-md)] overflow-hidden">
          {HIGHLIGHTS.map((h) => (
            <div key={h.label} className="bg-[#FAF7F2] px-5 py-6 md:py-8 flex flex-col gap-1 last:col-span-2 sm:last:col-span-1">
              <dt className="order-2 text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-muted">{h.label}</dt>
              <dd className="order-1 heading-editorial text-3xl md:text-4xl text-[#2C2C2C]">{h.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* ── Visual Journey: Act 1 — The Sculpted Silhouette ── */}
      <div className="arch-journey-stage relative w-full my-12 md:my-20" data-stage="1">
        <div className="content-max">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Visual Frame */}
            <div className="lg:col-span-8 arch-visual-frame media-frame relative aspect-[16/10] sm:aspect-[21/10] rounded-[var(--radius-md)] shadow-[var(--shadow-lift)]">
              <Image
                src={MEDIA.towers.angled}
                alt="Harmony Harikesh — Angled perspective of 31-storey towers"
                fill
                className="arch-img object-cover object-center will-change-transform"
                sizes="(max-width: 1024px) 100vw, 70vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              <span className="absolute bottom-4 left-6 text-[10px] font-mono tracking-widest text-white/85 uppercase">
                PERSPECTIVE 01 — ANGLED FACADE ELEVATION
              </span>
            </div>

            {/* Content Plate */}
            <div className="lg:col-span-4 arch-content-plate space-y-4">
              <div className="w-8 h-px bg-[#C09A6B]" aria-hidden="true" />
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-accent-ink block">
                STATURE & FORM
              </span>
              <h3 className="heading-editorial text-2xl sm:text-3xl text-[#2C2C2C] font-normal leading-snug">
                31 Storeys of Uncompromising Stature
              </h3>
              <p className="text-sm text-muted font-light leading-relaxed">
                Rising decisively over Science City Road, the towers boast clean vertical striations 
                and recessed glass balconies that frame unobstructed 360° horizon views across Ahmedabad.
              </p>
              <div className="pt-2 flex items-center gap-6 text-[11px] font-mono text-[#2C2C2C]/70">
                <div>
                  <span className="block text-accent-ink heading-editorial text-2xl">31</span>
                  <span>Storeys</span>
                </div>
                <div className="w-px h-6 bg-[#E0D8CC]" />
                <div>
                  <span className="block text-accent-ink heading-editorial text-2xl">3</span>
                  <span>Towers</span>
                </div>
                <div className="w-px h-6 bg-[#E0D8CC]" />
                <div>
                  <span className="block text-accent-ink heading-editorial text-2xl">360°</span>
                  <span>Airspace</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Visual Journey: Act 2 — The Volumetric Arrival ── */}
      <div className="arch-journey-stage relative w-full my-16 md:my-28 bg-[#F3EDE4] py-16 md:py-24" data-stage="2">
        <div className="content-max">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Content Plate (Left on Desktop) */}
            <div className="lg:col-span-4 arch-content-plate space-y-4 order-2 lg:order-1">
              <div className="w-8 h-px bg-[#C09A6B]" aria-hidden="true" />
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-accent-ink block">
                THE ARRIVAL
              </span>
              <h3 className="heading-editorial text-2xl sm:text-3xl text-[#2C2C2C] font-normal leading-snug">
                Volumetric Grandeur &amp; Textured Craft
              </h3>
              <p className="text-sm text-muted font-light leading-relaxed">
                Step into a grand entrance foyer defined by soaring double-height proportions, 
                woven bronze metallic screens, and acoustic serenity that separates the city from home.
              </p>
              <div className="p-5 card">
                <span className="text-[10px] font-mono uppercase tracking-widest text-muted block mb-1">
                  ARRIVAL EXPERIENCE
                </span>
                <p className="text-xs text-[#2C2C2C] italic">
                  &ldquo;A tranquil architectural prelude designed to welcome you home with quiet authority.&rdquo;
                </p>
              </div>
            </div>

            {/* Visual Frame */}
            <div className="lg:col-span-8 arch-visual-frame media-frame relative aspect-[16/10] sm:aspect-[21/10] rounded-[var(--radius-md)] shadow-[var(--shadow-lift)] order-1 lg:order-2">
              <Image
                src={MEDIA.architecture.entrance}
                alt="Harmony Harikesh — Grand entrance foyer interior"
                fill
                className="arch-img object-cover object-center will-change-transform"
                sizes="(max-width: 1024px) 100vw, 70vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              <span className="absolute bottom-4 left-6 text-[10px] font-mono tracking-widest text-white/85 uppercase">
                PERSPECTIVE 02 — THE ENTRANCE FOYER
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Visual Journey: Act 3 — Curated Social Solitude ── */}
      <div className="arch-journey-stage relative w-full my-16 md:my-28" data-stage="3">
        <div className="content-max">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Visual Frame */}
            <div className="lg:col-span-8 arch-visual-frame media-frame relative aspect-[16/10] sm:aspect-[21/10] rounded-[var(--radius-md)] shadow-[var(--shadow-lift)]">
              <Image
                src={MEDIA.architecture.clubhouse}
                alt="Harmony Harikesh — Exclusive private clubhouse lounge"
                fill
                className="arch-img object-cover object-center will-change-transform"
                sizes="(max-width: 1024px) 100vw, 70vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              <span className="absolute bottom-4 left-6 text-[10px] font-mono tracking-widest text-white/85 uppercase">
                PERSPECTIVE 03 — THE RESIDENTS&apos; CLUBHOUSE LOUNGE
              </span>
            </div>

            {/* Content Plate */}
            <div className="lg:col-span-4 arch-content-plate space-y-4">
              <div className="w-8 h-px bg-[#C09A6B]" aria-hidden="true" />
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-accent-ink block">
                HOSPITALITY &amp; LEISURE
              </span>
              <h3 className="heading-editorial text-2xl sm:text-3xl text-[#2C2C2C] font-normal leading-snug">
                The Private Clubhouse Sanctuary
              </h3>
              <p className="text-sm text-muted font-light leading-relaxed">
                An evening retreat bathed in warm architectural lighting. Deep velvet armchairs, 
                bespoke walnut millwork, and private hosting lounges crafted for meaningful gatherings.
              </p>
              <ul className="space-y-2 pt-2 text-xs text-[#2C2C2C]/80">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C09A6B]" aria-hidden="true" />
                  <span>Private Entertainment Suites</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C09A6B]" aria-hidden="true" />
                  <span>Dedicated Fitness &amp; Wellness Floor</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C09A6B]" aria-hidden="true" />
                  <span>Bespoke Indoor Sports Arena</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ── Visual Journey: Act 4 — Suspended Skywalk & Sky Living ── */}
      <div className="arch-journey-stage relative w-full my-16 md:my-28 bg-[#1A1A1A] text-white py-20 md:py-32" data-stage="4">
        <div className="content-max">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-block px-3 py-1 rounded-full bg-[#C09A6B] text-[#1A1A1A] text-[10px] tracking-[0.25em] uppercase font-mono font-medium mb-4">
              ICONIC ENGINEERING
            </div>
            <h3 className="heading-editorial text-3xl sm:text-4xl md:text-5xl font-normal leading-tight mb-4">
              Suspended Skywalk &amp; Sky Deck
            </h3>
            <p className="text-sm md:text-base text-white/75 font-light leading-relaxed">
              Gujarat&apos;s first architectural skywalk suspended hundreds of feet in the air, 
              connecting the three towers into a single panoramic rooftop lifestyle destination.
            </p>
          </div>

          {/* Full Panoramic Visual Frame */}
          <div className="arch-visual-frame media-frame relative w-full aspect-[4/3] sm:aspect-[24/9] rounded-[var(--radius-md)] shadow-2xl border border-white/10">
            <Image
              src={MEDIA.architecture.skyDeck}
              alt="Harmony Harikesh — Aerial perspective of suspended sky deck and amenities"
              fill
              className="arch-img object-cover object-center will-change-transform"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-5 right-5 sm:bottom-6 sm:left-8 sm:right-8 flex justify-between items-end text-white/85 text-[10px] font-mono tracking-widest uppercase">
              <span>PERSPECTIVE 04 — AERIAL SKY DECK AMENITIES</span>
              <span className="hidden sm:inline">ELEVATED LIFESTYLE HORIZONS</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Visual Journey: Act 5 — The Skyline Climax ── */}
      <div className="arch-journey-stage relative w-full mt-16 md:mt-24 mb-12" data-stage="5">
        <div className="content-max">
          <div className="arch-visual-frame media-frame relative w-full aspect-[4/5] sm:aspect-[24/9] rounded-[var(--radius-md)] shadow-[var(--shadow-lift)]">
            <Image
              src={MEDIA.towers.skyline}
              alt="Harmony Harikesh — Skyline view at Science City Road"
              fill
              className="arch-img object-cover object-center will-change-transform"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-12 max-w-2xl text-white">
              <span className="text-[10px] font-mono tracking-[0.2em] text-[#C09A6B] uppercase block mb-2">
                PERSPECTIVE 05 — THE COMPLETE ENSEMBLE
              </span>
              <h3 className="heading-editorial text-2xl sm:text-4xl font-normal leading-snug">
                Redefining the Science City Skyline
              </h3>
              <p className="text-sm text-white/80 font-light mt-2 max-w-lg">
                4 BHK Sky Living with dual living room layouts designed for generations of elevated comfort.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
