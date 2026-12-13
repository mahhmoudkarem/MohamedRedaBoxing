import { Injectable, signal } from '@angular/core';

/**
 * حالة شاشة "تواصل على واتساب" (bottom sheet):
 * أي زرار واتساب بيفتحها، والزائر يختار الفرع ويبعت الرسالة.
 * topic = سطر الرسالة الأساسي (لو فاضي بيتحط سطر عام).
 * في صفحات البرامج الجاية: open('حابب أشترك في برنامج Little Champs (5-7 سنين)')
 */
@Injectable({ providedIn: 'root' })
export class JoinService {
  readonly isOpen = signal(false);
  readonly topic = signal<string | null>(null);
  /** رسالة افتراضية للصفحة الحالية (صفحات البرامج بتحطها) */
  readonly defaultTopic = signal<string | null>(null);

  open(topic: string | null = null): void {
    this.topic.set(topic ?? this.defaultTopic());
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);
  }
}
