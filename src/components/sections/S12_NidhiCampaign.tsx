import Image from 'next/image';
import CampaignVideo from '@/components/CampaignVideo';
import { MEDIA, SITE } from '@/lib/constants';

export default function S12_NidhiCampaign() {
  const { nidhi } = MEDIA.campaigns;

  return (
    <section
      id="nidhi"
      data-section="nidhi-campaign"
      aria-labelledby="nidhi-heading"
      className="relative z-20 bg-background section-padding overflow-hidden"
    >
      <div className="content-max">
        {/* Campaign header */}
        <div className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E0D8CC] pb-10">
          <div>
            <span className="eyebrow mb-4">Campaign 02</span>
            <h2 id="nidhi-heading" className="heading-editorial text-4xl md:text-5xl lg:text-6xl">
              Nidhi <span className="italic text-accent-ink">×</span> Harmony Harikesh
            </h2>
          </div>
          <p className="text-lead max-w-sm">A guided walk through the {SITE.type} residences.</p>
        </div>

        {/* Reverse editorial layout — film first on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start">
            <CampaignVideo
              src={nidhi.video}
              poster={nidhi.hero}
              title="Nidhi × Harmony Harikesh campaign film"
            />
            <ul className="grid grid-cols-4 gap-2 mt-4 w-full max-w-[440px]">
              {nidhi.stills.slice(0, 4).map((still, i) => (
                <li key={still} className="media-frame media-zoom relative aspect-[3/4] rounded-[var(--radius-sm)]">
                  <Image
                    src={still}
                    alt={`Nidhi campaign frame ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 25vw, 110px"
                  />
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-start lg:pt-10">
            <figure className="mb-10">
              <span className="quote-mark block" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote className="quote-editorial -mt-6">
                Luxury isn&apos;t measured by the square feet&hellip;
                <br />
                It&apos;s measured by the life you live, every single day.
              </blockquote>
              <figcaption className="mt-6 text-caption">Nidhi — Harmony Harikesh</figcaption>
            </figure>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="media-frame media-zoom relative aspect-[3/4] rounded-[var(--radius-md)] shadow-[var(--shadow-soft)]">
                <Image
                  src={nidhi.stills[4]}
                  alt="Living room seen during the Nidhi campaign walkthrough"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="media-frame media-zoom relative aspect-[3/4] rounded-[var(--radius-md)] shadow-[var(--shadow-soft)] mt-10">
                <Image
                  src={nidhi.stills[6]}
                  alt="The Harmony Harikesh towers seen from above"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
            </div>

            <div className="mt-10">
              <a href="#enquire" className="btn btn-dark">
                Request a Private Walkthrough
                <svg className="btn-arrow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
