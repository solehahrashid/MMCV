export interface Community {
  id: string;
  index: string;
  name: string;
  themes: string[];
  summary: string;
  photoSlot: string;
  photoLabel: string;
  photoBrief: string;
  aspectRatio: '16/10' | '4/3' | '3/4';
}

export interface DiscoveryPillar {
  id: string;
  index: string;
  title: string;
  description: string;
  photoSlot: string;
  photoLabel: string;
  photoBrief: string;
}

export interface TimelineStop {
  time: string;
  title: string;
  detail: string;
}

export interface SessionSchedule {
  id: 'morning' | 'afternoon';
  label: string;
  startTime: string;
  reportingTime: string;
  durationNote: string;
  stops: TimelineStop[];
}

export type ResidencyGroup = 'malaysian' | 'non-malaysian';

export interface TicketCategory {
  id: string;
  label: string;
  shortLabel: string;
  note?: string;
  group: ResidencyGroup;
  withoutTransport: number;
  withTransport: number;
}

export type GalleryCategory =
  | 'All'
  | 'House Visits'
  | 'Demonstrations'
  | 'Traditional Attire'
  | 'Music & Dance'
  | 'Food'
  | 'Guest Participation'
  | 'Families';

export interface GalleryPlaceholderItem {
  id: string;
  slot: string;
  category: Exclude<GalleryCategory, 'All'>;
  title: string;
  brief: string;
  aspectClass: string;
  ratioLabel: string;
}

export interface ReviewPlaceholder {
  id: string;
  slot: string;
  label: string;
  note: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  toBeConfirmed?: boolean;
}

export const SITE_INFO = {
  brandShort: 'MARI MARI',
  brandFull: 'Mari Mari Cultural Village',
  acronym: 'MMCV',
  theme: 'Living Heritage of Sabah',
  locationShort: 'Kionsom, Inanam, Sabah, Malaysia',
  locationUrl:
    'https://maps.google.com/?q=Mari+Mari+Cultural+Village+Kionsom+Inanam+Sabah+Malaysia',
  addressPlaceholder: '[Full street address and GPS coordinates to be supplied]',
  phonePlaceholder: '[Official telephone / WhatsApp number to be supplied]',
  emailPlaceholder: '[Official booking email address to be supplied]',
  officeHoursPlaceholder: '[Reservation desk hours to be confirmed]',
  bookingPlatformPlaceholder: '[External booking platform name and URL to be confirmed]',
  paymentGatewayPlaceholder: '[Payment gateway integration pending — no live charges processed]',
  socialPlaceholders: [
    { name: 'Facebook', status: 'Link to be supplied' },
    { name: 'Instagram', status: 'Link to be supplied' },
    { name: 'TikTok', status: 'Link to be supplied' },
    { name: 'YouTube', status: 'Link to be supplied' },
  ],
};

