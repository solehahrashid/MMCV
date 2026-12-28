import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/mmcvData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faqs" className="reveal-section bg-ivory py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-ochre-ink">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] text-forest">
              Before You Visit
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Essential details confirmed from village guidance are listed
              below. Items awaiting official confirmation from MMCV are clearly
              marked.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-ivory-line">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="border-b border-ivory-line">
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="font-display font-bold text-xl sm:text-2xl leading-snug text-forest group-hover:text-crimson transition-colors">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-forest shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-crimson' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="pb-6 pr-8 text-base leading-relaxed text-ink-muted max-w-2xl"
                    >
                      <p>{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
