import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  Injectable,
  PLATFORM_ID,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs';
import { SITE_CONFIG } from '../../config/site-config';
import { BRANCHES } from '../../data/academy.data';
import { toInternational } from '../../utils/format';

export type Lang = 'en' | 'ar';

export interface LocalizedText {
  en: string;
  ar: string;
}

/** بيانات الـ SEO اللي بتتحط على الراوت: data: { seo: { title, description } } */
export interface RouteSeo {
  title: LocalizedText;
  description: LocalizedText;
  /** صورة المشاركة (مسار نسبي من public). الافتراضي og-image.jpg */
  image?: string;
  /** صفحات زي 404 مش عايزين جوجل يفهرسها */
  noindex?: boolean;
  /** مسار الـ breadcrumb للـ Structured Data (من غير الرئيسية) */
  breadcrumb?: { name: LocalizedText; path: string }[];
  /** Structured Data إضافية للصفحة (زي FAQPage) */
  jsonLd?: (lang: Lang) => object;
}

/** صورة المشاركة (واتساب/تليجرام/فيسبوك): اللوجو */
const OG_IMAGE = '/images/og-image.jpg';

const STORAGE_KEY = 'mrba-lang';

export const DEFAULT_SEO: RouteSeo = {
  title: {
    en: 'Mohamed Reda Boxing Academy | Building Champions Since 2004',
    ar: 'أكاديمية محمد رضا للملاكمة | نصنع الأبطال منذ 2004',
  },
  description: {
    en: 'Boxing academy founded in 2004 by Olympic silver medalist Dr. Mohamed Reda Ali: 9 branches across Cairo, 100+ coaches, 100,000+ trainees and 500+ championship medals.',
    ar: 'أكاديمية الملاكمة اللي أسسها البطل الأولمبي الدكتور محمد رضا علي سنة 2004: 9 فروع، أكثر من 100 مدرب، أكثر من 100 ألف متدرب و500+ ميدالية.',
  },
};

