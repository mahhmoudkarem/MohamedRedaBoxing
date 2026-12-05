import { Injectable, signal } from '@angular/core';
import { SelectedPlan } from '../../models/Plan';

/**
 * حالة شاشة "Join" (الـ bottom sheet):
 * أي زرار Choose Plan / WhatsApp بيفتحها، والزائر يختار الفرع ويبعت على واتساب.
 */
@Injectable({ providedIn: 'root' })
export class JoinService {
  readonly isOpen = signal(false);
  readonly plan = signal<SelectedPlan | null>(null);

  open(plan: SelectedPlan | null = null): void {
    this.plan.set(plan);
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);
  }
}
