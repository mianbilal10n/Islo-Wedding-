import { motion, useReducedMotion } from 'motion/react';
import { CalendarHeart, MessageCircleHeart, Palette, Sparkles } from 'lucide-react';
import { TRANSLATIONS, useLanguage } from '../context/LanguageContext';

const STEP_ICONS = [MessageCircleHeart, CalendarHeart, Palette, Sparkles];

export function ProcessSection() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].process;
  const prefersReduced = useReducedMotion();

  return (
    <section className="py-20 sm:py-28 bg-[#FAF7F0] border-t border-[#C6A46A]/20 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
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
        </div>

        <div className="relative mt-16">
          {/* Connecting Delicate Floral Vine Line (Desktop) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 40"
            preserveAspectRatio="none"
            className="hidden lg:block absolute top-11 left-[10%] right-[10%] w-[80%] h-8 pointer-events-none text-[#C6A46A]/55"
          >
            <motion.path
              d="M0 20 Q 150 4, 300 20 T 600 20 T 900 20 T 1200 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeDasharray="4 4"
              initial={prefersReduced ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
            />
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {t.steps.map((step, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              return (
                <motion.div
                  key={step.num}
                  initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{
                    duration: 0.55,
                    delay: prefersReduced ? 0 : idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="text-center flex flex-col items-center px-3"
                >
                  <div className="relative w-22 h-22 rounded-full bg-[#FFFDF8] border border-[#C6A46A]/55 flex items-center justify-center shadow-xs">
                    <Icon className="w-7 h-7 text-[#A8874E]" aria-hidden="true" />
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#211C19] text-[#E5D3A5] text-xs font-display italic flex items-center justify-center tabular-nums">
                      {step.num}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl text-[#211C19]">{step.title}</h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#40352F]/85 max-w-xs">
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
