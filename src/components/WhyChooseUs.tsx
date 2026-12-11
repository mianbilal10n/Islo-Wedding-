import { motion, useReducedMotion } from 'motion/react';
import { Clock, Compass, Crown, HeartHandshake, Palette, Sparkles } from 'lucide-react';
import { TRANSLATIONS, useLanguage } from '../context/LanguageContext';

const ICONS = [HeartHandshake, Sparkles, Palette, Compass, Clock, Crown];

export function WhyChooseUs() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang].whyChoose;
  const prefersReduced = useReducedMotion();

  return (
    <section className="py-20 sm:py-28 bg-[#FFFDF8] border-t border-[#C6A46A]/20">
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

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {t.items.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.article
                key={item.title}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.5,
                  delay: prefersReduced ? 0 : idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="p-8 bg-[#FAF7F0] border border-[#C6A46A]/25 hover:border-[#C6A46A]/70 transition-colors duration-300"
              >
                <div className="w-11 h-11 flex items-center justify-center border border-[#C6A46A]/45 text-[#A8874E] bg-[#FFFDF8]">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>

                <h3 className="mt-6 font-display text-2xl text-[#211C19]">{item.title}</h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#40352F]/85">
                  {item.desc}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
