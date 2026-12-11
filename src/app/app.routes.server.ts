import { RenderMode, ServerRoute } from '@angular/ssr';

/**
 * كل صفحة QR بتتعمل Prerender وقت الـ build (HTML جاهز = أسرع فتح بعد السكان + SEO).
 * لما تضيف راوت برنامج جديد ضيفه هنا بنفس الشكل.
 */
export const serverRoutes: ServerRoute[] = [
  { path: 'about', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Server },
];
