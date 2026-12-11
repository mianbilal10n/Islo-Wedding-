// Centralized Editable Business Configuration for ISLO WEDDING
// Note: Optional fields left empty ("") are conditionally hidden across the site.
// Do not add unverified location claims, awards, prices, client testimonials, or metrics.

export interface ServiceItemConfig {
  id: string;
  enabled: boolean; // Owner-confirmable toggle for proposed service categories
  image: string;
  imageTreatment?: string;
  featuredSpan?: 'wide' | 'tall' | 'standard';
  whatsappContext: string;
}

export interface PortfolioItemConfig {
  id: string;
  category:
    | 'Engagement'
    | 'Mehndi'
    | 'Mayun'
    | 'Nikkah'
    | 'Barat'
    | 'Walima'
    | 'Wedding Reception'
    | 'Floral Designs';
  image: string;
  aspect: 'landscape' | 'portrait' | 'square';
  titleEn: string;
  titleUr: string;
  captionEn: string;
  captionUr: string;
}

export interface TestimonialItemConfig {
  id: string;
  coupleName: string;
  occasion: string;
  quote: string;
}

export interface InstagramTileConfig {
  id: string;
  image: string;
  caption: string;
}

export const WEDDING_IMAGES = {
  HERO_STAGE: '/src/assets/images/hero_pakistani_stage_1796982243627.jpg',
  BRIDAL_ENTRANCE: '/src/assets/images/hero_bridal_entrance_1796982245238.jpg',
  FLORAL_RECEPTION: '/src/assets/images/hero_floral_reception_1796982244617.jpg',
  MEHNDI_NIKKAH: '/src/assets/images/tradition_mehndi_nikkah_1796982245432.jpg',
  PHILOSOPHY_ARCH: '/src/assets/images/philosophy_floral_arch_1796982246962.jpg',
  EMPTY_VENUE: '/src/assets/images/empty_luxury_venue_1796982247093.jpg',
} as const;

