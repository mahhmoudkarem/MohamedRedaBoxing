export interface Branch {
  id: string;
  name: string;
  area: string;
  address: string;
  /** رقم محلي زي 01034461877 (بيستخدم للاتصال والواتساب) */
  phone: string;
  /** لينك Google Maps للفرع (اختياري) */
  mapsUrl: string;
}
