import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPhone, faGlobe, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { SITE_CONFIG } from '../../../../core/config/site-config';
import { BRANCHES } from '../../../../core/data/academy.data';
import { JoinService } from '../../../../core/services/JoinService/join-service';
import { WhatsappService } from '../../../../core/services/WhatsappService/whatsapp-service';
import { formatPhone } from '../../../../core/utils/format';
import { PageHero } from '../../../../shared/components/page-hero/page-hero';
import { SocialLinks } from '../../../../shared/components/social-links/social-links';

@Component({
  selector: 'app-contact',
  imports: [RouterLink, FontAwesomeModule, PageHero, SocialLinks],
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {
  protected readonly join = inject(JoinService);
  private readonly whatsapp = inject(WhatsappService);

  protected readonly site = SITE_CONFIG;
  protected readonly siteHost = new URL(SITE_CONFIG.siteUrl).hostname;
  protected readonly branches = BRANCHES.map((b) => ({
    ...b,
    phoneText: formatPhone(b.phone),
    wa: this.whatsapp.link(b, null),
  }));

  protected readonly faPhone = faPhone;
  protected readonly faGlobe = faGlobe;
  protected readonly faEnvelope = faEnvelope;
  protected readonly faWhatsapp = faWhatsapp;
}
