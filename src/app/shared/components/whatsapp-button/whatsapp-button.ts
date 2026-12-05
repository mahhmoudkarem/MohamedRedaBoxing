import { Component, inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { JoinService } from '../../../core/services/JoinService/join-service';

/** زر واتساب عائم (ديسكتوب بس — على الموبايل موجود في شريط الاختصارات) */
@Component({
  imports: [FontAwesomeModule],
  selector: 'app-whatsapp-button',
  styleUrl: './whatsapp-button.css',
  templateUrl: './whatsapp-button.html',
})
export class WhatsappButton {
  protected readonly join = inject(JoinService);
  protected readonly faWhatsapp = faWhatsapp;
}
