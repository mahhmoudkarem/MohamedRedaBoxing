import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CATEGORIES } from '../../../core/data/academy.data';

/** تابات التنقل بين أنواع الاشتراك (لازقة تحت النافبار) */
@Component({
  selector: 'app-program-tabs',
  imports: [RouterLink, RouterLinkActive],
  styleUrl: './program-tabs.css',
  templateUrl: './program-tabs.html',
})
export class ProgramTabs {
  protected readonly tabs = [
    ...CATEGORIES.map((c) => ({ link: '/memberships/' + c.slug, label: c.name, sub: c.audience })),
    { link: '/private-training', label: 'Private', sub: '1-on-1' },
  ];
}
