import type { EliteClinicData } from './types'

// Sin imports de servidor: lo usan el constructor de páginas y sus tests.
export const ELITE_CLINIC_DEFAULTS: EliteClinicData = {
  title: 'Elite Clinic 2026',
  subtitle: 'Take your skills to the next level',
  heroImage: '',
  description:
    'Join us for an exciting clinic led by top-level coaches. The first 10 people to register will receive 12% off. After that, get 10% off if you sign up before June 1st.',
  dates: 'July 27th – 30th, 2026',
  time: '8:00 AM – 1:30 PM',
  minimumLevel: 'Level Testing 3',
  location: {
    venue: 'Newport Hills Swim and Tennis Club',
    city: 'Seattle, Washington',
    poolAddress: '5464 119th Ave SE, Bellevue, WA 98006',
    crossfitAddress: 'Grey Coast Crossfit · 5620 119th Ave SE B, Bellevue',
  },
  manager: {
    name: 'Daniela Garmendia',
    role: 'Head Coach Seattle Synchro',
    email: 'info@seattlesynchro.com',
  },
  pricing: {
    basePrice: '$TBD',
    earlyBirdPrice: '12% OFF',
    earlyBird: 'First 10 to register get 12% off',
    standardTitle: 'Before June 1st',
    standardPrice: '10% OFF',
    standardDiscount: '10% off if you sign up before June 1st',
  },
  coaches: [
    { name: 'Tammy Mcgregor', role: 'Head Coach' },
    { name: 'Paula Klamburg', role: 'Head Coach' },
    { name: 'Patricia Camaran', role: 'Assistant Coach' },
    { name: 'Maria Romero', role: 'Assistant Coach' },
  ],
  schedule: [
    { time: '8:00 – 9:00 AM', activity: 'Land' },
    { time: '9:00 – 11:00 AM', activity: 'Water' },
    { time: '11:00 – 11:30 AM', activity: 'Break' },
    { time: '11:30 AM – 1:30 PM', activity: 'Special Activities at Grey Coast CrossFit' },
  ],
  objectives: [
    'Refine basic technique',
    'Review difficulty skills',
    'Elevate your execution',
  ],
  packingList: [
    'Water Bottle',
    'Tennis Shoes',
    'Yoga Mat',
    'Ankle Weights',
    'Elastic Bands',
    'Yoga Blocks',
  ],
  registerUrl: 'https://www.seattlesynchrosst.com/page/system/classreg-shopping',
}

export const ELITE_CLINIC_HERO_IMAGE = '/images/elite-clinc.webp'
/** Link fijo que tenía el botón "Register Now" del hero (no usaba registerUrl). */
export const ELITE_CLINIC_HERO_REGISTER_URL =
  'https://www.seattlesynchrosst.com/page/system/classreg-shopping?classId=492122&subProgId=35900'

/** Textos que antes estaban fijos en los componentes. */
export const ELITE_CLINIC_LABELS = {
  heroEyebrow: 'International · Limited Spots Available',
  heroKicker: 'Artistic Swimming',
  minimum: 'Minimum',
  heroButton: 'Register Now',
  aboutHeading: 'About the Clinic',
  aboutKicker: 'Led by Top-Level Coaches',
  pricing: 'Pricing',
  perAthlete: 'per athlete',
  options: 'Registration Options',
  earlyBird: 'Early Bird',
  pricingButton: 'Secure Your Spot',
  detailsHeading: 'Camp Details',
  manager: 'Camp Manager',
  facilities: 'Facilities',
  pool: 'Pool',
  specialActivities: 'Special Activities',
  packingList: 'Packing List',
  coachesHeading: 'Coaching Staff',
  coachesKicker: 'Top-level coaches from around the world',
  assistants: 'Assistant Coaches',
}
