import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { IsloWeddingLogo } from './IsloWeddingLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { WhatsAppButton } from './WhatsAppButton';
import { WHATSAPP_MESSAGES } from '../config/BusinessConfig';
import { TRANSLATIONS, useLanguage } from '../context/LanguageContext';

export function Navbar() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].nav;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '#home', label: t.home },
    { href: '#about', label: t.about },
    { href: '#services', label: t.services },
    { href: '#styles', label: t.styles },
    { href: '#portfolio', label: t.portfolio },
    { href: '#planner', label: t.planner },
    { href: '#contact', label: t.contact },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFFDF8]/88 backdrop-blur-md border-b border-[#C6A46A]/25 shadow-xs'
          : 'bg-[#FAF7F0]/92 backdrop-blur-xs border-b border-[#C6A46A]/15'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A46A]"
          aria-label="Islo Wedding Home"
        >
          <IsloWeddingLogo variant="compact" showTagline={false} />
        </a>

        {/* Zone 2: Horizontal Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6 2xl:gap-7"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 text-[13px] font-medium tracking-[0.08em] uppercase text-[#40352F] hover:text-[#A8874E] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#C6A46A] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Toggle + Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <LanguageSwitcher className="hidden sm:inline-flex" />

          <a
            href="#planner"
            className="hidden md:inline-flex items-center justify-center px-5 py-2 text-xs font-medium uppercase tracking-[0.14em] bg-[#211C19] text-[#FAF7F0] border border-[#211C19] hover:bg-[#C6A46A] hover:border-[#C6A46A] hover:text-[#211C19] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            {t.bookWedding}
          </a>

          {/* Mobile & Tablet Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 text-[#211C19] border border-[#C6A46A]/35 bg-[#FFFDF8] hover:border-[#C6A46A] transition-colors cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="xl:hidden bg-[#FFFDF8] border-b border-[#C6A46A]/30 shadow-lg"
          >
            <nav
              aria-label="Mobile Navigation"
              className="max-w-[1320px] mx-auto px-4 sm:px-6 py-6 flex flex-col gap-1"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="py-3 px-2 text-base font-medium text-[#40352F] hover:text-[#A8874E] border-b border-[#C6A46A]/15 transition-colors"
                >
                  {item.label}
                </a>
              ))}

              <div className="pt-5 flex flex-wrap items-center justify-between gap-4">
                <LanguageSwitcher />
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#planner"
                    onClick={handleNavClick}
                    className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] bg-[#211C19] text-[#FAF7F0] whitespace-nowrap shrink-0"
                  >
                    {t.bookWedding}
                  </a>
                  <WhatsAppButton
                    message={WHATSAPP_MESSAGES.general}
                    context="Mobile Menu"
                    variant="outline"
                    onAfterClick={handleNavClick}
                  >
                    WhatsApp
                  </WhatsAppButton>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
