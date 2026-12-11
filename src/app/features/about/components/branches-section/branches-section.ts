import { Component, inject } from '@angular/core';
import { ABOUT, BRANCHES } from '../../../../core/data/academy.data';
import { LanguageService } from '../../../../core/services/LanguageService/language-service';
import { BranchCard } from '../../../../shared/components/branch-card/branch-card';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';

/** الفروع والعناوين (اللوكيشن + واتساب لكل فرع) */
@Component({
  selector: 'app-branches-section',
  imports: [BranchCard, SectionHeading],
  styleUrl: './branches-section.css',
  templateUrl: './branches-section.html',
})
export class BranchesSection {
  protected readonly lang = inject(LanguageService);
  protected readonly content = ABOUT.branches;
  protected readonly branches = BRANCHES;
}
