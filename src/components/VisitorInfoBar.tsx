import { Clock, MapPin, Ticket, Utensils } from 'lucide-react';
import { SITE_INFO } from '../data/mmcvData';

interface VisitorInfoBarProps {
  onOpenBooking: () => void;
}

export function VisitorInfoBar({ onOpenBooking }: VisitorInfoBarProps) {
  return (
    <section
      id="plan-your-visit"
      aria-label="Visitor information"
      className="bg-forest text-ivory border-y border-forest-line"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 py-10 lg:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-forest-line">
          <div className="lg:pr-8">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ochre">
              <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Daily Sessions</span>
            </p>
            <p className="mt-2 font-display font-bold text-2xl sm:text-[26px] tracking-wide tabular-nums text-ivory">
              10:00 AM &amp; 2:00 PM
            </p>
            <p className="mt-1 text-sm text-ivory/80">
              About 3 hours · Arrive 15 minutes early
            </p>
          </div>

          <div className="lg:px-8">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ochre">
              <Ticket className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Admission</span>
            </p>
            <p className="mt-2 font-display font-bold text-2xl sm:text-[26px] tracking-wide tabular-nums text-ivory">
              From RM130
            </p>
            <p className="mt-1 text-sm text-ivory/80">
              Depending on package and visitor category
            </p>
          </div>

          <div className="lg:px-8">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ochre">
              <Utensils className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Included Meal</span>
            </p>
            <p className="mt-2 font-semibold text-base leading-snug text-ivory">
              Modern fusion and traditional local cuisine with a beverage
            </p>
            <p className="mt-1 text-sm text-ivory/80">
              Plus tastings during the guided walk
            </p>
          </div>

          <div className="lg:pl-8 flex flex-col justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ochre">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Location</span>
              </p>
              <a
                href={SITE_INFO.locationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block font-semibold text-base text-ivory underline decoration-ochre/70 underline-offset-4 hover:text-ochre transition-colors"
              >
                Kionsom, Inanam, Sabah
              </a>
            </div>
            <div>
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center bg-crimson hover:bg-crimson-hover text-ivory font-semibold text-sm px-5 py-2.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                Book Your Visit
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
