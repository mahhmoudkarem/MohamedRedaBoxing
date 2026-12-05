import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faLocationDot, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { BRANCHES } from '../../../../core/data/academy.data';
import { Hero } from '../../components/hero/hero';
import { StatsStrip } from '../../components/stats-strip/stats-strip';
import { Programs } from '../../components/programs/programs';
import { Champions } from '../../components/champions/champions';
import { CtaSection } from '../../../../shared/components/cta-section/cta-section';
import { Reveal } from '../../../../shared/directives/reveal';

@Component({
  selector: 'app-home',
  imports: [RouterLink, FontAwesomeModule, Hero, StatsStrip, Programs, Champions, CtaSection, Reveal],
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  protected readonly branches = BRANCHES;
  protected readonly faLocationDot = faLocationDot;
  protected readonly faArrowRight = faArrowRight;
}
