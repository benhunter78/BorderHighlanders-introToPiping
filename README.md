# The Stepwise Piper — Border Highlanders Intro to Piping

A 13-stage curriculum site for the Great Highland Bagpipe, built for students and instructors of the Border Highlanders. Static Astro site deployed to GitHub Pages.

**Live site:** https://bhunter-uidaho.github.io/BorderHighlanders-introToPiping/

## What's here

- **13 stage pages** (`/stages/stage-01` … `/stages/stage-13`) — each with "why it matters," learning objectives, teaching plan, pitfalls, mastery checkpoint, and downloadable handouts / audio.
- **Reference** (`/reference`) — fingering charts, hand position, bagpipe diagram, history, Seven Habits, goal setting, practice log.
- **Syllabi & rubrics** (`/syllabi`) — every syllabus from Fall 2022 through Spring 2024, plus the Scale Rubric and Final Rubric.
- **Listening library** (`/listening`) — starting with Lament for MacSwan.
- **Instructor guide** (`/instructor-guide`) — the full `_START HERE` document rendered as HTML.

## Local development

```bash
npm install
npm run dev       # http://localhost:4321/BorderHighlanders-introToPiping/
npm run build     # static build into dist/
npm run preview   # preview the built site
```

## Updating content

### Stage descriptions, objectives, pitfalls, checkpoints
Edit [`src/data/stages.ts`](src/data/stages.ts). Each stage is a typed object — change the prose, objectives, pitfalls, or checkpoint text directly there.

### Adding new handouts
1. Drop the file into the matching folder under `public/handouts/stage-XX/` (or `public/reference/`, `public/syllabi/`, `public/listening/`).
2. Add an entry in `src/content/handouts-manifest.json` with `original`, `file`, `ext`, `size`.
3. Optionally add a `fileLabels` entry in the stage in `src/data/stages.ts` to override the displayed label.

### Re-importing from OneDrive
The initial copy was done with `scripts/copy-handouts.mjs` (reads from `/Users/benhunter/Desktop/OneDrive_2_5-26-2025`). Re-run it to pull updates:

```bash
node scripts/copy-handouts.mjs
node scripts/convert-docx.mjs   # re-render the instructor guide
```

Excluded from import: `.mscz`, `.indd`, `.autosave`, `.eps`, `.mov`, and the `_Archive/` folder.

## Deployment

Pushes to `main` trigger `.github/workflows/deploy.yml`, which runs `npm run build` and publishes `dist/` to GitHub Pages.

**First-time setup** (only needed once on the GitHub repo):
1. Settings → Pages → Source: "GitHub Actions"
2. Push to `main` — deploy runs automatically.

## Stack

- [Astro](https://astro.build) 5 with static output
- [Tailwind CSS](https://tailwindcss.com) 3
- [mammoth](https://github.com/mwilliamson/mammoth.js) for `.docx` → HTML conversion
