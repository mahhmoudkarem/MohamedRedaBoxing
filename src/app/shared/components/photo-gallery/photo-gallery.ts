import { Component, inject, input } from '@angular/core';
import { Photo } from '../../../core/models/About';
import { Reveal } from '../../directives/reveal';
import { LanguageService } from '../../../core/services/LanguageService/language-service';

/**
 * جاليري صور بسيط (2 أعمدة موبايل · 3 ديسكتوب).
 * <app-photo-gallery [photos]="photos" ratio="4/5" />
 */
@Component({
  selector: 'app-photo-gallery',
  imports: [Reveal],
  styleUrl: './photo-gallery.css',
  templateUrl: './photo-gallery.html',
})
export class PhotoGallery {
  protected readonly lang = inject(LanguageService);
  readonly photos = input.required<Photo[]>();
  /** نسبة أبعاد الصور (CSS aspect-ratio) */
  readonly ratio = input('4 / 5');
  /** أول صورة أكبر (بتاخد عمودين) */
  readonly featureFirst = input(false);
  /** عدد الأعمدة في الديسكتوب (الموبايل دايمًا 2) */
  readonly cols = input(3);
}
