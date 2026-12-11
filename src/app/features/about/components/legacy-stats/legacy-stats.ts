import { Component, inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  IconDefinition,
  faCalendarCheck,
  faHourglassHalf,
  faLocationDot,
  faUserTie,
  faPeopleGroup,
  faMedal,
} from '@fortawesome/free-solid-svg-icons';
import { ABOUT } from '../../../../core/data/academy.data';
import { formatNumber } from '../../../../core/utils/format';
import { CountUp } from '../../../../shared/directives/count-up';
import { Reveal } from '../../../../shared/directives/reveal';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';
import { LanguageService } from '../../../../core/services/LanguageService/language-service';

const ICONS: Record<string, IconDefinition> = {
  calendar: faCalendarCheck,
  hourglass: faHourglassHalf,
  location: faLocationDot,
  coach: faUserTie,
  people: faPeopleGroup,
  medal: faMedal,
};

/** مسيرتنا بالأرقام: 6 كروت بعدادات متحركة */
@Component({
  selector: 'app-legacy-stats',
  imports: [FontAwesomeModule, CountUp, Reveal, SectionHeading],
  styleUrl: './legacy-stats.css',
  templateUrl: './legacy-stats.html',
})
export class LegacyStats {
  protected readonly lang = inject(LanguageService);
  protected readonly title = ABOUT.statsTitle;
  protected readonly stats = ABOUT.stats.map((s) => ({
    ...s,
    iconDef: ICONS[s.icon] ?? faMedal,
    final: formatNumber(s.value, s.plain) + s.suffix,
  }));
}
