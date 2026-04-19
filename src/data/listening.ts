import manifest from '../content/handouts-manifest.json';
import type { Handout } from './stages';

export type ListeningItem = Handout & { label: string; note: string };

const LABELS: Record<string, { label: string; note: string }> = {
  'lamentmacswan.pdf': {
    label: 'Lament for MacSwan of Roaig',
    note: "Patrick Mor MacCrimmon. The one piobaireachd score in the curriculum — introduced in Stage 7 (Week 10) for listening, not playing. Students should hear a piobaireachd performance before the Semester 1 final.",
  },
};

export function getListeningItems(): ListeningItem[] {
  const raw: Handout[] = (manifest as Record<string, Handout[]>).listening ?? [];
  return raw.map((h) => ({
    ...h,
    ...(LABELS[h.file] ?? { label: h.original, note: '' }),
  }));
}
