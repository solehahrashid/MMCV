import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Car,
  Check,
  Clock,
  Lock,
  MapPin,
  Minus,
  Plus,
  X,
} from 'lucide-react';
import {
  PACKAGE_INCLUSIONS,
  SESSIONS,
  SITE_INFO,
  TICKET_CATEGORIES,
} from '../data/mmcvData';

export interface BookingModalInitialState {
  sessionId?: 'morning' | 'afternoon';
  categoryId?: string;
  withTransport?: boolean;
}

interface BookingModalProps {
  isOpen: boolean;
  initialState?: BookingModalInitialState;
  onClose: () => void;
}

const STEPS = [
  'Session & Date',
  'Guests',
  'Transportation',
  'Visitor Details',
  'Review & Pay',
] as const;

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function BookingModal({
  isOpen,
  initialState,
  onClose,
}: BookingModalProps) {
  const [step, setStep] = useState(0);
  const [visitDate, setVisitDate] = useState<string>(getTodayDateString());
  const [sessionId, setSessionId] = useState<'morning' | 'afternoon'>('morning');
  const [quantities, setQuantities] = useState<Record<string, number>>({
    'non-my-adult': 2,
  });
  const [withTransport, setWithTransport] = useState(false);
  const [pickupLocation, setPickupLocation] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [validationError, setValidationError] = useState('');
  const [showConfirmationPreview, setShowConfirmationPreview] = useState(false);

  // Sync initial selection when modal opens from a specific ticket or session button
  useEffect(() => {
    if (!isOpen) return;
    setStep(0);
    setValidationError('');
    setShowConfirmationPreview(false);

    if (initialState?.sessionId) {
      setSessionId(initialState.sessionId);
    }
    if (typeof initialState?.withTransport === 'boolean') {
      setWithTransport(initialState.withTransport);
    }
    if (initialState?.categoryId) {
      setQuantities({ [initialState.categoryId]: 1 });
    }
  }, [isOpen, initialState]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const selectedSession =
    SESSIONS.find((s) => s.id === sessionId) ?? SESSIONS[0];

  const lineItems = useMemo(() => {
    return TICKET_CATEGORIES.map((category) => {
      const count = quantities[category.id] ?? 0;
      const unitPrice = withTransport
        ? category.withTransport
        : category.withoutTransport;
      return {
        category,
        count,
        unitPrice,
        subtotal: count * unitPrice,
      };
    }).filter((item) => item.count > 0);
  }, [quantities, withTransport]);

  const totalGuests = lineItems.reduce((sum, item) => sum + item.count, 0);
  const totalAmount = lineItems.reduce((sum, item) => sum + item.subtotal, 0);

  const adjustQuantity = (categoryId: string, delta: number) => {
    setQuantities((prev) => {
      const next = Math.max(0, Math.min(30, (prev[categoryId] ?? 0) + delta));
      return { ...prev, [categoryId]: next };
    });
    setValidationError('');
  };

  const handleNext = () => {
    setValidationError('');

    if (step === 0) {
      if (!visitDate) {
        setValidationError('Please select a preferred visit date.');
        return;
      }
    }

    if (step === 1 && totalGuests === 0) {
      setValidationError('Please select at least 1 guest to continue.');
      return;
    }

    if (step === 3) {
      if (!fullName.trim()) {
        setValidationError('Please enter your full name.');
        return;
      }
      if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setValidationError('Please enter a valid email address.');
        return;
      }
      if (!phone.trim()) {
        setValidationError('Please enter a contact phone number.');
        return;
      }
    }

    setStep((prev) => Math.min(STEPS.length - 1, prev + 1));
  };

  const handleBack = () => {
    setValidationError('');
    setShowConfirmationPreview(false);
    setStep((prev) => Math.max(0, prev - 1));
  };

  if (!isOpen) return null;

  const malaysianCategories = TICKET_CATEGORIES.filter(
    (c) => c.group === 'malaysian'
  );
  const nonMalaysianCategories = TICKET_CATEGORIES.filter(
    (c) => c.group === 'non-malaysian'
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/75 backdrop-blur-[2px] p-0 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-ivory text-ink w-full sm:max-w-3xl h-full sm:h-auto sm:max-h-[90vh] flex flex-col border border-ivory-line shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-5 sm:px-8 py-4 sm:py-5 bg-forest text-ivory flex items-center justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ochre">
              {SITE_INFO.brandFull}
            </p>
            <h2
              id="booking-modal-title"
              className="font-display font-bold text-2xl sm:text-3xl leading-none mt-1 text-ivory"
            >
              Book Your Visit
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking flow"
            className="w-10 h-10 inline-flex items-center justify-center text-ivory/85 hover:text-ivory border border-forest-line hover:border-ochre transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="px-5 sm:px-8 py-3 bg-ivory-deep border-b border-ivory-line overflow-x-auto shrink-0">
          <ol className="flex items-center gap-4 sm:gap-6 min-w-max">
            {STEPS.map((label, idx) => {
              const isCurrent = idx === step;
              const isComplete = idx < step;
              return (
                <li key={label} className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={idx > step}
                    onClick={() => {
                      if (idx <= step) {
                        setValidationError('');
                        setShowConfirmationPreview(false);
                        setStep(idx);
                      }
                    }}
                    className={`inline-flex items-center gap-2 text-xs sm:text-sm font-semibold whitespace-nowrap ${
                      isCurrent
                        ? 'text-forest'
                        : isComplete
                        ? 'text-ochre-ink cursor-pointer hover:text-forest'
                        : 'text-ink-muted/60 cursor-not-allowed'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 inline-flex items-center justify-center text-xs font-bold tabular-nums border ${
                        isCurrent
                          ? 'bg-forest text-ivory border-forest'
                          : isComplete
                          ? 'bg-ochre/20 text-forest border-ochre'
                          : 'border-ivory-line text-ink-muted'
                      }`}
                    >
                      {isComplete ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                    </span>
                    <span>{label}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 sm:py-8">
          {/* Step 1: Session & Date */}
          {step === 0 && (
            <div className="space-y-6">
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-forest">
                  1. Choose Your Date and Session
                </h3>
                <p className="mt-1 text-sm sm:text-base text-ink-muted">
                  Guided sessions operate daily and last about 3 hours. Please
                  arrive 15 minutes early for registration and briefing.
                </p>
              </div>

              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-sm font-semibold text-forest mb-2"
                >
                  Preferred Visit Date
                </label>
                <div className="relative max-w-xs">
                  <Calendar
                    className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="booking-date"
                    type="date"
                    min={getTodayDateString()}
                    value={visitDate}
                    onChange={(e) => {
                      setVisitDate(e.target.value);
                      setValidationError('');
                    }}
                    className="w-full pl-10 pr-4 py-3 bg-white border border-ivory-line text-ink font-medium tabular-nums focus:border-forest"
                  />
                </div>
              </div>

              <fieldset>
                <legend className="text-sm font-semibold text-forest mb-3">
                  Select Daily Session
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SESSIONS.map((s) => {
                    const active = sessionId === s.id;
                    return (
                      <label
                        key={s.id}
                        className={`block p-5 border cursor-pointer transition-colors ${
                          active
                            ? 'bg-forest text-ivory border-forest'
                            : 'bg-white text-ink border-ivory-line hover:border-forest'
                        }`}
                      >
                        <input
                          type="radio"
                          name="session"
                          value={s.id}
                          checked={active}
                          onChange={() => setSessionId(s.id)}
                          className="sr-only"
                        />
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-display font-bold text-2xl">
                            {s.label}
                          </span>
                          <span
                            className={`text-xs font-semibold uppercase tracking-wide tabular-nums ${
                              active ? 'text-ochre' : 'text-ochre-ink'
                            }`}
                          >
                            {s.startTime}
                          </span>
                        </div>
                        <p
                          className={`mt-2 text-sm tabular-nums ${
                            active ? 'text-ivory/85' : 'text-ink-muted'
                          }`}
                        >
                          Reporting time: <strong>{s.reportingTime}</strong> (15
                          mins early)
                        </p>
                        <p
                          className={`mt-1 text-xs ${
                            active ? 'text-ivory/75' : 'text-ink-muted'
                          }`}
                        >
                          Duration: {s.durationNote}
                        </p>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </div>
          )}

          {/* Step 2: Guests */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-forest">
                  2. Select Guests
                </h3>
                <p className="mt-1 text-sm sm:text-base text-ink-muted">
                  Prices shown reflect your current transport choice (
                  {withTransport ? 'with transport' : 'without transport'}). You
                  can change transportation in the next step.
                </p>
              </div>

              {(
                [
                  { title: 'Malaysian Visitors', items: malaysianCategories },
                  {
                    title: 'Non-Malaysian Visitors',
                    items: nonMalaysianCategories,
                  },
                ] as const
              ).map((group) => (
                <div key={group.title}>
                  <h4 className="font-display font-bold text-xl text-forest pb-2 border-b border-ivory-line">
                    {group.title}
                  </h4>
                  <div className="divide-y divide-ivory-line">
                    {group.items.map((cat) => {
                      const count = quantities[cat.id] ?? 0;
                      const rate = withTransport
                        ? cat.withTransport
                        : cat.withoutTransport;
                      return (
                        <div
                          key={cat.id}
                          className="py-3.5 flex items-center justify-between gap-4"
                        >
                          <div>
                            <p className="font-semibold text-base text-forest">
                              {cat.label}
                              {cat.note && (
                                <span className="ml-1.5 text-sm font-normal text-ink-muted">
                                  ({cat.note})
                                </span>
                              )}
                            </p>
                            <p className="text-sm text-ink-muted tabular-nums">
                              RM {rate} per person
                            </p>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <button
                              type="button"
                              onClick={() => adjustQuantity(cat.id, -1)}
                              disabled={count === 0}
                              aria-label={`Remove one ${cat.label}`}
                              className="w-10 h-10 inline-flex items-center justify-center border border-ivory-line bg-white text-forest hover:border-forest disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span
                              className="w-7 text-center font-display font-bold text-xl tabular-nums text-forest"
                              aria-live="polite"
                            >
                              {count}
                            </span>
                            <button
                              type="button"
                              onClick={() => adjustQuantity(cat.id, 1)}
                              aria-label={`Add one ${cat.label}`}
                              className="w-10 h-10 inline-flex items-center justify-center border border-forest bg-forest text-ivory hover:bg-forest-soft cursor-pointer"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Step 3: Transportation */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-forest">
                  3. Choose Transportation
                </h3>
                <p className="mt-1 text-sm sm:text-base text-ink-muted">
                  Add return transport for RM 30 more per person across all
                  visitor categories, or arrange your own arrival to Kionsom,
                  Inanam.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label
                  className={`block p-5 border cursor-pointer transition-colors ${
                    !withTransport
                      ? 'bg-forest text-ivory border-forest'
                      : 'bg-white text-ink border-ivory-line hover:border-forest'
                  }`}
                >
                  <input
                    type="radio"
                    name="transport"
                    checked={!withTransport}
                    onChange={() => setWithTransport(false)}
                    className="sr-only"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-2xl">
                      Without Transport
                    </span>
                    <MapPin
                      className={`w-5 h-5 shrink-0 ${
                        !withTransport ? 'text-ochre' : 'text-forest'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p
                    className={`mt-2 text-sm ${
                      !withTransport ? 'text-ivory/85' : 'text-ink-muted'
                    }`}
                  >
                    Make your own way to Kionsom, Inanam, Sabah. Report by{' '}
                    <span className="tabular-nums font-semibold">
                      {selectedSession.reportingTime}
                    </span>
                    .
                  </p>
                </label>

                <label
                  className={`block p-5 border cursor-pointer transition-colors ${
                    withTransport
                      ? 'bg-forest text-ivory border-forest'
                      : 'bg-white text-ink border-ivory-line hover:border-forest'
                  }`}
                >
                  <input
                    type="radio"
                    name="transport"
                    checked={withTransport}
                    onChange={() => setWithTransport(true)}
                    className="sr-only"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-2xl">
                      With Transport
                    </span>
                    <Car
                      className={`w-5 h-5 shrink-0 ${
                        withTransport ? 'text-ochre' : 'text-forest'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p
                    className={`mt-2 text-sm ${
                      withTransport ? 'text-ivory/85' : 'text-ink-muted'
                    }`}
                  >
                    Includes +RM 30 per guest (
                    <span className="tabular-nums font-semibold">
                      +RM {totalGuests * 30}
                    </span>{' '}
                    for {totalGuests} {totalGuests === 1 ? 'guest' : 'guests'}).
                  </p>
                </label>
              </div>

              {withTransport && (
                <div className="p-5 bg-white border border-ivory-line space-y-2">
                  <label
                    htmlFor="pickup-location"
                    className="block text-sm font-semibold text-forest"
                  >
                    Hotel or Pickup Area (optional note)
                  </label>
                  <input
                    id="pickup-location"
                    type="text"
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    placeholder="e.g., Hotel name in Kota Kinabalu (zones to be confirmed)"
                    className="w-full px-4 py-2.5 border border-ivory-line bg-ivory/40 text-ink focus:border-forest"
                  />
                  <p className="text-xs text-ink-muted">
                    Exact pickup zones, timings, and any out-of-area surcharges
                    are to be confirmed by MMCV.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Step 4: Visitor Details */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-forest">
                  4. Visitor Details
                </h3>
                <p className="mt-1 text-sm sm:text-base text-ink-muted">
                  These contact details are used to prepare your booking summary
                  and real confirmation once payment integration is connected.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="visitor-name"
                    className="block text-sm font-semibold text-forest mb-1.5"
                  >
                    Full Name <span className="text-crimson">*</span>
                  </label>
                  <input
                    id="visitor-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      setValidationError('');
                    }}
                    placeholder="Lead visitor name"
                    className="w-full px-4 py-3 bg-white border border-ivory-line text-ink focus:border-forest"
                  />
                </div>

                <div>
                  <label
                    htmlFor="visitor-email"
                    className="block text-sm font-semibold text-forest mb-1.5"
                  >
                    Email Address <span className="text-crimson">*</span>
                  </label>
                  <input
                    id="visitor-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setValidationError('');
                    }}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 bg-white border border-ivory-line text-ink focus:border-forest"
                  />
                </div>

                <div>
                  <label
                    htmlFor="visitor-phone"
                    className="block text-sm font-semibold text-forest mb-1.5"
                  >
                    Phone / WhatsApp <span className="text-crimson">*</span>
                  </label>
                  <input
                    id="visitor-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setValidationError('');
                    }}
                    placeholder="+60 ..."
                    className="w-full px-4 py-3 bg-white border border-ivory-line text-ink focus:border-forest"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="visitor-notes"
                    className="block text-sm font-semibold text-forest mb-1.5"
                  >
                    Dietary or Accessibility Requests (optional)
                  </label>
                  <textarea
                    id="visitor-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share any questions or requests for MMCV to confirm."
                    className="w-full px-4 py-3 bg-white border border-ivory-line text-ink focus:border-forest resize-y"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Review & Pay */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-forest">
                  5. Review Charges &amp; Payment Integration
                </h3>
                <p className="mt-1 text-sm sm:text-base text-ink-muted">
                  All charges are itemised clearly below before any payment is
                  taken.
                </p>
              </div>

              {/* Itemised Summary */}
              <div className="bg-white border border-ivory-line p-5 sm:p-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-ivory-line text-sm">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Session &amp; Date
                    </p>
                    <p className="mt-1 font-semibold text-forest tabular-nums">
                      {visitDate} · {selectedSession.label} (
                      {selectedSession.startTime})
                    </p>
                    <p className="text-xs text-ink-muted mt-0.5 tabular-nums">
                      Reporting time: {selectedSession.reportingTime} (15 min
                      early)
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Transportation
                    </p>
                    <p className="mt-1 font-semibold text-forest">
                      {withTransport
                        ? 'With return transport'
                        : 'Without transport (own arrival)'}
                    </p>
                    {withTransport && pickupLocation && (
                      <p className="text-xs text-ink-muted mt-0.5">
                        Pickup note: {pickupLocation}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-3">
                    Itemised Charges (MYR)
                  </p>
                  <ul className="divide-y divide-ivory-line text-sm sm:text-base">
                    {lineItems.map(({ category, count, unitPrice, subtotal }) => (
                      <li
                        key={category.id}
                        className="py-2.5 flex items-baseline justify-between gap-4"
                      >
                        <span>
                          <span className="font-semibold text-forest">
                            {category.label}
                          </span>{' '}
                          <span className="text-ink-muted tabular-nums">
                            × {count} @ RM {unitPrice}
                          </span>
                        </span>
                        <span className="font-semibold text-forest tabular-nums shrink-0">
                          RM {subtotal}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 pt-4 border-t border-forest/20 flex items-baseline justify-between gap-4">
                    <span className="font-display font-bold text-2xl text-forest">
                      Estimated Total
                    </span>
                    <span className="font-display font-bold text-3xl text-crimson tabular-nums">
                      RM {totalAmount}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-ink-muted">
                    Any applicable taxes, service fees, or currency conversion
                    charges: to be confirmed at the connected payment gateway.
                  </p>
                </div>

                <div className="pt-4 border-t border-ivory-line text-sm grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <span className="text-ink-muted">Lead visitor: </span>
                    <span className="font-semibold text-forest">{fullName}</span>
                  </div>
                  <div>
                    <span className="text-ink-muted">Email: </span>
                    <span className="font-semibold text-forest">{email}</span>
                  </div>
                  <div>
                    <span className="text-ink-muted">Phone: </span>
                    <span className="font-semibold text-forest">{phone}</span>
                  </div>
                  {notes && (
                    <div className="sm:col-span-2">
                      <span className="text-ink-muted">Notes: </span>
                      <span className="text-ink">{notes}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Honest External Platform & Payment Placeholder */}
              <div className="bg-ivory-deep border border-forest/25 p-5 sm:p-6 space-y-3">
                <div className="flex items-start gap-3">
                  <Lock
                    className="w-5 h-5 mt-0.5 text-forest shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-display font-bold text-xl text-forest">
                      Payment Integration Placeholder
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                      No payment has been charged and no booking has been
                      confirmed. Connect an approved payment gateway or external
                      booking platform before accepting live reservations.
                    </p>
                    <p className="mt-2 text-xs text-ink-muted">
                      External booking platform:{' '}
                      <strong className="text-forest">
                        {SITE_INFO.bookingPlatformPlaceholder}
                      </strong>
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-ivory-line flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    disabled
                    className="bg-crimson/45 text-ivory font-semibold text-sm px-5 py-2.5 cursor-not-allowed whitespace-nowrap shrink-0"
                    aria-disabled="true"
                  >
                    Payment Gateway Pending
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmationPreview((prev) => !prev)
                    }
                    className="border border-forest text-forest hover:bg-forest hover:text-ivory font-semibold text-sm px-4 py-2.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {showConfirmationPreview
                      ? 'Hide confirmation template'
                      : 'Preview real confirmation format'}
                  </button>
                </div>
              </div>

              {/* Transparent Confirmation Template Preview */}
              {showConfirmationPreview && (
                <div className="bg-forest text-ivory p-5 sm:p-6 space-y-4">
                  <div className="pb-3 border-b border-forest-line flex flex-wrap items-center justify-between gap-2">
                    <p className="font-display font-bold text-2xl text-ochre">
                      Sample Confirmation Format (Not a Valid Ticket)
                    </p>
                    <span className="text-xs uppercase tracking-wider text-ivory/75">
                      Template Only
                    </span>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-ivory/65">
                        Session &amp; Date
                      </dt>
                      <dd className="mt-1 font-semibold tabular-nums">
                        {visitDate} · {selectedSession.label} (
                        {selectedSession.startTime})
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-ivory/65">
                        Reporting Time
                      </dt>
                      <dd className="mt-1 inline-flex items-center gap-1.5 font-semibold text-ochre tabular-nums">
                        <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>
                          {selectedSession.reportingTime} (15 minutes early)
                        </span>
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs uppercase tracking-wider text-ivory/65">
                        Location
                      </dt>
                      <dd className="mt-1">
                        {SITE_INFO.locationShort} —{' '}
                        <span className="text-ivory/75">
                          {SITE_INFO.addressPlaceholder}
                        </span>
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs uppercase tracking-wider text-ivory/65">
                        Package Inclusions
                      </dt>
                      <dd className="mt-1.5 text-ivory/90 space-y-1">
                        {PACKAGE_INCLUSIONS.map((inc) => (
                          <div key={inc} className="flex items-start gap-2">
                            <Check
                              className="w-4 h-4 mt-0.5 text-ochre shrink-0"
                              aria-hidden="true"
                            />
                            <span>{inc}</span>
                          </div>
                        ))}
                      </dd>
                    </div>
                    <div className="sm:col-span-2 pt-3 border-t border-forest-line">
                      <dt className="text-xs uppercase tracking-wider text-ivory/65">
                        MMCV Contact Details
                      </dt>
                      <dd className="mt-1 text-ivory/80 text-xs sm:text-sm">
                        Phone: {SITE_INFO.phonePlaceholder} · Email:{' '}
                        {SITE_INFO.emailPlaceholder}
                      </dd>
                    </div>
                  </dl>
                </div>
              )}
            </div>
          )}

          {validationError && (
            <div
              role="alert"
              className="mt-6 p-3.5 bg-crimson/10 border border-crimson text-crimson text-sm font-medium flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{validationError}</span>
            </div>
          )}
        </div>

        {/* Sticky Modal Footer */}
        <div className="px-5 sm:px-8 py-4 bg-ivory-deep border-t border-ivory-line flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <p className="text-xs text-ink-muted tabular-nums">
              {totalGuests} {totalGuests === 1 ? 'guest' : 'guests'} ·{' '}
              {withTransport ? 'With transport' : 'No transport'}
            </p>
            <p className="font-display font-bold text-2xl leading-none text-forest tabular-nums">
              RM {totalAmount}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {step > 0 && (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-forest text-forest hover:bg-forest hover:text-ivory font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Back</span>
              </button>
            )}

            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-6 py-2.5 bg-crimson hover:bg-crimson-hover text-ivory font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 bg-forest hover:bg-forest-soft text-ivory font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Close Summary
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
