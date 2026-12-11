import { Component, inject } from '@angular/core';
import { ABOUT } from '../../../../core/data/academy.data';
import { LanguageService } from '../../../../core/services/LanguageService/language-service';
import { SocialLinks } from '../../../../shared/components/social-links/social-links';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';

/** صفحات السوشيال ميديا (كروت بالاسم والحساب) */
@Component({
  selector: 'app-social-section',
  imports: [SocialLinks, SectionHeading],
  template: `
    <section class="section dark">
      <div class="container-x">
        <app-section-heading [eyebrow]="content.eyebrow" [title]="lang.l(content.title)" class="center" />
        <app-social-links tone="light" [labels]="true" />
      </div>
    </section>
  `,
})
export class SocialSection {
  protected readonly lang = inject(LanguageService);
  protected readonly content = ABOUT.social;
}
