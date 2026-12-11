import { Component, inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faMedal, faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { ABOUT } from '../../../../core/data/academy.data';
import { JoinService } from '../../../../core/services/JoinService/join-service';
import { LanguageService } from '../../../../core/services/LanguageService/language-service';
import { UI } from '../../../../core/data/ui.data';


/** صورة البطل الأولمبي بالميدالية + العنوان الرئيسي */
@Component({
  selector: 'app-about-hero',
  imports: [FontAwesomeModule],
  styleUrl: './about-hero.css',
  templateUrl: './about-hero.html',
})
export class AboutHero {
  protected readonly join = inject(JoinService);
  protected readonly lang = inject(LanguageService);
  protected readonly ui = UI;
  protected readonly hero = ABOUT.hero;
  protected readonly faMedal = faMedal;
  protected readonly faWhatsapp = faWhatsapp;
  protected readonly faLocationDot = faLocationDot;

  toBranches(): void {
    document.getElementById('branches')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
