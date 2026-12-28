import { DISCOVERY_PILLARS } from '../data/mmcvData';
import { PhotoPlaceholder } from './PhotoPlaceholder';

export function ExperienceSection() {
  return (
    <section
      id="discover"
      className="reveal-section bg-ivory py-20 lg:py-28 border-b border-ivory-line"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-ivory-line">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-ochre-ink">
              What You Will Experience
            </p>
            <h2 className="mt-3 font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] text-forest">
              Discover, Taste and Take Part
            </h2>
          </div>
          <p className="text-base text-ink-muted max-w-md">
            Every guided visit weaves together architecture, hands-on heritage
            demonstrations, Sabahan flavours, and live performance.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-14">
          {DISCOVERY_PILLARS.map((pillar) => (
            <article key={pillar.id} className="flex flex-col">
              <PhotoPlaceholder
                slot={pillar.photoSlot}
                label={pillar.photoLabel}
                brief={pillar.photoBrief}
                ratioLabel="16:10"
                tone="ivory"
                aspectClass="aspect-[16/10]"
              />
              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-display font-bold text-lg text-ochre-ink tabular-nums shrink-0">
                  {pillar.index}.
                </span>
                <div>
                  <h3 className="font-display font-bold text-2xl sm:text-[28px] leading-tight text-forest">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-muted max-w-prose">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
