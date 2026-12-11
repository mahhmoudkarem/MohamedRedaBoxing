import { Component, inject } from '@angular/core';
import { SITE_CONFIG } from '../../../core/config/site-config';
import { SocialLinks } from '../social-links/social-links';
import { LanguageService } from '../../../core/services/LanguageService/language-service';

@Component({
  selector: 'app-site-footer',
  imports: [SocialLinks],
  styleUrl: './site-footer.css',
  templateUrl: './site-footer.html',
})
export class SiteFooter {
  protected readonly lang = inject(LanguageService);
  protected readonly site = SITE_CONFIG;
  protected readonly year = new Date().getFullYear();
}