export const BUSINESS_CONFIG = {
  businessName: 'Islo Wedding',
  displayWordmark: 'ISLO WEDDING',
  tagline: 'WEDDING PLANNING & CELEBRATIONS',
  businessCategory: 'Wedding Planner / Event Management',

  // Primary Contact (Verified)
  displayPhone: '0310 7836513',
  internationalPhone: '+92 310 7836513',
  whatsappNumber: '923107836513',
  whatsappUrl: 'https://wa.me/923107836513',
  callUrl: 'tel:+923107836513',

  // Editable Optional Business Details (Hidden automatically when empty)
  city: '',
  completeAddress: '',
  googleMapsEmbedUrl: '',
  googleMapsDirectionsUrl: '',
  instagramUsername: '', // e.g. 'islowedding' — Section 14 hides automatically while empty
  instagramUrl: '',
  facebookUrl: '',
  businessEmail: '',
  businessHours: '',

  // Optional Uploaded Custom Logo URL (Leave empty to render bespoke IsloWeddingLogo SVG)
  customLogoUrl: '',

  // Proposed Editable Service Categories (Owner may toggle enabled: true/false)
  services: [
    {
      id: 'complete-planning',
      enabled: true,
      image: WEDDING_IMAGES.HERO_STAGE,
      featuredSpan: 'wide',
      whatsappContext: 'Complete Wedding Planning',
    },
    {
      id: 'wedding-decoration',
      enabled: true,
      image: WEDDING_IMAGES.FLORAL_RECEPTION,
      featuredSpan: 'standard',
      whatsappContext: 'Wedding Decoration',
    },
    {
      id: 'mehndi-mayun',
      enabled: true,
      image: WEDDING_IMAGES.MEHNDI_NIKKAH,
      featuredSpan: 'tall',
      whatsappContext: 'Mehndi & Mayun Events',
    },
    {
      id: 'nikkah-ceremony',
      enabled: true,
      image: WEDDING_IMAGES.PHILOSOPHY_ARCH,
      featuredSpan: 'standard',
      whatsappContext: 'Nikkah Ceremony Planning',
    },
    {
      id: 'barat-walima',
      enabled: true,
      image: WEDDING_IMAGES.HERO_STAGE,
      featuredSpan: 'standard',
      whatsappContext: 'Barat & Walima Planning',
    },
    {
      id: 'engagement',
      enabled: true,
      image: WEDDING_IMAGES.FLORAL_RECEPTION,
      featuredSpan: 'standard',
      whatsappContext: 'Engagement Celebrations',
    },
    {
      id: 'bridal-entrance',
      enabled: true,
      image: WEDDING_IMAGES.BRIDAL_ENTRANCE,
      featuredSpan: 'wide',
      whatsappContext: 'Bridal Entrance Styling',
    },
    {
      id: 'floral-design',
      enabled: true,
      image: WEDDING_IMAGES.PHILOSOPHY_ARCH,
      featuredSpan: 'standard',
      whatsappContext: 'Floral Wedding Design',
    },
    {
      id: 'stage-decoration',
      enabled: true,
      image: WEDDING_IMAGES.HERO_STAGE,
      featuredSpan: 'standard',
      whatsappContext: 'Wedding Stage Decoration',
    },
    {
      id: 'event-coordination',
      enabled: true,
      image: WEDDING_IMAGES.BRIDAL_ENTRANCE,
      featuredSpan: 'standard',
      whatsappContext: 'Event Coordination',
    },
  ] as ServiceItemConfig[],

  // Editable Curated Photography Showcase (Illustrative Styling References)
  portfolioItems: [
    {
      id: 'p1',
      category: 'Barat',
      image: WEDDING_IMAGES.HERO_STAGE,
      aspect: 'landscape',
      titleEn: 'Royal Ivory Ballroom Stage',
      titleUr: 'شاہی آئیوری بال روم اسٹیج',
      captionEn: 'Illustrative Barat Styling Concept · Champagne Gold & Orchids',
      captionUr: 'بارات کی آرائش کا مثالی تصور · شیمپین گولڈ اور پھول',
    },
    {
      id: 'p2',
      category: 'Mehndi',
      image: WEDDING_IMAGES.MEHNDI_NIKKAH,
      aspect: 'landscape',
      titleEn: 'Mughal Courtyard Mehndi Lounge',
      titleUr: 'مغل طرز کا مہندی لاؤنج',
      captionEn: 'Illustrative Mehndi Styling · Carved Arches & Marigold Garlands',
      captionUr: 'مہندی کی روایتی سجاوٹ · نقش و نگار اور گیندے کے ہار',
    },
    {
      id: 'p3',
      category: 'Nikkah',
      image: WEDDING_IMAGES.PHILOSOPHY_ARCH,
      aspect: 'portrait',
      titleEn: 'Jasmine & Antique Brass Niche',
      titleUr: 'موتیا اور پیتل کی آرائش',
      captionEn: 'Illustrative Nikkah Styling · Mogra Strands & Beeswax Candles',
      captionUr: 'نکاح کی پاکیزہ سجاوٹ · تازہ موتیا اور شمعیں',
    },
    {
      id: 'p4',
      category: 'Wedding Reception',
      image: WEDDING_IMAGES.FLORAL_RECEPTION,
      aspect: 'landscape',
      titleEn: 'Glass Marquee Candlelit Banquet',
      titleUr: 'شیشے کے مارکی میں استقبالیہ',
      captionEn: 'Illustrative Reception Styling · Crystal Centerpieces & Ivory Linen',
      captionUr: 'استقبالیہ عشائیہ کا تصور · کرسٹل اور آئیوری میز پوش',
    },
    {
      id: 'p5',
      category: 'Walima',
      image: WEDDING_IMAGES.BRIDAL_ENTRANCE,
      aspect: 'landscape',
      titleEn: 'Floral Canopy Bridal Walk',
      titleUr: 'پھولوں کی چھتری تلے دلہن کی آمد',
      captionEn: 'Illustrative Walima Entrance · Blush Roses & Warm Fairy Lights',
      captionUr: 'ولیمہ میں دلہن کی آمد · گلاب اور سنہری روشنیاں',
    },
    {
      id: 'p6',
      category: 'Floral Designs',
      image: WEDDING_IMAGES.PHILOSOPHY_ARCH,
      aspect: 'portrait',
      titleEn: 'Botanical Archway Installation',
      titleUr: 'تازہ پھولوں کی محراب',
      captionEn: 'Illustrative Floral Design · Garden Roses & Champagne Silk',
      captionUr: 'تازہ پھولوں کی آرٹ · گارڈن روز اور ریشمی ربن',
    },
    {
      id: 'p7',
      category: 'Engagement',
      image: WEDDING_IMAGES.FLORAL_RECEPTION,
      aspect: 'square',
      titleEn: 'Intimate Evening Ring Ceremony',
      titleUr: 'منگنی کی پروقار شام',
      captionEn: 'Illustrative Engagement Concept · Taper Candles & Peonies',
      captionUr: 'منگنی کی تقریب کا تصور · موم بتیاں اور نازک پھول',
    },
    {
      id: 'p8',
      category: 'Mayun',
      image: WEDDING_IMAGES.MEHNDI_NIKKAH,
      aspect: 'square',
      titleEn: 'Sunlit Amber & Brass Dholki',
      titleUr: 'مائیوں اور ڈھولکی کی محفل',
      captionEn: 'Illustrative Mayun Styling · Brass Lanterns & Velvet Seating',
      captionUr: 'مائیوں کی آرائش · پیتل کے فانوس اور مخملی نشستیں',
    },
  ] as PortfolioItemConfig[],

  // Editable Genuine Client Testimonials (Keep empty until verified reviews exist)
  testimonials: [] as TestimonialItemConfig[],

  // Editable Instagram Showcase Tiles (Visible only when instagramUsername is set)
  instagramTiles: [
    { id: 'ig1', image: WEDDING_IMAGES.HERO_STAGE, caption: 'Ivory & Champagne Gold Stage' },
    { id: 'ig2', image: WEDDING_IMAGES.BRIDAL_ENTRANCE, caption: 'Bridal Floral Canopy' },
    { id: 'ig3', image: WEDDING_IMAGES.MEHNDI_NIKKAH, caption: 'Traditional Mehndi Lounge' },
    { id: 'ig4', image: WEDDING_IMAGES.PHILOSOPHY_ARCH, caption: 'Fresh Mogra & Garden Roses' },
    { id: 'ig5', image: WEDDING_IMAGES.FLORAL_RECEPTION, caption: 'Candlelit Glass Marquee' },
  ] as InstagramTileConfig[],
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS_CONFIG.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function trackWhatsAppClick(context: string, message: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(
      new CustomEvent('islo:whatsapp_click', {
        detail: {
          context,
          message,
          phone: BUSINESS_CONFIG.whatsappNumber,
          timestamp: new Date().toISOString(),
        },
      })
    );
    const w = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
    if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push({
        event: 'whatsapp_inquiry_click',
        inquiry_context: context,
      });
    }
  } catch {
    // Non-blocking analytics
  }
}

