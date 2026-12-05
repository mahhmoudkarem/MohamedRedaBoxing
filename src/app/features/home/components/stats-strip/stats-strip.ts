import { Component } from '@angular/core';
import { STATS } from '../../../../core/data/academy.data';

@Component({
  selector: 'app-stats-strip',
  styleUrl: './stats-strip.css',
  templateUrl: './stats-strip.html',
})
export class StatsStrip {
  protected readonly stats = STATS;
}
