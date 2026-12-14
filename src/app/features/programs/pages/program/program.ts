import { Component, DestroyRef, computed, effect, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faCalendarCheck, faCheck, faPause, faPiggyBank, faStar, faUserCheck } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { findProgram } from '../../../../core/data/programs.data';
import type { ProgramPlan } from '../../../../core/models/QrProgram';
import { JoinService } from '../../../../core/services/JoinService/join-service';
import { LanguageService } from '../../../../core/services/LanguageService/language-service';
import { BranchesSection } from '../../../about/components/branches-section/branches-section';
import { Reveal } from '../../../../shared/directives/reveal';

/** جزء من فقرة: نص عادي أو Bold (**كلام**) */
interface Part {
  text: string;
  bold: boolean;
}

/**
 * صفحة برنامج (QR): /little-champs ...
 * كل البيانات من core/data/programs.json (الـ path بيوصل من الراوت).
 */
@Component({
  selector: 'app-program',
  imports: [FontAwesomeModule, BranchesSection, Reveal],
  styleUrl: './program.css',
  templateUrl: './program.html',
})
export class Program {
  protected readonly lang = inject(LanguageService);
  private readonly join = inject(JoinService);

  /** الـ path بييجي من data: { programPath } في الراوت */
  private readonly path: string = inject(ActivatedRoute).snapshot.data['programPath'];
  protected readonly p = computed(() => findProgram(this.path)!);

  protected readonly faWhatsapp = faWhatsapp;
  protected readonly faPause = faPause;
  protected readonly faPiggyBank = faPiggyBank;
  protected readonly faStar = faStar;
  protected readonly faCalendarCheck = faCalendarCheck;
  protected readonly faCheck = faCheck;
  protected readonly faUserCheck = faUserCheck;

  /** الرياضة المختارة (index في sports.options) */
  protected readonly sport = signal(0);

  protected readonly plans = computed(() => this.p().plans ?? []);
  protected readonly best = computed(() => this.plans().find((x) => x.best) ?? this.plans().at(-1));
  /** التوفير = (سعر الشهر × عدد شهور الباقة) − سعر الباقة */
  protected readonly saving = computed(() => {
    const best = this.best();
    const monthly = this.plans().find((x) => x.months === 1);
    return best && monthly ? monthly.price * best.months - best.price : 0;
  });

  protected readonly story = computed(() => this.p().story.map((s) => this.parts(this.lang.l(s))));

  constructor() {
    // زرار الواتساب الثابت تحت يبعت رسالة البرنامج ده
    effect(() => this.join.defaultTopic.set(this.lang.l(this.p().whatsapp.general)));
    inject(DestroyRef).onDestroy(() => this.join.defaultTopic.set(null));
  }

  /** رقم بأرقام عربي/إنجليزي حسب اللغة */
  protected num(n: number): string {
    return new Intl.NumberFormat(this.lang.isArabic() ? 'ar-EG' : 'en-US').format(n);
  }

  protected money(n: number): string {
    return this.lang.isArabic() ? `${this.num(n)} جنيه` : `${this.num(n)} EGP`;
  }

  protected fill(t: string, key: string, value: string): string {
    return t.replace(`{${key}}`, value);
  }

  protected book(): void {
    this.join.open(this.msg(this.p().whatsapp.book));
  }

  protected schedule(): void {
    this.join.open(this.msg(this.p().whatsapp.schedule));
  }

  /** النوت اللي تحت كل سعر */
  protected readonly offerNote = computed(() =>
    this.lang.isArabic() ? 'اسأل على العرض الحالي عبر الواتساب' : 'Ask about the current offer on WhatsApp',
  );

  /** واتساب: العرض الحالي على باقة معيّنة */
  protected askOffer(plan: ProgramPlan): void {
    const opts = this.p().sports?.options;
    const sport = opts ? this.lang.l(opts[this.sport()]) : '';
    const label = this.lang.l(plan.label);
    const name = this.p().name;
    const msg = this.lang.isArabic()
      ? `حابب أعرف العرض الحالي على اشتراك ${label} في ${name}${sport ? ' · الرياضة: ' + sport : ''}.`
      : `I'd like to know the current offer on the ${label} plan for ${name}${sport ? ' · Sport: ' + sport : ''}.`;
    this.join.open(msg);
  }

  /** الرسالة بلغة الزائر + الرياضة اللي اختارها */
  private msg(t: { en: string; ar: string }): string {
    const opts = this.p().sports?.options;
    const sport = opts ? this.lang.l(opts[this.sport()]) : '';
    return this.lang.l(t).replace('{sport}', sport);
  }

  private parts(t: string): Part[] {
    return t
      .split('**')
      .map((text, i) => ({ text, bold: i % 2 === 1 }))
      .filter((x) => x.text);
  }
}
