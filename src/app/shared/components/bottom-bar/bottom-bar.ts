import { Component, inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { JoinService } from '../../../core/services/JoinService/join-service';
import { LanguageService } from '../../../core/services/LanguageService/language-service';
import { UI } from '../../../core/data/ui.data';


/** زرارين ثابتين تحت: واتساب + أقرب فرع (أهم حاجتين بعد السكان) */
@Component({
  selector: 'app-bottom-bar',
  imports: [FontAwesomeModule],
  styleUrl: './bottom-bar.css',
  templateUrl: './bottom-bar.html',
})
export class BottomBar {
  protected readonly join = inject(JoinService);
  protected readonly lang = inject(LanguageService);
  protected readonly ui = UI;
  protected readonly faWhatsapp = faWhatsapp;
  protected readonly faLocationDot = faLocationDot;

  /** سكرول لسكشن الفروع (base href بيمنع #branches العادي) */
  toBranches(): void {
    document.getElementById('branches')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
