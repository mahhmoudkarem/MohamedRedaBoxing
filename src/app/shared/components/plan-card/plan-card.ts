import { Component, computed, inject, input } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faCheck, faCalendarCheck } from '@fortawesome/free-solid-svg-icons';
import { JoinService } from '../../../core/services/JoinService/join-service';
import { formatPrice, perMonth, savingPercent } from '../../../core/utils/format';

/**
 * كارت سعر واحد — نفس الكومبوننت للاشتراكات (light) والبرايفت (dark).
 * <app-plan-card program="Kids Membership" [months]="3" [price]="4000" [monthlyPrice]="1500" />
 */
@Component({
  selector: 'app-plan-card',
  imports: [FontAwesomeModule],
  styleUrl: './plan-card.css',
  templateUrl: './plan-card.html',
  host: { '[class.dark]': "variant() === 'dark'", '[class.featured]': 'featured()' },
})
export class PlanCard {
  private readonly join = inject(JoinService);

  readonly program = input.required<string>();
  readonly label = input('');
  readonly months = input.required<number>();
  readonly price = input.required<number>();
  /** سعر الشهر الواحد في نفس النوع (لحساب نسبة التوفير) */
  readonly monthlyPrice = input(0);
  readonly sessions = input<number | undefined>(undefined);
  readonly sessionsPerWeek = input<number | undefined>(undefined);
  readonly includes = input<string[]>([]);
  readonly featured = input(false);
  readonly variant = input<'light' | 'dark'>('light');

  protected readonly faCheck = faCheck;
  protected readonly faCalendarCheck = faCalendarCheck;

  protected readonly priceText = computed(() => formatPrice(this.price()));
  protected readonly unit = computed(() => (this.months() === 1 ? 'Month' : 'Months'));
  protected readonly monthly = computed(() =>
    this.months() > 1 ? formatPrice(perMonth(this.price(), this.months())) : '',
  );
  protected readonly saving = computed(() =>
    this.monthlyPrice() ? savingPercent(this.price(), this.months(), this.monthlyPrice()) : 0,
  );

  choose(): void {
    this.join.open({
      program: this.program(),
      months: this.months(),
      price: this.price(),
      sessions: this.sessions(),
    });
  }
}
