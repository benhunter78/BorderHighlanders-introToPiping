import manifest from '../content/handouts-manifest.json';
import type { Handout } from './stages';

type SyllabusItem = Handout & { label: string; category: string; recommended?: boolean };

const LABELS: Record<string, { label: string; category: string; recommended?: boolean }> = {
  'syllabus-spring24.pdf': { label: 'Syllabus — Spring 2024 (current)', category: 'Syllabi', recommended: true },
  'syllabus-spring24.docx': { label: 'Syllabus — Spring 2024 (editable)', category: 'Syllabi' },
  'musa365syllabusf23.pdf': { label: 'Syllabus — Fall 2023', category: 'Syllabi' },
  'syllabusf23.docx': { label: 'Syllabus — Fall 2023 (editable)', category: 'Syllabi' },
  'musa365syllabusspring23.pdf': { label: 'Syllabus — Spring 2023', category: 'Syllabi' },
  'musa365syllabusfall22-pdf.pdf': { label: 'Syllabus — Fall 2022', category: 'Syllabi' },
  'syllabus.docx': { label: 'Syllabus (editable, generic)', category: 'Syllabi' },
  'syllabus-2.docx': { label: 'Syllabus (editable, alternate)', category: 'Syllabi' },
  'scalerubric.pdf': { label: 'Scale Rubric (Parts 1 & 2)', category: 'Rubrics', recommended: true },
  'scale-rubric.docx': { label: 'Scale Rubric (editable)', category: 'Rubrics' },
  'fall23-final-grading-rubric.pdf': { label: 'Final Grading Rubric — Fall 2023', category: 'Rubrics', recommended: true },
  'final-fall2023.pdf': { label: 'Final Exam — Fall 2023 (paperwork)', category: 'Final Exam' },
  'final2023.docx': { label: 'Final Exam — Fall 2023 (editable)', category: 'Final Exam' },
  'fall23-outline.docx': { label: 'Fall 2023 — Course Outline', category: 'Course Outlines' },
};

export function getSyllabiItems(): SyllabusItem[] {
  const raw: Handout[] = (manifest as Record<string, Handout[]>).syllabi ?? [];
  return raw
    .map((h) => ({ ...h, ...(LABELS[h.file] ?? { label: h.original, category: 'Other' }) }))
    .sort((a, b) => {
      if (a.category !== b.category) return a.category.localeCompare(b.category);
      return a.label.localeCompare(b.label);
    });
}

export function getSyllabiByCategory(): Record<string, SyllabusItem[]> {
  const items = getSyllabiItems();
  const grouped: Record<string, SyllabusItem[]> = {};
  for (const item of items) {
    grouped[item.category] ??= [];
    grouped[item.category].push(item);
  }
  return grouped;
}
