import { useState } from 'react';
import { Check } from 'lucide-react';
import {
  PACKAGE_INCLUSIONS,
  TICKET_CATEGORIES,
  type ResidencyGroup,
} from '../data/mmcvData';

interface TicketsSectionProps {
  onSelectTicket: (categoryId: string, withTransport: boolean) => void;
  onOpenBooking: () => void;
}

export function TicketsSection({
  onSelectTicket,
  onOpenBooking,
}: TicketsSectionProps) {
  const [filter, setFilter] = useState<'all' | ResidencyGroup>('all');

  const rows =
    filter === 'all'
      ? TICKET_CATEGORIES
      : TICKET_CATEGORIES.filter((item) => item.group === filter);

  return (
    <section
      id="tickets"
      className="reveal-section bg-ivory py-20 lg:py-28 border-b border-ivory-line"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-ochre-ink">
              Tickets &amp; Packages
            </p>
            <h2 className="mt-3 font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] text-forest">
              Admission Rates (RM per person)
            </h2>
            <p className="mt-3 text-base sm:text-lg text-ink-muted">
              Choose between arriving with your own transport or adding return
              transport. All rates are in Malaysian Ringgit (RM) per person.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter ticket categories"
            className="inline-flex items-center p-1 bg-ivory-deep border border-ivory-line self-start"
          >
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'malaysian', label: 'Malaysian' },
                { id: 'non-malaysian', label: 'Non-Malaysian' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  filter === tab.id
                    ? 'bg-forest text-ivory'
                    : 'text-ink-muted hover:text-forest'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Table */}
        <div className="mt-10 hidden md:block overflow-x-auto border border-ivory-line bg-ivory">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-forest text-ivory">
                <th
                  scope="col"
                  className="py-4 px-6 font-display font-bold text-lg tracking-wide"
                >
                  Visitor Category
                </th>
                <th
                  scope="col"
                  className="py-4 px-6 font-display font-bold text-lg tracking-wide text-right"
                >
                  Without Transport
                </th>
                <th
                  scope="col"
                  className="py-4 px-6 font-display font-bold text-lg tracking-wide text-right"
                >
                  With Transport
                </th>
                <th
                  scope="col"
                  className="py-4 px-6 font-display font-bold text-lg tracking-wide text-right"
                >
                  Select
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-line">
              {rows.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-ivory-deep/50 transition-colors"
                >
                  <td className="py-4 px-6">
                    <span className="font-semibold text-base text-forest">
                      {item.label}
                    </span>
                    {item.note && (
                      <span className="ml-2 text-sm text-ink-muted">
                        ({item.note})
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-6 text-right font-display font-bold text-2xl text-ink tabular-nums">
                    RM {item.withoutTransport}
                  </td>
                  <td className="py-4 px-6 text-right font-display font-bold text-2xl text-forest tabular-nums">
                    RM {item.withTransport}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectTicket(item.id, false)}
                        className="px-3 py-1.5 text-xs font-semibold border border-forest text-forest hover:bg-forest hover:text-ivory transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        No transport
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectTicket(item.id, true)}
                        className="px-3 py-1.5 text-xs font-semibold bg-crimson hover:bg-crimson-hover text-ivory transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        With transport
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Easy-to-Read Comparison Rows */}
        <div className="mt-8 md:hidden space-y-3">
          {rows.map((item) => (
            <div
              key={item.id}
              className="border border-ivory-line bg-ivory p-4"
            >
              <div className="pb-3 border-b border-ivory-line">
                <h3 className="font-display font-bold text-2xl text-forest leading-tight">
                  {item.label}
                </h3>
                {item.note && (
                  <p className="text-sm text-ink-muted mt-0.5">{item.note}</p>
                )}
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onSelectTicket(item.id, false)}
                  className="text-left p-3 border border-ivory-line bg-ivory-deep/45 hover:border-forest transition-colors cursor-pointer"
                >
                  <span className="block text-xs font-semibold uppercase tracking-wide text-ink-muted">
                    Without transport
                  </span>
                  <span className="mt-1 block font-display font-bold text-2xl text-ink tabular-nums">
                    RM {item.withoutTransport}
                  </span>
                  <span className="mt-1 block text-xs font-semibold text-forest underline underline-offset-2">
                    Book this rate
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectTicket(item.id, true)}
                  className="text-left p-3 border border-forest/20 bg-forest text-ivory hover:bg-forest-soft transition-colors cursor-pointer"
                >
                  <span className="block text-xs font-semibold uppercase tracking-wide text-ochre">
                    With transport
                  </span>
                  <span className="mt-1 block font-display font-bold text-2xl text-ivory tabular-nums">
                    RM {item.withTransport}
                  </span>
                  <span className="mt-1 block text-xs font-semibold text-ivory/90 underline underline-offset-2">
                    Book this rate
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* All Packages Include */}
        <div className="mt-10 bg-forest text-ivory p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-ochre">
              Every Ticket Includes
            </p>
            <h3 className="mt-2 font-display font-bold text-3xl leading-tight text-ivory">
              One Complete Guided Experience
            </h3>
          </div>

          <ul className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PACKAGE_INCLUSIONS.map((inclusion) => (
              <li
                key={inclusion}
                className="flex items-start gap-2.5 text-sm sm:text-base text-ivory/90"
              >
                <Check
                  className="w-4 h-4 mt-1 text-ochre shrink-0"
                  aria-hidden="true"
                />
                <span>{inclusion}</span>
              </li>
            ))}
          </ul>

          <div className="lg:col-span-2 lg:text-right">
            <button
              type="button"
              onClick={onOpenBooking}
              className="w-full lg:w-auto inline-flex items-center justify-center bg-crimson hover:bg-crimson-hover text-ivory font-semibold text-sm px-6 py-3.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              Book Your Visit
            </button>
          </div>
        </div>

        <p className="mt-4 text-xs sm:text-sm text-ink-muted">
          Note: Identification requirements for Malaysian, child, senior (80+),
          and special needs categories, as well as pickup areas for transport
          packages, are to be confirmed by MMCV.
        </p>
      </div>
    </section>
  );
}
