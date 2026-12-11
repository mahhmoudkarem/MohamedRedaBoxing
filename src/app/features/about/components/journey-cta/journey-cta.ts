import { Component, inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { ABOUT } from '../../../../core/data/academy.data';
import { UI } from '../../../../core/data/ui.data';
import { JoinService } from '../../../../core/services/JoinService/join-service';
import { LanguageService } from '../../../../core/services/LanguageService/language-service';

/** "رحلتك تبدأ من هنا" + زرار واتساب وزرار الفروع */
@Component({
  selector: 'app-journey-cta',
  imports: [FontAwesomeModule],
  styleUrl: './journey-cta.css',
  templateUrl: './journey-cta.html',
})
export class JourneyCta {
  protected readonly join = inject(JoinService);
  protected readonly lang = inject(LanguageService);
  protected readonly journey = ABOUT.journey;
  protected readonly ui = UI;
  protected readonly faWhatsapp = faWhatsapp;
  protected readonly faLocationDot = faLocationDot;

  toBranches(): void {
    document.getElementById('branches')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
