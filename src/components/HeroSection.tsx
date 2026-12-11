import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { WEDDING_IMAGES, WHATSAPP_MESSAGES } from '../config/BusinessConfig';
import { TRANSLATIONS, useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';

const HERO_SLIDES = [
  {
    src: WEDDING_IMAGES.HERO_STAGE,
    alt: 'Luxury Pakistani wedding reception stage with ivory silk draping, champagne gold arches, chandeliers, and floral aisle',
  },
  {
    src: WEDDING_IMAGES.BRIDAL_ENTRANCE,
    alt: 'Pakistani bride in ivory and champagne gold walking beneath a lush jasmine and blush rose floral canopy',
  },
  {
    src: WEDDING_IMAGES.FLORAL_RECEPTION,
    alt: 'Romantic glass marquee evening wedding reception with ivory linens, taper candles, and floral centerpieces',
  },
];

const BOKEH_PARTICLES = [
  { id: 1, top: '18%', left: '14%', size: 6, delay: 0, duration: 7 },
  { id: 2, top: '32%', left: '82%', size: 8, delay: 1.2, duration: 8.5 },
  { id: 3, top: '62%', left: '22%', size: 5, delay: 2.1, duration: 6.5 },
  { id: 4, top: '26%', left: '56%', size: 7, delay: 0.7, duration: 9 },
  { id: 5, top: '72%', left: '74%', size: 6, delay: 1.8, duration: 7.5 },
  { id: 6, top: '48%', left: '40%', size: 4, delay: 2.8, duration: 8 },
];

export function HeroSection() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].hero;
  const prefersReduced = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);

  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 700], [0, prefersReduced ? 0 : 110]);
  const contentOpacity = useTransform(scrollY, [0, 500], [1, prefersReduced ? 1 : 0.25]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#211C19] pt-16"
    >
      {/* Crossfading Parallax Photography */}
      <motion.div
        style={{ y: parallaxY }}
        className="absolute inset-0 w-full h-[112%] -top-[6%] pointer-events-none"
      >
        {HERO_SLIDES.map((slide, idx) => (
          <motion.div
            key={slide.src}
            initial={false}
            animate={{
              opacity: activeSlide === idx ? 1 : 0,
              scale: activeSlide === idx && !prefersReduced ? 1.03 : 1.08,
            }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={slide.src}
              alt={slide.alt}
              loading={idx === 0 ? 'eager' : 'lazy'}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        ))}

        {/* Measured Luxury Scrim for WCAG AA Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#211C19]/65 via-[#211C19]/50 to-[#211C19]/85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(33,28,25,0.55)_100%)]"
        />
      </motion.div>

      {/* Soft Floating Bokeh Light Motes */}
      {!prefersReduced && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          {BOKEH_PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              style={{ top: p.top, left: p.left, width: p.size, height: p.size }}
              animate={{
                y: [-10, 14, -10],
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-[#E5D3A5]/60 blur-[1px]"
            />
          ))}
        </div>
      )}

      {/* Subtle Floral Corner Line Art */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 180"
        fill="none"
        className="hidden md:block absolute top-24 left-8 w-28 h-28 text-[#E5D3A5]/25 pointer-events-none"
      >
        <path
          d="M12 168C12 88 68 24 168 12M12 110C48 110 88 76 110 12"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="110" cy="12" r="2.5" fill="currentColor" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 180 180"
        fill="none"
        className="hidden md:block absolute bottom-16 right-8 w-28 h-28 text-[#E5D3A5]/25 pointer-events-none rotate-180"
      >
        <path
          d="M12 168C12 88 68 24 168 12M12 110C48 110 88 76 110 12"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="110" cy="12" r="2.5" fill="currentColor" />
      </svg>

      {/* Main Hero Copy & Conversion Anchors */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-[#FAF7F0]"
      >
        {/* Clean Unboxed Kicker */}
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-[11px] sm:text-xs font-medium tracking-[0.3em] uppercase text-[#E5D3A5]"
        >
          {t.kicker}
        </motion.p>

        {/* Display Headline with Italic Champagne Accent */}
        <motion.h1
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 font-display font-normal text-[clamp(2.35rem,5.2vw,4.65rem)] leading-[1.08] tracking-[-0.01em] text-[#FFFDF8] text-balance"
        >
          {t.headlineStart}{' '}
          <span className="block sm:inline italic text-[#E5D3A5] font-editorial font-normal">
            {t.headlineAccent}
          </span>
        </motion.h1>

        {/* Supporting Narrative */}
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-2xl mx-auto text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#FAF7F0]/90 font-light"
        >
          {t.subtitle}
        </motion.p>

        {/* Urdu Calligraphic Accent */}
        <motion.p
          dir="rtl"
          lang="ur"
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 font-urdu text-lg sm:text-xl text-[#E5D3A5] tracking-normal"
        >
          {t.urduQuote}
        </motion.p>

        {/* Primary Conversion CTAs */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#planner"
            className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium uppercase tracking-[0.14em] bg-[#C6A46A] text-[#211C19] border border-[#C6A46A] hover:bg-[#E5D3A5] hover:border-[#E5D3A5] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            {t.planCta}
          </a>

          <WhatsAppButton
            message={WHATSAPP_MESSAGES.heroBooking}
            context="Hero CTA"
            variant="outline"
            className="!text-[#FAF7F0] !border-[#E5D3A5]/80 hover:!text-[#211C19] px-7 py-3.5 text-sm uppercase tracking-[0.14em]"
          >
            {t.whatsappCta}
          </WhatsAppButton>
        </motion.div>

        {/* Slide Indicators */}
        <div className="mt-10 flex items-center justify-center gap-2.5" aria-label="Hero slide selector">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`View hero scene ${idx + 1}`}
              aria-pressed={activeSlide === idx}
              className={`h-[2px] transition-all duration-300 cursor-pointer ${
                activeSlide === idx
                  ? 'w-10 bg-[#E5D3A5]'
                  : 'w-5 bg-[#FAF7F0]/35 hover:bg-[#FAF7F0]/70'
              }`}
            />
          ))}
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        aria-label={t.scrollLabel}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 inline-flex flex-col items-center gap-1.5 text-[#E5D3A5]/80 hover:text-[#FFFDF8] transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.26em] whitespace-nowrap">
          {t.scrollLabel}
        </span>
        <motion.span
          animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
        </motion.span>
      </a>
    </section>
  );
}
