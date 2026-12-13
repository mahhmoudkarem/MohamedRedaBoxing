import type { QrProgram } from '../models/QrProgram';
import programsJson from './programs.json';

/**
 * صفحات البرامج (كل برنامج = QR = صفحة).
 * لإضافة برنامج جديد: ضيف object في programs.json بس،
 * والراوت + الـ prerender + السايت ماب بيتعملوا لوحدهم.
 */
export const QR_PROGRAMS: QrProgram[] = programsJson as QrProgram[];

export const findProgram = (path: string): QrProgram | undefined =>
  QR_PROGRAMS.find((p) => p.path === path);
