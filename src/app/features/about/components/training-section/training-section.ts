import { Component, computed, inject, input } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  IconDefinition,
  faCheck,
  faChild,
  faShieldHalved,
  faBrain,
  faUsers,
  faHandFist,
  faMedal,
  faPersonDress,
  faHeartPulse,
} from '@fortawesome/free-solid-svg-icons';
import { TrainingProgram } from '../../../../core/models/About';
import { LanguageService } from '../../../../core/services/LanguageService/language-service';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';
import { PhotoGallery } from '../../../../shared/components/photo-gallery/photo-gallery';
import { Reveal } from '../../../../shared/directives/reveal';

const ICONS: Record<string, IconDefinition> = {
  child: faChild,
  shield: faShieldHalved,
  brain: faBrain,
  users: faUsers,
  hand: faHandFist,
  medal: faMedal,
  female: faPersonDress,
  heart: faHeartPulse,
};

/**
 * سكشن تدريب (أطفال · ناشئين · بنات): عنوان + كلام + 3 مميزات + صور.
 * <app-training-section [program]="p" tone="dark" />
 */
@Component({
  selector: 'app-training-section',
  imports: [FontAwesomeModule, SectionHeading, PhotoGallery, Reveal],
  styleUrl: './training-section.css',
  templateUrl: './training-section.html',
})
export class TrainingSection {
  protected readonly lang = inject(LanguageService);
  readonly program = input.required<TrainingProgram>();
  /** لون خلفية السكشن */
  readonly tone = input<'light' | 'gray' | 'dark'>('light');

  protected readonly highlights = computed(() =>
    this.program().highlights.map((h) => ({ ...h, iconDef: ICONS[h.icon] ?? faCheck })),
  );
}
