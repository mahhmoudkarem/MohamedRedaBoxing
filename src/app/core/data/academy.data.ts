import plansJson from './plans.json';
import branchesJson from './branches.json';
import { CategorySlug, MembershipCategory, PrivateTraining } from '../models/Plan';
import { Branch } from '../models/Branch';

/**
 * نقطة الدخول الوحيدة لبيانات الأكاديمية.
 * البيانات نفسها في plans.json و branches.json — عدّل هناك بس.
 */
export const CURRENCY = plansJson.currency;

export const CATEGORIES = plansJson.categories as MembershipCategory[];

export const PRIVATE_TRAINING = plansJson.private as PrivateTraining;

export const BRANCHES = branchesJson.branches as Branch[];

export const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug);

export const findCategory = (slug: string | null | undefined): MembershipCategory | undefined =>
  CATEGORIES.find((c) => c.slug === (slug as CategorySlug));

/** المناطق (للفلتر في صفحة الفروع) بنفس ترتيب ظهورها */
export const BRANCH_AREAS = [...new Set(BRANCHES.map((b) => b.area))];

export const STATS = [
  { value: String(new Date().getFullYear() - 2004) + '+', label: 'Years of coaching' },
  { value: String(BRANCHES.length), label: 'Branches' },
  { value: '34.9K', label: 'Instagram community' },
  { value: 'Gold', label: 'National champions' },
];

/** صور بطولة الجمهورية (مواليد 2010) */
export const CHAMPIONSHIP_PHOTOS = [1, 2, 3, 4].map((i) => ({
  src: `/images/photos/championship-${i}.webp`,
  alt: 'Mohamed Reda Boxing Academy athletes and coaches at the Egyptian National Championship',
}));

/** بوسترات "A Champion's Story" */
export const CHAMPION_STORIES = [
  {
    src: '/images/photos/story-malek-diaa.webp',
    name: 'Malek Diaa',
    caption: 'Gold medal, National Championship · Al Rehab branch',
  },
  {
    src: '/images/photos/story-ahmed-farid.webp',
    name: 'Ahmed Farid',
    caption: 'Gold medal, National Championship · Al Rehab branch',
  },
  {
    src: '/images/photos/story-family.webp',
    name: 'When I train',
    caption: '“I feel like I’m with my family.”',
  },
  {
    src: '/images/photos/story-starting.webp',
    name: 'Starting is the hardest part',
    caption: 'Never stop, no matter what it takes.',
  },
];
