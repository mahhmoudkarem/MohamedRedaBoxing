import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { inject as injectVercelAnalytics } from '@vercel/analytics';
import { SITE_CONFIG } from '../../config/site-config';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * إحصائيات الزوار:
 * 1) Vercel Web Analytics: عدد الزوار + أكتر الصفحات + الدول + الأجهزة (من لوحة Vercel → Analytics).
 *    بيشتغل بس على Vercel وبعد ما تفعّله من الداشبورد (زرار Enable).
 * 2) Google Analytics 4 (اختياري): حط الـ Measurement ID في SITE_CONFIG.analytics.gaId (زي G-XXXXXXX).
 *    كل تنقّل بين الصفحات بيتسجل page_view.
 */
@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  init(): void {
    if (!this.isBrowser) return;
    const host = this.document.location.hostname;
    const isLocal = host === 'localhost' || host === '127.0.0.1';
    if (isLocal) return; // ما نحسبش زياراتك وانت بتطوّر

    // Vercel: بيتتبع تغيير الصفحات لوحده
    if (host.endsWith('vercel.app') || host.endsWith(new URL(SITE_CONFIG.siteUrl).hostname)) {
      injectVercelAnalytics({ mode: 'production' });
    }

    const gaId = SITE_CONFIG.analytics.gaId;
    if (gaId) this.loadGa(gaId);
  }

  private loadGa(id: string): void {
    const s = this.document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    this.document.head.appendChild(s);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    // page_view يدوي عشان الموقع SPA
    window.gtag('config', id, { send_page_view: false });

    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        window.gtag?.('event', 'page_view', {
          page_path: e.urlAfterRedirects,
          page_location: this.document.location.href,
          page_title: this.document.title,
        });
      });
  }
}
