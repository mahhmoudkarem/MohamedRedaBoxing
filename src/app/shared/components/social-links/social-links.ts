import { Component, inject, input } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  IconDefinition,
  faFacebookF,
  faInstagram,
  faTiktok,
  faYoutube,
} from '@fortawesome/free-brands-svg-icons';
import { SITE_CONFIG, SocialId } from '../../../core/config/site-config';
import { LanguageService } from '../../../core/services/LanguageService/language-service';

const ICONS: Record<SocialId, IconDefinition> = {
  instagram: faInstagram,
  facebook: faFacebookF,
  tiktok: faTiktok,
  youtube: faYoutube,
};

/**
 * أيقونات السوشيال ميديا (من SITE_CONFIG.social).
 * <app-social-links tone="light" />  أيقونات بس على خلفية غامقة
 * <app-social-links tone="light" [labels]="true" />  كروت بالاسم والحساب
 */
@Component({
  selector: 'app-social-links',
  imports: [FontAwesomeModule],
  styleUrl: './social-links.css',
  templateUrl: './social-links.html',
  host: { '[class]': "'tone-' + tone()" },
})
export class SocialLinks {
  protected readonly lang = inject(LanguageService);
  readonly tone = input<'light' | 'dark'>('dark');
  readonly labels = input(false);

  protected readonly items = SITE_CONFIG.social.map((s) => ({ ...s, icon: ICONS[s.id] }));
}
