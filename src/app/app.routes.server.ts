import { RenderMode, ServerRoute } from '@angular/ssr';
import { QR_PROGRAMS } from './core/data/programs.data';

/**
 * كل صفحة QR بتتعمل Prerender وقت الـ build (HTML جاهز = أسرع فتح بعد السكان + SEO).
 * لما تضيف راوت برنامج جديد ضيفه هنا بنفس الشكل.
 */
export const serverRoutes: ServerRoute[] = [
  { path: 'about', renderMode: RenderMode.Prerender },
  ...QR_PROGRAMS.map((p) => ({ path: p.path, renderMode: RenderMode.Prerender as const })),
  { path: '**', renderMode: RenderMode.Server },
];
