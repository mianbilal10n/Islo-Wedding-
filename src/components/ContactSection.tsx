import { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { BUSINESS_CONFIG, WHATSAPP_MESSAGES } from '../config/BusinessConfig';
import { TRANSLATIONS, useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';
import { WhatsAppQRCode } from './WhatsAppQRCode';

export function ContactSection() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].contact;
  const [toastText, setToastText] = useState<string>('');

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setToastText(`${t.copiedToast}: ${label}`);
      window.setTimeout(() => setToastText(''), 3000);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setToastText(`${t.copiedToast}: ${label}`);
      window.setTimeout(() => setToastText(''), 3000);
    }
  };

  const hasAddress = Boolean(BUSINESS_CONFIG.completeAddress.trim());
  const hasCity = Boolean(BUSINESS_CONFIG.city.trim());
  const hasHours = Boolean(BUSINESS_CONFIG.businessHours.trim());
  const hasEmail = Boolean(BUSINESS_CONFIG.businessEmail.trim());
  const hasMap = Boolean(BUSINESS_CONFIG.googleMapsEmbedUrl.trim() && hasAddress);
  const hasDirections = Boolean(
    (BUSINESS_CONFIG.googleMapsDirectionsUrl.trim() || hasAddress) && hasAddress
  );
  const hasInstagram = Boolean(BUSINESS_CONFIG.instagramUrl.trim() || BUSINESS_CONFIG.instagramUsername.trim());
  const hasFacebook = Boolean(BUSINESS_CONFIG.facebookUrl.trim());

  const directionsHref =
    BUSINESS_CONFIG.googleMapsDirectionsUrl.trim() ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      BUSINESS_CONFIG.completeAddress
    )}`;

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#FFFDF8] border-t border-[#C6A46A]/25"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Primary Contact Card */}
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#A8874E]">
              {t.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.12] text-[#211C19] text-balance">
              {t.headingStart}{' '}
              <span className="italic text-[#A8874E] font-editorial font-normal">
                {t.headingAccent}
              </span>
            </h2>
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#40352F]/85 max-w-xl">
              {t.subtitle}
            </p>

            {/* Verified Contact Details */}
            <div className="mt-8 border-t border-[#C6A46A]/25 pt-7 space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#C6A46A]/15 pb-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#81766B]">
                    {BUSINESS_CONFIG.displayWordmark}
                  </p>
                  <p className="mt-1 font-display text-2xl sm:text-3xl text-[#211C19] tabular-nums" dir="ltr">
                    {BUSINESS_CONFIG.displayPhone}
                  </p>
                </div>

                <div className="text-start sm:text-end">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#81766B]">
                    {t.whatsappLabel}
                  </p>
                  <p className="mt-1 font-display text-2xl sm:text-3xl text-[#A8874E] tabular-nums" dir="ltr">
                    {BUSINESS_CONFIG.internationalPhone}
                  </p>
                </div>
              </div>

              {/* Conditional Optional Details */}
              {(hasAddress || hasCity) && (
                <div className="flex items-start gap-3 text-sm text-[#40352F]">
                  <MapPin className="w-4 h-4 text-[#A8874E] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.16em] text-[#81766B]">
                      {t.addressLabel}
                    </span>
                    <span>
                      {[BUSINESS_CONFIG.completeAddress, BUSINESS_CONFIG.city]
                        .filter(Boolean)
                        .join(', ')}
                    </span>
                  </div>
                </div>
              )}

              {hasEmail && (
                <div className="flex items-start gap-3 text-sm text-[#40352F]">
                  <Mail className="w-4 h-4 text-[#A8874E] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.16em] text-[#81766B]">
                      {t.emailLabel}
                    </span>
                    <a
                      href={`mailto:${BUSINESS_CONFIG.businessEmail}`}
                      className="hover:text-[#A8874E] transition-colors"
                    >
                      {BUSINESS_CONFIG.businessEmail}
                    </a>
                  </div>
                </div>
              )}

              {hasHours && (
                <div className="flex items-start gap-3 text-sm text-[#40352F]">
                  <Clock className="w-4 h-4 text-[#A8874E] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.16em] text-[#81766B]">
                      {t.hoursLabel}
                    </span>
                    <span>{BUSINESS_CONFIG.businessHours}</span>
                  </div>
                </div>
              )}

              {/* Primary Action Row */}
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <WhatsAppButton
                  message={WHATSAPP_MESSAGES.general}
                  context="Contact Section"
                  variant="primary"
                  className="px-6 py-3 text-xs uppercase tracking-[0.15em]"
                >
                  {t.chatBtn}
                </WhatsAppButton>

                <a
                  href={BUSINESS_CONFIG.callUrl}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] bg-[#211C19] text-[#FAF7F0] hover:bg-[#40352F] transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.callBtn}</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy(BUSINESS_CONFIG.displayPhone, BUSINESS_CONFIG.displayPhone)
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] border border-[#C6A46A]/55 text-[#40352F] hover:border-[#211C19] hover:text-[#211C19] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.copyNumberBtn}</span>
                </button>

                {hasAddress && (
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        BUSINESS_CONFIG.completeAddress,
                        BUSINESS_CONFIG.completeAddress
                      )
                    }
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] border border-[#C6A46A]/55 text-[#40352F] hover:border-[#211C19] hover:text-[#211C19] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.copyAddressBtn}</span>
                  </button>
                )}

                {hasDirections && (
                  <a
                    href={directionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] border border-[#C6A46A]/55 text-[#40352F] hover:border-[#211C19] transition-colors whitespace-nowrap shrink-0"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.directionsBtn}</span>
                  </a>
                )}
              </div>

              {/* Conditional Social Links */}
              {(hasInstagram || hasFacebook) && (
                <div className="pt-2 flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.16em]">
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
                      className="inline-flex items-center gap-1.5 text-[#A8874E] hover:text-[#211C19]"
                    >
                      <Instagram className="w-4 h-4" aria-hidden="true" />
                      <span>Instagram</span>
                    </a>
                  )}
                  {hasFacebook && (
                    <a
                      href={BUSINESS_CONFIG.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#A8874E] hover:text-[#211C19]"
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      <span>Facebook</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Desktop WhatsApp QR Code + Conditional Map */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* QR Code (Explicitly Hidden on Mobile) */}
            <div className="hidden md:flex flex-col items-center text-center p-8 bg-[#FAF7F0] border border-[#C6A46A]/35">
              <WhatsAppQRCode size={156} />
              <h3 className="mt-5 font-display text-2xl text-[#211C19]">{t.qrTitle}</h3>
              <p className="mt-1.5 text-sm text-[#81766B]">{t.qrSubtitle}</p>
              <p className="mt-2 text-xs tracking-[0.16em] text-[#A8874E]" dir="ltr">
                {BUSINESS_CONFIG.internationalPhone}
              </p>
            </div>

            {/* Google Maps Embed only when verified address & embed URL exist */}
            {hasMap && (
              <div className="border border-[#C6A46A]/35 overflow-hidden aspect-[4/3]">
                <iframe
                  title="Islo Wedding Location Map"
                  src={BUSINESS_CONFIG.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Copy Confirmation Toast */}
      {toastText && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[85] bg-[#211C19] text-[#FAF7F0] border border-[#C6A46A] px-5 py-3 shadow-xl flex items-center gap-2.5 text-sm"
        >
          <Check className="w-4 h-4 text-[#E5D3A5] shrink-0" aria-hidden="true" />
          <span>{toastText}</span>
        </div>
      )}
    </section>
  );
}
