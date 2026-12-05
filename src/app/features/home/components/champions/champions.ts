import { Component } from '@angular/core';
import { CHAMPIONSHIP_PHOTOS, CHAMPION_STORIES } from '../../../../core/data/academy.data';
import { Reveal } from '../../../../shared/directives/reveal';

/** إنجازات الأكاديمية: صور بطولة الجمهورية + "A Champion's Story" */
@Component({
  selector: 'app-champions',
  imports: [Reveal],
  styleUrl: './champions.css',
  templateUrl: './champions.html',
})
export class Champions {
  protected readonly photos = CHAMPIONSHIP_PHOTOS;
  protected readonly stories = CHAMPION_STORIES;
}
