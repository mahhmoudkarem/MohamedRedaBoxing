import { Component, computed, inject, input } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faLocationDot, faPhone, faDiamondTurnRight } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { Branch } from '../../../core/models/Branch';
import { WhatsappService } from '../../../core/services/WhatsappService/whatsapp-service';
import { formatPhone } from '../../../core/utils/format';

/** كارت فرع: الاسم، العنوان، الرقم + Directions / Call / WhatsApp */
@Component({
  selector: 'app-branch-card',
  imports: [FontAwesomeModule],
  styleUrl: './branch-card.css',
  templateUrl: './branch-card.html',
})
export class BranchCard {
  private readonly whatsapp = inject(WhatsappService);

  readonly branch = input.required<Branch>();
  readonly index = input(0);

  protected readonly faLocationDot = faLocationDot;
  protected readonly faPhone = faPhone;
  protected readonly faDirections = faDiamondTurnRight;
  protected readonly faWhatsapp = faWhatsapp;

  protected readonly number = computed(() => String(this.index() + 1).padStart(2, '0'));
  protected readonly phone = computed(() => formatPhone(this.branch().phone));

  /** لينك الفرع على Google Maps، أو بحث بالعنوان لو اللينك لسه مش موجود */
  protected readonly mapsUrl = computed(() => {
    const b = this.branch();
    if (b.mapsUrl) return b.mapsUrl;
    const q = encodeURIComponent(`${b.address}, ${b.area}, Cairo, Egypt`);
    return `https://www.google.com/maps/search/?api=1&query=${q}`;
  });

  protected readonly waUrl = computed(() => this.whatsapp.link(this.branch(), null));
}
