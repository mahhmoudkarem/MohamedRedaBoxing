import { Component, input } from '@angular/core';

/**
 * هيدر الصفحات الداخلية (غامق + صورة اختيارية على اليمين).
 * <app-page-hero eyebrow="Branches" title="9 Branches" lead="..." image="/images/..."> extra </app-page-hero>
 */
@Component({
  selector: 'app-page-hero',
  styleUrl: './page-hero.css',
  templateUrl: './page-hero.html',
})
export class PageHero {
  readonly eyebrow = input('');
  readonly title = input.required<string>();
  readonly lead = input('');
  readonly image = input('');
  /** وضع الصورة داخل الإطار (object-position) */
  readonly imagePosition = input('center top');
}
