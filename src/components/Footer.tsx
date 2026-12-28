import { ExternalLink, MapPin } from 'lucide-react';
import { NAV_LINKS, SITE_INFO } from '../data/mmcvData';

interface FooterProps {
  onOpenBooking: () => void;
}

export function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer
      id="contact"
      className="bg-forest text-ivory pt-16 pb-12 lg:pt-20 lg:pb-14 border-t border-forest-line"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-forest-line">
          {/* Brand & Booking */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="font-display font-bold text-3xl sm:text-4xl tracking-wide text-ivory"
            >
              {SITE_INFO.brandFull}
            </a>
            <p className="mt-2 text-sm uppercase tracking-wider font-semibold text-ochre">
              {SITE_INFO.theme}
            </p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-ivory/80 max-w-sm">
              Established by Dares Saham and opened in November 2009 in Kionsom,
              Inanam, Sabah, Malaysia.
            </p>
            <button
              type="button"
              onClick={onOpenBooking}
              className="mt-6 inline-flex items-center justify-center bg-crimson hover:bg-crimson-hover text-ivory font-semibold text-sm px-6 py-3 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              Book Your Visit
            </button>
          </div>

          {/* Contacts */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-bold text-xl tracking-wide text-ochre">
              Contacts
            </h3>
            <dl className="mt-4 space-y-3 text-sm text-ivory/85">
              <div>
                <dt className="text-xs uppercase tracking-wider text-ivory/60">
                  Phone / WhatsApp
                </dt>
                <dd className="mt-0.5">{SITE_INFO.phonePlaceholder}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-ivory/60">
                  Email
                </dt>
                <dd className="mt-0.5">{SITE_INFO.emailPlaceholder}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-ivory/60">
                  Reservations Desk
                </dt>
                <dd className="mt-0.5">{SITE_INFO.officeHoursPlaceholder}</dd>
              </div>
            </dl>
          </div>

          {/* Location & Directions */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-bold text-xl tracking-wide text-ochre">
              Location &amp; Directions
            </h3>
            <p className="mt-4 text-sm font-semibold text-ivory">
              {SITE_INFO.locationShort}
            </p>
            <p className="mt-2 text-sm text-ivory/75">
              {SITE_INFO.addressPlaceholder}
            </p>
            <a
              href={SITE_INFO.locationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ochre underline underline-offset-4 hover:text-ivory transition-colors"
            >
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Open map directions</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Navigation & Social */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-xl tracking-wide text-ochre">
              Explore
            </h3>
            <nav aria-label="Footer navigation" className="mt-4 flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-ivory/85 hover:text-ochre transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <h3 className="mt-7 font-display font-bold text-xl tracking-wide text-ochre">
              Social
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-ivory/75">
              {SITE_INFO.socialPlaceholders.map((social) => (
                <li key={social.name}>
                  {social.name}: <span className="text-ivory/55">{social.status}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm text-ivory/70">
          <p>
            &copy; {new Date().getFullYear()} {SITE_INFO.brandFull}. All rights reserved.
          </p>
          <p>
            Official photography, contact details, and booking integration pending confirmation.
          </p>
        </div>
      </div>
    </footer>
  );
}
