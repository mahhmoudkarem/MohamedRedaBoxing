import { DOCUMENT } from '@angular/common';
import { Component, HostListener, computed, effect, inject, signal } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faXmark, faPhone, faCheck } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { SITE_CONFIG } from '../../../core/config/site-config';
import { BRANCHES } from '../../../core/data/academy.data';
import { Branch } from '../../../core/models/Branch';
import { JoinService } from '../../../core/services/JoinService/join-service';
import { WhatsappService } from '../../../core/services/WhatsappService/whatsapp-service';
import { LanguageService } from '../../../core/services/LanguageService/language-service';
import { UI } from '../../../core/data/ui.data';
import { QR_PROGRAMS } from '../../../core/data/programs.data';
import { programMessage } from '../../../core/utils/program-message';


const LAST_BRANCH_KEY = 'mrba-branch';

/**
 * Bottom sheet (موبايل) / Dialog (ديسكتوب):
 * الزائر يختار الفرع => رسالة واتساب جاهزة لرقم الفرع.
 */
@Component({
  selector: 'app-join-sheet',
  imports: [FontAwesomeModule],
  styleUrl: './join-sheet.css',
  templateUrl: './join-sheet.html',
})
export class JoinSheet {
  protected readonly join = inject(JoinService);
  private readonly whatsapp = inject(WhatsappService);
  protected readonly lang = inject(LanguageService);
  protected readonly ui = UI;
  private readonly document = inject(DOCUMENT);

  protected readonly branches = BRANCHES;
  protected readonly selected = signal<Branch | null>(null);
  protected readonly hasGeneralNumber = !!SITE_CONFIG.whatsappNumber;

  protected readonly faXmark = faXmark;
  protected readonly faPhone = faPhone;
  protected readonly faCheck = faCheck;
  protected readonly faWhatsapp = faWhatsapp;

  // لما الشيت يتفتح من صفحة مش تبع برنامج (About): الزائر يختار البرنامج والرياضة عشان الرسالة تطلع كاملة
  protected readonly programs = QR_PROGRAMS;
  protected readonly needsProgram = computed(() => !this.join.topic());
  protected readonly programPath = signal('');
  protected readonly sport = signal(0);
  protected readonly program = computed(() => this.programs.find((p) => p.path === this.programPath()));

  protected readonly canSend = computed(
    () => (!!this.selected() || this.hasGeneralNumber) && (!this.needsProgram() || !!this.program()),
  );
  protected readonly waLink = computed(() => {
    const p = this.program();
    const opts = p?.sports?.options;
    const topic =
      this.join.topic() ??
      (p ? programMessage(p, this.lang.isArabic(), opts ? this.lang.l(opts[this.sport()]) : '', 'general') : null);
    return this.whatsapp.link(this.selected(), topic);
  });

  protected pickProgram(path: string): void {
    this.programPath.set(path);
    this.sport.set(0);
  }

  constructor() {
    effect(() => {
      const open = this.join.isOpen();
      this.document.body.classList.toggle('sheet-open', open);
      if (open) this.restoreBranch();
    });
  }

  select(branch: Branch): void {
    this.selected.set(branch);
    try {
      localStorage.setItem(LAST_BRANCH_KEY, branch.id);
    } catch {
      /* التخزين غير متاح - مش مشكلة */
    }
  }

  close(): void {
    this.join.close();
  }

  private restoreBranch(): void {
    if (this.selected()) return;
    try {
      const id = localStorage.getItem(LAST_BRANCH_KEY);
      const found = this.branches.find((b) => b.id === id);
      if (found) this.selected.set(found);
    } catch {
      /* ignore */
    }
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    if (this.join.isOpen()) this.close();
  }
}
