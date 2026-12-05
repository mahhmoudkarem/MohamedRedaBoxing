/**
 * بيانات الأكاديمية والتواصل في مكان واحد.
 * غيّر أي لينك أو رقم هنا وهيتحدث في كل الموقع
 * (النافبار، الفوتر، صفحة التواصل، زر واتساب، الـ Structured Data، الـ sitemap).
 *
 * الأسعار والخطط:  src/app/core/data/plans.json
 * الفروع:          src/app/core/data/branches.json
 */
export const SITE_CONFIG = {
  /**
   * ⚠️ الدومين النهائي للموقع (بدون / في الآخر).
   * مستخدم في: canonical, og:url, og:image, sitemap.xml, robots.txt, JSON-LD, allowedHosts.
   * لو هترفع على لينك Vercel الأول سيبه زي ما هو، ولما الدومين يتربط اعمل npm run build تاني.
   */
  siteUrl: 'https://boxingegypt.com',

  name: 'Mohamed Reda Boxing Academy',
  shortName: 'MR Boxing Academy',
  tagline: 'Building Champions Since 2004',
  motto: 'Teaching discipline before power',
  foundedYear: 2004,

  /**
   * رقم واتساب عام (اختياري) بالصيغة الدولية بدون + أو مسافات، مثال: '201000000000'.
   * لو فاضي: زر واتساب بيخلّي الزائر يختار الفرع ويبعت لرقم الفرع نفسه (من branches.json).
   */
  whatsappNumber: '' as string,

  /** إيميل التواصل (اختياري) — سيبه فاضي لو مفيش */
  email: '' as string,

  /** Google Analytics 4 ID (اختياري) زي 'G-XXXXXXX'. Vercel Analytics شغال تلقائي. */
  analytics: { gaId: '' as string },

  /**
   * حسابات السوشيال ميديا (الفوتر، صفحة التواصل، المنيو، sameAs للـ SEO).
   * TikTok: ضيف عنصر { id: 'tiktok', label: 'TikTok', handle: '@...', url: 'https://www.tiktok.com/@...' }
   */
  social: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@boxingacademy.eg',
      url: 'https://www.instagram.com/boxingacademy.eg',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'The Boxing Academy',
      url: 'https://www.facebook.com/share/1AUHK5gDRC/',
    },
  ] as SocialLink[],
};

export type SocialId = 'instagram' | 'facebook' | 'tiktok' | 'youtube';

export interface SocialLink {
  id: SocialId;
  label: string;
  handle?: string;
  url: string;
}
