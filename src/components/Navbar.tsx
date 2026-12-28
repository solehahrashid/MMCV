import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_INFO } from '../data/mmcvData';

interface NavbarProps {
  onOpenBooking: () => void;
}

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur-sm border-b border-ivory-line">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 h-16 lg:h-[72px] flex items-center justify-between gap-6 lg:gap-8">
        <a
          href="#top"
          className="font-display font-bold text-2xl lg:text-[26px] tracking-wide text-forest whitespace-nowrap shrink-0 hover:text-forest-soft transition-colors"
          aria-label="Mari Mari Cultural Village — Back to top"
        >
          {SITE_INFO.brandShort}
        </a>

        <nav
          className="hidden lg:flex items-center gap-6 xl:gap-7 text-[15px] font-medium text-ink"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 text-ink hover:text-forest transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-ochre hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="hidden sm:inline-flex items-center justify-center bg-crimson hover:bg-crimson-hover text-ivory font-semibold text-sm px-5 py-2.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            Book Your Visit
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-forest border border-ivory-line hover:bg-ivory-deep transition-colors cursor-pointer"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-ivory border-t border-ivory-line overflow-y-auto"
        >
          <nav
            className="max-w-lg mx-auto px-6 py-8 flex flex-col"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-4 border-b border-ivory-line font-display font-bold text-2xl tracking-wide text-forest hover:text-crimson transition-colors"
              >
                {link.label}
              </a>
            ))}

            <div className="mt-8">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full bg-crimson hover:bg-crimson-hover text-ivory font-semibold text-base py-3.5 px-6 transition-colors cursor-pointer"
              >
                Book Your Visit
              </button>
              <p className="mt-4 text-sm text-ink-muted">
                {SITE_INFO.locationShort} · Daily sessions at 10:00 AM &amp; 2:00 PM
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
