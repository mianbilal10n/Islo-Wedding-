import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  PortfolioItemConfig,
  WHATSAPP_MESSAGES,
} from '../config/BusinessConfig';
import { TRANSLATIONS, useLanguage } from '../context/LanguageContext';
import { SmartImage } from './SmartImage';
import { WhatsAppButton } from './WhatsAppButton';

interface PinnedHorizontalTrackProps {
  items: PortfolioItemConfig[];
  isRtl: boolean;
  renderCard: (item: PortfolioItemConfig, idx: number, isDesktopStrip: boolean) => React.ReactNode;
}

function PinnedHorizontalTrack({ items, isRtl, renderCard }: PinnedHorizontalTrackProps) {
  const pinRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: pinRef,
    offset: ['start start', 'end end'],
  });
  const horizontalX = useTransform(
    scrollYProgress,
    [0, 1],
    isRtl ? ['0%', '52%'] : ['0%', '-52%']
  );

  return (
    <div ref={pinRef} className="hidden lg:block relative h-[210vh] mt-10">
      <div className="sticky top-20 h-[calc(100vh-5rem)] flex items-center overflow-hidden">
        <motion.div
          style={{ x: horizontalX }}
          className="flex items-stretch gap-7 px-8 xl:px-16"
        >
          {items.map((item, idx) => renderCard(item, idx, true))}
        </motion.div>
      </div>
    </div>
  );
}

