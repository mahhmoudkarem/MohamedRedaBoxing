import type { LocalizedText } from '../services/LanguageService/language-service';

export interface Branch {
  id: string;
  name: LocalizedText;
  area: LocalizedText;
  address: LocalizedText;
  /** أرقام الفرع (أول رقم هو الأساسي) */
  phones: string[];
  /** الرقم اللي بتروح عليه رسالة واتساب */
  whatsapp: string;
  /** لينك Google Maps للفرع (اختياري) */
  mapsUrl: string;
}
