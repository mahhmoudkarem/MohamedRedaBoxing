import { Component, computed, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPlay } from '@fortawesome/free-solid-svg-icons';
import { SITE_CONFIG } from '../../../../core/config/site-config';
import { ABOUT } from '../../../../core/data/academy.data';
import { LanguageService } from '../../../../core/services/LanguageService/language-service';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';

/**
 * فيديو الأكاديمية بشكل الهوية (أسود/أحمر/أبيض) بدل شكل يوتيوب:
 * صورة غلاف من صورنا + زرار تشغيل أحمر.
 * الـ iframe بيتحمّل بس لما الزائر يدوس (الصفحة تفضل خفيفة بعد السكان).
 */
@Component({
  selector: 'app-video-section',
  imports: [FontAwesomeModule, SectionHeading],
  styleUrl: './video-section.css',
  templateUrl: './video-section.html',
})
export class VideoSection {
  private readonly sanitizer = inject(DomSanitizer);
  protected readonly lang = inject(LanguageService);
  protected readonly video = ABOUT.video;
  protected readonly faPlay = faPlay;
  protected readonly playing = signal(false);

  protected readonly src = computed<SafeResourceUrl | null>(() => {
    if (!this.playing()) return null;
    const id = SITE_CONFIG.youtubeVideoId;
    const url = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1&color=white`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  });

  play(): void {
    this.playing.set(true);
  }
}
