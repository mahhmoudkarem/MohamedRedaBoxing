import { RenderMode, ServerRoute } from '@angular/ssr';
import { CATEGORY_SLUGS } from './core/data/academy.data';

/**
 * كل صفحات الموقع بتتعمل Prerender وقت الـ build (HTML جاهز = أسرع + أفضل SEO).
 * صفحات أنواع الاشتراكات (academy / women / kids) بتتعمل prerender من plans.json.
 * أي لينك غير معروف بيترندر على السيرفر ويرجع 404 حقيقي.
 */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'memberships', renderMode: RenderMode.Server },
  {
    path: 'memberships/:category',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => CATEGORY_SLUGS.map((category) => ({ category })),
  },
  { path: 'private-training', renderMode: RenderMode.Prerender },
  { path: 'branches', renderMode: RenderMode.Prerender },
  { path: 'contact', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Server },
];
