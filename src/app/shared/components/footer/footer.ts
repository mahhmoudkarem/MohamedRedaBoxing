import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPhone, faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { SITE_CONFIG } from '../../../core/config/site-config';
import { BRANCHES, CATEGORIES } from '../../../core/data/academy.data';
import { formatPhone } from '../../../core/utils/format';
import { SocialLinks } from '../social-links/social-links';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, FontAwesomeModule, SocialLinks],
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly site = SITE_CONFIG;
  protected readonly year = new Date().getFullYear();
  protected readonly branches = BRANCHES;
  protected readonly categories = CATEGORIES;
  protected readonly formatPhone = formatPhone;
  protected readonly faPhone = faPhone;
  protected readonly faLocationDot = faLocationDot;
}
