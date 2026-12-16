import { SITE } from '@/lib/constants';

export default function S08_UrvashiReturns() {
  return (
    <section
      id="urvashi-returns"
      data-section="urvashi-returns"
      aria-label="Chapter 02 — The living experience"
      className="relative w-full h-[130vh] overflow-hidden bg-[#FAF7F2]"
    >
      {/* Chapter interlude between the architecture and the residences */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center pointer-events-none">
        {/* Soft architectural rings for depth */}
        <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
          <div className="w-[70vmin] h-[70vmin] rounded-full border border-[#E0D8CC]" />
          <div className="absolute w-[46vmin] h-[46vmin] rounded-full border border-[#E0D8CC]/70" />
          <div className="absolute w-[110vmin] h-[110vmin] rounded-full border border-[#E0D8CC]/50" />
        </div>

        <div className="return-backdrop-text relative text-center px-6 max-w-3xl">
          <span className="eyebrow justify-center mb-5">Chapter 02 — The Living Experience</span>
          <p className="heading-editorial text-4xl md:text-6xl text-[#2C2C2C] font-light">
            Crafted for Unmatched <span className="italic text-accent-ink">Everyday Grandeur</span>
          </p>
          <p className="mt-6 text-[11px] tracking-[0.25em] uppercase text-muted">
            {SITE.type} · {SITE.features[0]} · {SITE.status}
          </p>
        </div>
      </div>
    </section>
  );
}
