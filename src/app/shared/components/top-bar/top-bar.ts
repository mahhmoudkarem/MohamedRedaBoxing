import { Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { SITE_CONFIG } from '../../../core/config/site-config';
import { JoinService } from '../../../core/services/JoinService/join-service';
import { LanguageService } from '../../../core/services/LanguageService/language-service';
import { UI } from '../../../core/data/ui.data';


/** شريط علوي بسيط: شفاف فوق الصورة وبيبقى أسود مع السكرول */
@Component({
  selector: 'app-top-bar',
  imports: [RouterLink, FontAwesomeModule],
  styleUrl: './top-bar.css',
  templateUrl: './top-bar.html',
})
export class TopBar {
  protected readonly join = inject(JoinService);
  protected readonly lang = inject(LanguageService);
  protected readonly ui = UI;
  protected readonly site = SITE_CONFIG;
  protected readonly faWhatsapp = faWhatsapp;
  protected readonly scrolled = signal(false);

  @HostListener('window:scroll')
  protected onScroll(): void {
    this.scrolled.set(window.scrollY > 40);
  }
}
