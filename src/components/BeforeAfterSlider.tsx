import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { WEDDING_IMAGES } from '../config/BusinessConfig';
import { TRANSLATIONS, useLanguage } from '../context/LanguageContext';

export function BeforeAfterSlider() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].beforeAfter;
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updatePositionFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setPosition(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(4);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(96);
    }
  };

  return (
    <section
      id="transformation"
      className="py-20 sm:py-28 bg-[#FAF7F0] border-t border-[#C6A46A]/20"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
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
        </div>

        {/* Interactive Comparison Frame (forced LTR geometry so left=Before, right=After consistently) */}
        <div className="mt-12">
          <div
            ref={containerRef}
            dir="ltr"
            role="slider"
            tabIndex={0}
            aria-label="Before and after wedding venue transformation comparison"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(position)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            className="relative w-full aspect-[4/3] sm:aspect-[16/10] max-h-[640px] overflow-hidden border border-[#C6A46A]/45 select-none touch-none cursor-ew-resize focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A46A] bg-[#211C19]"
          >
            {/* RIGHT / AFTER Layer (Full Background) */}
            <img
              src={WEDDING_IMAGES.HERO_STAGE}
              alt="Transformed luxury Pakistani wedding reception stage styled by Islo Wedding"
              loading="lazy"
              referrerPolicy="no-referrer"
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
            />

            {/* LEFT / BEFORE Layer (Clipped by position %) */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <img
                src={WEDDING_IMAGES.EMPTY_VENUE}
                alt="Empty luxury wedding banquet hall prior to floral and stage styling"
                loading="lazy"
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Subtle Top/Bottom Labels */}
            <span className="absolute top-4 left-4 z-10 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] bg-[#211C19]/80 text-[#FAF7F0] backdrop-blur-xs pointer-events-none">
              {t.beforeLabel}
            </span>

            <span className="absolute top-4 right-4 z-10 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] bg-[#C6A46A] text-[#211C19] pointer-events-none">
              {t.afterLabel}
            </span>

            {/* Vertical Gold Handle Line */}
            <div
              aria-hidden="true"
              style={{ left: `${position}%` }}
              className="absolute top-0 bottom-0 w-[2px] -translate-x-1/2 bg-[#E5D3A5] shadow-[0_0_12px_rgba(33,28,25,0.65)] pointer-events-none"
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FFFDF8] border-2 border-[#C6A46A] text-[#211C19] shadow-lg flex items-center justify-center">
                <MoveHorizontal className="w-5 h-5 text-[#A8874E]" />
              </div>
            </div>
          </div>

          <p className="mt-3 text-center text-xs uppercase tracking-[0.2em] text-[#81766B]">
            {t.dragHint}
          </p>
        </div>
      </div>
    </section>
  );
}