export const WHATSAPP_MESSAGES = {
  general:
    'Assalam-o-Alaikum Islo Wedding! We are planning an upcoming wedding celebration and would love to discuss your services and availability.',
  heroBooking:
    'Assalam-o-Alaikum Islo Wedding! We would like to book a consultation to plan our dream wedding with your team.',
  completePlanning:
    'Assalam-o-Alaikum Islo Wedding! We are interested in Complete Wedding Planning. Could you please share how we can get started?',
  engagement:
    'Assalam-o-Alaikum Islo Wedding! We are planning an Engagement celebration and would love to discuss styling and coordination.',
  mehndi:
    'Assalam-o-Alaikum Islo Wedding! We would like to inquire about planning and decor for our Mehndi & Mayun events.',
  mayun:
    'Assalam-o-Alaikum Islo Wedding! We are looking for Mayun event styling and decor details.',
  nikkah:
    'Assalam-o-Alaikum Islo Wedding! We would love to plan an elegant Nikkah ceremony with your team.',
  barat:
    'Assalam-o-Alaikum Islo Wedding! We are inquiring about Barat planning, stage design, and coordination.',
  walima:
    'Assalam-o-Alaikum Islo Wedding! We would like to discuss Walima reception design and planning.',
  reception:
    'Assalam-o-Alaikum Islo Wedding! We are interested in Wedding Reception styling and floral design.',
  decoration:
    'Assalam-o-Alaikum Islo Wedding! We would like to inquire about customized Wedding Decoration and venue transformation.',
  floral:
    'Assalam-o-Alaikum Islo Wedding! We are interested in bespoke Floral Wedding Design for our celebration.',
  floatingGreeting:
    'Assalam-o-Alaikum Islo Wedding! We saw your website and would love to talk about planning our special day.',
  serviceInquiry: (serviceName: string) =>
    `Assalam-o-Alaikum Islo Wedding! We would like to inquire about "${serviceName}" for our upcoming wedding celebration.`,
  styleInquiry: (styleName: string) =>
    `Assalam-o-Alaikum Islo Wedding! We love your "${styleName}" signature wedding style and would like to explore it for our event.`,
  portfolioInquiry: (category: string) =>
    `Assalam-o-Alaikum Islo Wedding! We were inspired by your ${category} gallery concepts and would love to discuss our celebration.`,
} as const;
