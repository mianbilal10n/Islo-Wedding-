import { motion, useReducedMotion } from 'motion/react';
import { WEDDING_IMAGES, WHATSAPP_MESSAGES } from '../config/BusinessConfig';
import { TRANSLATIONS, useLanguage } from '../context/LanguageContext';
import { SmartImage } from './SmartImage';
import { WhatsAppButton } from './WhatsAppButton';

export function AboutSection() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].philosophy;
  const prefersReduced = useReducedMotion();

  const words = t.lead.split(' ');

  return (
    <section id="about" className="relative py-20 sm:py-28 lg:py-32 bg-[#FAF7F0]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Arch-Masked Editorial Photograph */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <div className="relative w-full max-w-[440px]">
              {/* Outer Champagne Gold Arch Line */}
              <div
                aria-hidden="true"
                className="absolute -top-3 -left-3 right-3 bottom-3 rounded-t-[240px] border border-[#C6A46A]/45 pointer-events-none"
              />

              <div
                data-cursor="view"
                className="relative rounded-t-[240px] overflow-hidden border border-[#C6A46A]/30 shadow-sm aspect-[3/4] bg-[#EFE7D6]"
              >
                <SmartImage
                  src={WEDDING_IMAGES.PHILOSOPHY_ARCH}
                  alt="Bespoke Pakistani wedding floral styling inside a warm ivory arch with garden roses and fresh mogra jasmine"
                  aspectClass="w-full h-full"
                  fallbackTitle="Our Philosophy"
                />
              </div>

              {/* Subtle Floral Line Ornament */}
              <svg
                aria-hidden="true"
                viewBox="0 0 120 40"
                fill="none"
                className="mx-auto mt-5 w-24 h-8 text-[#C6A46A]/70"
              >
                <path
                  d="M10 20H46M74 20H110M60 8C62.5 14 66 17.5 72 20C66 22.5 62.5 26 60 32C57.5 26 54 22.5 48 20C54 17.5 57.5 14 60 8Z"
                  stroke="currentColor"
                  strokeWidth="1.1"
                />
              </svg>
            </div>
          </motion.div>

          {/* Editorial Storytelling Copy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#A8874E]">
              {t.eyebrow}
            </p>

            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.12] text-[#211C19] text-balance">
              {t.headingStart}{' '}
              <span className="italic text-[#A8874E] font-editorial font-normal">
                {t.headingAccent}
              </span>
            </h2>

            {/* Delicate Gold Hairline Divider */}
            <div className="mt-6 flex items-center gap-3" aria-hidden="true">
              <span className="h-[1px] w-14 bg-[#C6A46A]" />
              <span className="text-[#C6A46A] text-xs">✦</span>
              <span className="h-[1px] w-6 bg-[#C6A46A]/45" />
            </div>

            {/* Animated Word Highlighting Lead Paragraph */}
            <p className="mt-7 font-display text-xl sm:text-2xl lg:text-[26px] leading-[1.48] text-[#211C19]">
              {words.map((word, idx) => (
                <motion.span
                  key={idx}
                  initial={prefersReduced ? false : { opacity: 0.35 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.4,
                    delay: prefersReduced ? 0 : Math.min(idx * 0.018, 0.7),
                  }}
                  className="inline-block me-[0.28em]"
                >
                  {word}
                </motion.span>
              ))}
            </p>

            <p className="mt-6 text-[15px] sm:text-base leading-[1.75] text-[#40352F]/90 max-w-2xl">
              {t.body}
            </p>

            {/* Unboxed Metadata Pillars (Zero Pills) */}
            <div className="mt-8 pt-6 border-t border-[#C6A46A]/25 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-[13px] tracking-[0.14em] uppercase text-[#81766B]">
              {t.pillars.map((pillar, index) => (
                <span key={pillar} className="inline-flex items-center gap-4">
                  <span>{pillar}</span>
                  {index < t.pillars.length - 1 && (
                    <span aria-hidden="true" className="text-[#C6A46A]">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>

            <div className="mt-9">
              <WhatsAppButton
                message={WHATSAPP_MESSAGES.general}
                context="Philosophy Section"
                variant="outline"
                className="px-7 py-3 text-xs uppercase tracking-[0.16em]"
              >
                {t.cta}
              </WhatsAppButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
