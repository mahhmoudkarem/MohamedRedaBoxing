import { Routes } from '@angular/router';
import { DEFAULT_SEO, RouteSeo } from './core/services/SeoService/seo-service';

const BRAND = 'Mohamed Reda Boxing Academy';

/** بيانات SEO للراوت: crumb = الاسم في الـ breadcrumb، title/description = نتايج جوجل */
const seo = (path: string, crumb: string, title: string, description: string) => ({
  seo: {
    title: `${title} | ${BRAND}`,
    description,
    breadcrumb: [{ name: crumb, path }],
  } satisfies RouteSeo,
});

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layouts/main-layout/main-layout').then((m) => m.MainLayout),
    children: [
      {
        path: '',
        data: { seo: DEFAULT_SEO },
        loadComponent: () => import('./features/home/pages/home/home').then((m) => m.Home),
      },
      // /memberships => أول نوع (Academy)
      { path: 'memberships', redirectTo: 'memberships/academy', pathMatch: 'full' },
      {
        // :category = academy | women | kids (الـ SEO بيتحدد جوه الصفحة حسب النوع)
        path: 'memberships/:category',
        loadComponent: () =>
          import('./features/memberships/pages/memberships/memberships').then(
            (m) => m.Memberships,
          ),
      },
      {
        path: 'private-training',
        data: seo(
          '/private-training',
          'Private Training',
          'Private 1-on-1 Boxing Training Packages',
          'Personal 1-on-1 boxing sessions with an academy coach. Monthly packages by number of sessions, at any of our 9 branches in Cairo.',
        ),
        loadComponent: () =>
          import('./features/private-training/pages/private-training/private-training').then(
            (m) => m.PrivateTrainingPage,
          ),
      },
      {
        path: 'branches',
        data: seo(
          '/branches',
          'Branches',
          '9 Branches in Madinaty, Rehab, Shorouk, Mokattam & More',
          'Find the nearest Mohamed Reda Boxing Academy branch: Madinaty, Al Rehab, El Shorouk, Mokattam, Sheraton and Police Sports Union. Call, WhatsApp or get directions.',
        ),
        loadComponent: () =>
          import('./features/branches/pages/branches/branches').then((m) => m.Branches),
      },
      {
        path: 'contact',
        data: seo(
          '/contact',
          'Contact',
          'Contact Us – WhatsApp, Phone & Social Media',
          'Contact Mohamed Reda Boxing Academy on WhatsApp or by phone, or follow us on Instagram and Facebook.',
        ),
        loadComponent: () =>
          import('./features/contact/pages/contact/contact').then((m) => m.Contact),
      },
      {
        // أي لينك غلط => صفحة 404 حقيقية
        path: '**',
        data: {
          seo: {
            title: `Page not found | ${BRAND}`,
            description: 'The page you are looking for does not exist.',
            noindex: true,
          } satisfies RouteSeo,
        },
        loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
      },
    ],
  },
];
