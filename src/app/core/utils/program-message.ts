import type { QrProgram } from '../models/QrProgram';

export type MsgKind = 'book' | 'schedule' | 'offer' | 'general';

/**
 * رسالة واتساب كاملة فيها كل التفاصيل اللي السيلز محتاجها:
 * البرنامج + السن + الرياضة + الفرع ({branch} بيتملي لما الزائر يختار الفرع)،
 * والسؤال عن الأسعار والعروض من الفرع نفسه.
 * بتستخدمها صفحة البرنامج وشيت الواتساب (لما يتفتح من صفحة مش تبع برنامج زي About).
 */
export function programMessage(p: QrProgram, ar: boolean, sport: string, kind: MsgKind): string {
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
      (ar ? 'السن: ' : 'Age group: ') + (ar ? p.ages.ar : p.ages.en),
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
