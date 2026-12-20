export type PageId = 'home' | 'classes' | 'trainers' | 'pricing' | 'contact';
export type ThemeMode = 'light' | 'dark';
export type AccentName = 'red' | 'blue' | 'green' | 'purple' | 'orange';
export type MotionMode = 'on' | 'off';
export type TextSize = 90 | 100 | 115;
export type ClassCategory = 'All' | 'Strength' | 'Cardio' | 'Mind and body';

export interface UserPrefs {
  theme: ThemeMode;
  accent: AccentName;
  size: TextSize;
  motion: MotionMode;
}

export interface GymInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
  hours: string[];
}

export interface PageDef {
  id: PageId;
  label: string;
}

export interface GymClass {
  code: string;
  name: string;
  description: string;
  category: Exclude<ClassCategory, 'All'>;
  minutes: number;
  badgeBgClass: string;
  badgeTextClass: string;
}

export interface Trainer {
  initials: string;
  name: string;
  bio: string;
  tag: Exclude<ClassCategory, 'All'>;
  badgeBgClass: string;
  badgeTextClass: string;
}

export interface Plan {
  name: string;
  monthly: number;
  yearly: number;
  badgeBgClass: string;
  shadowClass: string;
  features: string[];
  highlighted?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface StatItem {
  value: string;
  label: string;
  colorClass: string;
}

export interface NavTile {
  id: PageId;
  title: string;
  subtitle: string;
  bgClass: string;
  textClass: string;
}

export interface PerkItem {
  borderClass: string;
  title: string;
  description: string;
}

export interface AccentOption {
  name: AccentName;
  bgClass: string;
}

export const DEFAULT_PREFS: UserPrefs = {
  theme: 'light',
  accent: 'red',
  size: 100,
  motion: 'on',
};

export const PREFS_STORAGE_KEY = 'ironworks-prefs';

export const GYM: GymInfo = {
  name: 'Ironworks Fitness',
  address: '12 Example Street, Your City',
  phone: '+000 000 000 000',
  email: 'hello@yourgym.com',
  hours: [
    'Mon–Fri: 5:00 AM – 10:00 PM',
    'Sat: 6:00 AM – 8:00 PM',
    'Sun: 8:00 AM – 4:00 PM',
  ],
};

export const PAGES: PageDef[] = [
  { id: 'home', label: 'Home' },
  { id: 'classes', label: 'Classes' },
  { id: 'trainers', label: 'Trainers' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'contact', label: 'Contact' },
];

export const CLASS_CATEGORIES: ClassCategory[] = [
  'All',
  'Strength',
  'Cardio',
  'Mind and body',
];

export const CLASSES: GymClass[] = [
  {
    code: 'BB',
    name: 'Barbell Basics',
    description: 'Beginner. Squat, deadlift, bench and press technique.',
    category: 'Strength',
    minutes: 45,
    badgeBgClass: 'bg-red',
    badgeTextClass: 'text-white',
  },
  {
    code: 'HD',
    name: 'Heavy Day',
    description: 'Intermediate. Strength work in small groups with a coach.',
    category: 'Strength',
    minutes: 60,
    badgeBgClass: 'bg-red',
    badgeTextClass: 'text-white',
  },
  {
    code: 'CC',
    name: 'Conditioning Circuit',
    description: 'All levels. Timed rounds on rowers, sleds and kettlebells.',
    category: 'Cardio',
    minutes: 40,
    badgeBgClass: 'bg-blue',
    badgeTextClass: 'text-white',
  },
  {
    code: 'S45',
    name: 'Spin 45',
    description: 'All levels. Indoor cycling to music, from easy to hard.',
    category: 'Cardio',
    minutes: 45,
    badgeBgClass: 'bg-blue',
    badgeTextClass: 'text-white',
  },
  {
    code: 'MS',
    name: 'Mobility and Stretch',
    description: 'All levels. Joint mobility and flexibility.',
    category: 'Mind and body',
    minutes: 30,
    badgeBgClass: 'bg-green',
    badgeTextClass: 'text-white',
  },
  {
    code: 'YF',
    name: 'Yoga Flow',
    description: 'All levels. A steady class focused on breath and balance.',
    category: 'Mind and body',
    minutes: 60,
    badgeBgClass: 'bg-yellow',
    badgeTextClass: 'text-ink',
  },
];

export const TRAINERS: Trainer[] = [
  {
    initials: 'DK',
    name: 'Coach Daniel',
    bio: 'Head coach. Strength and powerlifting. Ten years coaching beginners to competitors.',
    tag: 'Strength',
    badgeBgClass: 'bg-red',
    badgeTextClass: 'text-white',
  },
  {
    initials: 'AM',
    name: 'Coach Amara',
    bio: 'Conditioning and fat loss. Builds simple plans you can keep up.',
    tag: 'Cardio',
    badgeBgClass: 'bg-blue',
    badgeTextClass: 'text-white',
  },
  {
    initials: 'PR',
    name: 'Coach Priya',
    bio: 'Yoga and mobility. Helps with stiff backs, hips and shoulders.',
    tag: 'Mind and body',
    badgeBgClass: 'bg-green',
    badgeTextClass: 'text-white',
  },
  {
    initials: 'MJ',
    name: 'Coach Marcus',
    bio: 'Spin and endurance. Runs the early morning classes.',
    tag: 'Cardio',
    badgeBgClass: 'bg-yellow',
    badgeTextClass: 'text-ink',
  },
];

export const PLANS: Plan[] = [
  {
    name: 'Starter',
    monthly: 25,
    yearly: 20,
    badgeBgClass: 'bg-green',
    shadowClass: 'shadow-[6px_6px_0_#00c853]',
    features: ['Gym floor access, 6 AM – 6 PM', '1 coached session', 'Locker room'],
  },
  {
    name: 'Standard',
    monthly: 40,
    yearly: 32,
    badgeBgClass: 'bg-blue',
    shadowClass: 'shadow-[8px_8px_0_#ffd60a]',
    features: ['Open access, all hours', 'All group classes', 'Monthly progress check'],
    highlighted: true,
  },
  {
    name: 'All-in',
    monthly: 60,
    yearly: 48,
    badgeBgClass: 'bg-red',
    shadowClass: 'shadow-[6px_6px_0_#ff2d55]',
    features: [
      'Everything in Standard',
      '2 personal training sessions a month',
      'Bring a friend on weekends',
    ],
  },
];

export const FAQ: FaqItem[] = [
  {
    question: 'Can I try before I join?',
    answer: 'Yes. Your first session is free. Book it on the contact page.',
  },
  {
    question: 'Can I pause my membership?',
    answer: 'Yes. Ask at the front desk and we will pause it for up to three months.',
  },
  {
    question: 'Do I need to bring my own equipment?',
    answer: 'No. Bring a towel and water. We provide everything else.',
  },
  {
    question: 'Is there a student or family discount?',
    answer: 'Ask at the front desk. We can set one up if you tell us what suits you.',
  },
];

export const TIMETABLE: string[][] = [
  ['Time', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  ['6:00 AM', 'Barbell Basics', 'Spin 45', 'Barbell Basics', 'Spin 45', 'Heavy Day', 'Conditioning'],
  ['12:30 PM', 'Mobility', 'Conditioning', 'Mobility', 'Conditioning', 'Mobility', 'Yoga Flow'],
  ['6:00 PM', 'Heavy Day', 'Yoga Flow', 'Conditioning', 'Barbell Basics', 'Spin 45', 'Closed'],
];

export const STATS: StatItem[] = [
  { value: '8', label: 'squat racks', colorClass: 'text-red' },
  { value: '6', label: 'coached classes', colorClass: 'text-blue' },
  { value: '4', label: 'friendly coaches', colorClass: 'text-green' },
  { value: '60kg', label: 'dumbbells', colorClass: 'text-purple' },
];

export const TILES: NavTile[] = [
  {
    id: 'classes',
    title: 'Classes',
    subtitle: 'Strength, cardio, mind and body',
    bgClass: 'bg-red',
    textClass: 'text-white',
  },
  {
    id: 'trainers',
    title: 'Trainers',
    subtitle: 'Meet your coaches',
    bgClass: 'bg-blue',
    textClass: 'text-white',
  },
  {
    id: 'pricing',
    title: 'Pricing',
    subtitle: 'Plans with no long contract',
    bgClass: 'bg-yellow',
    textClass: 'text-ink',
  },
  {
    id: 'contact',
    title: 'Contact',
    subtitle: 'Book your free trial',
    bgClass: 'bg-green',
    textClass: 'text-ink',
  },
];

export const PERKS: PerkItem[] = [
  {
    borderClass: 'border-l-red',
    title: 'Racks, plates and platforms',
    description: 'Eight squat racks, two lifting platforms and dumbbells up to 60 kg.',
  },
  {
    borderClass: 'border-l-blue',
    title: 'Coaches who watch your form',
    description: 'Every new member gets a free session to set up a plan that suits them.',
  },
  {
    borderClass: 'border-l-yellow',
    title: 'Plans you can change',
    description: 'No long contracts. Pause or cancel from the front desk.',
  },
  {
    borderClass: 'border-l-green',
    title: 'Classes included',
    description:
      'Strength, cardio and mobility classes run all week at no extra cost on most plans.',
  },
];

export const ACCENTS: AccentOption[] = [
  { name: 'red', bgClass: 'bg-red' },
  { name: 'blue', bgClass: 'bg-blue' },
  { name: 'green', bgClass: 'bg-green' },
  { name: 'purple', bgClass: 'bg-purple' },
  { name: 'orange', bgClass: 'bg-orange' },
];
