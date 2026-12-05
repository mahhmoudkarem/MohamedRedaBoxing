import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AnalyticsService } from './core/services/AnalyticsService/analytics-service';
import { SeoService } from './core/services/SeoService/seo-service';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  constructor() {
    inject(SeoService);
    inject(AnalyticsService).init();
  }
}
