import { Component, inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEye, faBullseye } from '@fortawesome/free-solid-svg-icons';
import { ABOUT } from '../../../../core/data/academy.data';
import { LanguageService } from '../../../../core/services/LanguageService/language-service';
import { Reveal } from '../../../../shared/directives/reveal';

/** الرؤية والرسالة: كارتين */
@Component({
  selector: 'app-vision-mission',
  imports: [FontAwesomeModule, Reveal],
  styleUrl: './vision-mission.css',
  templateUrl: './vision-mission.html',
})
export class VisionMission {
  protected readonly lang = inject(LanguageService);
  protected readonly cards = [
    { ...ABOUT.vision, icon: faEye },
    { ...ABOUT.mission, icon: faBullseye },
  ];
}
