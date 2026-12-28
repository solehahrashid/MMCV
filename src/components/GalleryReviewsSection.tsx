import { useState } from 'react';
import { MessageSquareQuote } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  REVIEW_PLACEHOLDERS,
  type GalleryCategory,
  type GalleryPlaceholderItem,
} from '../data/mmcvData';
import { PhotoPlaceholder } from './PhotoPlaceholder';

interface GalleryReviewsSectionProps {
  onSelectPhoto: (item: GalleryPlaceholderItem) => void;
}

export function GalleryReviewsSection({
  onSelectPhoto,
}: GalleryReviewsSectionProps) {
  const [category, setCategory] = useState<GalleryCategory>('All');

  const filteredItems =
    category === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  return (
    <section
      id="gallery"
      className="reveal-section bg-ivory-deep/65 py-20 lg:py-28 border-b border-ivory-line"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-ochre-ink">
            Gallery &amp; Reflections
          </p>
          <h2 className="mt-3 font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] text-forest">
            Guest Moments and Reviews
          </h2>
          <p className="mt-3 text-base sm:text-lg text-ink-muted">
            Dedicated photography slots await approved Mari Mari Cultural Village
            images. Select any frame to view its photography brief.
          </p>
        </div>

        {/* Interactive Gallery Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery placeholders"
          className="mt-8 flex flex-wrap gap-2"
        >
          {GALLERY_CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={category === item}
              onClick={() => setCategory(item)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                category === item
                  ? 'bg-forest border-forest text-ivory'
                  : 'bg-ivory border-ivory-line text-ink hover:border-forest hover:text-forest'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Editorial Placeholder Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              className={
                category === 'All' && idx === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
              }
            >
              <PhotoPlaceholder
                slot={`${item.slot} · ${item.category}`}
                label={item.title}
                brief={item.brief}
                ratioLabel={item.ratioLabel}
                tone="ivory"
                aspectClass={
                  category === 'All' && idx === 0
                    ? 'aspect-[16/9]'
                    : item.aspectClass
                }
                onClick={() => onSelectPhoto(item)}
              />
            </div>
          ))}
        </div>

        {/* Honest Guest Review Placeholders — Zero Fake Reviews or Ratings */}
        <div className="mt-20 pt-14 border-t border-ivory-line">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ochre-ink">
                Visitor Reviews
              </p>
              <h3 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-forest">
                Verified Reviews Coming Soon
              </h3>
            </div>
            <p className="text-sm text-ink-muted max-w-sm">
              No placeholder quotes or ratings are published here. Verified
              guest reviews will be added with permission and attribution.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEW_PLACEHOLDERS.map((review) => (
              <div
                key={review.id}
                className="bg-ivory border border-dashed border-ivory-line p-6 flex flex-col justify-between min-h-[190px]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-ochre-ink">
                    <span>{review.slot}</span>
                    <MessageSquareQuote
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-4 font-display font-bold text-xl text-forest">
                    {review.label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {review.note}
                  </p>
                </div>
                <p className="mt-5 pt-3 border-t border-ivory-line text-xs text-ink-muted">
                  Name, visit date &amp; source: To be supplied
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
