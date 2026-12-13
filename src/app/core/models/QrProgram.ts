import type { LocalizedText } from '../services/LanguageService/language-service';

/** باقة اشتراك (شهر · 3 شهور · ...) */
export interface ProgramPlan {
  /** عدد الشهور */
  months: number;
  /** اسم المدة زي "شهر" / "سنة كاملة" */
  label: LocalizedText;
  /** السعر بالجنيه */
  price: number;
  /** مدة التجميد المتاحة (null = مفيش) */
  freeze: LocalizedText | null;
  /** الباقة المميزة (الأوفر) */
  best?: boolean;
}

/** صفحة QR لبرنامج (Little Champs, Boxing Cubs, ...) */
export interface QrProgram {
  /** مسار الصفحة: /little-champs */
  path: string;
  name: string;
  ages: LocalizedText;
  eyebrow: string;
  image: string;
  imageAlt: LocalizedText;
  /** أول جملة كبيرة (اللي بتشد ولي الأمر) */
  hook: LocalizedText;
  /** فقرات القصة. **كلام** = Bold */
  story: LocalizedText[];
  /** الجملة اللي بتتقال في الآخر (بتطلع مميزة) */
  quote: LocalizedText;
  offer: {
    eyebrow: LocalizedText;
    /** "للسنة كاملة" */
    period: LocalizedText;
    /** تكلفة الحصة التقريبية */
    perSession: number;
    /** سطر التوفير. {saving} بيتبدل بالرقم المحسوب */
    saving: LocalizedText;
    /** نص التجميد. {freeze} بيتبدل بمدة التجميد */
    freezeTitle: LocalizedText;
    freezeText: LocalizedText;
    cta: LocalizedText;
  };
  plans: ProgramPlan[];
  scheduleCta: LocalizedText;
  /** رسالة الواتساب لكل زرار */
  whatsapp: { book: LocalizedText; schedule: LocalizedText; general: LocalizedText };
  seo: { title: LocalizedText; description: LocalizedText };
}
