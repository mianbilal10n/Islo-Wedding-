import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AlertCircle, Calendar, Check, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import {
  WEDDING_IMAGES,
  buildWhatsAppUrl,
  trackWhatsAppClick,
} from '../config/BusinessConfig';
import { TRANSLATIONS, useLanguage } from '../context/LanguageContext';
import { SmartImage } from './SmartImage';
import { WhatsAppIcon } from './WhatsAppButton';

interface WeddingPlannerProps {
  preselectedOccasion?: string;
  preselectedStyle?: string;
}

const ENGLISH_OCCASIONS = [
  'Engagement',
  'Mehndi',
  'Mayun',
  'Nikkah',
  'Barat',
  'Walima',
  'Reception',
  'Other',
];

const ENGLISH_GUEST_RANGES = ['Under 50', '50–100', '100–200', '200–400', '400–600', '600+'];

const STYLE_CARDS = [
  { id: 'Royal Elegance', image: WEDDING_IMAGES.HERO_STAGE },
  { id: 'Floral Romance', image: WEDDING_IMAGES.BRIDAL_ENTRANCE },
  { id: 'Modern Minimal', image: WEDDING_IMAGES.FLORAL_RECEPTION },
  { id: 'Traditional Pakistani', image: WEDDING_IMAGES.MEHNDI_NIKKAH },
];

