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
  /** object-position لصورة الهيرو */
  imagePosition?: string;
  imageAlt: LocalizedText;
  /** صور البرنامج (جاليري تحت القصة). w/h = أبعاد الصورة عشان الصفحة ماتتنططش وهي بتحمّل */
  gallery?: { src: string; alt: LocalizedText; w: number; h: number }[];
  /** أول جملة كبيرة (اللي بتشد الزائر) */
  hook: LocalizedText;
  /** فقرات القصة. **كلام** = Bold */
  story: LocalizedText[];
  /** جملة مميزة في آخر القصة (اختياري) */
  quote?: LocalizedText;
  /** اختيار الرياضة (بوكسينج | كيك بوكسينج). اختيار الزائر بيتكتب في رسالة الواتساب مكان {sport} */
  sports?: { label: LocalizedText; options: LocalizedText[] };
  /** كارت العرض السنوي (للبرامج اللي ليها أسعار ثابتة) */
  offer?: {
    eyebrow: LocalizedText;
    /** "للسنة كاملة" */
    period: LocalizedText;
    /** تكلفة الحصة التقريبية */
    perSession: number;
    /** سطر التوفير. {saving} بيتبدل بالرقم المحسوب */
    saving: LocalizedText;
    /** {freeze} بيتبدل بمدة التجميد */
    freezeTitle: LocalizedText;
    freezeText: LocalizedText;
    cta: LocalizedText;
  };
  plans?: ProgramPlan[];
  scheduleCta?: LocalizedText;
  /** للبرامج من غير أسعار ثابتة (البرايفت): "اسأل على السعر" */
  ask?: { eyebrow: LocalizedText; title: LocalizedText; cta: LocalizedText };
  /** رسايل الواتساب. {sport} = الرياضة المختارة، {branch} = الفرع (لو موجودة الرسالة بتتبعت زي ما هي) */
  whatsapp: { book: LocalizedText; schedule: LocalizedText; general: LocalizedText };
  seo: { title: LocalizedText; description: LocalizedText };
}
