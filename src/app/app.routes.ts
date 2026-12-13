import { Routes } from '@angular/router';
import { RouteSeo } from './core/services/LanguageService/language-service';
import { QR_PROGRAMS } from './core/data/programs.data';

/**
 * كل QR كود = Route منفصل.
 * دلوقتي: /about (About the Academy).
 * البرامج الجاية (Little Champs, Boxing Cubs, Junior, Teen, Adult, Masters,
 * Junior Girls, Teen Girls, Women's, Private) هتتضاف هنا كل واحدة براوت لوحدها
 * + في app.routes.server.ts + في scripts/generate-seo.mjs.
 */
export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layouts/main-layout/main-layout').then((m) => m.MainLayout),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'about' },
      {
        path: 'about',
        data: {
          seo: {
            title: {
              en: 'About the Academy | Mohamed Reda Boxing Academy – Building Champions Since 2004',
              ar: 'عن الأكاديمية | أكاديمية محمد رضا للملاكمة – نصنع الأبطال منذ 2004',
            },
            description: {
              en: 'Founded in 2004 by Olympic silver medalist Captain Mohamed Reda Ali (Athens 2004): 9 branches across Cairo, 100+ coaches, 100,000+ trainees and 500+ championship medals.',
              ar: 'أكاديمية الملاكمة اللي أسسها البطل الأولمبي كابتن محمد رضا علي (فضية أثينا 2004): 9 فروع، أكثر من 100 مدرب، أكثر من 100 ألف متدرب و500+ ميدالية.',
            },
          } satisfies RouteSeo,
        },
        loadComponent: () => import('./features/about/pages/about/about').then((m) => m.About),
      },
      // صفحات البرامج (من core/data/programs.json)
      ...QR_PROGRAMS.map((p) => ({
        path: p.path,
        data: { programPath: p.path, seo: { title: p.seo.title, description: p.seo.description } satisfies RouteSeo },
        loadComponent: () => import('./features/programs/pages/program/program').then((m) => m.Program),
      })),
      // أي لينك تاني (زي اللينكات القديمة) => About
      { path: '**', redirectTo: 'about' },
    ],
  },
];
