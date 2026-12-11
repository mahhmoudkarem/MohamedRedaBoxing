import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPlay } from '@fortawesome/free-solid-svg-icons';
import { ABOUT } from '../../../../core/data/academy.data';
import { LanguageService } from '../../../../core/services/LanguageService/language-service';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';

/**
 * فيديو الأكاديمية (مرفوع على الموقع نفسه في public/videos):
 * غلاف من الفيديو + زرار تشغيل أحمر بشكل الهوية، ومفيش أي حاجة من يوتيوب.
 * preload="none" = الفيديو مش بيتحمّل غير لما الزائر يدوس تشغيل (الصفحة تفضل خفيفة بعد السكان).
 */
@Component({
  selector: 'app-video-section',
  imports: [FontAwesomeModule, SectionHeading],
  styleUrl: './video-section.css',
  templateUrl: './video-section.html',
})
export class VideoSection {
  protected readonly lang = inject(LanguageService);
  protected readonly video = ABOUT.video;
  protected readonly faPlay = faPlay;
  protected readonly started = signal(false);

  private readonly player = viewChild<ElementRef<HTMLVideoElement>>('player');

  play(): void {
    const el = this.player()?.nativeElement;
    if (!el) return;
    this.started.set(true);
    el.controls = true;
    el.play().catch(() => {
      /* المتصفح منع التشغيل التلقائي - الزائر يقدر يدوس play من الكنترولز */
    });
  }
}
