import Image from 'next/image';
import CampaignVideo from '@/components/CampaignVideo';
import { MEDIA } from '@/lib/constants';

const FRAME_LABELS = ['The Towers', 'The Living Room', 'The Master Suite'];

export default function S13_DhruvikCampaign() {
  const { dhruvik } = MEDIA.campaigns;

  return (
    <section
      id="dhruvik"
      data-section="dhruvik-campaign"
      aria-labelledby="dhruvik-heading"
      className="relative z-20 bg-[#1A1A1A] text-white section-padding overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(50%_40%_at_70%_30%,rgba(192,154,107,0.16),transparent_70%)]"
      />
      <div className="content-max relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <span className="eyebrow eyebrow-light mb-4">Campaign 03</span>
            <h2 id="dhruvik-heading" className="heading-editorial text-4xl md:text-5xl lg:text-6xl text-white">
              Dhruvik Parekh <span className="italic text-[#E6CFA8]">×</span> Harmony Harikesh
            </h2>
            <p className="mt-6 text-white/75 font-light leading-relaxed max-w-md">
              An authentic perspective on modern luxury living at Harmony Harikesh, through the eyes of
              Dhruvik Parekh — from the towers and the suspended skywalk to the living spaces within.
            </p>

            <ul className="grid grid-cols-3 gap-2 sm:gap-3 mt-10">
              {dhruvik.stills.map((still, i) => (
                <li key={still}>
                  <div className="media-frame media-zoom relative aspect-[3/4] rounded-[var(--radius-sm)] bg-white/5">
                    <Image
                      src={still}
                      alt={`${FRAME_LABELS[i]} — Dhruvik Parekh campaign frame`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 30vw, 140px"
                    />
                  </div>
                  <p className="mt-2 text-[10px] tracking-[0.18em] uppercase text-white/60">{FRAME_LABELS[i]}</p>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#enquire" className="btn btn-primary">
                Enquire Now
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <CampaignVideo
              src={dhruvik.video}
              poster={dhruvik.hero}
              title="Dhruvik Parekh × Harmony Harikesh campaign film"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
