import { Component, inject } from '@angular/core';
import { ABOUT } from '../../../../core/data/academy.data';
import { LanguageService } from '../../../../core/services/LanguageService/language-service';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';
import { PhotoGallery } from '../../../../shared/components/photo-gallery/photo-gallery';
import { Reveal } from '../../../../shared/directives/reveal';
import { AboutHero } from '../../components/about-hero/about-hero';
import { LegacyStats } from '../../components/legacy-stats/legacy-stats';
import { VideoSection } from '../../components/video-section/video-section';
import { VisionMission } from '../../components/vision-mission/vision-mission';
import { ParentsPromise } from '../../components/parents-promise/parents-promise';
import { JourneyCta } from '../../components/journey-cta/journey-cta';
import { BranchesSection } from '../../components/branches-section/branches-section';
import { SocialSection } from '../../components/social-section/social-section';
import { TrainingSection } from '../../components/training-section/training-section';

/**
 * QR: About the Academy  (/about)
 * الترتيب حسب توجيهات العميل: البطل الأولمبي ← المقدمة ← الأرقام ← الفيديو ← المؤسس
 * ← الرؤية والرسالة ← المدربين ← الإنجازات ← المتدربين ← وعد أولياء الأمور ← التواصل ← الفروع ← السوشيال
 */
@Component({
  selector: 'app-about',
  imports: [
    TrainingSection,
    SectionHeading,
    PhotoGallery,
    Reveal,
    AboutHero,
    LegacyStats,
    VideoSection,
    VisionMission,
    ParentsPromise,
    JourneyCta,
    BranchesSection,
    SocialSection,
  ],
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {
  protected readonly lang = inject(LanguageService);
  protected readonly a = ABOUT;
}
