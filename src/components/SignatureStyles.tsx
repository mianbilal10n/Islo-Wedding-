import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { WEDDING_IMAGES, WHATSAPP_MESSAGES } from '../config/BusinessConfig';
import { TRANSLATIONS, useLanguage } from '../context/LanguageContext';
import { SmartImage } from './SmartImage';
import { WhatsAppButton } from './WhatsAppButton';

interface SignatureStylesProps {
  onExploreStyle?: (styleId: string) => void;
}

const STYLE_MEDIA: Record<
  string,
  {
    image: string;
    englishName: string;
    overlayClass: string;
    imageFilterClass: string;
    swatches: string[];
  }
> = {
  royal: {
    image: WEDDING_IMAGES.HERO_STAGE,
    englishName: 'Royal Elegance',
    overlayClass:
      'bg-gradient-to-t from-[#211C19]/85 via-[#211C19]/30 to-[#C6A46A]/10',
    imageFilterClass: 'contrast-[1.03] saturate-[1.04]',
    swatches: ['#FAF7F0', '#C6A46A', '#E5D3A5'],
  },
  floral: {
    image: WEDDING_IMAGES.BRIDAL_ENTRANCE,
    englishName: 'Floral Romance',
    overlayClass:
      'bg-gradient-to-t from-[#211C19]/80 via-[#40352F]/25 to-[#EEDBD7]/15',
    imageFilterClass: 'brightness-[1.03] saturate-[1.06]',
    swatches: ['#EEDBD7', '#FFFDF8', '#C99A9B'],
  },
  minimal: {
    image: WEDDING_IMAGES.FLORAL_RECEPTION,
    englishName: 'Modern Minimal',
    overlayClass:
      'bg-gradient-to-t from-[#211C19]/85 via-[#211C19]/30 to-transparent',
    imageFilterClass: 'contrast-[1.05] saturate-[0.92]',
    swatches: ['#FFFDF8', '#A8874E', '#211C19'],
  },
  traditional: {
    image: WEDDING_IMAGES.MEHNDI_NIKKAH,
    englishName: 'Traditional Pakistani',
    overlayClass:
      'bg-gradient-to-t from-[#211C19]/85 via-[#40352F]/30 to-[#C6A46A]/15',
    imageFilterClass: 'saturate-[1.12] contrast-[1.03]',
    swatches: ['#C6A46A', '#A8874E', '#FAF7F0'],
  },
};

export function SignatureStyles({ onExploreStyle }: SignatureStylesProps) {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].styles;
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeStyle = t.list[activeIndex];
  const activeMedia = STYLE_MEDIA[activeStyle.id];

  return (
    <section
      id="styles"
      className="py-20 sm:py-28 bg-[#211C19] text-[#FAF7F0] border-t border-[#C6A46A]/20"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#E5D3A5]">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.12] text-[#FFFDF8] text-balance">
            {t.headingStart}{' '}
            <span className="italic text-[#E5D3A5] font-editorial font-normal">
              {t.headingAccent}
            </span>
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#FAF7F0]/80 max-w-2xl">
            {t.subtitle}
          </p>
        </div>

        {/* Desktop: Editorial Tabbed Showcase */}
        <div className="mt-12 hidden lg:grid grid-cols-12 gap-10 items-stretch">
          {/* Style Tabs Column */}
          <div className="col-span-5 flex flex-col justify-between gap-3" role="tablist" aria-label="Signature Wedding Styles">
            {t.list.map((style, idx) => {
              const isSelected = idx === activeIndex;
              const media = STYLE_MEDIA[style.id];
              return (
                <button
                  key={style.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`text-start p-6 border transition-all duration-250 cursor-pointer ${
                    isSelected
                      ? 'bg-[#2B2420] border-[#C6A46A]'
                      : 'bg-transparent border-[#C6A46A]/20 hover:border-[#C6A46A]/55'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-2xl text-[#FFFDF8]">
                      <span className="text-[#C6A46A] italic me-2.5 text-lg tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {style.name}
                    </span>

                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      {media.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="w-3 h-3 rounded-full border border-[#FAF7F0]/30"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="mt-2 text-xs tracking-[0.14em] uppercase text-[#E5D3A5]/80">
                    {style.tagline}
                  </p>

                  {isSelected && (
                    <p className="mt-3 text-sm leading-relaxed text-[#FAF7F0]/80">
                      {style.desc}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Visual Showcase Panel */}
          <div className="col-span-7 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStyle.id}
                initial={prefersReduced ? false : { opacity: 0.4, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0.4 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-full min-h-[540px] border border-[#C6A46A]/35 overflow-hidden"
                data-cursor="view"
              >
                <SmartImage
                  src={activeMedia.image}
                  alt={`${activeStyle.name} wedding aesthetic`}
                  aspectClass="w-full h-full min-h-[540px]"
                  className={activeMedia.imageFilterClass}
                  fallbackTitle={activeStyle.name}
                />

                <div
                  aria-hidden="true"
                  className={`absolute inset-0 pointer-events-none ${activeMedia.overlayClass}`}
                />

                <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10 flex flex-col gap-5">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.26em] text-[#E5D3A5]">
                      {activeStyle.palette.join(' · ')}
                    </p>
                    <h3 className="mt-2 font-display text-4xl text-[#FFFDF8]">
                      {activeStyle.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#FAF7F0]/85 max-w-xl">
                      {activeStyle.desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href="#planner"
                      onClick={() => onExploreStyle?.(activeMedia.englishName)}
                      className="inline-flex items-center gap-2 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] bg-[#C6A46A] text-[#211C19] hover:bg-[#E5D3A5] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{t.exploreStyle}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>

                    <WhatsAppButton
                      message={WHATSAPP_MESSAGES.styleInquiry(activeMedia.englishName)}
                      context={`Style: ${activeMedia.englishName}`}
                      variant="outline"
                      className="!text-[#FAF7F0] !border-[#E5D3A5]/70 hover:!text-[#211C19] px-6 py-3 text-xs uppercase tracking-[0.16em]"
                    >
                      {t.whatsappStyle}
                    </WhatsAppButton>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile & Tablet: Stacked Editorial Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
          {t.list.map((style, idx) => {
            const media = STYLE_MEDIA[style.id];
            return (
              <article
                key={style.id}
                className="border border-[#C6A46A]/30 bg-[#2B2420] overflow-hidden flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <SmartImage
                    src={media.image}
                    alt={`${style.name} wedding design`}
                    aspectClass="w-full h-full"
                    className={media.imageFilterClass}
                    fallbackTitle={style.name}
                  />
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 pointer-events-none ${media.overlayClass}`}
                  />
                  <span className="absolute top-4 left-4 text-xs font-display italic text-[#E5D3A5] bg-[#211C19]/80 px-2.5 py-1">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#E5D3A5]">
                      {style.tagline}
                    </p>
                    <h3 className="mt-2 font-display text-2xl text-[#FFFDF8]">{style.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#FAF7F0]/80">{style.desc}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[#C6A46A]/20">
                    <a
                      href="#planner"
                      onClick={() => onExploreStyle?.(media.englishName)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] bg-[#C6A46A] text-[#211C19] whitespace-nowrap shrink-0"
                    >
                      <span>{t.exploreStyle}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>

                    <WhatsAppButton
                      message={WHATSAPP_MESSAGES.styleInquiry(media.englishName)}
                      context={`Style Mobile: ${media.englishName}`}
                      variant="outline"
                      className="!text-[#FAF7F0] !border-[#E5D3A5]/60 px-4 py-2.5 text-xs uppercase tracking-[0.14em]"
                    >
                      WhatsApp
                    </WhatsAppButton>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
