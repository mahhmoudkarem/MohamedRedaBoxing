import { Component, computed, signal } from '@angular/core';
import { BRANCHES, BRANCH_AREAS } from '../../../../core/data/academy.data';
import { PageHero } from '../../../../shared/components/page-hero/page-hero';
import { BranchCard } from '../../../../shared/components/branch-card/branch-card';
import { CtaSection } from '../../../../shared/components/cta-section/cta-section';

@Component({
  selector: 'app-branches',
  imports: [PageHero, BranchCard, CtaSection],
  styleUrl: './branches.css',
  templateUrl: './branches.html',
})
export class Branches {
  protected readonly areas = ['All', ...BRANCH_AREAS];
  protected readonly area = signal('All');
  protected readonly total = BRANCHES.length;

  /** الفروع بعد الفلتر (مع الحفاظ على رقم الفرع الأصلي) */
  protected readonly list = computed(() =>
    BRANCHES.map((branch, index) => ({ branch, index })).filter(
      ({ branch }) => this.area() === 'All' || branch.area === this.area(),
    ),
  );
}
