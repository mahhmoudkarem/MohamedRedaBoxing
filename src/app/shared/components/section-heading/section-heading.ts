import { Component, input } from '@angular/core';

/**
 * عنوان سكشن: Eyebrow إنجليزي (زي هوية الأكاديمية) + عنوان عربي.
 * <app-section-heading eyebrow="Our Vision" title="رؤيتنا" />
 */
@Component({
  selector: 'app-section-heading',
  template: `
    <p class="eyebrow">{{ eyebrow() }}</p>
    <h2 class="section-title">{{ title() }}</h2>
  `,
  styles: `
    :host {
      display: block;
      margin-bottom: 22px;
    }
    :host(.center) {
      text-align: center;
    }
  `,
})
export class SectionHeading {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
}