export function GallerySection() {
  const { lang, isRtl } = useLanguage();
  const t = TRANSLATIONS[lang].portfolio;
  const prefersReduced = useReducedMotion();

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const items = BUSINESS_CONFIG.portfolioItems;
  const filteredItems: PortfolioItemConfig[] =
    selectedCategory === 'ALL'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const usePinnedScroll = !prefersReduced && filteredItems.length > 2;

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') isRtl ? showNext() : showPrev();
      if (e.key === 'ArrowRight') isRtl ? showPrev() : showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext, isRtl]);

  const activeCategoryLabel =
    selectedCategory === 'ALL' ? 'Wedding Celebrations' : selectedCategory;

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setLightboxIndex(null);
    if (sectionRef.current) {
      const top = sectionRef.current.getBoundingClientRect().top + window.scrollY - 72;
      if (window.scrollY > top + 200) {
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  const renderCard = (item: PortfolioItemConfig, idx: number, isDesktopStrip = false) => {
    const title = lang === 'ur' ? item.titleUr : item.titleEn;
    const caption = lang === 'ur' ? item.captionUr : item.captionEn;

    return (
      <article
        key={item.id}
        className={`group relative overflow-hidden bg-[#FFFDF8] border border-[#C6A46A]/30 ${
          isDesktopStrip
            ? 'w-[380px] xl:w-[440px] shrink-0 flex flex-col'
            : 'break-inside-avoid mb-5 flex flex-col'
        }`}
      >
        <button
          type="button"
          onClick={() => openLightbox(idx)}
          data-cursor="view"
          className="relative w-full text-start overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6A46A]"
          aria-label={`${t.viewLabel}: ${title}`}
        >
          <div
            className={`w-full overflow-hidden ${
              isDesktopStrip
                ? 'aspect-[4/3]'
                : item.aspect === 'portrait'
                  ? 'aspect-[3/4]'
                  : item.aspect === 'square'
                    ? 'aspect-square'
                    : 'aspect-[4/3]'
            }`}
          >
            <SmartImage
              src={item.image}
              alt={`${title} — ${caption}`}
              aspectClass="w-full h-full"
              className="group-hover:scale-[1.04] transition-transform duration-700"
              fallbackTitle={title}
            />
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#211C19]/75 via-[#211C19]/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
          />

          <div className="absolute inset-x-0 bottom-0 p-5 text-[#FAF7F0]">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#E5D3A5]">
              {item.category}
            </p>
            <h3 className="mt-1 font-display text-2xl leading-snug text-[#FFFDF8]">{title}</h3>
          </div>
        </button>

        <div className="px-5 py-3.5 flex items-center justify-between gap-3 bg-[#FFFDF8]">
          <span className="text-xs text-[#81766B] truncate">{caption}</span>
          <WhatsAppButton
            message={WHATSAPP_MESSAGES.portfolioInquiry(item.category)}
            context={`Portfolio Item: ${item.category}`}
            variant="ghost"
            className="text-[11px] uppercase tracking-[0.14em]"
          >
            WhatsApp
          </WhatsAppButton>
        </div>
      </article>
    );
  };

  const activeLightboxItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="bg-[#FFFDF8] border-t border-[#C6A46A]/20 py-20 sm:py-24"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Category Inquiry */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#A8874E]">
              {t.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.12] text-[#211C19] text-balance">
              {t.headingStart}{' '}
              <span className="italic text-[#A8874E] font-editorial font-normal">
                {t.headingAccent}
              </span>
            </h2>
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#40352F]/85">
              {t.subtitle}
            </p>
            <p className="mt-2 text-xs italic text-[#81766B]">{t.disclaimer}</p>
          </div>

          <WhatsAppButton
            message={WHATSAPP_MESSAGES.portfolioInquiry(activeCategoryLabel)}
            context={`Portfolio Category: ${activeCategoryLabel}`}
            variant="outline"
            className="px-5 py-2.5 text-xs uppercase tracking-[0.14em] self-start lg:self-end"
          >
            {t.inquireCategory} {activeCategoryLabel}
          </WhatsAppButton>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="mt-9 flex flex-wrap items-center gap-2 border-b border-[#C6A46A]/25 pb-4"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'ALL'}
            onClick={() => handleCategoryChange('ALL')}
            className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              selectedCategory === 'ALL'
                ? 'bg-[#211C19] text-[#FAF7F0]'
                : 'bg-[#FAF7F0] text-[#40352F] border border-[#C6A46A]/30 hover:border-[#C6A46A]'
            }`}
          >
            {t.allFilter}
          </button>

          {t.categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#211C19] text-[#FAF7F0]'
                    : 'bg-[#FAF7F0] text-[#40352F] border border-[#C6A46A]/30 hover:border-[#C6A46A]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop: Pinned Horizontal-Scroll Portfolio Strip */}
      {usePinnedScroll ? (
        <PinnedHorizontalTrack
          items={filteredItems}
          isRtl={isRtl}
          renderCard={renderCard}
        />
      ) : (
        <div className="hidden lg:grid max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 mt-10 grid-cols-3 gap-7">
          {filteredItems.map((item, idx) => renderCard(item, idx, false))}
        </div>
      )}

      {/* Mobile & Tablet: Vertical Masonry Grid */}
      <div className="lg:hidden max-w-[1320px] mx-auto px-4 sm:px-6 mt-8 columns-1 sm:columns-2 gap-5">
        {filteredItems.map((item, idx) => renderCard(item, idx, false))}
      </div>

      {/* Accessible Lightbox */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'ur' ? activeLightboxItem.titleUr : activeLightboxItem.titleEn}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[90] bg-[#211C19]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#FFFDF8] border border-[#C6A46A]/45 overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-20 w-10 h-10 bg-[#211C19]/85 text-[#FAF7F0] hover:bg-[#C6A46A] hover:text-[#211C19] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] bg-[#211C19]">
                <img
                  src={activeLightboxItem.image}
                  alt={
                    lang === 'ur'
                      ? activeLightboxItem.titleUr
                      : activeLightboxItem.titleEn
                  }
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous photograph"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#211C19]/80 text-[#FAF7F0] hover:bg-[#C6A46A] hover:text-[#211C19] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next photograph"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#211C19]/80 text-[#FAF7F0] hover:bg-[#C6A46A] hover:text-[#211C19] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#A8874E] tabular-nums">
                    {activeLightboxItem.category} · {lightboxIndex + 1} / {filteredItems.length}
                  </p>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl text-[#211C19]">
                    {lang === 'ur'
                      ? activeLightboxItem.titleUr
                      : activeLightboxItem.titleEn}
                  </h3>
                  <p className="mt-1 text-sm text-[#81766B]">
                    {lang === 'ur'
                      ? activeLightboxItem.captionUr
                      : activeLightboxItem.captionEn}
                  </p>
                </div>

                <WhatsAppButton
                  message={WHATSAPP_MESSAGES.portfolioInquiry(activeLightboxItem.category)}
                  context={`Lightbox: ${activeLightboxItem.category}`}
                  variant="primary"
                  className="px-6 py-3 text-xs uppercase tracking-[0.14em]"
                >
                  {t.inquireCategory} {activeLightboxItem.category}
                </WhatsAppButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
