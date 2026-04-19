import manifest from '../content/handouts-manifest.json';
import type { Handout } from './stages';

type ReferenceItem = Handout & { label: string; category: string };

const LABELS: Record<string, { label: string; category: string }> = {
  'the-seven-habits-of-successful-pipers.pdf': { label: 'The Seven Habits of Successful Pipers', category: 'Practice & Discipline' },
  'the-seven-habits-of-successful-pipers.docx': { label: 'Seven Habits (editable)', category: 'Practice & Discipline' },
  'goal-setting.docx': { label: 'Goal Setting worksheet', category: 'Practice & Discipline' },
  'practicelog.pdf': { label: 'Practice Log (printable)', category: 'Practice & Discipline' },
  'handposition.pdf': { label: 'Hand Position', category: 'Technique Reference' },
  'bagpipediagram.pdf': { label: 'Bagpipe Diagram', category: 'Technique Reference' },
  'fingering-chart.pdf': { label: 'Fingering Chart', category: 'Technique Reference' },
  'fingerings.pdf': { label: 'Fingerings (PDF)', category: 'Technique Reference' },
  'fingerings.png': { label: 'Fingerings (PNG)', category: 'Technique Reference' },
  'fingerings.jpg': { label: 'Fingerings (JPG)', category: 'Technique Reference' },
  'fingerings.svg': { label: 'Fingerings (SVG)', category: 'Technique Reference' },
  'fingerings-svg.svg': { label: 'Fingerings — alternate SVG', category: 'Technique Reference' },
  'fingerings-gracenotes.svg': { label: 'Fingerings — Grace Notes (SVG)', category: 'Technique Reference' },
  'fingerings-copy.png': { label: 'Fingerings — alternate PNG', category: 'Technique Reference' },
  'briefhistory.pdf': { label: 'A Brief History of the Bagpipe', category: 'History & Culture' },
  'loosehistory.docx': { label: 'Additional History Notes', category: 'History & Culture' },
  'blank.pdf': { label: 'Blank Staff Paper', category: 'Worksheets' },
  'musa365-semester1-handouts.pdf': { label: 'MUSA 365 — Semester 1 Handouts (compiled)', category: 'Compiled Packets' },
};

export function getReferenceItems(): ReferenceItem[] {
  const raw: Handout[] = (manifest as Record<string, Handout[]>).reference ?? [];
  return raw
    .map((h) => ({ ...h, ...(LABELS[h.file] ?? { label: h.original, category: 'Other' }) }))
    .sort((a, b) => {
      if (a.category !== b.category) return a.category.localeCompare(b.category);
      return a.label.localeCompare(b.label);
    });
}

export function getReferenceByCategory(): Record<string, ReferenceItem[]> {
  const items = getReferenceItems();
  const grouped: Record<string, ReferenceItem[]> = {};
  for (const item of items) {
    grouped[item.category] ??= [];
    grouped[item.category].push(item);
  }
  return grouped;
}