/**
 * مصدر واحد للغة في كل الموقع.
 * أي كومبوننت يقرأ `lang.isArabic()` وهيتحدث تلقائيًا لما أيقونة اللغة في الناف بار تتضغط.
 * الاتجاه (rtl/ltr) واللغة على <html> والعنوان والوصف بيتحدثوا هنا بدون reload.
 */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);

  /** الإنجليزي هو الافتراضي، وزرار اللغة في الشريط العلوي بيحوّل للعربي */
  private readonly _lang = signal<Lang>('en');

  readonly lang = this._lang.asReadonly();
  readonly isArabic = computed(() => this._lang() === 'ar');
  readonly dir = computed(() => (this._lang() === 'ar' ? 'rtl' : 'ltr'));

  /** صفحات ديناميكية (تفاصيل منتج) بتحط عنوان/وصف خاص بيها هنا */
  private readonly override = signal<RouteSeo | null>(null);

  private readonly routeState = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      startWith(null),
      map(() => ({
        seo: this.readSeo(this.router.routerState.snapshot.root),
        url: this.router.url,
      })),
    ),
    { initialValue: { seo: DEFAULT_SEO, url: '/' } },
  );

  constructor() {
    effect(() => {
      const lang = this._lang();
      const { seo: routeSeo, url } = this.routeState();
      const seo = this.override() ?? routeSeo;
      const root = this.document.documentElement;
      root.lang = lang;
      root.dir = lang === 'ar' ? 'rtl' : 'ltr';
      this.applySeo(seo, lang, url);
    });

    // استرجاع اللغة المحفوظة بعد الـ hydration عشان ما يحصلش mismatch مع السيرفر
    afterNextRender(() => {
      try {
        // ?lang=ar في لينك الـ QR بيفتح العربي مباشرة
        const fromUrl = new URLSearchParams(window.location.search).get('lang');
        const saved = fromUrl ?? localStorage.getItem(STORAGE_KEY);
        if (saved === 'ar' || saved === 'en') this._lang.set(saved);
      } catch {
        /* التخزين غير متاح - مش مشكلة */
      }
    });
  }

  /** بيحدد SEO لصفحة ديناميكية. مرّر null لما تقفل الصفحة. */
  setPageSeo(seo: RouteSeo | null): void {
    this.override.set(seo ? { ...DEFAULT_SEO, ...seo } : null);
  }

  /** عنوان + وصف + canonical + Open Graph + Twitter + JSON-LD */
  private applySeo(seo: RouteSeo, lang: Lang, url: string): void {
    const path = (url.split(/[?#]/)[0] || '/').replace(/\/+$/, '') || '/';
    const canonical = SITE_CONFIG.siteUrl + (path === '/' ? '/' : path);
    const image = SITE_CONFIG.siteUrl + (seo.image ?? OG_IMAGE);
    const title = seo.title[lang];
    const description = seo.description[lang];

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({
      name: 'robots',
      content: seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large',
    });

    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:url', content: canonical });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ property: 'og:locale', content: lang === 'ar' ? 'ar_EG' : 'en_US' });
    this.meta.updateTag({
      property: 'og:locale:alternate',
      content: lang === 'ar' ? 'en_US' : 'ar_EG',
    });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({ name: 'twitter:image', content: image });

    this.setLink('canonical', canonical);
    this.setJsonLd('ld-org', this.organizationLd());
    this.setJsonLd('ld-page', this.breadcrumbLd(seo, lang, canonical));
    this.setJsonLd('ld-extra', seo.jsonLd?.(lang) ?? null);
  }

  private setLink(rel: string, href: string): void {
    const head = this.document.head;
    let link = head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', rel);
      head.appendChild(link);
    }
    link.setAttribute('href', href);
  }

  private setJsonLd(id: string, data: object | null): void {
    const head = this.document.head;
    let script = head.querySelector<HTMLScriptElement>(`script#${id}`);
    if (!data) {
      script?.remove();
      return;
    }
    if (!script) {
      script = this.document.createElement('script');
      script.id = id;
      script.type = 'application/ld+json';
      head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }

  /** الأكاديمية + الفروع لجوجل */
  private organizationLd(): object {
    const site = SITE_CONFIG.siteUrl;
    return {
      '@context': 'https://schema.org',
      '@type': 'SportsOrganization',
      '@id': `${site}/#academy`,
      name: SITE_CONFIG.name,
      alternateName: ['The Boxing Academy', 'Boxing Academy Egypt', SITE_CONFIG.nameAr],
      slogan: SITE_CONFIG.tagline,
      foundingDate: String(SITE_CONFIG.foundedYear),
      founder: { '@type': 'Person', name: 'Mohamed Aly Reda', alternateName: 'محمد رضا علي' },
      sport: 'Boxing',
      description: DEFAULT_SEO.description.en,
      url: `${site}/`,
      logo: `${site}/images/logo/logo.png`,
      image: `${site}${OG_IMAGE}`,
      sameAs: SITE_CONFIG.social.filter((s) => s.id !== 'youtube').map((s) => s.url),
      subOrganization: BRANCHES.map((b) => ({
        '@type': 'SportsActivityLocation',
        name: `${SITE_CONFIG.name} – ${b.name.en}`,
        telephone: '+' + toInternational(b.phones[0]),
        address: {
          '@type': 'PostalAddress',
          streetAddress: b.address.en,
          addressLocality: b.area.en,
          addressRegion: 'Cairo',
          addressCountry: 'EG',
        },
      })),
    };
  }

  private breadcrumbLd(seo: RouteSeo, lang: Lang, canonical: string): object | null {
    if (!seo.breadcrumb?.length) return null;
    const home = { name: lang === 'ar' ? 'الرئيسية' : 'Home', path: '/' };
    const items = [home, ...seo.breadcrumb.map((b) => ({ name: b.name[lang], path: b.path }))];
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        item: i === items.length - 1 ? canonical : SITE_CONFIG.siteUrl + item.path,
      })),
    };
  }

  private readSeo(snapshot: ActivatedRouteSnapshot): RouteSeo {
    let node: ActivatedRouteSnapshot | null = snapshot;
    let found: Partial<RouteSeo> | undefined;
    while (node) {
      if (node.data?.['seo']) found = node.data['seo'];
      node = node.firstChild;
    }
    return { ...DEFAULT_SEO, ...found };
  }

  /** اختصار للترجمة داخل التمبلت: lang.t('Hello', 'مرحبا') */
  t(en: string, ar: string): string {
    return this._lang() === 'ar' ? ar : en;
  }

  /** نفس الفكرة لكائن {en, ar} (الأساسي في الموقع) */
  l(text: LocalizedText): string {
    return text[this._lang()];
  }

  set(lang: Lang): void {
    this._lang.set(lang);
    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        /* ignore */
      }
    }
  }

  toggle(): void {
    this.set(this._lang() === 'ar' ? 'en' : 'ar');
  }
}
