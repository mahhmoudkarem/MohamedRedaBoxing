import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { CATEGORIES, PRIVATE_TRAINING } from '../../../../core/data/academy.data';
import { formatPrice, perMonth } from '../../../../core/utils/format';
import { Reveal } from '../../../../shared/directives/reveal';

/** الأقسام الأربعة: الأكاديمية / السيدات / الأطفال / البرايفت */
@Component({
  selector: 'app-programs',
  imports: [RouterLink, FontAwesomeModule, Reveal],
  styleUrl: './programs.css',
  templateUrl: './programs.html',
})
export class Programs {
  protected readonly faArrowRight = faArrowRight;

  protected readonly programs = [
    ...CATEGORIES.map((c) => ({
      link: ['/memberships', c.slug],
      title: c.title,
      audience: c.audience,
      tagline: c.tagline,
      image: c.image,
      dark: false,
      from: Math.min(...c.plans.map((p) => perMonth(p.price, p.months))),
    })),
    {
      link: ['/private-training'],
      title: PRIVATE_TRAINING.title,
      audience: PRIVATE_TRAINING.audience,
      tagline: PRIVATE_TRAINING.tagline,
      image: PRIVATE_TRAINING.image,
      dark: true,
      from: Math.min(...PRIVATE_TRAINING.packages.map((p) => perMonth(p.price, p.months))),
    },
  ];

  protected readonly formatPrice = formatPrice;
}
