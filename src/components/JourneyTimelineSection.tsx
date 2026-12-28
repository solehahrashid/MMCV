import { useState } from 'react';
import { Clock } from 'lucide-react';
import { SESSIONS, type SessionSchedule } from '../data/mmcvData';

interface JourneyTimelineSectionProps {
  onOpenBooking: (sessionId?: 'morning' | 'afternoon') => void;
}

export function JourneyTimelineSection({
  onOpenBooking,
}: JourneyTimelineSectionProps) {
  const [activeView, setActiveView] = useState<'morning' | 'afternoon' | 'both'>(
    'morning'
  );

  const visibleSessions: SessionSchedule[] =
    activeView === 'both'
      ? SESSIONS
      : SESSIONS.filter((session) => session.id === activeView);

  return (
    <section
      id="journey"
      className="reveal-section bg-ivory-deep/65 py-20 lg:py-28 border-b border-ivory-line"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-ochre-ink">
              Session Schedule
            </p>
            <h2 className="mt-3 font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] text-forest">
              Your Cultural Journey
            </h2>
            <p className="mt-3 text-base sm:text-lg text-ink-muted">
              Two guided sessions run daily, each lasting about 3 hours from
              arrival through performance and meal.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Choose session schedule"
            className="inline-flex items-center p-1 bg-ivory border border-ivory-line self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'morning'}
              onClick={() => setActiveView('morning')}
              className={`px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeView === 'morning'
                  ? 'bg-forest text-ivory'
                  : 'text-ink-muted hover:text-forest'
              }`}
            >
              Morning (10:00 AM)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'afternoon'}
              onClick={() => setActiveView('afternoon')}
              className={`px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeView === 'afternoon'
                  ? 'bg-forest text-ivory'
                  : 'text-ink-muted hover:text-forest'
              }`}
            >
              Afternoon (2:00 PM)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'both'}
              onClick={() => setActiveView('both')}
              className={`hidden sm:inline-block px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeView === 'both'
                  ? 'bg-forest text-ivory'
                  : 'text-ink-muted hover:text-forest'
              }`}
            >
              Compare Both
            </button>
          </div>
        </div>

        {/* 15-minute early arrival notice */}
        <div className="mt-8 py-4 px-5 bg-ivory border border-ivory-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="inline-flex items-start sm:items-center gap-2.5 text-sm sm:text-base font-medium text-forest">
            <Clock
              className="w-4 h-4 mt-0.5 sm:mt-0 text-crimson shrink-0"
              aria-hidden="true"
            />
            <span>
              <strong>Arrival reminder:</strong> Please arrive{' '}
              <span className="tabular-nums font-semibold">15 minutes early</span>{' '}
              for registration and briefing (9:45 AM for morning, 1:45 PM for
              afternoon).
            </span>
          </p>
        </div>

        {/* Timeline Display */}
        <div
          className={`mt-10 grid gap-10 lg:gap-14 ${
            activeView === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {visibleSessions.map((session) => (
            <div
              key={session.id}
              className="bg-ivory border border-ivory-line p-6 sm:p-8 lg:p-10"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-ivory-line">
                <div>
                  <h3 className="font-display font-bold text-3xl text-forest">
                    {session.label}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted tabular-nums">
                    Starts {session.startTime} · Reporting time{' '}
                    {session.reportingTime} · {session.durationNote}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenBooking(session.id)}
                  className="bg-crimson hover:bg-crimson-hover text-ivory font-semibold text-sm px-5 py-2.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  Book {session.id === 'morning' ? 'Morning' : 'Afternoon'}
                </button>
              </div>

              <ol className="mt-8 relative">
                {session.stops.map((stop, idx) => (
                  <li
                    key={`${session.id}-${stop.title}`}
                    className={`relative pl-8 sm:pl-36 pb-8 ${
                      idx === session.stops.length - 1 ? 'pb-0' : ''
                    }`}
                  >
                    {/* Vertical timeline connector */}
                    {idx !== session.stops.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="absolute left-[7px] sm:left-[119px] top-3 bottom-0 w-px bg-ivory-line"
                      />
                    )}

                    {/* Node marker */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 sm:left-[112px] top-1.5 w-[15px] h-[15px] border-2 ${
                        idx === 0
                          ? 'bg-ochre border-ochre'
                          : 'bg-ivory border-forest'
                      }`}
                    />

                    {/* Time column */}
                    <span className="block sm:absolute sm:left-0 sm:top-0.5 sm:w-24 font-display font-bold text-xl text-ochre-ink tabular-nums">
                      {stop.time}
                    </span>

                    <h4 className="mt-1 sm:mt-0 font-display font-bold text-2xl leading-tight text-forest">
                      {stop.title}
                    </h4>
                    <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-ink-muted max-w-xl">
                      {stop.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