export function WeddingPlanner({
  preselectedOccasion,
  preselectedStyle,
}: WeddingPlannerProps) {
  const { lang, isRtl } = useLanguage();
  const t = TRANSLATIONS[lang].planner;
  const stylesT = TRANSLATIONS[lang].styles.list;
  const prefersReduced = useReducedMotion();

  const [step, setStep] = useState(0);
  const [occasion, setOccasion] = useState<string>(preselectedOccasion || '');
  const [weddingDate, setWeddingDate] = useState<string>('');
  const [guestCount, setGuestCount] = useState<string>('');
  const [styleChoice, setStyleChoice] = useState<string>(preselectedStyle || '');
  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [icsNotice, setIcsNotice] = useState<string>('');

  useEffect(() => {
    if (preselectedOccasion) setOccasion(preselectedOccasion);
  }, [preselectedOccasion]);

  useEffect(() => {
    if (preselectedStyle) setStyleChoice(preselectedStyle);
  }, [preselectedStyle]);

  const validateCurrentStep = (): boolean => {
    setError('');
    if (step === 0 && !occasion) {
      setError(t.validationOccasion);
      return false;
    }
    if (step === 1 && !weddingDate) {
      setError(t.validationDate);
      return false;
    }
    if (step === 2 && !guestCount) {
      setError(t.validationGuests);
      return false;
    }
    if (step === 3 && !styleChoice) {
      setError(t.validationStyle);
      return false;
    }
    if (step === 4) {
      if (fullName.trim().length < 2) {
        setError(t.validationName);
        return false;
      }
      if (phone.replace(/\D/g, '').length < 7) {
        setError(t.validationPhone);
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    setStep((prev) => Math.min(prev + 1, 4));
  };

  const handlePrev = () => {
    setError('');
    setStep((prev) => Math.max(prev - 1, 0));
  };

  const buildPlannerMessage = () => {
    const lines = [
      'Assalam-o-Alaikum Islo Wedding!',
      'I have completed the Wedding Planner brief on your website:',
      '',
      `• Occasion: ${occasion || 'Not specified'}`,
      `• Preferred Date: ${weddingDate || 'Flexible'}`,
      `• Estimated Guests: ${guestCount || 'Not specified'}`,
      `• Wedding Style: ${styleChoice || 'Not specified'}`,
      `• Full Name: ${fullName.trim() || 'Not specified'}`,
      `• Phone Number: ${phone.trim() || 'Not specified'}`,
    ];
    if (notes.trim()) {
      lines.push(`• Additional Notes: ${notes.trim()}`);
    }
    lines.push('', 'Looking forward to discussing our celebration with you!');
    return lines.join('\n');
  };

  const handleWhatsAppSubmit = () => {
    if (!validateCurrentStep()) return;
    const msg = buildPlannerMessage();
    trackWhatsAppClick('Interactive Wedding Planner', msg);
    const url = buildWhatsAppUrl(msg);
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadICS = () => {
    if (!weddingDate) {
      setStep(1);
      setError(t.validationDate);
      return;
    }
    const cleanDate = weddingDate.replace(/-/g, '');
    const startObj = new Date(`${weddingDate}T00:00:00`);
    const nextDay = new Date(startObj);
    nextDay.setDate(startObj.getDate() + 1);
    const pad = (n: number) => String(n).padStart(2, '0');
    const endDate = `${nextDay.getFullYear()}${pad(nextDay.getMonth() + 1)}${pad(
      nextDay.getDate()
    )}`;
    const nowStamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

    const summary = `Islo Wedding — ${occasion || 'Wedding Celebration'}`;
    const desc = `Wedding Style: ${styleChoice || 'Bespoke'} | Guests: ${
      guestCount || 'TBD'
    } | Contact Islo Wedding: 0310 7836513`;

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Islo Wedding//Wedding Planner//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:islo-wedding-${cleanDate}-${Date.now()}@islowedding`,
      `DTSTAMP:${nowStamp}`,
      `DTSTART;VALUE=DATE:${cleanDate}`,
      `DTEND;VALUE=DATE:${endDate}`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${desc}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = blobUrl;
    anchor.download = `islo-wedding-save-the-date-${cleanDate}.ics`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(blobUrl);

    setIcsNotice(t.icsDownloaded);
    window.setTimeout(() => setIcsNotice(''), 3500);
  };

  const progressPercent = ((step + 1) / 5) * 100;
  const formattedReadableDate = weddingDate
    ? new Date(`${weddingDate}T00:00:00`).toLocaleDateString(
        lang === 'ur' ? 'ur-PK' : 'en-US',
        { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
      )
    : '';

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <section
      id="planner"
      className="py-20 sm:py-28 bg-[#FAF7F0] border-t border-[#C6A46A]/20"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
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
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#40352F]/85">
            {t.subtitle}
          </p>
        </div>

        {/* Inline 5-Step Planner Card */}
        <div className="mt-12 bg-[#FFFDF8] border border-[#C6A46A]/35 p-6 sm:p-10 lg:p-12">
          {/* Step Indicators + Progress Bar */}
          <div>
            <div className="grid grid-cols-5 gap-2 mb-4">
              {t.steps.map((label, idx) => {
                const isDone = idx < step;
                const isCurrent = idx === step;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      if (idx <= step) {
                        setError('');
                        setStep(idx);
                      }
                    }}
                    className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 py-2 text-center border-b-2 transition-colors cursor-pointer ${
                      isCurrent
                        ? 'border-[#C6A46A] text-[#211C19] font-medium'
                        : isDone
                          ? 'border-[#A8874E]/60 text-[#A8874E]'
                          : 'border-transparent text-[#81766B]'
                    }`}
                  >
                    <span className="text-xs font-display italic tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[11px] sm:text-xs uppercase tracking-[0.12em] whitespace-nowrap">
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              className="w-full h-1 bg-[#EFE7D6] overflow-hidden"
              role="progressbar"
              aria-valuenow={step + 1}
              aria-valuemin={1}
              aria-valuemax={5}
            >
              <div
                className="h-full bg-[#C6A46A] transition-all duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Step Body */}
          <div className="mt-8 min-h-[290px]">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div
                  key="step-0"
                  initial={prefersReduced ? false : { opacity: 0, x: isRtl ? -12 : 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, x: isRtl ? 12 : -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 className="font-display text-2xl sm:text-3xl text-[#211C19]">
                    {t.step1Title}
                  </h3>
                  <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                    {ENGLISH_OCCASIONS.map((engLabel, idx) => {
                      const displayLabel = t.occasions[idx] ?? engLabel;
                      const selected = occasion === engLabel;
                      return (
                        <button
                          key={engLabel}
                          type="button"
                          onClick={() => {
                            setOccasion(engLabel);
                            setError('');
                          }}
                          aria-pressed={selected}
                          className={`p-4 text-start border transition-all duration-200 cursor-pointer flex items-center justify-between gap-2 ${
                            selected
                              ? 'bg-[#211C19] text-[#FAF7F0] border-[#211C19]'
                              : 'bg-[#FAF7F0] text-[#40352F] border-[#C6A46A]/30 hover:border-[#C6A46A]'
                          }`}
                        >
                          <span className="text-sm font-medium">{displayLabel}</span>
                          {selected && <Check className="w-4 h-4 text-[#E5D3A5] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={prefersReduced ? false : { opacity: 0, x: isRtl ? -12 : 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, x: isRtl ? 12 : -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 className="font-display text-2xl sm:text-3xl text-[#211C19]">
                    {t.step2Title}
                  </h3>
                  <div className="mt-6 max-w-md">
                    <label
                      htmlFor="wedding-date-input"
                      className="block text-xs uppercase tracking-[0.16em] text-[#81766B] mb-2"
                    >
                      {t.dateLabel}
                    </label>
                    <div className="relative flex items-center">
                      <Calendar
                        className="w-4 h-4 text-[#A8874E] absolute start-4 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="wedding-date-input"
                        type="date"
                        min={minDate}
                        value={weddingDate}
                        onChange={(e) => {
                          setWeddingDate(e.target.value);
                          setError('');
                        }}
                        className="w-full ps-11 pe-4 py-3.5 bg-[#FAF7F0] border border-[#C6A46A]/45 text-[#211C19] text-base focus:outline-none focus:border-[#211C19] tabular-nums"
                      />
                    </div>
                    <p className="mt-2.5 text-xs text-[#81766B]">{t.dateHint}</p>

                    {formattedReadableDate && (
                      <div className="mt-5 p-4 bg-[#FAF7F0] border border-[#C6A46A]/35 flex items-center justify-between gap-4">
                        <span className="font-display italic text-lg text-[#211C19]">
                          {formattedReadableDate}
                        </span>
                        <button
                          type="button"
                          onClick={handleDownloadICS}
                          className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#A8874E] hover:text-[#211C19] cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.saveDateBtn}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={prefersReduced ? false : { opacity: 0, x: isRtl ? -12 : 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, x: isRtl ? 12 : -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 className="font-display text-2xl sm:text-3xl text-[#211C19]">
                    {t.step3Title}
                  </h3>
                  <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {ENGLISH_GUEST_RANGES.map((range, idx) => {
                      const label = t.guestRanges[idx] ?? range;
                      const selected = guestCount === range;
                      return (
                        <button
                          key={range}
                          type="button"
                          onClick={() => {
                            setGuestCount(range);
                            setError('');
                          }}
                          aria-pressed={selected}
                          className={`p-5 border text-start transition-all duration-200 cursor-pointer flex items-center justify-between gap-2 tabular-nums ${
                            selected
                              ? 'bg-[#211C19] text-[#FAF7F0] border-[#211C19]'
                              : 'bg-[#FAF7F0] text-[#40352F] border-[#C6A46A]/30 hover:border-[#C6A46A]'
                          }`}
                        >
                          <span className="font-display text-xl">{label}</span>
                          {selected && <Check className="w-4 h-4 text-[#E5D3A5] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={prefersReduced ? false : { opacity: 0, x: isRtl ? -12 : 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, x: isRtl ? 12 : -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 className="font-display text-2xl sm:text-3xl text-[#211C19]">
                    {t.step4Title}
                  </h3>
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {STYLE_CARDS.map((card, idx) => {
                      const translatedStyle = stylesT[idx];
                      const selected = styleChoice === card.id;
                      return (
                        <button
                          key={card.id}
                          type="button"
                          onClick={() => {
                            setStyleChoice(card.id);
                            setError('');
                          }}
                          aria-pressed={selected}
                          className={`group text-start border transition-all duration-200 overflow-hidden cursor-pointer ${
                            selected
                              ? 'border-[#211C19] ring-1 ring-[#211C19] bg-[#211C19] text-[#FAF7F0]'
                              : 'border-[#C6A46A]/35 bg-[#FAF7F0] text-[#211C19] hover:border-[#C6A46A]'
                          }`}
                        >
                          <div className="relative aspect-[4/3] overflow-hidden">
                            <SmartImage
                              src={card.image}
                              alt={translatedStyle?.name ?? card.id}
                              aspectClass="w-full h-full"
                              className="group-hover:scale-105 transition-transform duration-500"
                              fallbackTitle={card.id}
                            />
                            {selected && (
                              <span className="absolute top-3 right-3 w-7 h-7 rounded-full bg-[#C6A46A] text-[#211C19] flex items-center justify-center">
                                <Check className="w-4 h-4" />
                              </span>
                            )}
                          </div>
                          <div className="p-4">
                            <p className="font-display text-xl">
                              {translatedStyle?.name ?? card.id}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step-4"
                  initial={prefersReduced ? false : { opacity: 0, x: isRtl ? -12 : 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, x: isRtl ? 12 : -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 className="font-display text-2xl sm:text-3xl text-[#211C19]">
                    {t.step5Title}
                  </h3>
                  <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-7 space-y-4">
                      <div>
                        <label
                          htmlFor="planner-name"
                          className="block text-xs uppercase tracking-[0.14em] text-[#81766B] mb-1.5"
                        >
                          {t.nameLabel} *
                        </label>
                        <input
                          id="planner-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            setError('');
                          }}
                          placeholder={t.namePlaceholder}
                          className="w-full px-4 py-3 bg-[#FAF7F0] border border-[#C6A46A]/45 text-[#211C19] text-sm focus:outline-none focus:border-[#211C19]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="planner-phone"
                          className="block text-xs uppercase tracking-[0.14em] text-[#81766B] mb-1.5"
                        >
                          {t.phoneLabel} *
                        </label>
                        <input
                          id="planner-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            setError('');
                          }}
                          placeholder={t.phonePlaceholder}
                          className="w-full px-4 py-3 bg-[#FAF7F0] border border-[#C6A46A]/45 text-[#211C19] text-sm focus:outline-none focus:border-[#211C19]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="planner-notes"
                          className="block text-xs uppercase tracking-[0.14em] text-[#81766B] mb-1.5"
                        >
                          {t.notesLabel}
                        </label>
                        <textarea
                          id="planner-notes"
                          rows={3}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder={t.notesPlaceholder}
                          className="w-full px-4 py-3 bg-[#FAF7F0] border border-[#C6A46A]/45 text-[#211C19] text-sm focus:outline-none focus:border-[#211C19]"
                        />
                      </div>
                    </div>

                    {/* Brief Summary & Save the Date */}
                    <div className="lg:col-span-5 bg-[#FAF7F0] border border-[#C6A46A]/35 p-6 flex flex-col justify-between gap-5">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.22em] text-[#A8874E]">
                          {t.summaryLabel}
                        </p>
                        <dl className="mt-4 space-y-2.5 text-sm">
                          <div className="flex justify-between gap-3 border-b border-[#C6A46A]/15 pb-2">
                            <dt className="text-[#81766B]">{t.steps[0]}</dt>
                            <dd className="font-medium text-[#211C19]">{occasion || '—'}</dd>
                          </div>
                          <div className="flex justify-between gap-3 border-b border-[#C6A46A]/15 pb-2">
                            <dt className="text-[#81766B]">{t.steps[1]}</dt>
                            <dd className="font-medium text-[#211C19] tabular-nums">
                              {weddingDate || '—'}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-3 border-b border-[#C6A46A]/15 pb-2">
                            <dt className="text-[#81766B]">{t.steps[2]}</dt>
                            <dd className="font-medium text-[#211C19] tabular-nums">
                              {guestCount || '—'}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-3 pb-1">
                            <dt className="text-[#81766B]">{t.steps[3]}</dt>
                            <dd className="font-medium text-[#211C19]">{styleChoice || '—'}</dd>
                          </div>
                        </dl>
                      </div>

                      <button
                        type="button"
                        onClick={handleDownloadICS}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] border border-[#C6A46A] text-[#40352F] hover:bg-[#C6A46A] hover:text-[#211C19] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.saveDateBtn}</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Validation & Confirmation Feedback */}
          {error && (
            <div
              role="alert"
              className="mt-5 flex items-center gap-2 text-sm text-[#9B2C2C] bg-[#FDECEC] border border-[#9B2C2C]/25 px-4 py-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {icsNotice && (
            <div
              role="status"
              className="mt-4 flex items-center gap-2 text-sm text-[#211C19] bg-[#E5D3A5]/35 border border-[#C6A46A] px-4 py-2.5"
            >
              <Check className="w-4 h-4 text-[#A8874E] shrink-0" aria-hidden="true" />
              <span>{icsNotice}</span>
            </div>
          )}

          {/* Footer Navigation Controls */}
          <div className="mt-8 pt-6 border-t border-[#C6A46A]/20 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={handlePrev}
              disabled={step === 0}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] border border-[#C6A46A]/45 text-[#40352F] hover:border-[#211C19] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isRtl ? (
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{t.prevBtn}</span>
            </button>

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-7 py-3 text-xs font-medium uppercase tracking-[0.16em] bg-[#211C19] text-[#FAF7F0] hover:bg-[#C6A46A] hover:text-[#211C19] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{t.nextBtn}</span>
                {isRtl ? (
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleWhatsAppSubmit}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.14em] bg-[#25D366] text-[#FFFFFF] hover:bg-[#1EBE5D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>{t.submitWhatsapp}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
