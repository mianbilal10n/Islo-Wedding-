import { useLanguage } from '../context/LanguageContext';

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      dir="ltr"
      className={`inline-flex items-center border border-[#C6A46A]/45 bg-[#FFFDF8]/70 shrink-0 ${className}`}
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`px-2.5 py-1 text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
          lang === 'en'
            ? 'bg-[#211C19] text-[#FAF7F0]'
            : 'text-[#40352F] hover:text-[#A8874E]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('ur')}
        aria-pressed={lang === 'ur'}
        className={`px-2.5 py-1 text-xs font-urdu leading-none whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
          lang === 'ur'
            ? 'bg-[#211C19] text-[#FAF7F0]'
            : 'text-[#40352F] hover:text-[#A8874E]'
        }`}
      >
        اردو
      </button>
    </div>
  );
}
