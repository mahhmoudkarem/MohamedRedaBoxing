import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { PRIVATE_TRAINING } from '../../../../core/data/academy.data';
import { PageHero } from '../../../../shared/components/page-hero/page-hero';
import { ProgramTabs } from '../../../../shared/components/program-tabs/program-tabs';
import { PlanCard } from '../../../../shared/components/plan-card/plan-card';
import { CtaSection } from '../../../../shared/components/cta-section/cta-section';
import { Reveal } from '../../../../shared/directives/reveal';

@Component({
  selector: 'app-private-training',
  imports: [FontAwesomeModule, PageHero, ProgramTabs, PlanCard, CtaSection, Reveal],
  styleUrl: './private-training.css',
  templateUrl: './private-training.html',
})
export class PrivateTrainingPage {
  protected readonly program = PRIVATE_TRAINING;
  protected readonly monthlyPrice =
    PRIVATE_TRAINING.packages.find((p) => p.months === 1)?.price ?? 0;
  protected readonly faCheck = faCheck;

  protected readonly steps = [
    { n: '01', t: 'Pick a package', d: 'Choose the duration and number of sessions that fit you.' },
    { n: '02', t: 'Choose your branch', d: 'Send your request on WhatsApp to the nearest branch.' },
    { n: '03', t: 'Meet your coach', d: 'The branch confirms your coach and session times.' },
  ];
}
