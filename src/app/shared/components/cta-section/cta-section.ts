import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { JoinService } from '../../../core/services/JoinService/join-service';

/** بلوك "ابدأ دلوقتي" في آخر الصفحات */
@Component({
  selector: 'app-cta-section',
  imports: [RouterLink, FontAwesomeModule],
  styleUrl: './cta-section.css',
  templateUrl: './cta-section.html',
})
export class CtaSection {
  protected readonly join = inject(JoinService);
  protected readonly faWhatsapp = faWhatsapp;

  readonly title = input('Your first round starts today');
  readonly lead = input(
    'Message your nearest branch on WhatsApp. The team will confirm your class time and help you pick the right plan.',
  );
}
