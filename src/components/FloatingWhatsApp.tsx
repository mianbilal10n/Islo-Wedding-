import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import {
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
  trackWhatsAppClick,
} from '../config/BusinessConfig';
import { TRANSLATIONS, useLanguage } from '../context/LanguageContext';
import { WhatsAppIcon } from './WhatsAppButton';

export function FloatingWhatsApp() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].floatingWa;
  const prefersReduced = useReducedMotion();

  const [showBubble, setShowBubble] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    const timer = window.setTimeout(() => {
      setShowBubble(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [dismissed]);

  const href = buildWhatsAppUrl(WHATSAPP_MESSAGES.floatingGreeting);

  return (
    <div
      dir="ltr"
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 sm:right-6 z-50 flex flex-col items-end gap-3"
    >
      {/* Dismissible Greeting Bubble (after 3 seconds) */}
      <AnimatePresence>
        {showBubble && !dismissed && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="relative max-w-[265px] sm:max-w-[290px] bg-[#FFFDF8] border border-[#C6A46A]/55 shadow-xl p-4 pe-8 text-[#211C19]"
          >
            <button
              type="button"
              onClick={() => {
                setDismissed(true);
                setShowBubble(false);
              }}
              aria-label={t.dismiss}
              className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center text-[#81766B] hover:text-[#211C19] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWhatsAppClick('Floating Greeting Bubble', WHATSAPP_MESSAGES.floatingGreeting)
              }
              className="block text-xs sm:text-[13px] leading-relaxed text-[#40352F] hover:text-[#211C19]"
            >
              {t.greeting}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Official Green WhatsApp Circle */}
      <div className="relative">
        {/* Soft Pulsing Ring */}
        {!prefersReduced && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#25D366]/35 animate-ping pointer-events-none"
          />
        )}

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.ariaLabel}
          onClick={() =>
            trackWhatsAppClick('Floating WhatsApp Button', WHATSAPP_MESSAGES.floatingGreeting)
          }
          className={`relative w-[60px] h-[60px] rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-lg flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A46A] ${
            prefersReduced ? '' : 'animate-wa-bounce'
          }`}
        >
          <WhatsAppIcon className="w-7 h-7" />

          {/* Red Notification Badge "1" */}
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#E53E3E] text-white text-[11px] font-semibold flex items-center justify-center border-2 border-[#FAF7F0] tabular-nums"
          >
            1
          </span>
        </a>
      </div>
    </div>
  );
}
