import { PhotoPlaceholder } from './PhotoPlaceholder';

export function OurStorySection() {
  return (
    <section
      id="story"
      className="reveal-section bg-ivory py-20 lg:py-28 border-b border-ivory-line"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-ochre-ink">
              Our Story
            </p>
            <h2 className="mt-3 font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] text-forest">
              Built Through Years of Research to Share Sabah’s Living Heritage
            </h2>

            <div className="mt-8 space-y-5 text-base sm:text-lg leading-relaxed text-ink max-w-prose">
              <p className="first-letter:font-display first-letter:font-bold first-letter:text-5xl first-letter:leading-[0.85] first-letter:text-forest first-letter:float-left first-letter:mr-3 first-letter:mt-1">
                Mari Mari Cultural Village was established by Dares Saham and
                opened its doors in November 2009 after nearly five years of
                research.
              </p>
              <p className="text-ink-muted">
                It began in Kionsom, Inanam, with a clear purpose: to share
                Sabah’s heritage through traditional homes, everyday skills,
                cultural knowledge, and storytelling.
              </p>
            </div>

            <dl className="mt-10 pt-8 border-t border-ivory-line grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Founder
                </dt>
                <dd className="mt-1.5 font-display font-bold text-2xl text-forest">
                  Dares Saham
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Opened
                </dt>
                <dd className="mt-1.5 font-display font-bold text-2xl text-forest tabular-nums">
                  November 2009
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Research
                </dt>
                <dd className="mt-1.5 font-display font-bold text-2xl text-forest">
                  Nearly 5 years
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6 lg:pt-6">
            <PhotoPlaceholder
              slot="Story Photo 01"
              label="Kionsom, Inanam — Heritage Setting"
              brief="Replace with an approved archival or contemporary MMCV photograph showing the village setting in Kionsom, Inanam, Sabah."
              ratioLabel="4:3"
              tone="ivory"
              aspectClass="aspect-[4/3]"
            />
            <p className="mt-3 text-xs sm:text-sm text-ink-muted italic">
              Location: Kionsom, Inanam, Sabah, Malaysia. Caption details to be supplied with official photograph.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
