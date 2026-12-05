import { Component, DestroyRef, computed, effect, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faCheck, faCalendarCheck } from '@fortawesome/free-solid-svg-icons';
import { findCategory } from '../../../../core/data/academy.data';
import { SeoService } from '../../../../core/services/SeoService/seo-service';
import { PageHero } from '../../../../shared/components/page-hero/page-hero';
import { ProgramTabs } from '../../../../shared/components/program-tabs/program-tabs';
import { PlanCard } from '../../../../shared/components/plan-card/plan-card';
import { CtaSection } from '../../../../shared/components/cta-section/cta-section';
import { NotFound } from '../../../not-found/not-found';
import { Reveal } from '../../../../shared/directives/reveal';

/** /memberships/:category  =>  academy | women | kids  (البيانات من plans.json) */
@Component({
  selector: 'app-memberships',
  imports: [
    RouterLink,
    FontAwesomeModule,
    PageHero,
    ProgramTabs,
    PlanCard,
    CtaSection,
    NotFound,
    Reveal,
  ],
  styleUrl: './memberships.css',
  templateUrl: './memberships.html',
})
export class Memberships {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);

  private readonly slug = toSignal(this.route.paramMap.pipe(map((p) => p.get('category'))));
  protected readonly category = computed(() => findCategory(this.slug()));
  protected readonly monthlyPrice = computed(
    () => this.category()?.plans.find((p) => p.months === 1)?.price ?? 0,
  );

  protected readonly faCheck = faCheck;
  protected readonly faCalendarCheck = faCalendarCheck;

  constructor() {
    effect(() => {
      const c = this.category();
      this.seo.setPageSeo(
        c
          ? {
              title: `${c.title} (${c.audience}) – Prices & Plans | Mohamed Reda Boxing Academy`,
              description: `${c.description} 1, 2, 3 and 6-month plans at 9 branches in Cairo.`,
              image: c.image,
              breadcrumb: [{ name: c.title, path: `/memberships/${c.slug}` }],
            }
          : {
              title: 'Page not found | Mohamed Reda Boxing Academy',
              description: 'The page you are looking for does not exist.',
              noindex: true,
            },
      );
    });
    inject(DestroyRef).onDestroy(() => this.seo.setPageSeo(null));
  }
}
