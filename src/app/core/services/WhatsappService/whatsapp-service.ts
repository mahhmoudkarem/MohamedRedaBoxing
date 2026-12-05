import { Injectable } from '@angular/core';
import { SITE_CONFIG } from '../../config/site-config';
import { Branch } from '../../models/Branch';
import { SelectedPlan } from '../../models/Plan';
import { formatDuration, formatPrice, toInternational } from '../../utils/format';

/**
 * كل رسايل الواتساب بتطلع من هنا.
 * الرسالة بتتبعت لرقم الفرع اللي الزائر اختاره (أو الرقم العام لو موجود في SITE_CONFIG).
 */
@Injectable({ providedIn: 'root' })
export class WhatsappService {
  /** لينك wa.me جاهز (بيتحط في href عشان يفتح تطبيق واتساب مباشرة على الموبايل) */
  link(branch: Branch | null, plan: SelectedPlan | null): string {
    const number = branch ? toInternational(branch.phone) : SITE_CONFIG.whatsappNumber;
    return `https://wa.me/${number}?text=${encodeURIComponent(this.message(branch, plan))}`;
  }

  message(branch: Branch | null, plan: SelectedPlan | null): string {
    const lines = [`Hello ${SITE_CONFIG.name} 👋`];
    if (plan) {
      const sessions = plan.sessions ? ` · ${plan.sessions} sessions` : '';
      lines.push(
        `I'm interested in: ${plan.program} – ${formatDuration(plan.months)}${sessions} (${formatPrice(plan.price)}).`,
      );
    } else {
      lines.push("I'd like to know more about your memberships.");
    }
    if (branch) lines.push(`Preferred branch: ${branch.name}.`);
    lines.push('Please send me the details and schedule. Thank you!');
    return lines.join('\n');
  }
}
