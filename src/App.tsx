import { useCallback, useEffect, useState } from 'react';
import {
  BookingModal,
  type BookingModalInitialState,
} from './components/BookingModal';
import { CommunitiesSection } from './components/CommunitiesSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { GalleryLightbox } from './components/GalleryLightbox';
import { GalleryReviewsSection } from './components/GalleryReviewsSection';
import { HeroSection } from './components/HeroSection';
import { JourneyTimelineSection } from './components/JourneyTimelineSection';
import { Navbar } from './components/Navbar';
import { OurStorySection } from './components/OurStorySection';
import { TicketsSection } from './components/TicketsSection';
import { VisitorInfoBar } from './components/VisitorInfoBar';
import type { GalleryPlaceholderItem } from './data/mmcvData';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingInitial, setBookingInitial] = useState<
    BookingModalInitialState | undefined
  >(undefined);
  const [activePhoto, setActivePhoto] =
    useState<GalleryPlaceholderItem | null>(null);

  const openBooking = useCallback((initial?: BookingModalInitialState) => {
    setBookingInitial(initial);
    setBookingOpen(true);
  }, []);

  // Subtle progressive reveal for editorial sections (respects prefers-reduced-motion via CSS)
  useEffect(() => {
    const sections = document.querySelectorAll('.reveal-section');
    if (sections.length === 0) return;

    if (!('IntersectionObserver' in window)) {
      sections.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-forest focus:text-ivory focus:px-4 focus:py-2 focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar onOpenBooking={() => openBooking()} />

      <main id="main-content" className="flex-1">
        <HeroSection onOpenBooking={() => openBooking()} />
        <VisitorInfoBar onOpenBooking={() => openBooking()} />
        <OurStorySection />
        <CommunitiesSection />
        <ExperienceSection />
        <JourneyTimelineSection
          onOpenBooking={(sessionId) => openBooking({ sessionId })}
        />
        <TicketsSection
          onOpenBooking={() => openBooking()}
          onSelectTicket={(categoryId, withTransport) =>
            openBooking({ categoryId, withTransport })
          }
        />
        <GalleryReviewsSection onSelectPhoto={setActivePhoto} />
        <FaqSection />
      </main>

      <Footer onOpenBooking={() => openBooking()} />

      <BookingModal
        isOpen={bookingOpen}
        initialState={bookingInitial}
        onClose={() => setBookingOpen(false)}
      />

      <GalleryLightbox
        item={activePhoto}
        onClose={() => setActivePhoto(null)}
      />
    </div>
  );
}
