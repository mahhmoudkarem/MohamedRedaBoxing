import { Component, computed, inject, input } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faLocationDot, faPhone, faDiamondTurnRight } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { Branch } from '../../../core/models/Branch';
import { WhatsappService } from '../../../core/services/WhatsappService/whatsapp-service';
import { formatPhone } from '../../../core/utils/format';
import { LanguageService } from '../../../core/services/LanguageService/language-service';
import { UI } from '../../../core/data/ui.data';


/** كارت فرع: الاسم، العنوان، الأرقام + اللوكيشن / واتساب */
@Component({
  selector: 'app-branch-card',
  imports: [FontAwesomeModule],
  styleUrl: './branch-card.css',
  templateUrl: './branch-card.html',
})
export class BranchCard {
  private readonly whatsapp = inject(WhatsappService);
  protected readonly lang = inject(LanguageService);
  protected readonly ui = UI;

  readonly branch = input.required<Branch>();
  readonly index = input(0);

  protected readonly faLocationDot = faLocationDot;
  protected readonly faPhone = faPhone;
  protected readonly faDirections = faDiamondTurnRight;
  protected readonly faWhatsapp = faWhatsapp;

  protected readonly number = computed(() => String(this.index() + 1).padStart(2, '0'));
  protected readonly phones = computed(() =>
    this.branch().phones.map((p) => ({ raw: p, text: formatPhone(p) })),
  );

  /** لينك الفرع على Google Maps، أو بحث بالعنوان لو اللينك لسه مش موجود */
  protected readonly mapsUrl = computed(() => {
    const b = this.branch();
    if (b.mapsUrl) return b.mapsUrl;
    const q = encodeURIComponent(`${b.address.en}, ${b.area.en}, Cairo, Egypt`);
    return `https://www.google.com/maps/search/?api=1&query=${q}`;
  });

  protected readonly waUrl = computed(() => this.whatsapp.link(this.branch()));
}
