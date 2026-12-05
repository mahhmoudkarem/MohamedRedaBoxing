export type CategorySlug = 'academy' | 'women' | 'kids';

/** خطة اشتراك (جروب): المدة بالشهور + السعر الكلي */
export interface Plan {
  id: string;
  months: number;
  price: number;
  featured?: boolean;
}

/** باقة برايفت: نفس الخطة + عدد الحصص */
export interface PrivatePackage extends Plan {
  sessions: number;
}

interface ProgramBase {
  name: string;
  title: string;
  audience: string;
  tagline: string;
  description: string;
  image: string;
  includes: string[];
}

/** نوع الاشتراك: الأكاديمية / السيدات / الأطفال */
export interface MembershipCategory extends ProgramBase {
  slug: CategorySlug;
  sessionsPerWeek: number;
  plans: Plan[];
}

export interface PrivateTraining extends ProgramBase {
  slug: 'private-training';
  packages: PrivatePackage[];
}

/** الخطة اللي الزائر اختارها (بتتبعت في رسالة واتساب) */
export interface SelectedPlan {
  program: string;
  months: number;
  price: number;
  sessions?: number;
}
