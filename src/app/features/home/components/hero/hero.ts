import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowRight, faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { SITE_CONFIG } from '../../../../core/config/site-config';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, FontAwesomeModule],
  styleUrl: './hero.css',
  templateUrl: './hero.html',
})
export class Hero {
  protected readonly site = SITE_CONFIG;
  protected readonly faArrowRight = faArrowRight;
  protected readonly faLocationDot = faLocationDot;
}
