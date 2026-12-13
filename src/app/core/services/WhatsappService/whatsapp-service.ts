import { Injectable, inject } from '@angular/core';
import { SITE_CONFIG } from '../../config/site-config';
import { Branch } from '../../models/Branch';
import { toInternational } from '../../utils/format';
import { LanguageService } from '../LanguageService/language-service';

/**
 * كل رسايل الواتساب بتطلع من هنا (بلغة الزائر الحالية).
 * الرسالة بتتبعت لواتساب الفرع اللي الزائر اختاره (أو الرقم العام لو موجود في SITE_CONFIG).
 */
@Injectable({ providedIn: 'root' })
export class WhatsappService {
  private readonly lang = inject(LanguageService);

  /** لينك wa.me جاهز بالرسالة */
  link(branch: Branch | null, topic: string | null = null): string {
    const number = branch ? toInternational(branch.whatsapp) : SITE_CONFIG.whatsappNumber;
    return `https://wa.me/${number}?text=${encodeURIComponent(this.message(branch, topic))}`;
  }

  message(branch: Branch | null, topic: string | null = null): string {
    const ar = this.lang.isArabic();
    // رسالة جاهزة كاملة فيها مكان للفرع (زي رسالة البرايفت): بتتبعت زي ما هي
    if (topic?.includes('{branch}')) {
      return topic.replace('{branch}', branch ? this.lang.l(branch.name) : '(…)');
    }
    const lines = [ar ? 'السلام عليكم 👋' : `Hello ${SITE_CONFIG.name} 👋`];
    lines.push(
      topic ??
        (ar
          ? `حابب أعرف تفاصيل التدريب في ${SITE_CONFIG.nameAr}.`
          : "I'd like to know more about training at the academy."),
    );
    if (branch) lines.push((ar ? 'الفرع: ' : 'Branch: ') + this.lang.l(branch.name));
    lines.push(
      ar ? 'ممكن تبعتولي المواعيد والاشتراكات؟ شكرًا' : 'Could you send me the schedule and prices? Thank you!',
    );
    return lines.join('\n');
  }
}