export const NAV_LINKS = [
  { label: 'The Experience', href: '#experience' },
  { label: 'Plan Your Visit', href: '#plan-your-visit' },
  { label: 'Tickets', href: '#tickets' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Contact', href: '#contact' },
];

export const COMMUNITIES: Community[] = [
  {
    id: 'kadazan-dusun',
    index: '01',
    name: 'Kadazan-Dusun',
    themes: ['Rice farming', 'Traditional food preparation', 'Connection to the land'],
    summary:
      'Discover how traditional homes and everyday practices reflect rice farming, traditional food preparation, and a close connection to the land.',
    photoSlot: 'Community Photo 01',
    photoLabel: 'Kadazan-Dusun House & Grounds',
    photoBrief:
      'Supply an approved MMCV photograph of the Kadazan-Dusun traditional house exterior, interior space, or guided demonstration.',
    aspectRatio: '16/10',
  },
  {
    id: 'rungus',
    index: '02',
    name: 'Rungus',
    themes: ['Longhouse architecture', 'Communal living', 'Beadwork'],
    summary:
      'Step into the rhythm of communal living through longhouse architecture and an introduction to Rungus beadwork traditions.',
    photoSlot: 'Community Photo 02',
    photoLabel: 'Rungus Longhouse & Beadwork',
    photoBrief:
      'Supply an approved MMCV photograph of the Rungus longhouse structure, communal space, or beadwork showcase.',
    aspectRatio: '4/3',
  },
  {
    id: 'lundayeh',
    index: '03',
    name: 'Lundayeh',
    themes: ['Highland traditions', 'Natural resources', 'Practical skills'],
    summary:
      'Explore highland traditions grounded in thoughtful use of natural resources and practical everyday skills passed across generations.',
    photoSlot: 'Community Photo 03',
    photoLabel: 'Lundayeh Highland Dwelling',
    photoBrief:
      'Supply an approved MMCV photograph of the Lundayeh house or natural-resource demonstration.',
    aspectRatio: '16/10',
  },
  {
    id: 'bajau',
    index: '04',
    name: 'Bajau',
    themes: ['Cultural displays', 'Identity', 'Wedding displays', 'Celebrations'],
    summary:
      'Learn about Bajau identity and heritage through cultural displays, wedding displays, and the spirit of community celebrations.',
    photoSlot: 'Community Photo 04',
    photoLabel: 'Bajau Cultural & Wedding Display',
    photoBrief:
      'Supply an approved MMCV photograph of the Bajau house, wedding display, or guided cultural sharing.',
    aspectRatio: '4/3',
  },
  {
    id: 'murut',
    index: '05',
    name: 'Murut',
    themes: ['Communal traditions', 'Craftsmanship', 'The lansaran', 'Celebrations'],
    summary:
      'Experience communal traditions and craftsmanship, including the lansaran and the gatherings that bring community celebrations to life.',
    photoSlot: 'Community Photo 05',
    photoLabel: 'Murut House & Lansaran',
    photoBrief:
      'Supply an approved MMCV photograph of the Murut communal house, craftsmanship display, or lansaran platform.',
    aspectRatio: '16/10',
  },
];

export const DISCOVERY_PILLARS: DiscoveryPillar[] = [
  {
    id: 'homes-stories',
    index: '01',
    title: 'Traditional homes and stories',
    description:
      'Walk through five traditional houses in Kionsom with a guide, hearing the stories and knowledge held within each space.',
    photoSlot: 'Experience Photo 01',
    photoLabel: 'Guided Village Walk & Traditional Homes',
    photoBrief:
      'Real MMCV photograph showing guests walking along the village pathway between traditional houses with a guide.',
  },
  {
    id: 'skills-demonstrations',
    index: '02',
    title: 'Skills and demonstrations',
    description:
      'Watch everyday heritage skills shared up close, including bamboo fire-making and traditional cooking demonstrations.',
    photoSlot: 'Experience Photo 02',
    photoLabel: 'Bamboo Fire-Making & Traditional Cooking',
    photoBrief:
      'Real MMCV photograph capturing bamboo fire-making or a traditional cooking demonstration inside the village.',
  },
  {
    id: 'local-flavours',
    index: '03',
    title: 'Local flavours',
    description:
      'Sample local tastings along the village route before sitting down to a Sabahan buffet blending traditional local cuisine and modern fusion favourites, served with a beverage.',
    photoSlot: 'Experience Photo 03',
    photoLabel: 'Tastings & Sabahan Buffet',
    photoBrief:
      'Real MMCV photograph of the local tastings or dining hall buffet spread with a beverage.',
  },
  {
    id: 'music-performance',
    index: '04',
    title: 'Music and cultural performance',
    description:
      'Gather for a live cultural performance bringing together music, movement, and celebration from across the communities of the village.',
    photoSlot: 'Experience Photo 04',
    photoLabel: 'Cultural Performance Stage',
    photoBrief:
      'Real MMCV photograph of the live cultural performance hall during a session.',
  },
];

export const SESSIONS: SessionSchedule[] = [
  {
    id: 'morning',
    label: 'Morning Session',
    startTime: '10:00 AM',
    reportingTime: '9:45 AM',
    durationNote: 'About 3 hours',
    stops: [
      {
        time: '9:45 AM',
        title: 'Arrival, registration and briefing',
        detail: 'Check in at the entrance and meet your guide before the village walk begins.',
      },
      {
        time: '10:00 AM',
        title: 'Guided visit to five houses with demonstrations',
        detail: 'Visit each community house with storytelling, demonstrations, and local tastings.',
      },
      {
        time: '12:00 PM',
        title: 'Cultural performance',
        detail: 'Gather for live music and cultural performance.',
      },
      {
        time: '12:30 PM',
        title: 'Lunch',
        detail: 'Enjoy a buffet of modern fusion and traditional local cuisine with a beverage.',
      },
    ],
  },
  {
    id: 'afternoon',
    label: 'Afternoon Session',
    startTime: '2:00 PM',
    reportingTime: '1:45 PM',
    durationNote: 'About 3 hours',
    stops: [
      {
        time: '1:45 PM',
        title: 'Arrival, registration and briefing',
        detail: 'Check in at the entrance and meet your guide 15 minutes before the session starts.',
      },
      {
        time: '2:00 PM',
        title: 'House visits and demonstrations',
        detail: 'Guided visit through five traditional houses with demonstrations and tastings.',
      },
      {
        time: 'Next',
        title: 'Cultural performance',
        detail: 'Live cultural performance following the house visits. Exact start time to be confirmed.',
      },
      {
        time: 'To conclude',
        title: 'Meal',
        detail: 'Buffet of modern fusion and traditional local cuisine with a beverage following the performance.',
      },
    ],
  },
];

export const TICKET_CATEGORIES: TicketCategory[] = [
  {
    id: 'my-adult',
    label: 'Malaysian adult',
    shortLabel: 'Adult',
    group: 'malaysian',
    withoutTransport: 110,
    withTransport: 140,
  },
  {
    id: 'non-my-adult',
    label: 'Non-Malaysian adult',
    shortLabel: 'Adult',
    group: 'non-malaysian',
    withoutTransport: 130,
    withTransport: 160,
  },
  {
    id: 'my-child',
    label: 'Malaysian child',
    shortLabel: 'Child',
    note: 'Ages 5–11',
    group: 'malaysian',
    withoutTransport: 100,
    withTransport: 130,
  },
  {
    id: 'non-my-child',
    label: 'Non-Malaysian child',
    shortLabel: 'Child',
    note: 'Ages 5–11',
    group: 'non-malaysian',
    withoutTransport: 110,
    withTransport: 140,
  },
  {
    id: 'my-senior',
    label: 'Malaysian senior',
    shortLabel: 'Senior',
    note: 'Ages 80+',
    group: 'malaysian',
    withoutTransport: 100,
    withTransport: 130,
  },
  {
    id: 'non-my-senior',
    label: 'Non-Malaysian senior',
    shortLabel: 'Senior',
    note: 'Ages 80+',
    group: 'non-malaysian',
    withoutTransport: 110,
    withTransport: 140,
  },
  {
    id: 'my-special',
    label: 'Malaysian with special needs',
    shortLabel: 'Special needs',
    group: 'malaysian',
    withoutTransport: 100,
    withTransport: 130,
  },
  {
    id: 'non-my-special',
    label: 'Non-Malaysian with special needs',
    shortLabel: 'Special needs',
    group: 'non-malaysian',
    withoutTransport: 110,
    withTransport: 140,
  },
];

export const PACKAGE_INCLUSIONS = [
  'Guided visit to five traditional houses',
  'Demonstrations and local tastings',
  'Cultural performance',
  'Buffet of native Sabah flavours and contemporary favourites (with a beverage)',
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'House Visits',
  'Demonstrations',
  'Traditional Attire',
  'Music & Dance',
  'Food',
  'Guest Participation',
  'Families',
];

export const GALLERY_ITEMS: GalleryPlaceholderItem[] = [
  {
    id: 'gal-1',
    slot: 'Gallery Slot 01',
    category: 'House Visits',
    title: 'Inside the Village Houses',
    brief: 'Supplied MMCV photograph showing guests touring a traditional house with their guide.',
    aspectClass: 'aspect-[16/10]',
    ratioLabel: '16:10',
  },
  {
    id: 'gal-2',
    slot: 'Gallery Slot 02',
    category: 'Demonstrations',
    title: 'Everyday Skills Demonstrated',
    brief: 'Supplied MMCV photograph showing bamboo fire-making or traditional cooking.',
    aspectClass: 'aspect-[4/3]',
    ratioLabel: '4:3',
  },
  {
    id: 'gal-3',
    slot: 'Gallery Slot 03',
    category: 'Traditional Attire',
    title: 'Traditional Attire & Craft',
    brief: 'Supplied MMCV photograph featuring approved depictions of traditional attire.',
    aspectClass: 'aspect-[4/3]',
    ratioLabel: '4:3',
  },
  {
    id: 'gal-4',
    slot: 'Gallery Slot 04',
    category: 'Music & Dance',
    title: 'Performance Hall Moments',
    brief: 'Supplied MMCV photograph of live music and dance during the cultural performance.',
    aspectClass: 'aspect-[16/10]',
    ratioLabel: '16:10',
  },
  {
    id: 'gal-5',
    slot: 'Gallery Slot 05',
    category: 'Food',
    title: 'Tastings & Sabahan Buffet',
    brief: 'Supplied MMCV photograph of local tastings and the dining meal spread.',
    aspectClass: 'aspect-[4/3]',
    ratioLabel: '4:3',
  },
  {
    id: 'gal-6',
    slot: 'Gallery Slot 06',
    category: 'Guest Participation',
    title: 'Taking Part Together',
    brief: 'Supplied MMCV photograph of visitors joining hands-on moments during the tour.',
    aspectClass: 'aspect-[4/3]',
    ratioLabel: '4:3',
  },
  {
    id: 'gal-7',
    slot: 'Gallery Slot 07',
    category: 'Families',
    title: 'Multi-Generational Visits',
    brief: 'Supplied MMCV photograph of families experiencing the village together (with consent).',
    aspectClass: 'aspect-[16/10]',
    ratioLabel: '16:10',
  },
];

export const REVIEW_PLACEHOLDERS: ReviewPlaceholder[] = [
  {
    id: 'rev-1',
    slot: 'Review Placeholder 01',
    label: 'Verified guest quote to be supplied',
    note: 'Reserved for an authenticated visitor review with permission, date, and source attribution.',
  },
  {
    id: 'rev-2',
    slot: 'Review Placeholder 02',
    label: 'Verified guest quote to be supplied',
    note: 'Reserved for an authenticated family or group visit review.',
  },
  {
    id: 'rev-3',
    slot: 'Review Placeholder 03',
    label: 'Verified guest quote to be supplied',
    note: 'Reserved for an authenticated international or Malaysian visitor review.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-to-expect',
    question: 'What can I expect during a visit?',
    answer:
      'Your visit is a guided experience featuring five traditional houses, cultural storytelling, everyday demonstrations (including bamboo fire-making and traditional cooking), local tastings, a live cultural performance, and a buffet meal blending modern fusion and traditional local cuisine with a beverage.',
  },
  {
    id: 'start-times',
    question: 'What are the daily start times?',
    answer:
      'Sessions run daily at 10:00 AM and 2:00 PM. Please arrive 15 minutes early (9:45 AM for the morning session and 1:45 PM for the afternoon session) for registration and briefing.',
  },
  {
    id: 'guided-tours',
    question: 'Are all visits guided?',
    answer:
      'Yes. Every ticket includes a guided visit to all five traditional houses, along with demonstrations, tastings, the cultural performance, and the meal.',
  },
  {
    id: 'duration',
    question: 'How long does the village experience take?',
    answer: 'Plan for about 3 hours from arrival through the cultural performance and meal.',
  },
  {
    id: 'advance-booking',
    question: 'Do I need to book in advance?',
    answer: 'Answer to be confirmed',
    toBeConfirmed: true,
  },
  {
    id: 'children-families',
    question: 'Is the village suitable for children and families?',
    answer:
      'Child tickets apply to guests aged 5–11. Policy for infants, young children under 5, and additional family guidance: Answer to be confirmed.',
    toBeConfirmed: true,
  },
  {
    id: 'clothing-footwear',
    question: 'What clothing and footwear should I wear?',
    answer: 'Answer to be confirmed',
    toBeConfirmed: true,
  },
  {
    id: 'meals-dietary',
    question: 'What meals are included, and can dietary needs be accommodated?',
    answer:
      'A buffet of modern fusion and traditional local cuisine with a beverage is included in every package. Specific dietary accommodations (such as halal, vegetarian, or allergen information): Answer to be confirmed.',
    toBeConfirmed: true,
  },
  {
    id: 'accessibility',
    question: 'What accessibility support is available?',
    answer:
      'Special needs ticket rates are available for both Malaysian and Non-Malaysian visitors. Detailed information on pathways, steps, seating, and mobility assistance: Answer to be confirmed.',
    toBeConfirmed: true,
  },
  {
    id: 'weather',
    question: 'What happens in rainy or changing weather?',
    answer: 'Answer to be confirmed',
    toBeConfirmed: true,
  },
];
