import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { BUSINESS_CONFIG, WHATSAPP_MESSAGES } from '../config/BusinessConfig';
import { TRANSLATIONS, useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';

export function Testimonials() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].testimonials;
  const reviews = BUSINESS_CONFIG.testimonials.filter(
    (r) => r.coupleName.trim() && r.quote.trim()
  );
  const [index, setIndex] = useState(0);

  return (
    <section className="py-20 sm:py-28 bg-[#211C19] text-[#FAF7F0] border-t border-[#C6A46A]/20">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#E5D3A5]">
          {t.eyebrow}
        </p>
        <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.12] text-[#FFFDF8] text-balance">
          {t.headingStart}{' '}
          <span className="italic text-[#E5D3A5] font-editorial font-normal">
            {t.headingAccent}
          </span>
        </h2>

        {reviews.length > 0 ? (
          <div className="mt-12 relative">
            <Quote
              className="w-8 h-8 text-[#C6A46A]/65 mx-auto mb-6"
              aria-hidden="true"
            />
            <blockquote className="font-editorial italic text-xl sm:text-2xl lg:text-3xl leading-relaxed text-[#FFFDF8]/95">
              “{reviews[index].quote}”
            </blockquote>
            <p className="mt-6 text-sm uppercase tracking-[0.2em] text-[#E5D3A5]">
              {reviews[index].coupleName} · {reviews[index].occasion}
            </p>

            {reviews.length > 1 && (
              <div className="mt-8 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setIndex((i) => (i - 1 + reviews.length) % reviews.length)
                  }
                  aria-label="Previous testimonial"
                  className="w-10 h-10 border border-[#C6A46A]/45 text-[#E5D3A5] hover:bg-[#C6A46A] hover:text-[#211C19] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs text-[#FAF7F0]/70 tabular-nums">
                  {index + 1} / {reviews.length}
                </span>
                <button
                  type="button"
                  onClick={() => setIndex((i) => (i + 1) % reviews.length)}
                  aria-label="Next testimonial"
                  className="w-10 h-10 border border-[#C6A46A]/45 text-[#E5D3A5] hover:bg-[#C6A46A] hover:text-[#211C19] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Hide empty testimonial cards until verified reviews are added in BusinessConfig */
          <div className="mt-12 border border-[#C6A46A]/25 bg-[#2B2420]/70 px-6 py-12 sm:px-12">
            <Quote
              className="w-7 h-7 text-[#C6A46A]/60 mx-auto mb-5"
              aria-hidden="true"
            />
            <h3 className="font-display text-2xl sm:text-3xl text-[#FFFDF8]">
              {t.placeholderTitle}
            </h3>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#FAF7F0]/75 max-w-xl mx-auto">
              {t.placeholderBody}
            </p>
            <div className="mt-7">
              <WhatsAppButton
                message={WHATSAPP_MESSAGES.general}
                context="Testimonials Placeholder"
                variant="primary"
                className="px-6 py-3 text-xs uppercase tracking-[0.16em]"
              >
                {t.placeholderCta}
              </WhatsAppButton>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
