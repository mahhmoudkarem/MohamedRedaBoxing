import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faTags, faUser, faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { JoinService } from '../../../core/services/JoinService/join-service';

/** شريط الاختصارات تحت على الموبايل (أهم 4 حاجات بعد سكان الـ QR) */
@Component({
  selector: 'app-quick-bar',
  imports: [RouterLink, RouterLinkActive, FontAwesomeModule],
  styleUrl: './quick-bar.css',
  templateUrl: './quick-bar.html',
})
export class QuickBar {
  protected readonly join = inject(JoinService);
  protected readonly faTags = faTags;
  protected readonly faUser = faUser;
  protected readonly faLocationDot = faLocationDot;
  protected readonly faWhatsapp = faWhatsapp;
}
