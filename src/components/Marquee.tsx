import { TRANSLATIONS, useLanguage } from '../context/LanguageContext';

export function Marquee() {
  const { lang } = useLanguage();
  const occasions = TRANSLATIONS[lang].marquee;

  const renderTrack = (keyPrefix: string) => (
    <div className="flex items-center shrink-0">
      {occasions.map((item, idx) => (
        <div key={`${keyPrefix}-${idx}`} className="flex items-center shrink-0">
          <span
            className={`px-6 sm:px-10 text-3xl sm:text-5xl lg:text-[54px] leading-none whitespace-nowrap select-none ${
              lang === 'ur'
                ? 'font-urdu text-[#A8874E]/80 py-2'
                : 'font-editorial italic font-normal tracking-wider marquee-outline'
            }`}
          >
            {item}
          </span>
          <span
            aria-hidden="true"
            className="text-[#C6A46A]/65 text-lg select-none"
          >
            ✦
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <section
      aria-label="Wedding Celebrations"
      className="relative w-full overflow-hidden border-y border-[#C6A46A]/25 bg-[#FFFDF8] py-6 sm:py-8"
    >
      <div className="flex w-max animate-marquee-slow">
        {renderTrack('a')}
        {renderTrack('b')}
      </div>
    </section>
  );
}
