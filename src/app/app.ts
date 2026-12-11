import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AnalyticsService } from './core/services/AnalyticsService/analytics-service';
import { LanguageService } from './core/services/LanguageService/language-service';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  constructor() {
    inject(LanguageService);
    inject(AnalyticsService).init();
  }
}
