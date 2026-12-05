import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs';
import { SITE_CONFIG } from '../../config/site-config';
import { BRANCHES } from '../../data/academy.data';
import { toInternational } from '../../utils/format';

/** بيانات الـ SEO اللي بتتحط على الراوت: data: { seo: { title, description } } */
export interface RouteSeo {
  title: string;
  description: string;
  /** صورة المشاركة (مسار من public). الافتراضي og-image.jpg */
  image?: string;
  /** صفحات زي 404 مش عايزين جوجل يفهرسها */
  noindex?: boolean;
  /** مسار الـ breadcrumb للـ Structured Data (من غير الرئيسية) */
  breadcrumb?: { name: string; path: string }[];
}

const OG_IMAGE = '/images/og-image.jpg';

export const DEFAULT_SEO: RouteSeo = {
  title: 'Mohamed Reda Boxing Academy | Boxing Classes in Cairo – 9 Branches',
  description:
    'Boxing academy building champions since 2004. Memberships for adults, women and kids (6–14), private 1-on-1 training and 9 branches in Madinaty, Rehab, Shorouk, Mokattam, Sheraton and Nasr City.',
};

/**
 * عنوان + وصف + canonical + Open Graph + JSON-LD لكل صفحة.
 * بيقرا data.seo من الراوت تلقائيًا (بيشتغل في الـ prerender كمان).
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);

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

  /** صفحات ديناميكية (زي أنواع الاشتراكات) بتحط عنوان/وصف خاص بيها هنا */
  private readonly override = signal<RouteSeo | null>(null);

  constructor() {
    effect(() => {
      const { seo, url } = this.routeState();
      this.apply(this.override() ?? seo, url);
    });
  }

  /** SEO لصفحة ديناميكية. مرّر null لما الصفحة تتقفل. */
  setPageSeo(seo: RouteSeo | null): void {
    this.override.set(seo ? { ...DEFAULT_SEO, ...seo } : null);
  }

  private apply(seo: RouteSeo, url: string): void {
    const path = (url.split(/[?#]/)[0] || '/').replace(/\/+$/, '') || '/';
    const canonical = SITE_CONFIG.siteUrl + (path === '/' ? '/' : path);
    const image = SITE_CONFIG.siteUrl + (seo.image ?? OG_IMAGE);

    this.title.setTitle(seo.title);
    this.meta.updateTag({ name: 'description', content: seo.description });
    this.meta.updateTag({
      name: 'robots',
      content: seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large',
    });
    this.meta.updateTag({ property: 'og:url', content: canonical });
    this.meta.updateTag({ property: 'og:title', content: seo.title });
    this.meta.updateTag({ property: 'og:description', content: seo.description });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ name: 'twitter:title', content: seo.title });
    this.meta.updateTag({ name: 'twitter:description', content: seo.description });
    this.meta.updateTag({ name: 'twitter:image', content: image });

    this.setCanonical(canonical);
    this.setJsonLd('ld-org', this.organizationLd());
    this.setJsonLd('ld-page', this.breadcrumbLd(seo, canonical));
  }

  private setCanonical(href: string): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }

  private setJsonLd(id: string, data: object | null): void {
    let script = this.document.head.querySelector<HTMLScriptElement>(`script#${id}`);
    if (!data) {
      script?.remove();
      return;
    }
    if (!script) {
      script = this.document.createElement('script');
      script.id = id;
      script.type = 'application/ld+json';
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }

  /** الأكاديمية + الفروع لجوجل (SportsActivityLocation لكل فرع) */
  private organizationLd(): object {
    const site = SITE_CONFIG.siteUrl;
    return {
      '@context': 'https://schema.org',
      '@type': 'SportsOrganization',
      '@id': `${site}/#academy`,
      name: SITE_CONFIG.name,
      alternateName: ['The Boxing Academy', 'Boxing Academy Egypt', 'أكاديمية محمد رضا للملاكمة'],
      slogan: SITE_CONFIG.tagline,
      foundingDate: String(SITE_CONFIG.foundedYear),
      sport: 'Boxing',
      url: `${site}/`,
      logo: `${site}/images/logo/logo.png`,
      image: `${site}${OG_IMAGE}`,
      sameAs: SITE_CONFIG.social.map((s) => s.url),
      subOrganization: BRANCHES.map((b) => ({
        '@type': 'SportsActivityLocation',
        name: `${SITE_CONFIG.name} – ${b.name}`,
        telephone: '+' + toInternational(b.phone),
        address: {
          '@type': 'PostalAddress',
          streetAddress: b.address,
          addressLocality: b.area,
          addressRegion: 'Cairo',
          addressCountry: 'EG',
        },
      })),
    };
  }

  private breadcrumbLd(seo: RouteSeo, canonical: string): object | null {
    if (!seo.breadcrumb?.length) return null;
    const items = [{ name: 'Home', path: '/' }, ...seo.breadcrumb];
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
}
