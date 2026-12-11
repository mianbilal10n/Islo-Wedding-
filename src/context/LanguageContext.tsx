import React, { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'en' | 'ur';

interface LanguageContextValue {
  lang: Language;
  isRtl: boolean;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  isRtl: false,
  setLang: () => {},
  toggleLang: () => {},
});

const STORAGE_KEY = 'islo_wedding_lang';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'ur' || saved === 'en') return saved;
    }
    return 'en';
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    }
  }, [lang]);

  const setLang = (next: Language) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === 'en' ? 'ur' : 'en'));

  return (
    <LanguageContext.Provider value={{ lang, isRtl: lang === 'ur', setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export const TRANSLATIONS = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      styles: 'Wedding Styles',
      portfolio: 'Portfolio',
      planner: 'Planner',
      contact: 'Contact',
      bookWedding: 'Book a Wedding',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      kicker: 'WEDDING PLANNING · EVENT DESIGN · CELEBRATIONS',
      headlineStart: 'Your Dream Wedding,',
      headlineAccent: 'Beautifully Designed',
      subtitle:
        'Every love story deserves a beautiful celebration. Let Islo Wedding transform your vision into an unforgettable wedding experience with thoughtful planning, elegant styling and attention to every detail.',
      urduQuote: 'آپ کے خوابوں کی شادی، ہماری خوبصورت تخلیق',
      planCta: 'Plan Your Wedding',
      whatsappCta: 'Chat on WhatsApp',
      scrollLabel: 'Scroll to explore',
    },
    marquee: [
      'MEHNDI',
      'MAYUN',
      'NIKKAH',
      'BARAT',
      'WALIMA',
      'ENGAGEMENT',
      'RECEPTION',
      'WEDDING CELEBRATIONS',
    ],
    philosophy: {
      eyebrow: 'OUR WEDDING PHILOSOPHY',
      headingStart: 'More Than a Wedding.',
      headingAccent: 'A Beautifully Crafted Experience.',
      lead: 'A Pakistani wedding is a sacred gathering of families, heritage, and quiet emotional milestones. From the first fragrance of fresh mogra at Mayun to the serene grace of Nikkah and the luminous celebration of Barat and Walima, every ceremony carries its own soul.',
      body: 'At Islo Wedding, we believe true luxury resides in thoughtful curation—harmonious florals, warm candlelight, unhurried coordination, and personal touches that honor your family traditions while feeling effortlessly refined.',
      pillars: [
        'Personal Family Traditions',
        'Thoughtful Curation',
        'Unhurried Celebration Flow',
      ],
      cta: 'Discuss Your Vision',
    },
    services: {
      eyebrow: 'CURATED OFFERINGS',
      headingStart: 'Bespoke Wedding',
      headingAccent: 'Planning & Styling',
      subtitle:
        'Select any individual ceremony or comprehensive wedding coordination tailored around your celebration dates, venue, and aesthetic vision.',
      exploreLink: 'Explore Service',
      inquireBtn: 'Inquire on WhatsApp',
      items: {
        'complete-planning': {
          title: 'Complete Wedding Planning',
          desc: 'End-to-end curation from concept styling and ceremony flow to full multi-day celebration management.',
        },
        'wedding-decoration': {
          title: 'Wedding Decoration',
          desc: 'Architectural draping, bespoke lighting, table scaping, and cohesive ambiance crafted for your venue.',
        },
        'mehndi-mayun': {
          title: 'Mehndi & Mayun Events',
          desc: 'Vibrant traditional courtyard lounges, brass lanterns, marigold accents, and joyous festive seating.',
        },
        'nikkah-ceremony': {
          title: 'Nikkah Ceremony Planning',
          desc: 'Serene ivory and floral sanctuaries designed for sacred vows, intimate seating, and graceful moments.',
        },
        'barat-walima': {
          title: 'Barat & Walima Planning',
          desc: 'Grand formal reception styling, ceremonial timelines, and regal hospitality for your milestone evenings.',
        },
        engagement: {
          title: 'Engagement Celebrations',
          desc: 'Intimate, romantic ring ceremony settings bathed in soft candlelight and delicate seasonal florals.',
        },
        'bridal-entrance': {
          title: 'Bridal Entrance Styling',
          desc: 'Memorable floral canopies, walkway illumination, and choreographed entrance framing.',
        },
        'floral-design': {
          title: 'Floral Wedding Design',
          desc: 'Hand-arranged garden roses, orchids, and fresh jasmine garlands sculpted to elevate every corner.',
        },
        'stage-decoration': {
          title: 'Wedding Stage Decoration',
          desc: 'Signature focal stages balancing architectural arches, refined upholstery, and lush botanicals.',
        },
        'event-coordination': {
          title: 'Event Coordination',
          desc: 'Attentive on-day execution so families remain fully present in every blessing and celebration.',
        },
      },
    },
    styles: {
      eyebrow: 'SIGNATURE WEDDING STYLES',
      headingStart: 'Four Distinct',
      headingAccent: 'Design Directions',
      subtitle:
        'Explore our editorial visual directions, each adaptable in palette, florals, and architectural scale for your chosen venue.',
      exploreStyle: 'Explore Style',
      whatsappStyle: 'Inquire About This Style',
      list: [
        {
          id: 'royal',
          name: 'Royal Elegance',
          tagline: 'Champagne Gold · Crystal · Grand Ballroom',
          desc: 'Cascading ivory florals, mirrored walkways, warm crystal chandeliers, and regal brass accents tailored for grand Barat and Walima evenings.',
          palette: ['Warm Ivory', 'Champagne Gold', 'Crystal Amber'],
        },
        {
          id: 'floral',
          name: 'Floral Romance',
          tagline: 'Garden Roses · Jasmine · Soft Candlelight',
          desc: 'Poetic botanical canopies, delicate blush blooms, and ethereal fairy lighting crafted for enchanting bridal entrances and Nikkah ceremonies.',
          palette: ['Soft Blush', 'Mogra White', 'Dusty Rose'],
        },
        {
          id: 'minimal',
          name: 'Modern Minimal',
          tagline: 'Architectural Lines · Ivory Linen · Glass Marquee',
          desc: 'Clean spatial geometry, understated ivory textures, elevated taper candles, and refined contemporary table scaping.',
          palette: ['Warm Cream', 'Brushed Brass', 'Deep Espresso'],
        },
        {
          id: 'traditional',
          name: 'Traditional Pakistani',
          tagline: 'Mughal Arches · Marigold · Heritage Craft',
          desc: 'Rich cultural warmth celebrating carved arches, glowing brass lanterns, plush velvet diwans, and festive Mehndi traditions.',
          palette: ['Saffron Marigold', 'Antique Gold', 'Ivory Silk'],
        },
      ],
    },
    planner: {
      eyebrow: 'INTERACTIVE WEDDING PLANNER',
      headingStart: 'Plan Your Celebration',
      headingAccent: 'In Five Simple Steps',
      subtitle:
        'Share your occasion, preferred date, guest scale, and design aesthetic to generate a personalized WhatsApp inquiry and Save-the-Date calendar reminder.',
      steps: ['Occasion', 'Date', 'Guests', 'Style', 'Details'],
      step1Title: 'Select Your Celebration Occasion',
      step2Title: 'Choose Your Preferred Wedding Date',
      step3Title: 'Estimated Guest Count',
      step4Title: 'Select Your Signature Wedding Style',
      step5Title: 'Your Contact Details & Vision Notes',
      occasions: [
        'Engagement',
        'Mehndi',
        'Mayun',
        'Nikkah',
        'Barat',
        'Walima',
        'Reception',
        'Other',
      ],
      guestRanges: ['Under 50', '50–100', '100–200', '200–400', '400–600', '600+'],
      dateLabel: 'Wedding / Event Date',
      dateHint: 'Select your tentative or confirmed date',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your full name',
      phoneLabel: 'Phone / WhatsApp Number',
      phonePlaceholder: 'e.g. 0300 1234567',
      notesLabel: 'Additional Wedding Requirements (Optional)',
      notesPlaceholder: 'Venue preference, color palette, multiple functions, or floral wishes...',
      prevBtn: 'Previous',
      nextBtn: 'Continue',
      submitWhatsapp: 'Send Wedding Inquiry on WhatsApp',
      saveDateBtn: 'Save the Date (.ICS)',
      summaryLabel: 'Your Wedding Brief',
      validationOccasion: 'Please select an occasion to continue.',
      validationDate: 'Please choose a preferred wedding date.',
      validationGuests: 'Please select an estimated guest count.',
      validationStyle: 'Please select a wedding style.',
      validationName: 'Please enter your full name.',
      validationPhone: 'Please enter a valid contact number.',
      icsDownloaded: 'Calendar invitation downloaded.',
    },
    portfolio: {
      eyebrow: 'CURATED GALLERY',
      headingStart: 'Wedding Aesthetics',
      headingAccent: '& Visual Inspiration',
      subtitle:
        'Browse illustrative wedding design concepts across every Pakistani celebration. Click any photograph to inspect full detail or inquire on WhatsApp.',
      disclaimer:
        'Curated visual concepts illustrating styling directions available for customization.',
      allFilter: 'All Celebrations',
      inquireCategory: 'Inquire About',
      viewLabel: 'View',
      categories: [
        'Engagement',
        'Mehndi',
        'Mayun',
        'Nikkah',
        'Barat',
        'Walima',
        'Wedding Reception',
        'Floral Designs',
      ],
    },
    beforeAfter: {
      eyebrow: 'VENUE TRANSFORMATION',
      headingStart: 'From an Empty Venue',
      headingAccent: 'to a Dream Wedding',
      subtitle:
        'Drag the slider or use your arrow keys to witness how architectural draping, bespoke floral arches, chandeliers, and candlelit styling transform an unadorned hall.',
      beforeLabel: 'Before · Unstyled Venue',
      afterLabel: 'After · Islo Wedding Concept',
      dragHint: 'Drag or use ← → keys',
    },
    whyChoose: {
      eyebrow: 'THE ISLO WEDDING STANDARD',
      headingStart: 'Thoughtful Care',
      headingAccent: 'For Every Milestone',
      items: [
        {
          title: 'Personalized Wedding Planning',
          desc: 'Every celebration timeline and design brief is shaped around your family traditions and personal story.',
        },
        {
          title: 'Attention to Every Detail',
          desc: 'From floral stem selection to aisle candle placement, nothing is left to chance on your celebration day.',
        },
        {
          title: 'Beautiful Event Styling',
          desc: 'Cohesive palettes blending warm ivory, champagne gold, and fresh botanicals for timeless photographs.',
        },
        {
          title: 'Creative Wedding Concepts',
          desc: 'Custom stage architecture, entrance canopies, and lounge layouts tailored to your chosen venue.',
        },
        {
          title: 'Thoughtful Coordination',
          desc: 'Calm, structured scheduling so both families enjoy every ritual without logistical stress.',
        },
        {
          title: 'Memorable Guest Experiences',
          desc: 'Welcoming seating, warm ambient lighting, and gracious hospitality that linger in memory.',
        },
      ],
    },
    process: {
      eyebrow: 'HOW IT WORKS',
      headingStart: 'Your Journey',
      headingAccent: 'With Islo Wedding',
      steps: [
        {
          num: '01',
          title: 'Share Your Vision',
          desc: 'Connect with us on WhatsApp or via our planner to share your dates, functions, and inspiration notes.',
        },
        {
          num: '02',
          title: 'Plan Your Celebration',
          desc: 'We align on guest flow, ceremony structure, venue spatial layout, and cohesive styling direction.',
        },
        {
          num: '03',
          title: 'Design Your Wedding',
          desc: 'Custom color palettes, floral selections, stage architecture, and entrance details are refined together.',
        },
        {
          num: '04',
          title: 'Celebrate Your Special Day',
          desc: 'Step into a calm, impeccably styled celebration while our team orchestrates every detail behind the scenes.',
        },
      ],
    },
    testimonials: {
      eyebrow: 'COUPLE REFLECTIONS',
      headingStart: 'Words From',
      headingAccent: 'Our Celebrations',
      placeholderTitle: 'Verified Client Reflections',
      placeholderBody:
        'Genuine words from couples and families will appear here as verified testimonials are added. Ready to begin crafting your own wedding story?',
      placeholderCta: 'Start a Conversation',
    },
    faq: {
      eyebrow: 'FREQUENTLY ASKED QUESTIONS',
      headingStart: 'Thoughtful Answers',
      headingAccent: 'Before We Begin',
      items: [
        {
          q: 'How early should we book our wedding?',
          a: 'We recommend reaching out as soon as your wedding dates are discussed so we can reserve availability, guide venue styling early, and thoughtfully plan each function. Reach out on WhatsApp even for closer dates so we can check availability.',
        },
        {
          q: 'Can we request a customized wedding theme?',
          a: 'Yes. Every celebration is styled around your personal preferences, color palette, floral taste, and cultural traditions rather than fixed templates.',
        },
        {
          q: 'Can you help plan individual wedding functions?',
          a: 'Yes. Whether you need full wedding planning or styling and coordination for a single event such as an Engagement, Mehndi, Mayun, Nikkah, Barat, or Walima, we can tailor our support accordingly.',
        },
        {
          q: 'Can we share our inspiration photographs?',
          a: 'Certainly. You are welcome to share mood boards, floral references, stage inspirations, and color notes directly with us on WhatsApp during our initial consultation.',
        },
        {
          q: 'Can wedding planning be customized according to our requirements?',
          a: 'Yes. Every wedding plan is tailored around your guest count, venue, chosen functions, and preferred level of coordination and design.',
        },
        {
          q: 'How can we request a wedding quotation?',
          a: 'You can complete our interactive 5-step Wedding Planner above or message us directly on WhatsApp with your event dates, guest count, and preferred style to receive a personalized consultation.',
        },
      ],
    },
    instagram: {
      eyebrow: 'INSTAGRAM JOURNAL',
      headingStart: 'Follow Our',
      headingAccent: 'Latest Moments',
      followBtn: 'Follow on Instagram',
    },
    contact: {
      eyebrow: 'BEGIN YOUR CELEBRATION',
      headingStart: "Let's Begin Your",
      headingAccent: 'Wedding Story',
      subtitle:
        'Reach out directly via WhatsApp or telephone to discuss your upcoming wedding dates, venue styling ideas, and tailored planning support.',
      phoneLabel: 'Telephone',
      whatsappLabel: 'WhatsApp Concierge',
      addressLabel: 'Studio Location',
      hoursLabel: 'Hours',
      emailLabel: 'Email',
      chatBtn: 'Chat on WhatsApp',
      callBtn: 'Call Now',
      copyNumberBtn: 'Copy Number',
      copyAddressBtn: 'Copy Address',
      directionsBtn: 'Get Directions',
      qrTitle: 'Scan to Chat on WhatsApp',
      qrSubtitle: 'Open a direct conversation on your phone',
      copiedToast: 'Copied to clipboard',
    },
    footer: {
      quickNav: 'Navigation',
      servicesTitle: 'Wedding Services',
      connectTitle: 'Direct Contact',
      urduBlessing: 'اللہ آپ کی نئی زندگی کو خوشیوں اور محبت سے بھر دے',
      copyright: 'All rights reserved.',
    },
    floatingWa: {
      greeting:
        "Assalam-o-Alaikum! Planning your dream wedding? Let's talk about your special day.",
      dismiss: 'Dismiss message',
      ariaLabel: 'Chat with Islo Wedding on WhatsApp',
    },
  },
  ur: {
    nav: {
      home: 'ہوم',
      about: 'ہمارے بارے میں',
      services: 'خدمات',
      styles: 'شادی کے انداز',
      portfolio: 'گيلری',
      planner: 'پلانر',
      contact: 'رابطہ',
      bookWedding: 'شادی بُک کریں',
      openMenu: 'مینو کھولیں',
      closeMenu: 'مینو بند کریں',
    },
    hero: {
      kicker: 'ویڈنگ پلاننگ · ایونٹ ڈیزائن · تقریبات',
      headlineStart: 'آپ کے خوابوں کی شادی،',
      headlineAccent: 'خوبصورتی سے سجائی گئی',
      subtitle:
        'ہر محبت کی کہانی ایک خوبصورت جشن کی حقدار ہے۔ آئسلو ویڈنگ کو سوچ سمجھ کر کی گئی منصوبہ بندی، نفیس سجاوٹ اور ہر باریکی پر توجہ کے ساتھ آپ کے تصور کو یادگار حقیقت بنانے دیں۔',
      urduQuote: 'آپ کے خوابوں کی شادی، ہماری خوبصورت تخلیق',
      planCta: 'اپنی شادی پلان کریں',
      whatsappCta: 'واٹس ایپ پر بات کریں',
      scrollLabel: 'مزید دیکھیں',
    },
    marquee: [
      'مہندی',
      'مائیوں',
      'نکاح',
      'بارات',
      'ولیمہ',
      'منگنی',
      'استقبالیہ',
      'شادی کی تقریبات',
    ],
    philosophy: {
      eyebrow: 'ہمارا فلسفہ',
      headingStart: 'صرف ایک شادی نہیں۔',
      headingAccent: 'ایک خوبصورت تراشا ہوا تجربہ۔',
      lead: 'پاکستانی شادی خاندانوں، روایات اور خوبصورت جذبات کا ایک مقدس سنگم ہے۔ مائیوں کے تازہ موتیا کی خوشبو سے لے کر نکاح کے وقار اور بارات و ولیمہ کی روشنیوں تک، ہر تقریب کی اپنی ایک روح ہوتی ہے۔',
      body: 'آئسلو ویڈنگ میں ہمارا ماننا ہے کہ اصل نفاست سوچے سمجھے انتخاب میں ہے—ہم آہنگ پھول، شمعوں کی مدھم روشنی، پُرسکون انتظام اور ذاتی لمس جو آپ کی خاندانی روایات کو وقار بخشیں۔',
      pillars: ['خاندانی روایات کا احترام', 'سوچا سمجھا انتخاب', 'بے فکر انتظام'],
      cta: 'اپنا تصور شیئر کریں',
    },
    services: {
      eyebrow: 'ہماری خدمات',
      headingStart: 'منفرد ویڈنگ',
      headingAccent: 'پلاننگ اور سجاوٹ',
      subtitle:
        'کسی ایک تقریب یا مکمل شادی کے تمام انتظامات کے لیے اپنی تاریخوں، وینیو اور ذوق کے مطابق خدمات منتخب کریں۔',
      exploreLink: 'مزید جانیں',
      inquireBtn: 'واٹس ایپ پر معلومات لیں',
      items: {
        'complete-planning': {
          title: 'مکمل شادی کی منصوبہ بندی',
          desc: 'ابتدائی تصور اور سجاوٹ سے لے کر تمام تقریبات کے مکمل انتظامات تک۔',
        },
        'wedding-decoration': {
          title: 'شادی کی سجاوٹ',
          desc: 'آپ کے وینیو کے مطابق نفیس پردے، روشنیوں کا اہتمام اور میزوں کی آرائش۔',
        },
        'mehndi-mayun': {
          title: 'مہندی اور مائیوں کی تقریبات',
          desc: 'روایتی رنگ، پیتل کے فانوس، گیندے کے پھول اور خوشگوار نشستوں کا انتظام۔',
        },
        'nikkah-ceremony': {
          title: 'نکاح کی تقریب کی منصوبہ بندی',
          desc: 'سفید پھولوں اور آئیوری رنگوں میں سجا ہوا پُرسکون اور پاکیزہ ماحول۔',
        },
        'barat-walima': {
          title: 'بارات اور ولیمہ کی منصوبہ بندی',
          desc: 'شاہی اسٹیج، تقریب کا منظم شیڈول اور مہمان نوازی کا بہترین انتظام۔',
        },
        engagement: {
          title: 'منگنی کی تقریبات',
          desc: 'شمعوں کی روشنی اور تازہ پھولوں کے ساتھ ایک رومانوی اور پروقار شام۔',
        },
        'bridal-entrance': {
          title: 'دلہن کی آمد کی سجاوٹ',
          desc: 'پھولوں کی خوبصورت چھتری، روشن راستہ اور دلہن کی یادگار آمد کا اہتمام۔',
        },
        'floral-design': {
          title: 'تازہ پھولوں کی آرائش',
          desc: 'گلاب، آرکڈ اور تازہ موتیا کے ہاروں سے تقریب کے ہر گوشے کی سجاوٹ۔',
        },
        'stage-decoration': {
          title: 'ویڈنگ اسٹیج ڈیکوریشن',
          desc: 'خوبصورت محرابوں، نفیس فرنیچر اور تازہ پھولوں سے مزین مرکزی اسٹیج۔',
        },
        'event-coordination': {
          title: 'تقریب کی ہم آہنگی',
          desc: 'تقریب کے دن مکمل نگرانی تاکہ خاندان ہر لمحے سے بھرپور لطف اندوز ہو سکے۔',
        },
      },
    },
    styles: {
      eyebrow: 'نمایاں انداز',
      headingStart: 'شادی کے چار',
      headingAccent: 'خوبصورت ڈیزائن',
      subtitle:
        'ہمارے منفرد ڈیزائن دیکھیں، جنہیں آپ کے وینیو اور پسند کے مطابق ڈھالا جا سکتا ہے۔',
      exploreStyle: 'انداز دیکھیں',
      whatsappStyle: 'اس انداز کے بارے میں پوچھیں',
      list: [
        {
          id: 'royal',
          name: 'شاہی وقار',
          tagline: 'شیمپین گولڈ · کرسٹل · گرینڈ بال روم',
          desc: 'کرسٹل فانوس، آئینے والا راستہ اور سفید و سنہری پھولوں کی آرائش بارات اور ولیمہ کے لیے۔',
          palette: ['وارم آئیوری', 'شیمپین گولڈ', 'کرسٹل امبر'],
        },
        {
          id: 'floral',
          name: 'پھولوں کا رومان',
          tagline: 'گلاب · موتیا · مدھم شمعیں',
          desc: 'پھولوں کی نازک محرابیں اور سنہری روشنیاں نکاح اور دلہن کی آمد کے لیے۔',
          palette: ['بلش پنک', 'سفید موتیا', 'ڈسٹی روز'],
        },
        {
          id: 'minimal',
          name: 'جدید سادگی',
          tagline: 'نفیس خطوط · آئیوری لینن · شیشے کا مارکی',
          desc: 'متوازن ڈیزائن، سفید میز پوش اور بلند شمعوں کے ساتھ عصرِ حاضر کی نفاست۔',
          palette: ['کریم آئیوری', 'براس گولڈ', 'گہرا براؤن'],
        },
        {
          id: 'traditional',
          name: 'روایتی پاکستانی',
          tagline: 'مغل محرابیں · گیندا · ثقافتی حسن',
          desc: 'مغل طرز کی محرابیں، پیتل کے فانوس اور مخملی نشستیں مہندی و مائیوں کے لیے۔',
          palette: ['زعفرانی گیندا', 'اینٹیک گولڈ', 'آئوری سلک'],
        },
      ],
    },
    planner: {
      eyebrow: 'انٹرایکٹو ویڈنگ پلانر',
      headingStart: 'اپنی تقریب پلان کریں',
      headingAccent: 'پانچ آسان مراحل میں',
      subtitle:
        'اپنی تقریب، تاریخ، مہمانوں کی تعداد اور پسندیدہ انداز منتخب کریں اور براہِ راست واٹس ایپ پیغام اور کیلنڈر یاد دہانی حاصل کریں۔',
      steps: ['تقریب', 'تاریخ', 'مہمان', 'انداز', 'تفصیلات'],
      step1Title: 'تقریب کی نوعیت منتخب کریں',
      step2Title: 'شادی کی ممکنہ تاریخ منتخب کریں',
      step3Title: 'مہمانوں کی متوقع تعداد',
      step4Title: 'اپنا پسندیدہ ویڈنگ اسٹائل منتخب کریں',
      step5Title: 'آپ کی رابطہ تفصیلات اور خواہشات',
      occasions: ['منگنی', 'مہندی', 'مائیوں', 'نکاح', 'بارات', 'ولیمہ', 'استقبالیہ', 'دیگر'],
      guestRanges: ['50 سے کم', '50–100', '100–200', '200–400', '400–600', '600+'],
      dateLabel: 'شادی / تقریب کی تاریخ',
      dateHint: 'متوقع یا طے شدہ تاریخ منتخب کریں',
      nameLabel: 'پورا نام',
      namePlaceholder: 'اپنا نام درج کریں',
      phoneLabel: 'فون / واٹس ایپ نمبر',
      phonePlaceholder: 'مثال: 0300 1234567',
      notesLabel: 'اضافی تفصیلات (اختیاری)',
      notesPlaceholder: 'وینیو، رنگوں کا انتخاب یا خصوصی خواہشات لکھیں...',
      prevBtn: 'پچھلا مرحلہ',
      nextBtn: 'اگلا مرحلہ',
      submitWhatsapp: 'واٹس ایپ پر تفصیلات بھیجیں',
      saveDateBtn: 'تاریخ محفوظ کریں (.ICS)',
      summaryLabel: 'آپ کی شادی کا خلاصہ',
      validationOccasion: 'براہ کرم تقریب منتخب کریں۔',
      validationDate: 'براہ کرم تاریخ منتخب کریں۔',
      validationGuests: 'براہ کرم مہمانوں کی تعداد منتخب کریں۔',
      validationStyle: 'براہ کرم پسندیدہ انداز منتخب کریں۔',
      validationName: 'براہ کرم اپنا نام درج کریں۔',
      validationPhone: 'براہ کرم درست فون نمبر درج کریں۔',
      icsDownloaded: 'کیلنڈر دعوت نامہ ڈاؤن لوڈ ہو گیا۔',
    },
    portfolio: {
      eyebrow: 'بصری گیلری',
      headingStart: 'شادی کی سجاوٹ',
      headingAccent: 'اور تخلیقی تصورات',
      subtitle:
        'ہر پاکستانی تقریب کے لیے سجاوٹ کے مثالی تصورات دیکھیں۔ مکمل تصویر دیکھنے یا واٹس ایپ پر بات کرنے کے لیے کلک کریں۔',
      disclaimer: 'یہ تصاویر سجاوٹ کے ممکنہ انداز اور تخلیقی تصورات کی عکاسی کرتی ہیں۔',
      allFilter: 'تمام تقریبات',
      inquireCategory: 'معلومات حاصل کریں:',
      viewLabel: 'دیکھیں',
      categories: [
        'Engagement',
        'Mehndi',
        'Mayun',
        'Nikkah',
        'Barat',
        'Walima',
        'Wedding Reception',
        'Floral Designs',
      ],
    },
    beforeAfter: {
      eyebrow: 'ہال کی تبدیلی',
      headingStart: 'ایک خالی ہال سے',
      headingAccent: 'خوابوں کی تقریب تک',
      subtitle:
        'سلائیڈر کو دائیں بائیں حرکت دے کر دیکھیں کہ کس طرح پھولوں کی محرابیں، روشنی اور نفیس سجاوٹ ایک سادہ ہال کو بدل دیتی ہے۔',
      beforeLabel: 'پہلے · سادہ ہال',
      afterLabel: 'بعد میں · آئسلو ویڈنگ تصور',
      dragHint: 'سلائیڈر کو حرکت دیں',
    },
    whyChoose: {
      eyebrow: 'آئسلو ویڈنگ کا معیار',
      headingStart: 'ہر لمحے کی',
      headingAccent: 'سوچی سمجھی دیکھ بھال',
      items: [
        {
          title: 'ذاتی نوعیت کی منصوبہ بندی',
          desc: 'ہر تقریب کا شیڈول اور ڈیزائن آپ کے خاندانی ذوق اور روایات کے مطابق ترتیب دیا جاتا ہے۔',
        },
        {
          title: 'ہر باریکی پر توجہ',
          desc: 'پھولوں کے انتخاب سے لے کر شمعوں کی ترتیب تک، ہر تفصیل کو خلوص سے سنوارا جاتا ہے۔',
        },
        {
          title: 'خوبصورت ایونٹ اسٹائلنگ',
          desc: 'آئیوری، شیمپین گولڈ اور تازہ پھولوں کا حسین امتزاج جو یادگار تصاویر تخلیق کرے۔',
        },
        {
          title: 'تخلیقی ویڈنگ تصورات',
          desc: 'آپ کے وینیو کے مطابق منفرد اسٹیج، داخلی راستے اور نشستوں کا خوبصورت ڈیزائن۔',
        },
        {
          title: 'پُرسکون انتظام و انصرام',
          desc: 'منظم ترتیب تاکہ میزبان اور مہمان ہر رسم کا بھرپور لطف اٹھا سکیں۔',
        },
        {
          title: 'یادگار مہمان نوازی',
          desc: 'خوشگوار ماحول اور پُروقار انتظام جو مہمانوں کے دلوں میں بس جائے۔',
        },
      ],
    },
    process: {
      eyebrow: 'طریقہ کار',
      headingStart: 'آئسلو ویڈنگ کے ساتھ',
      headingAccent: 'آپ کا سفر',
      steps: [
        {
          num: '01',
          title: 'اپنا تصور شیئر کریں',
          desc: 'واٹس ایپ یا پلانر کے ذریعے اپنی تاریخیں، تقریبات اور پسندیدہ انداز ہم تک پہنچائیں۔',
        },
        {
          num: '02',
          title: 'تقریب کی منصوبہ بندی',
          desc: 'ہم مہمانوں کی ترتیب، تقریب کے مراحل اور وینیو کی گنجائش کے مطابق خاکہ تیار کرتے ہیں۔',
        },
        {
          num: '03',
          title: 'شادی کی ڈیزائننگ',
          desc: 'رنگوں کا انتخاب، پھول، اسٹیج کی ساخت اور روشنیوں کے ڈیزائن کو حتمی شکل دی جاتی ہے۔',
        },
        {
          num: '04',
          title: 'اپنے خاص دن کا جشن منائیں',
          desc: 'بے فکر ہو کر اپنی خوشیوں میں شریک ہوں جبکہ ہماری ٹیم پسِ پردہ تمام انتظامات سنبھالتی ہے۔',
        },
      ],
    },
    testimonials: {
      eyebrow: 'خاندانوں کے تاثرات',
      headingStart: 'ہماری تقریبات کی',
      headingAccent: 'حقیقی کہانیاں',
      placeholderTitle: 'تصدیق شدہ تاثرات',
      placeholderBody:
        'شادی کے جوڑوں اور خاندانوں کے حقیقی تاثرات موصول ہونے پر یہاں شائع کیے جائیں گے۔ اپنی شادی کی کہانی شروع کرنے کے لیے رابطہ کریں۔',
      placeholderCta: 'گفتگو شروع کریں',
    },
    faq: {
      eyebrow: 'عام سوالات',
      headingStart: 'شروع کرنے سے پہلے',
      headingAccent: 'مفید معلومات',
      items: [
        {
          q: 'ہمیں اپنی شادی کی بکنگ کتنی جلدی کرنی چاہیے؟',
          a: 'ہم مشورہ دیتے ہیں کہ جیسے ہی شادی کی تاریخیں طے ہوں ہم سے رابطہ کریں تاکہ وقت پر تیاری ہو سکے۔ قریبی تاریخوں کے لیے بھی دستیابی جاننے کو واٹس ایپ پر پیغام بھیج سکتے ہیں۔',
        },
        {
          q: 'کیا ہم اپنی پسند کی تھیم کی درخواست کر سکتے ہیں؟',
          a: 'جی ہاں، ہر تقریب آپ کے ذوق، پسندیدہ رنگوں، پھولوں اور روایات کے مطابق منفرد انداز میں سجائی جاتی ہے۔',
        },
        {
          q: 'کیا آپ شادی کی کسی ایک تقریب کی منصوبہ بندی میں مدد کر سکتے ہیں؟',
          a: 'جی بالکل، چاہے آپ کو مکمل شادی کی منصوبہ بندی درکار ہو یا صرف منگنی، مہندی، مائیوں، نکاح، بارات یا ولیمہ کی سجاوٹ، ہم آپ کی ضرورت کے مطابق خدمات فراہم کر سکتے ہیں۔',
        },
        {
          q: 'کیا ہم اپنی پسند کی ریفرنس تصاویر شیئر کر سکتے ہیں؟',
          a: 'جی ضرور، آپ ابتدائی مشاورت کے دوران واٹس ایپ پر اپنی پسند کے اسٹیج، پھولوں اور رنگوں کی تصاویر ہمارے ساتھ شیئر کر سکتے ہیں۔',
        },
        {
          q: 'کیا شادی کی منصوبہ بندی ہماری ضروریات کے مطابق ترتیب دی جا سکتی ہے؟',
          a: 'جی ہاں، ہر منصوبہ آپ کے مہمانوں کی تعداد، وینیو اور مطلوبہ تقریبات کے مطابق ترتیب دیا جاتا ہے۔',
        },
        {
          q: 'ہم کوٹیشن یا تخمینہ کیسے حاصل کر سکتے ہیں؟',
          a: 'آپ اسی صفحے پر موجود 5 مراحل پر مشتمل ویڈنگ پلانر مکمل کر کے یا براہِ راست واٹس ایپ پر اپنی تاریخ اور تفصیلات بھیج کر مشاورت حاصل کر سکتے ہیں۔',
        },
      ],
    },
    instagram: {
      eyebrow: 'انسٹاگرام',
      headingStart: 'ہمارے حالیہ',
      headingAccent: 'خوبصورت لمحات',
      followBtn: 'انسٹاگرام پر فالو کریں',
    },
    contact: {
      eyebrow: 'آغاز کیجیے',
      headingStart: 'آئیے آپ کی شادی کی',
      headingAccent: 'کہانی شروع کریں',
      subtitle:
        'اپنی شادی کی تاریخوں، سجاوٹ کے تصورات اور منصوبہ بندی کے لیے براہِ راست واٹس ایپ یا فون پر رابطہ کریں۔',
      phoneLabel: 'فون نمبر',
      whatsappLabel: 'واٹس ایپ',
      addressLabel: 'پتہ',
      hoursLabel: 'اوقات کار',
      emailLabel: 'ای میل',
      chatBtn: 'واٹس ایپ پر چیٹ کریں',
      callBtn: 'ابھی کال کریں',
      copyNumberBtn: 'نمبر کاپی کریں',
      copyAddressBtn: 'پتہ کاپی کریں',
      directionsBtn: 'راستہ دیکھیں',
      qrTitle: 'واٹس ایپ کے لیے اسکین کریں',
      qrSubtitle: 'اپنے فون پر براہِ راست چیٹ کھولیں',
      copiedToast: 'کلپ بورڈ پر کاپی ہو گیا',
    },
    footer: {
      quickNav: 'فوری لنکس',
      servicesTitle: 'شادی کی خدمات',
      connectTitle: 'براہِ راست رابطہ',
      urduBlessing: 'اللہ آپ کی نئی زندگی کو خوشیوں اور محبت سے بھر دے',
      copyright: 'جملہ حقوق محفوظ ہیں۔',
    },
    floatingWa: {
      greeting:
        'السلام علیکم! کیا آپ اپنی خوابوں کی شادی پلان کر رہے ہیں؟ آئیے آپ کے خاص دن پر بات کرتے ہیں۔',
      dismiss: 'بند کریں',
      ariaLabel: 'آئسلو ویڈنگ سے واٹس ایپ پر بات کریں',
    },
  },
} as const;
