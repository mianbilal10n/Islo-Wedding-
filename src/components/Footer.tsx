import { BUSINESS_CONFIG, WHATSAPP_MESSAGES } from '../config/BusinessConfig';
import { TRANSLATIONS, useLanguage } from '../context/LanguageContext';
import { IsloWeddingLogo } from './IsloWeddingLogo';
import { WhatsAppButton } from './WhatsAppButton';

export function Footer() {
  const { lang } = useLanguage();
  const tNav = TRANSLATIONS[lang].nav;
  const tServices = TRANSLATIONS[lang].services.items;
  const tFooter = TRANSLATIONS[lang].footer;

  const activeServices = BUSINESS_CONFIG.services.filter((s) => s.enabled).slice(0, 6);
  const hasAddress = Boolean(BUSINESS_CONFIG.completeAddress.trim());
  const hasInstagram = Boolean(
    BUSINESS_CONFIG.instagramUrl.trim() || BUSINESS_CONFIG.instagramUsername.trim()
  );
  const hasFacebook = Boolean(BUSINESS_CONFIG.facebookUrl.trim());

  return (
    <footer className="bg-[#211C19] text-[#FAF7F0] border-t border-[#C6A46A]/30">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Top Wordmark & Floral Divider */}
        <div className="flex flex-col items-center text-center pb-12 border-b border-[#C6A46A]/20">
          <IsloWeddingLogo variant="light" showTagline={true} />

          {/* Floral Line Art */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 28"
            fill="none"
            className="mt-6 w-48 h-6 text-[#C6A46A]/70"
          >
            <path
              d="M10 14H88M132 14H210M110 4C112.5 9.5 115.5 12 121 14C115.5 16 112.5 18.5 110 24C107.5 18.5 104.5 16 99 14C104.5 12 107.5 9.5 110 4Z"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>
        </div>

        {/* Navigation, Services, Direct Contact Columns */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 border-b border-[#C6A46A]/20">
          {/* Quick Navigation */}
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.24em] text-[#E5D3A5]">
              {tFooter.quickNav}
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#FAF7F0]/80">
              <li>
                <a href="#home" className="hover:text-[#E5D3A5] transition-colors">
                  {tNav.home}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#E5D3A5] transition-colors">
                  {tNav.about}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#E5D3A5] transition-colors">
                  {tNav.services}
                </a>
              </li>
              <li>
                <a href="#styles" className="hover:text-[#E5D3A5] transition-colors">
                  {tNav.styles}
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-[#E5D3A5] transition-colors">
                  {tNav.portfolio}
                </a>
              </li>
              <li>
                <a href="#planner" className="hover:text-[#E5D3A5] transition-colors">
                  {tNav.planner}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#E5D3A5] transition-colors">
                  {tNav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Wedding Services */}
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.24em] text-[#E5D3A5]">
              {tFooter.servicesTitle}
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-[#FAF7F0]/80">
              {activeServices.map((srv) => {
                const label =
                  tServices[srv.id as keyof typeof tServices]?.title ??
                  srv.whatsappContext;
                return (
                  <li key={srv.id}>
                    <a href="#services" className="hover:text-[#E5D3A5] transition-colors">
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* WhatsApp & Conditional Contact */}
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.24em] text-[#E5D3A5]">
              {tFooter.connectTitle}
            </h3>
            <div className="mt-5 space-y-3 text-sm text-[#FAF7F0]/85">
              <p dir="ltr" className="font-display text-2xl text-[#FFFDF8] tabular-nums">
                {BUSINESS_CONFIG.internationalPhone}
              </p>
              <p dir="ltr" className="text-xs tracking-[0.16em] text-[#E5D3A5]/80 tabular-nums">
                {BUSINESS_CONFIG.displayPhone}
              </p>

              {hasAddress && (
                <p className="text-sm text-[#FAF7F0]/75">
                  {[BUSINESS_CONFIG.completeAddress, BUSINESS_CONFIG.city]
                    .filter(Boolean)
                    .join(', ')}
                </p>
              )}

              {(hasInstagram || hasFacebook) && (
                <div className="flex items-center gap-4 pt-1 text-xs uppercase tracking-[0.16em]">
                  {hasInstagram && (
                    <a
                      href={
                        BUSINESS_CONFIG.instagramUrl ||
                        `https://instagram.com/${BUSINESS_CONFIG.instagramUsername.replace(
                          /^@/,
                          ''
                        )}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#E5D3A5] hover:underline"
                    >
                      Instagram
                    </a>
                  )}
                  {hasFacebook && (
                    <a
                      href={BUSINESS_CONFIG.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#E5D3A5] hover:underline"
                    >
                      Facebook
                    </a>
                  )}
                </div>
              )}

              <div className="pt-2">
                <WhatsAppButton
                  message={WHATSAPP_MESSAGES.general}
                  context="Footer CTA"
                  variant="primary"
                  className="px-5 py-2.5 text-xs uppercase tracking-[0.15em]"
                >
                  WhatsApp
                </WhatsAppButton>
              </div>
            </div>
          </div>
        </div>

        {/* Closing Urdu Blessing & Copyright */}
        <div className="pt-8 flex flex-col items-center text-center gap-4">
          <p
            dir="rtl"
            lang="ur"
            className="font-urdu text-xl sm:text-2xl text-[#E5D3A5]"
          >
            {tFooter.urduBlessing}
          </p>
          <p className="text-xs tracking-[0.14em] text-[#FAF7F0]/60">
            © {new Date().getFullYear()} {BUSINESS_CONFIG.displayWordmark}. {tFooter.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
