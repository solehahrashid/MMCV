import { ArrowRight } from 'lucide-react';
import { SITE_INFO } from '../data/mmcvData';
import { PhotoPlaceholder } from './PhotoPlaceholder';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="bg-ivory pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-ochre-ink">
              {SITE_INFO.brandFull} · {SITE_INFO.locationShort}
            </p>

            <h1 className="mt-4 font-display font-bold text-[clamp(2.75rem,5.4vw,4.5rem)] leading-[0.98] tracking-tight text-forest">
              Experience the Living Cultures of Sabah
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-ink-muted max-w-xl">
              Explore traditional homes, discover skills passed down through
              generations, taste local flavours, and enjoy cultural performances,
              all in one guided village experience.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center gap-2 bg-crimson hover:bg-crimson-hover text-ivory font-semibold text-base px-7 py-3.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <span>Book Your Visit</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href="#experience"
                className="inline-flex items-center justify-center border border-forest text-forest hover:bg-forest hover:text-ivory font-semibold text-base px-7 py-3.5 whitespace-nowrap shrink-0 transition-colors"
              >
                Explore the Village
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 flex">
            <PhotoPlaceholder
              slot="Hero Photo 01"
              label="Mari Mari Cultural Village — Establishing Scene"
              brief="Replace with a wide, approved photograph of the village entrance, forested Kionsom setting, or traditional architecture welcoming visitors."
              ratioLabel="16:10"
              tone="ivory"
              aspectClass="aspect-[16/10] lg:aspect-auto lg:min-h-[460px]"
              className="h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
