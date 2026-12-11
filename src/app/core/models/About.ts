import type { LocalizedText } from '../services/LanguageService/language-service';

export interface Photo {
  src: string;
  alt: LocalizedText;
  /** صورة عريضة (بتاخد عرض عمودين في الجاليري) */
  wide?: boolean;
}

export interface Stat {
  value: number;
  suffix: string;
  icon: string;
  label: LocalizedText;
  /** رقم من غير فاصلة آلاف (زي سنة 2004) */
  plain?: boolean;
}

export interface IconItem {
  icon: string;
  text: LocalizedText;
}

/** سكشن تدريب (أطفال · ناشئين · بنات) */
export interface TrainingProgram {
  id: string;
  eyebrow: string;
  title: LocalizedText;
  text: LocalizedText;
  highlights: IconItem[];
  photos: Photo[];
  /** نسبة أبعاد صور الجاليري */
  ratio: string;
  /** عدد الأعمدة في الديسكتوب */
  cols: number;
}
