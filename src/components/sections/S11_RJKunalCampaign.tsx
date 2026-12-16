import Image from 'next/image';
import CampaignVideo from '@/components/CampaignVideo';
import { MEDIA } from '@/lib/constants';

export default function S11_RJKunalCampaign() {
  const { rjKunal } = MEDIA.campaigns;

  return (
    <section
      id="rj-kunal"
      data-section="rj-kunal-campaign"
      aria-labelledby="rj-kunal-heading"
      className="relative z-20 bg-surface section-padding overflow-hidden"
    >
      <div className="content-max">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Editorial copy */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 border border-[#E0D8CC] text-[10px] tracking-[0.22em] uppercase text-[#2C2C2C] mb-8">
              <span className="text-accent-ink" aria-hidden="true">✦</span>
              Official Brand Campaign · Campaign 01
            </span>
            <h2 id="rj-kunal-heading" className="sr-only">
              RJ Kunal × Harmony Harikesh
            </h2>
            <figure>
              <blockquote className="heading-editorial text-4xl sm:text-5xl lg:text-6xl text-[#2C2C2C] leading-[1.05]">
                &ldquo;Ek Ghar ane Luxury Address{' '}
                <span className="italic text-accent-ink">Vachche No Difference.&rdquo;</span>
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4 text-[11px] tracking-[0.22em] uppercase text-muted">
                <span className="w-10 h-px bg-[#C09A6B]" aria-hidden="true" />
                RJ Kunal × Harmony Harikesh
              </figcaption>
            </figure>

            {/* Campaign stills */}
            <ul className="grid grid-cols-3 gap-2 sm:gap-3 mt-10 max-w-lg">
              {rjKunal.stills.slice(0, 3).map((still, i) => (
                <li key={still} className="media-frame media-zoom relative aspect-[4/5] rounded-[var(--radius-sm)]">
                  <Image
                    src={still}
                    alt={`RJ Kunal campaign frame ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 30vw, 160px"
                  />
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#enquire" className="btn btn-dark">
                Book a Site Visit
              </a>
              <a href="#gallery" className="btn btn-outline">
                Explore the Gallery
              </a>
            </div>
          </div>

          {/* Film + portrait composition */}
          <div className="lg:col-span-6 order-1 lg:order-2 relative flex justify-center lg:justify-end">
            <div className="hidden sm:block absolute left-0 lg:left-4 bottom-[-2rem] w-[36%] aspect-[3/4] media-frame rounded-[var(--radius-md)] border-[6px] border-[#F3EDE4] shadow-[var(--shadow-lift)] z-10 rotate-[-3deg]">
              <Image
                src={rjKunal.hero}
                alt="RJ Kunal at Harmony Harikesh"
                fill
                className="object-cover"
                sizes="220px"
              />
            </div>
            <CampaignVideo
              src={rjKunal.video}
              poster={rjKunal.stills[4]}
              title="RJ Kunal × Harmony Harikesh campaign film"
              className="sm:mr-4 lg:mr-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
