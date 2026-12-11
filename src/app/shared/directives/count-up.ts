import { Directive, ElementRef, PLATFORM_ID, afterNextRender, inject, input } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { formatNumber } from '../../core/utils/format';

/**
 * عداد متحرك: الرقم بيعدّ من الصفر لما العنصر يظهر على الشاشة.
 * في الـ SSR / Prerender بيترندر الرقم النهائي (SEO + من غير JS).
 * <span [appCountUp]="100000" suffix="+"></span>
 */
@Directive({ selector: '[appCountUp]' })
export class CountUp {
  readonly appCountUp = input.required<number>();
  readonly suffix = input('');
  /** من غير فاصلة آلاف (زي 2004) */
  readonly plain = input(false);
  /** يبدأ العد من رقم معين (زي 1990 للسنة) */
  readonly from = input(0);
  readonly duration = input(1600);

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);

  constructor() {
    afterNextRender(() => this.setup());
  }

  private render(value: number): void {
    this.el.nativeElement.textContent = formatNumber(value, this.plain()) + this.suffix();
  }

  private setup(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const target = this.appCountUp();
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      this.render(target);
      return;
    }
    const start = this.from();
    this.render(start);
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / this.duration());
          const eased = 1 - Math.pow(1 - p, 3);
          this.render(Math.round(start + (target - start) * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(this.el.nativeElement);
  }
}
