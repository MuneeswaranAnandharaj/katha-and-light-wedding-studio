export const SIGNATURE_SERVICES = [
  {
    id: 'candid',
    icon: 'Camera',
    eyebrow: '01 · Unposed Storytelling',
    title: 'Candid Wedding Photography',
    description:
      'Quietly blended into your celebration, we capture fleeting glances during the oonjal, joyful tears at the kanyadaanam, and unscripted family warmth without forced direction.',
    deliverable: 'Color-graded in our warm filmic signature palette',
  },
  {
    id: 'cinema',
    icon: 'Film',
    eyebrow: '02 · Motion & Sound',
    title: '4K Cinematic Wedding Films',
    description:
      'Story-led wedding documentaries woven with live nadaswaram, sacred vows, ambient laughter, and bespoke music scoring—paired with a 3-minute vertical & widescreen teaser.',
    deliverable: 'Full 4K featurette + 3-min Instagram-ready teaser',
  },
  {
    id: 'editorial',
    icon: 'Sparkles',
    eyebrow: '03 · Portrait Sessions',
    title: 'Pre-Wedding & Couple Editorial Shoots',
    description:
      'Relaxed, art-directed couple portraits in golden-hour locations—from heritage Chettinad mansions and misty tea estates to serene Kerala backwaters.',
    deliverable: 'Styling guidance, location scouting & timeline curation',
  },
  {
    id: 'heirloom',
    icon: 'Heart',
    eyebrow: '04 · Archival Keepsakes',
    title: 'Heirloom Fine-Art Albums & Cloud Gallery',
    description:
      'Hand-bound Italian leather and raw Belgian linen lay-flat albums curated frame by frame, alongside a private PIN-protected online gallery for effortless global family sharing.',
    deliverable: 'Museum-grade archival spreads + 10-year cloud backup',
  },
];

export const WEDDING_COLLECTIONS = [
  {
    id: 'intimate',
    tier: 'Collection I',
    name: 'The Intimate Celebration',
    subtitle: 'Ideal for Engagement, Seemantham, or single-day weddings.',
    startingPrice: '₹85,000',
    popular: false,
    suggestedEvents: ['Muhurtham/Pheras'],
    features: [
      '1 Lead Candid Photographer + 1 Traditional Photographer',
      'Up to 8 hours of seamless single-day ritual & portrait coverage',
      '250+ hand-edited high-resolution photographs',
      'Private PIN-protected online cloud gallery with download access',
      'Curated sneak-peek preview delivered within 72 hours',
    ],
    ctaLabel: 'Inquire for Intimate Dates',
  },
  {
    id: 'signature',
    tier: 'Collection II',
    name: 'The Signature Wedding Suite',
    badge: 'Most Popular',
    subtitle: 'Designed for classic 2-event celebrations such as Sangeet / Reception + Muhurtham.',
    startingPrice: '₹1,95,000',
    popular: true,
    suggestedEvents: ['Sangeet/Reception', 'Muhurtham/Pheras'],
    features: [
      '2 Candid Photographers + Traditional Photography & Cinematography Team',
      'Full coverage across 2 signature wedding events',
      '4K Cinematic Wedding Highlight Film (4–6 mins) + 90-sec Reel Teaser',
      '500+ colour-graded high-resolution story photographs',
      '1 Luxury 35-Sheet Flush-Mount Heirloom Album in custom linen box',
    ],
    ctaLabel: 'Reserve Signature Suite',
  },
  {
    id: 'royal',
    tier: 'Collection III',
    name: 'The Royal Multi-Day Chronicle',
    subtitle: 'Complete 3-to-4 day destination & heritage wedding documentation.',
    startingPrice: '₹3,60,000',
    popular: false,
    suggestedEvents: ['Pre-Wedding', 'Haldi/Mehendi', 'Sangeet/Reception', 'Muhurtham/Pheras'],
    features: [
      'Senior Creative Director + Full Candid, Traditional & 4K Cinema Crew',
      '3 to 4 days covering Haldi, Mehendi, Sangeet, Muhurtham & Reception',
      'Licensed Drone Aerial Coverage & Same-Day Edit (SDE) Reception Teaser',
      'Full-Length Documentary Film + Complete Online Archival Gallery',
      '2 Hand-Bound Italian Leather / Linen Heirloom Albums (for both families)',
    ],
    ctaLabel: 'Plan Multi-Day Chronicle',
  },
];
