import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BUSINESS_CONFIG, WHATSAPP_MESSAGES } from '../config/BusinessConfig';
import { TRANSLATIONS, useLanguage } from '../context/LanguageContext';
import { SmartImage } from './SmartImage';
import { WhatsAppButton } from './WhatsAppButton';

interface ServicesSectionProps {
  onSelectService?: (occasionHint?: string) => void;
}

const SERVICE_OCCASION_MAP: Record<string, string> = {
  'complete-planning': 'Barat',
  'wedding-decoration': 'Reception',
  'mehndi-mayun': 'Mehndi',
  'nikkah-ceremony': 'Nikkah',
  'barat-walima': 'Barat',
  engagement: 'Engagement',
  'bridal-entrance': 'Barat',
  'floral-design': 'Nikkah',
  'stage-decoration': 'Walima',
  'event-coordination': 'Reception',
};

const BENTO_SPAN_CLASSES = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-4',
  'lg:col-span-4',
  'lg:col-span-4',
  'lg:col-span-5',
  'lg:col-span-7',
  'lg:col-span-4',
  'lg:col-span-4',
  'lg:col-span-4',
];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].services;
  const prefersReduced = useReducedMotion();

  const activeServices = BUSINESS_CONFIG.services.filter((s) => s.enabled);

  if (activeServices.length === 0) return null;

  return (
    <section id="services" className="py-20 sm:py-28 bg-[#FFFDF8] border-t border-[#C6A46A]/20">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="max-w-3xl">
          <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#A8874E]">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.12] text-[#211C19] text-balance">
            {t.headingStart}{' '}
            <span className="italic text-[#A8874E] font-editorial font-normal">
              {t.headingAccent}
            </span>
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#40352F]/85 max-w-2xl">
            {t.subtitle}
          </p>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
          {activeServices.map((service, index) => {
            const copy = t.items[service.id as keyof typeof t.items];
            const title = copy?.title ?? service.whatsappContext;
            const desc = copy?.desc ?? '';
            const spanClass = BENTO_SPAN_CLASSES[index % BENTO_SPAN_CLASSES.length];
            const isWide = spanClass.includes('col-span-7');

            return (
              <motion.article
                key={service.id}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.55,
                  delay: prefersReduced ? 0 : (index % 3) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReduced ? undefined : { y: -4 }}
                className={`group flex flex-col justify-between bg-[#FAF7F0] border border-[#C6A46A]/25 hover:border-[#C6A46A]/70 transition-colors duration-300 ${spanClass}`}
              >
                <div>
                  <div
                    data-cursor="view"
                    className={`relative overflow-hidden ${
                      isWide ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    <SmartImage
                      src={service.image}
                      alt={title}
                      aspectClass="w-full h-full"
                      className="group-hover:scale-[1.04] transition-transform duration-700"
                      fallbackTitle={title}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#211C19]/45 via-transparent to-transparent pointer-events-none"
                    />
                    <span className="absolute top-4 left-4 text-xs font-display italic tracking-widest text-[#FFFDF8] bg-[#211C19]/75 px-2.5 py-1 backdrop-blur-xs tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="p-6 sm:p-7">
                    <h3 className="font-display text-2xl sm:text-[26px] leading-snug text-[#211C19]">
                      {title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#40352F]/85">
                      {desc}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-[#C6A46A]/15 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href="#planner"
                    onClick={() => onSelectService?.(SERVICE_OCCASION_MAP[service.id])}
                    className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#40352F] hover:text-[#A8874E] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{t.exploreLink}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <WhatsAppButton
                    message={WHATSAPP_MESSAGES.serviceInquiry(service.whatsappContext)}
                    context={`Service: ${service.whatsappContext}`}
                    variant="ghost"
                    className="text-xs font-medium uppercase tracking-[0.14em]"
                  >
                    {t.inquireBtn}
                  </WhatsAppButton>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
