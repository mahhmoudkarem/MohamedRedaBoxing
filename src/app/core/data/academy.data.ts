import aboutJson from './about.json';
import branchesJson from './branches.json';
import type { Branch } from '../models/Branch';
import type { IconItem, Photo, Stat, TrainingProgram } from '../models/About';

/**
 * نقطة الدخول الوحيدة لبيانات الأكاديمية.
 * المحتوى نفسه في about.json و branches.json — عدّل هناك بس.
 */
export const BRANCHES = branchesJson.branches as Branch[];

type About = typeof aboutJson;

export const ABOUT = aboutJson as About & {
  stats: Stat[];
  founder: About['founder'] & { photos: Photo[] };
  coaches: About['coaches'] & { photos: Photo[] };
  achievements: About['achievements'] & { photos: Photo[] };
  trainees: About['trainees'] & { photos: Photo[] };
  promise: About['promise'] & { items: IconItem[] };
  programs: TrainingProgram[];
};
