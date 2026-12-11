import { Component, inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  IconDefinition,
  faShieldHalved,
  faClock,
  faHandshake,
  faBrain,
  faMountain,
  faHeartPulse,
  faHandFist,
  faCheck,
} from '@fortawesome/free-solid-svg-icons';
import { ABOUT } from '../../../../core/data/academy.data';
import { LanguageService } from '../../../../core/services/LanguageService/language-service';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';
import { Reveal } from '../../../../shared/directives/reveal';

const ICONS: Record<string, IconDefinition> = {
  shield: faShieldHalved,
  clock: faClock,
  handshake: faHandshake,
  brain: faBrain,
  mountain: faMountain,
  heart: faHeartPulse,
  hand: faHandFist,
};

/** وعدنا لأولياء الأمور: المقدمة + 7 قيم + الجملة الختامية */
@Component({
  selector: 'app-parents-promise',
  imports: [FontAwesomeModule, SectionHeading, Reveal],
  styleUrl: './parents-promise.css',
  templateUrl: './parents-promise.html',
})
export class ParentsPromise {
  protected readonly lang = inject(LanguageService);
  protected readonly promise = ABOUT.promise;
  protected readonly items = ABOUT.promise.items.map((i) => ({
    ...i,
    iconDef: ICONS[i.icon] ?? faCheck,
  }));
}
