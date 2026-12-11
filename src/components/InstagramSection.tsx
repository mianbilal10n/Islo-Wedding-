import { ArrowUpRight, Instagram } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/BusinessConfig';
import { TRANSLATIONS, useLanguage } from '../context/LanguageContext';
import { SmartImage } from './SmartImage';

export function InstagramSection() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].instagram;

  const handle = BUSINESS_CONFIG.instagramUsername.trim();
  if (!handle) {
    return null;
  }

  const profileUrl =
    BUSINESS_CONFIG.instagramUrl.trim() || `https://instagram.com/${handle.replace(/^@/, '')}`;

  return (
    <section className="py-20 sm:py-24 bg-[#FFFDF8] border-t border-[#C6A46A]/20">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#A8874E]">
              {t.eyebrow} · @{handle.replace(/^@/, '')}
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.12] text-[#211C19]">
              {t.headingStart}{' '}
              <span className="italic text-[#A8874E] font-editorial font-normal">
                {t.headingAccent}
              </span>
            </h2>
          </div>

          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] border border-[#C6A46A] text-[#211C19] hover:bg-[#C6A46A] transition-colors whitespace-nowrap shrink-0 self-start sm:self-end"
          >
            <Instagram className="w-4 h-4" aria-hidden="true" />
            <span>{t.followBtn}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {BUSINESS_CONFIG.instagramTiles.map((tile) => (
            <a
              key={tile.id}
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="view"
              className="group relative aspect-square overflow-hidden border border-[#C6A46A]/25"
            >
              <SmartImage
                src={tile.image}
                alt={tile.caption}
                aspectClass="w-full h-full"
                className="group-hover:scale-105 transition-transform duration-700"
                fallbackTitle={tile.caption}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#211C19]/0 group-hover:bg-[#211C19]/40 transition-colors duration-300"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
