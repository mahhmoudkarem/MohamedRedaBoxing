/**
 * بيانات الأكاديمية والتواصل في مكان واحد.
 * غيّر أي لينك أو رقم هنا وهيتحدث في كل الصفحات.
 *
 * محتوى صفحة About:  src/app/core/data/about.json
 * الفروع:            src/app/core/data/branches.json
 */
export const SITE_CONFIG = {
  /**
   * الدومين الحالي للموقع (بدون / في الآخر).
   * مستخدم في: canonical, og:url, og:image, sitemap.xml, robots.txt, JSON-LD.
   * لما الدومين النهائي يتربط غيّره هنا واعمل Redeploy.
   */
  siteUrl: 'https://mr-boxing-academy.vercel.app',

  name: 'Mohamed Reda Boxing Academy',
  nameAr: 'أكاديمية محمد رضا للملاكمة',
  tagline: 'Building Champions Since 2004',
  taglineAr: 'نصنع الأبطال منذ عام 2004',
  foundedYear: 2004,

  /**
   * رقم واتساب عام (اختياري) بالصيغة الدولية بدون + زي '201000000000'.
   * لو فاضي: الزائر بيختار الفرع والرسالة بتروح لواتساب الفرع (من branches.json).
   */
  whatsappNumber: '' as string,

  /** Google Analytics 4 ID (اختياري) زي 'G-XXXXXXX'. Vercel Analytics شغال تلقائي. */
  analytics: { gaId: '' as string },

  /** فيديو الأكاديمية على يوتيوب (الـ ID بس) */
  youtubeVideoId: '5GPefmy5ofE',

  /** حسابات السوشيال ميديا */
  social: [
    {
      id: 'instagram',
      label: 'Instagram',
      labelAr: 'إنستجرام',
      handle: '@boxingacademy.eg',
      url: 'https://www.instagram.com/boxingacademy.eg',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      labelAr: 'فيسبوك',
      handle: 'The Boxing Academy',
      url: 'https://www.facebook.com/share/1AUHK5gDRC/',
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      labelAr: 'تيك توك',
      handle: '@boxingacademyegypt',
      url: 'https://www.tiktok.com/@boxingacademyegypt',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      labelAr: 'يوتيوب',
      handle: 'Watch our video',
      url: 'https://youtu.be/5GPefmy5ofE',
    },
  ] as SocialLink[],

  /** توقيع المطوّر في الفوتر */
  credit: {
    name: 'Mahmoud Karem',
    agency: 'Fekra Digital Agency',
    url: 'https://fekradigitalagency.vercel.app',
  },
};

export type SocialId = 'instagram' | 'facebook' | 'tiktok' | 'youtube';

export interface SocialLink {
  id: SocialId;
  label: string;
  labelAr: string;
  handle?: string;
  url: string;
}
