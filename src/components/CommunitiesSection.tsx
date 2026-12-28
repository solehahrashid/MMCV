import { COMMUNITIES } from '../data/mmcvData';
import { PhotoPlaceholder } from './PhotoPlaceholder';

export function CommunitiesSection() {
  return (
    <section
      id="experience"
      className="bg-forest text-ivory py-20 lg:py-28"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-ochre">
            The Experience
          </p>
          <h2 className="mt-3 font-display font-bold text-[clamp(2.4rem,4.5vw,4rem)] leading-[1] text-ivory">
            Five Communities. A Journey of Discovery.
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-ivory/85 max-w-2xl">
            Each guided visit moves through five traditional houses representing
            communities of Sabah, introducing architecture, daily practices,
            craftsmanship, and shared stories.
          </p>
        </div>

        {/* Clean editorial chapter index */}
        <nav
          aria-label="Five communities"
          className="mt-10 pb-8 border-b border-forest-line flex flex-wrap items-center gap-x-8 gap-y-3"
        >
          {COMMUNITIES.map((community) => (
            <a
              key={community.id}
              href={`#community-${community.id}`}
              className="group inline-flex items-baseline gap-2 py-1 text-ivory/85 hover:text-ochre transition-colors whitespace-nowrap shrink-0"
            >
              <span className="font-display font-bold text-sm text-ochre tabular-nums">
                {community.index}
              </span>
              <span className="font-display font-bold text-xl tracking-wide group-hover:underline underline-offset-4 decoration-ochre">
                {community.name}
              </span>
            </a>
          ))}
        </nav>

        {/* Alternating editorial visual showcases */}
        <div className="divide-y divide-forest-line">
          {COMMUNITIES.map((community, idx) => {
            const imageFirst = idx % 2 === 1;
            return (
              <article
                key={community.id}
                id={`community-${community.id}`}
                className="reveal-section scroll-mt-24 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                <div
                  className={`lg:col-span-5 ${
                    imageFirst ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <p className="font-display font-bold text-lg text-ochre tabular-nums">
                    {community.index} / 05
                  </p>
                  <h3 className="mt-2 font-display font-bold text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[1.02] text-ivory">
                    {community.name}
                  </h3>
                  <p className="mt-4 text-base sm:text-lg leading-relaxed text-ivory/85">
                    {community.summary}
                  </p>

                  <div className="mt-6 pt-5 border-t border-forest-line/80">
                    <p className="text-xs font-semibold uppercase tracking-wider text-ochre">
                      Highlights Shared
                    </p>
                    <p className="mt-2 text-sm sm:text-base text-ivory/90 leading-relaxed">
                      {community.themes.join('  ·  ')}
                    </p>
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 ${
                    imageFirst ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <PhotoPlaceholder
                    slot={community.photoSlot}
                    label={community.photoLabel}
                    brief={community.photoBrief}
                    ratioLabel={community.aspectRatio === '4/3' ? '4:3' : '16:10'}
                    tone="forest"
                    aspectClass={
                      community.aspectRatio === '4/3'
                        ? 'aspect-[4/3]'
                        : 'aspect-[16/10]'
                    }
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
