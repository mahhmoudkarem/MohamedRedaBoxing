import { Component, DestroyRef, computed, effect, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faCalendarCheck, faCheck, faPause, faPiggyBank, faStar, faUserCheck } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { findProgram } from '../../../../core/data/programs.data';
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
    // زرار الواتساب الثابت (فوق وتحت) يبعت رسالة البرنامج ده بالرياضة المختارة
    effect(() => this.join.defaultTopic.set(this.compose('general')));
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
    // البرايفت ليه رسالة جاهزة من العميل
    const tpl = this.p().whatsapp?.book;
    this.join.open(tpl ? this.lang.l(tpl).replace('{sport}', this.sportName()) : this.compose('book'));
  }

  protected schedule(): void {
    this.join.open(this.compose('schedule'));
  }

  /** النوت اللي تحت كل سعر */
  protected readonly offerNote = computed(() =>
    this.lang.isArabic() ? 'اسأل على العرض الحالي عبر الواتساب' : 'Ask about the current offer on WhatsApp',
  );

  /** واتساب: العرض الحالي على باقة معيّنة */
  protected askOffer(): void {
    this.join.open(this.compose('offer'));
  }

  private sportName(): string {
    const opts = this.p().sports?.options;
    return opts ? this.lang.l(opts[this.sport()]) : '';
  }

  /**
   * رسالة واتساب كاملة فيها كل التفاصيل اللي السيلز محتاجها:
   * البرنامج + السن + الرياضة + الفرع، والسؤال عن الأسعار والعروض من الفرع نفسه ({branch} بيتملي لما الزائر يختار الفرع).
   */
  private compose(kind: 'book' | 'schedule' | 'offer' | 'general'): string {
    const ar = this.lang.isArabic();
    const p = this.p();
    const sport = this.sportName();
    const intro = {
      book: ar ? 'حابب أحجز اشتراك' : "I'd like to book a membership",
      schedule: ar ? 'حابب أعرف المواعيد والأسعار' : "I'd like to know the schedule and prices",
      offer: ar ? 'حابب أعرف العروض الحالية' : "I'd like to know the current offers",
      general: ar ? 'حابب أعرف تفاصيل البرنامج' : "I'd like to know more about the program",
    }[kind];
    const lines = [
      ar ? 'السلام عليكم' : 'Hello',
      ar ? `${intro} في أكاديمية محمد رضا للملاكمة.` : `${intro} at MR Boxing Academy.`,
      '',
      (ar ? 'البرنامج: ' : 'Program: ') + p.name,
      (ar ? 'السن: ' : 'Age group: ') + this.lang.l(p.ages),
    ];
    if (sport) lines.push((ar ? 'الرياضة: ' : 'Sport: ') + sport);
    lines.push(
      (ar ? 'الفرع: ' : 'Branch: ') + '{branch}',
      '',
      ar
        ? 'ممكن تبلغوني بالأسعار والعروض المتاحة حاليًا ومواعيد التمرين في الفرع ده؟ شكرًا'
        : 'Could you tell me the current prices, offers and training times at this branch? Thank you.',
    );
    return lines.join('\n');
  }

  private parts(t: string): Part[] {
    return t
      .split('**')
      .map((text, i) => ({ text, bold: i % 2 === 1 }))
      .filter((x) => x.text);
  }
}
