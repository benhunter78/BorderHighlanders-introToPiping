// Stage metadata distilled from the instructor guide.
// Edit the descriptions here to update the site.

import manifest from '../content/handouts-manifest.json';

export type Handout = {
  original: string;
  file: string;
  ext: string;
  size: number;
  label?: string;
};

export type Stage = {
  slug: string;         // "stage-01"
  number: string;       // "01"
  title: string;        // "Orientation & Setup"
  semester: 1 | 2;
  weeks: string;        // "S1 Week 1"
  coreSkill: string;
  why: string;
  objectives: string[];
  teachingPlan: string;
  pitfalls: string[];
  checkpoint: string;
  supportingRefs?: { label: string; href: string }[];
  fileLabels?: Record<string, string>; // map file (clean name) -> label override
};

const stages: Stage[] = [
  {
    slug: 'stage-01',
    number: '01',
    title: 'Orientation & Setup',
    semester: 1,
    weeks: 'S1 Week 1',
    coreSkill: 'Hand position, posture, first sound, goal setting',
    why: 'The foundations set here — how the student holds the chanter, how they breathe, and how they approach practice — shape every stage that follows. A student who rushes past orientation will spend the rest of the semester fighting bad habits.',
    objectives: [
      'Holds the practice chanter with proper hand position (top hand thumb behind, fingers flat; bottom hand covering holes fully).',
      'Produces a clean, steady low G for at least 15 seconds without squeaking or chirping.',
      'Names the main parts of the Great Highland Bagpipe: bag, drones (3), chanter, blowstick, reeds.',
      'Has completed a goal-setting sheet and set up their practice log.',
    ],
    teachingPlan:
      "Demonstrate hand position yourself with the student watching, then have them mirror you — don't let them grip the chanter without guided placement. Top hand first: thumb behind the back hole, fingers flat across (not curled). Bottom hand follows the same rule. Have them blow before they try to play — a relaxed, steady stream with no cheek puffing. Their first sound is a low G: all fingers down, sustained. Don't let them move on to another note in the first session. Walk them through the bagpipe diagram. End with the Seven Habits handout, Goal Setting worksheet, and a practice log — set expectations for 15–20 minutes of daily practice from day one.",
    pitfalls: [
      'Collapsed wrists or curled fingers — stop and reset before moving on.',
      'Pinching the chanter too tightly, which creates tension and sore hands.',
      "Over-blowing — the chanter reed doesn't need much air; excess air produces a squeak.",
      "Skipping the Seven Habits conversation. Students who don't understand the practice commitment rarely recover.",
    ],
    checkpoint:
      'Can sustain a clean low G for 15+ seconds, names all five bagpipe parts, has practice log filled in for the week.',
    supportingRefs: [
      { label: 'Hand position sheet', href: 'reference/handposition.pdf' },
      { label: 'Bagpipe diagram', href: 'reference/bagpipediagram.pdf' },
      { label: 'Fingering chart', href: 'reference/fingering-chart.pdf' },
      { label: 'The Seven Habits of Successful Pipers', href: 'reference/the-seven-habits-of-successful-pipers.pdf' },
      { label: 'Goal Setting worksheet', href: 'reference/goal-setting.docx' },
      { label: 'Practice Log', href: 'reference/practicelog.pdf' },
    ],
    fileLabels: {
      'week1packet.pdf': 'Week 1 handout — hand position reference (image-based)',
    },
  },
  {
    slug: 'stage-02',
    number: '02',
    title: 'First Notes & Basic Grace Notes',
    semester: 1,
    weeks: 'S1 Weeks 1–2',
    coreSkill: 'Low G → low A, isolated G/D/E grace notes, combining grace notes',
    why: 'The practice chanter produces continuous sound, so there is no way to repeat a note by re-articulating it. Grace notes are how pipers separate notes at all. Introducing them alongside the first note change teaches students that grace notes are built into piping from the ground up — not an ornament added later.',
    objectives: [
      'Moves cleanly between low G and low A with a G grace note.',
      'Executes isolated G, D, and E grace notes onto low A.',
      'Combines G + D and D + E grace notes into low A.',
      'Reads the staff at a slow counted pace.',
    ],
    teachingPlan:
      'Show the G grace note in slow motion: the top-hand pinky (G-finger) lifts and replaces quickly while the low A continues. Emphasize it should be nearly inaudible — a click, not a note. Use Exercise 1 for single-grace-note drills, then Exercise 2 to combine them (G then D, D then E, and finally the G-D-E run in slow motion). Expect two to three lessons — resist the urge to move on before the grace notes are short.',
    pitfalls: [
      'Grace notes that are too long — the listener should hear a break, not a separate note.',
      "Missing the grace note entirely (finger doesn't lift).",
      "A 'double bounce' where the finger lifts twice.",
      'Clenched hand during the grace note — the rest of the fingers must stay relaxed.',
    ],
    checkpoint:
      'Clean G grace note from low A to low A at a slow tempo; clean combined G-D and D-E into low A.',
    supportingRefs: [
      { label: 'Fingering chart', href: 'reference/fingering-chart.pdf' },
    ],
    fileLabels: {
      'week2packet.pdf': 'Week 2 handout (includes Rhythm Basics #1)',
      'week-2-exercises.pdf': 'Supplementary practice sheet',
      'lowhand-g.pdf': 'Low hand G grace note drill',
    },
  },
  {
    slug: 'stage-03',
    number: '03',
    title: 'Rhythm Reading',
    semester: 1,
    weeks: 'S1 Weeks 2–6 (parallel with Stages 2, 4, 5)',
    coreSkill: 'Note values, counting, 4/4 and 6/8, dotted and sixteenth notes',
    why: 'Many new pipers can finger correctly but cannot read rhythm. Without rhythm literacy, every new tune becomes a rote-memorization task. Running rhythm reading in parallel with the grace-note and scale work keeps it practical — every exercise is a chance to count out loud first, then play.',
    objectives: [
      'Identifies and counts whole, half, quarter, eighth, dotted, and sixteenth notes.',
      'Counts 4/4 aloud (1 & 2 & 3 & 4 &) and 6/8 aloud (1 & uh 2 & uh).',
      'Plays any Rhythm 1–4 exercise with a metronome at an even tempo.',
      'Before attempting a new exercise, counts or claps the rhythm first.',
    ],
    teachingPlan:
      'Introduce Rhythm Basics #1 during Week 2 alongside Stage 2 — just the handout. Use Rhythm 1 as the first applied drill: count aloud, clap, then play. Week 3: Rhythm Basics #2 + Rhythm 2 (eighths, dotted notes, sixteenths). Week 5: Rhythm Basics #3 + Rhythm 3 (6/8 time — emphasize the triple feel). Week 6: Rhythm 4 drills sixteenths in context. Enforce the rule: before any student plays a new exercise or tune, they must count or clap the rhythm first.',
    pitfalls: [
      'Rushing sixteenth notes.',
      'Reading 6/8 as if it were 3/4 (three quarter notes per bar).',
      'Ignoring dots — a dotted quarter in 6/8 is three eighth notes, not one and a half.',
      "Playing before counting — once the tempo is wrong, it's hard to fix.",
    ],
    checkpoint:
      'Student can count and clap an unfamiliar 8-bar passage in 4/4 or 6/8 before playing it, at a metronome-steady tempo.',
    fileLabels: {
      'rhythm-basics.pdf': 'Handout #1 — 4/4 and note values',
      'rhythm-basics-2.pdf': 'Handout #2 — eighths, dotted, sixteenths',
      'rhythm-basics-3.pdf': 'Handout #3 — 6/8 time',
      'rhythm-1.pdf': 'Drill — aligned with Basics #1',
      'rhythm-2.pdf': 'Drill — aligned with Basics #2',
      'rhythm-3.pdf': 'Drill — 6/8',
      'rhythm-4.pdf': 'Drill — sixteenth-note focus',
    },
  },
  {
    slug: 'stage-04',
    number: '04',
    title: 'Building the Scale',
    semester: 1,
    weeks: 'S1 Weeks 3–4',
    coreSkill: 'Low hand scale → high hand scale → full scale, crossing-noise control',
    why: 'The full bagpipe scale (low G to high A) is the foundation under every tune. Students need evenness, clean note-to-note transitions, and — above all — no crossing noise between D and E (the handover between hands). Assessing the scale rigorously here prevents sloppy habits from calcifying.',
    objectives: [
      'Plays the low hand scale (low G, low A, B, C, D) cleanly, each note sounding fully before the next.',
      'Plays the high hand scale (D, E, F, high G, high A) cleanly.',
      'Plays the full scale up and down at 60 bpm quarter notes, no crossing noise at D→E.',
      'Can describe what causes a D-E crossing noise and how to fix it.',
    ],
    teachingPlan:
      'Begin with Exercise 3 for the low hand alone — isolate each note transition. Spend time on D specifically; many students play a sharp or fluttering D. In Week 4, introduce Exercise 4 for the high hand. The scale exercises PDF sequences it: low hand, high hand, crossing-noise drill, then full scale. The crossing-noise drill: when moving from D to E, the high hand fingers must already be down before the top hand lifts — otherwise you get a brief low A or low G slip between them. Use the Scale Rubric as a formal checkpoint before moving forward.',
    pitfalls: [
      'D-E crossing noise (most common failure).',
      'Uneven rhythm — students speed up on easier notes.',
      'Sharp or wavering D (check reed seating and bottom hand coverage).',
      'Pressing too hard, which creates a pinched tone.',
    ],
    checkpoint:
      'Scale Rubric Part 1 passed: clean full scale up and down at 60 bpm, no crossing noise, correct fingering on every note.',
    supportingRefs: [
      { label: 'Scale Rubric', href: 'syllabi/scalerubric.pdf' },
    ],
    fileLabels: {
      'week3packet.pdf': 'Week 3 student handout',
      'week4packet.pdf': 'Week 4 student handout (includes bagpipe history)',
      'beginning-exercises-3.pdf': 'Exercise 3 — Low Hand Scale',
      'beginning-exercises-4.pdf': 'Exercise 4 — High Hand Scale',
      'scaleexercises.pdf': 'Four-part scale drill: low hand, high hand, crossing noise, full scale',
    },
  },
  {
    slug: 'stage-05',
    number: '05',
    title: 'Shortening Grace Notes',
    semester: 1,
    weeks: 'S1 Weeks 5–6',
    coreSkill: "Grace notes as 'cuts' — minimum duration, on the beat, across 4/4, 6/8, and 16ths",
    why: "By this stage the student can execute grace notes and can play the scale. What they can't yet do is execute grace notes cleanly at performance tempo — they stretch, drift off the beat, and add time to the bar. 'Shortening' is the core pipe-band skill: grace notes are cuts, not ornaments. They have essentially no duration.",
    objectives: [
      'Executes G, D, and E grace notes as cuts (barely audible duration) without adding time to the bar.',
      'Places grace notes on the beat, not before.',
      'Plays shortened grace notes at 4/4, 6/8, and 16th-note densities from the corresponding exercises.',
      "Names the distinction between a 'grace note' (cut) and a 'note' (which has duration).",
    ],
    teachingPlan:
      "Open with the grace notes (cuts) explainer — read it or walk through it together. Then move through the three exercises in order: Exercise 5 (4/4), Exercise 7 (6/8), and Exercise 8 (16ths). (Exercise 6 is a transitional sheet — use it if a student needs more time between 4/4 and 6/8.) With the metronome on, have the student count 'one &' while the grace note sits on the downbeat. If the grace note spills into the space between beats, it's too long. Teaching image: the grace note is the click of a camera shutter — the 'note' is the photograph.",
    pitfalls: [
      'Grace notes that lengthen the bar — the main note gets short, the beat drifts.',
      'Grace notes played before the beat (early) — sounds like a run-up.',
      'Crushed grace notes (two fingers moving instead of one).',
      'Inconsistent short/long — drop the tempo until each is consistent before speeding up.',
    ],
    checkpoint:
      "Even 16th notes at 60–80 bpm with clean, short, on-the-beat grace notes. Student articulates the 'cut, not note' concept unprompted.",
    fileLabels: {
      'grace-notes-cuts.pdf': 'Explainer handout — read this first',
      'beginning-exercises-5.pdf': 'Exercise 5 — Shortening in 4/4',
      'beginning-exercises-6.pdf': 'Optional transitional sheet',
      'beginning-exercises-7.pdf': 'Exercise 7 — Shortening in 6/8',
      'beginning-exercises-8.pdf': 'Exercise 8 — Shortening in 16ths',
      'week5packet.pdf': 'Week 5 handout (Rhythm Basics #3 + Shortening 6/8)',
      'week6packet.pdf': 'Week 6 handout (Rhythm #4 + Shortening 16ths)',
    },
  },
  {
    slug: 'stage-06',
    number: '06',
    title: 'Scale with Grace Notes & Strikes',
    semester: 1,
    weeks: 'S1 Week 7',
    coreSkill: 'Proper grace note on every scale note, G-D-E movement, strikes on E and low A',
    why: 'Now the student has grace-note technique and scale fluency. This stage combines them: each note of the scale gets its home grace note. They also meet the G-D-E pattern (a three-grace-note ornament that appears everywhere in light music) and their first strikes.',
    objectives: [
      'Plays the full scale with the correct grace note on every note, at an even tempo with a metronome.',
      'Executes a clean G-D-E movement.',
      'Executes a clean strike on E and a clean strike on low A.',
      'Reads grace-note notation in a score and knows which finger makes each one.',
    ],
    teachingPlan:
      "Start with Exercise 9 (G-D-E grace notes) and drill with the metronome — this is the building block for almost every ornament to come. Introduce the E strike and low A strike using the G-D-E strike sheet. A strike is a quick down-up of a lower finger while the note keeps sounding — the inverse motion of a grace note. Then move to Scale w grace notes and scale with high G, which walk the grace-note-per-note scale up and down. Scale Rubric Part 2 assesses this.",
    pitfalls: [
      "Using the wrong home grace note for a given note (e.g., G grace note on C — there isn't one).",
      'Grace notes early instead of on the beat.',
      'Strike sounds like a full second note (it should be a tap).',
      'Unevenness in the G-D-E run — the three grace notes must be equal.',
    ],
    checkpoint:
      'Scale Rubric Part 2 passed: full scale with correct grace notes on every note, even tempo, grace notes on the beat, evenness within G-D-E runs.',
    supportingRefs: [
      { label: 'Scale Rubric', href: 'syllabi/scalerubric.pdf' },
    ],
    fileLabels: {
      'beginning-exercises-9.pdf': 'Exercise 9 — G-D-E grace notes',
      'g-d-e-strike.pdf': 'G-D-E plus E strike and low A strike',
      'scale-w-grace-notes.pdf': 'Full scale with every grace note in place',
      'scale-highg.pdf': 'Extends to high G and high A grace notes',
      'week7packet.pdf': 'Week 7 handout (grace notes explainer + G-D-E exercise)',
    },
  },
  {
    slug: 'stage-07',
    number: '07',
    title: 'First Tune — Scots Wha Hae',
    semester: 1,
    weeks: 'S1 Weeks 9–10',
    coreSkill: 'Scale navigation, first full tune, layered arrangement approach',
    why: 'Scots Wha Hae is the ideal first tune: the melody is mostly scalar, the Robert Burns text gives cultural context, and the three-version arrangement (simplified → reduced → full) lets students experience progression without learning three different tunes.',
    objectives: [
      'Plays Scots Wha Hae (simplified) from memory, in tempo.',
      'Progresses to the reduced arrangement (some grace notes) cleanly.',
      'Can describe who Robert Burns was and what Bannockburn was (from the info sheet).',
      'Uses the Scale Navigation exercise (Exercise 10) as a warm-up.',
    ],
    teachingPlan:
      'Begin with Exercise 10 (Scale Navigation) to drill movement between non-adjacent scale notes. Then hand the student the simplified Scots Wha Hae — melody only, no ornaments. Spend one or two lessons on clean melodic playing from memory before adding anything. Move to the reduced version next. The full version will be revisited in Stage 8 after D throws and G doublings. Use the info sheet for Burns/Bannockburn context — students retain tunes better when they know the story. Week 10 includes a listening component: Lament for MacSwan.',
    pitfalls: [
      'Rushing the pickup notes.',
      "Dropping into unmetered 'tour of notes' — enforce the metronome.",
      "Memorizing sloppy fingering before it's clean — fix notes before allowing memorization.",
      "Ignoring the cultural context — don't skip the info sheet.",
    ],
    checkpoint:
      'Scots Wha Hae (simplified) from memory at a steady tempo; reduced version reading cleanly with grace notes.',
    supportingRefs: [
      { label: 'Lament for MacSwan (Listening Library)', href: 'listening' },
    ],
    fileLabels: {
      'beginning-exercises-10.pdf': 'Exercise 10 — Scale Navigation',
      'scots-wha-hae-simplified.pdf': 'Scots Wha Hae — melody only, start here',
      'scots-wha-hae-reduced.pdf': 'Scots Wha Hae — adds light grace notes',
      'scots-wha-hae.pdf': 'Scots Wha Hae — full version (return here in Stage 8)',
      'scotswhahae-info-sheet.pdf': 'Burns / Bannockburn context — give to student',
      'scotswhahae-info-sheet-2.pdf': 'Alternate info sheet',
      'week9packet.pdf': 'Week 9 handout (SWH annotated + Burns lyrics)',
      'week10packet.pdf': 'Week 10 handout (Lament for MacSwan for listening)',
    },
  },
  {
    slug: 'stage-08',
    number: '08',
    title: 'D Throws & G Doublings',
    semester: 1,
    weeks: 'S1 Weeks 11, 13',
    coreSkill: 'D throw (light, then full), G doubling, applied to Scots Wha Hae',
    why: 'Scots Wha Hae in its full arrangement calls for a D throw and a G doubling. These are two of the most common embellishments in all of piping, and they need dedicated drilling before they work inside a tune.',
    objectives: [
      'Executes a clean D throw from low A, landing on the beat.',
      'Executes a G doubling cleanly.',
      "Plays Scots Wha Hae with embellishments placed correctly (D throw landing 'on the click').",
      'Recognizes a D throw and a G doubling in notation.',
    ],
    teachingPlan:
      'Work through the D throw prep sequence in order: light throw, then prep 2, then the revised (preferred) version. Use the prep audio files so the student hears correct timing at slow tempo — have them play along. Only after the prep is clean, move to the full D throw movement. Drill G doublings using the C doubling reference sheet. Once both are clean in isolation, return to the full Scots Wha Hae — the Week 13 packet marks the exact placements. Emphasize that the D throw and G doubling must land on the beat, not precede it.',
    pitfalls: [
      'Mushy or crushed D throw (grace notes too close together).',
      'D throw landing before the beat rather than on it.',
      'Hand collapse during the throw — keep bottom-hand fingers planted.',
      'G doubling rolled instead of clean (two distinct grace notes).',
    ],
    checkpoint:
      'Clean D throw and G doubling in isolation at a metronome tempo, and clean D throw and G doubling placed correctly inside Scots Wha Hae.',
    fileLabels: {
      'd-throw-prep-revised.pdf': 'Preferred D throw prep — use this',
      'dthrowprep.pdf': 'D throw prep (light — two grace notes)',
      'dthrowprep.mp3': 'Slow-tempo audio for play-along',
      'dthrowprep2.pdf': 'D throw prep — second version',
      'dthrowprep2.mp3': 'Slow-tempo audio for play-along',
      'd-throws.pdf': 'Full D throw',
      'cdoublingrf.pdf': 'C doubling reference — applicable pattern for G doubling',
      'week13packet.pdf': 'Week 13 handout — annotated SWH with embellishment placements',
    },
  },
  {
    slug: 'stage-09',
    number: '09',
    title: 'Grips & Note Changes — S1 Capstone + S2 Bridge',
    semester: 1,
    weeks: 'S1 Week 14 / S2 Week 1',
    coreSkill: 'Grip movement, note-change fluency, semester transition',
    why: 'Grips are the next embellishment family after throws and doublings — the Week 14 introduction gives students something to work on over winter break and a head start on Semester 2. Note Changes is a fluency drill that prepares the hand for Semester 2 repertoire. This stage also serves as the formal S1→S2 transition.',
    objectives: [
      'Executes the grip prep (light grip) cleanly.',
      'Executes a full grip on low A.',
      'Plays the Note Change exercise fluidly across all note pairs.',
      'Has set new goals and a new practice log for Semester 2.',
    ],
    teachingPlan:
      "Introduce grips prep (light grip — two grace notes on low G into the held note). Once clean, move to the full grip. The grip is a foundation for rodins, taorluaths, and birls later; it's worth spending time. Use note changes as a warm-up drill — it moves through every adjacent crossing and tests fluency. At the start of Semester 2, use the Week 2 S2 packet for the practice log / weekly goal sheet; Week 3 S2 reproduces the Spring syllabus.",
    pitfalls: [
      'Grip movement collapses into a throw-like motion.',
      'Skipping the grip prep and going straight to full — almost always produces a muddy grip.',
      'Taking too long a break between S1 and S2 without practice.',
    ],
    checkpoint:
      'Clean low A grip; Note Change exercise played cleanly at tempo across all crossings.',
    fileLabels: {
      'grips-prep.pdf': 'Grips exercise (light grip variant)',
      'week14packet.pdf': 'Week 14 handout (Grips exercise)',
      'notechanges.pdf': 'Note change fluency drill',
      'week2s2packet.pdf': 'Semester 2 practice log / weekly goal sheet',
      'week3s2packet.pdf': 'Semester 2 syllabus re-orientation handout',
    },
  },
  {
    slug: 'stage-10',
    number: '10',
    title: 'Second Tune — The Rowan Tree',
    semester: 2,
    weeks: 'S2 Weeks 2–3',
    coreSkill: 'Second tune, layered arrangement with doublings',
    why: "The Rowan Tree is a classic 3/4 slow march and an excellent second tune: it introduces a triple-meter feel (different from the 4/4 Scots Wha Hae), it has a memorable lyrical melody, and the reduced version keeps the student in familiar territory while the full version adds F, C, and A doublings.",
    objectives: [
      'Plays Rowan Tree (reduced) from memory.',
      'Adds F, C, and A doublings to reach the full arrangement.',
      'Counts and phrases a 3/4 slow march (different from 4/4 Scots Wha Hae).',
    ],
    teachingPlan:
      "The score has three internal sections: full, 'clapping' (for rhythm-only drilling), and reduced. Start with the reduced version. Have the student learn the melody first from the reduced sheet; once memorized in tempo, move to the full version and add doublings note by note. The 'clapping' version is useful if the student loses the pulse — have them clap through the rhythm without playing.",
    pitfalls: [
      'Treating 3/4 like 4/4 — the emphasis is different (ONE two three).',
      'Trying to jump to the full arrangement without memorizing reduced first.',
      'Doublings lengthening the beat — same shortening rule as grace notes.',
    ],
    checkpoint:
      'Rowan Tree reduced from memory in tempo; full version reading cleanly with doublings on F, C, A.',
    fileLabels: {
      'rowantree-score-and-parts.pdf': 'Score + parts (reduced, clapping, full versions)',
    },
  },
  {
    slug: 'stage-11',
    number: '11',
    title: "Third Tune — Mairi's Wedding",
    semester: 2,
    weeks: 'S2 Weeks 4–7',
    coreSkill: 'Third tune, progressive ornamentation, band-style arrangement',
    why: "Mairi's Wedding is the deepest-layered tune in the curriculum. The folder contains roughly a dozen progressive arrangements (v1 through v6, plus band, marked, and lyrics versions). This is the tune where students experience, explicitly, the principle that underlies all three tunes: melody first, ornaments added one layer at a time.",
    objectives: [
      "Plays Mairi's Wedding v1 (simplest) from memory.",
      'Progresses through v2, v3, v4, v5, v6 — each adds ornamentation.',
      'Plays the band arrangement cleanly in an ensemble setting.',
      'Uses the marked version to understand WHERE ornaments are placed and why.',
    ],
    teachingPlan:
      "Start with v1 — simplest arrangement, melody only. Have the student listen to the reference recording to hear the tune. Progress one version at a time: v1 → v2 → v3 → v4 → v5 → v6. Each adds ornamentation that should already be in their technique bank (grace notes, throws, doublings, grips). The marked version is your teacher's reference — annotations show ornament placements. The band and final versions are for ensemble work.",
    pitfalls: [
      'Jumping too far ahead in versions — go one step at a time.',
      'Ornaments adding time to the bar — same shortening rule.',
      "Memorizing early ornaments that won't appear in the final arrangement — compare v1 and v6 side by side.",
      'Treating 6/8 like 3/4.',
    ],
    checkpoint:
      "Mairi's Wedding v3 from memory in tempo; v5 or v6 reading cleanly with the band arrangement.",
    fileLabels: {
      'mairiswedding1.pdf': 'Reference sheet music',
      'mairiswedding1.mp3': 'Reference recording',
      'mairisweddingv2.pdf': 'v2 — first ornamentation layer',
      'mairisweddingv3.pdf': 'v3 — second layer',
      'mairis-weddingv4.pdf': 'v4 — third layer',
      'mairis-weddingv5.pdf': 'v5 — fourth layer',
      'mairis-weddingv6.pdf': 'v6 — fifth layer (heavily ornamented)',
      'mairis-wedding-band.pdf': 'Band ensemble arrangement',
      'mairiswedding-marked.pdf': 'Instructor reference with ornament placements annotated',
    },
  },
  {
    slug: 'stage-12',
    number: '12',
    title: 'Slow Airs — The Skye Boat Song',
    semester: 2,
    weeks: 'S2 Week 8',
    coreSkill: 'Slow air expression, phrasing, sustained steady tone',
    why: "Slow airs test something different from marches: evenness of tone, phrasing, long breath lines. After the technical intensity of Mairi's Wedding, a slow air is a chance for the student to focus on musicality — what makes the bagpipe sing. The Skye Boat Song is well-known, emotionally accessible, and has a simple melody that rewards attention to phrasing.",
    objectives: [
      'Plays Skye Boat v1 (melody only) from memory with even tone.',
      'Adds ornaments in v2 without disrupting phrasing.',
      'Holds long notes steady — drone tone is clear under the melody.',
      'Phrases musically (tension and release across phrases, not note by note).',
    ],
    teachingPlan:
      "Have the student listen to the 45 bpm audio first — this is the slow practice tempo and is the tempo at which the tune actually lives; bagpipe slow airs are slower than most beginners expect. Also listen to the reference recording. Begin with v1 melody only. Focus on long, even tones — the opposite of the tight cuts emphasized in Stage 5. Students drilled on shortened grace notes sometimes play slow airs too clipped — coach them to let the note fully sing. Move to v2 only after v1 phrases are musical. Don't rush this stage even if the ornament list is small.",
    pitfalls: [
      'Playing too fast — most beginners overshoot by 30–50%.',
      "Clipped notes — the habit from Stage 5 doesn't transfer to slow airs.",
      'Rushing through rests — rests are phrasing, not gaps.',
      'Ignoring the drone — evenness of drone tone is half the sound.',
    ],
    checkpoint:
      'Skye Boat v2 from memory, at correct slow tempo, with even phrasing and steady drone.',
    fileLabels: {
      'skyeboat1.pdf': 'Printable sheet — v1',
      'the-skye-boat-song-v2.pdf': 'v2 — with ornaments',
      'skyeboat1.mp3': 'Reference recording',
      'skyeboat-45bpm.m4a': 'Slow-tempo practice audio (45 bpm)',
    },
  },
  {
    slug: 'stage-13',
    number: '13',
    title: 'Advanced — Taorluaths, Wings & Band Repertoire',
    semester: 2,
    weeks: 'S2 Weeks 9–14',
    coreSkill: 'Taorluath introduction, advanced tune repertoire, band-ready material',
    why: "The final stage introduces taorluaths (the next embellishment family after grips) using the McGillivray Rhythmic Fingerwork book as reference. It also brings in advanced and band-specific repertoire: Wings, VFS / Go, Vandals, Go (a University of Idaho fight song), TWOTW (with a harmony part for ensemble), and I Am a Young Man That Lived With My Mother. This stage is performance-oriented — by the end, students can play a full set with the band.",
    objectives: [
      'Executes a basic taorluath from the RF #77, #78, #83, #84 sequence.',
      'Plays Wings (reduced), then Wings, at tempo.',
      'Can perform one band repertoire tune (VFS, TWOTW, or Young Man) for an ensemble.',
      'Ready for a band audition or first gig.',
    ],
    teachingPlan:
      "Introduce taorluaths through the Rhythmic Fingerwork exercises (pages 77–84). Drill slowly — taorluaths have more finger motion than any movement so far. Start Wings with the reduced version — most ornamentation is cut. Move to full Wings only once the reduced is clean. For band repertoire, use VFS (fight song — useful for game-day performances), TWOTW with the harmony part (useful for ensemble work), and Young Man for a sixth tune option. This stage is less structured than earlier stages — tailor it to student goals and upcoming band performances.",
    pitfalls: [
      'Rushing taorluaths — the motion is complex and needs slow drilling for weeks.',
      'Going to full Wings before reduced is secure.',
      'Neglecting ensemble playing — students who only practice solo struggle in band settings.',
    ],
    checkpoint:
      'Basic taorluath from the RF sequence at slow tempo; Wings (reduced) from memory at tempo; one band tune ready for ensemble.',
    fileLabels: {
      'rf.pdf': "McGillivray's Rhythmic Fingerwork — use pages 77–84 for taorluaths",
      'wings-reduced.pdf': 'Wings (reduced) — start here',
      'wings.pdf': 'Wings — full version',
      'vfs.pdf': 'Go, Vandals, Go — University of Idaho fight song',
      'youngman.pdf': 'I Am a Young Man That Lived With My Mother — P/M Willie Ross arrangement',
    },
  },
];

export function getHandouts(slug: string): Handout[] {
  const raw: Handout[] = (manifest as Record<string, Handout[]>)[slug] ?? [];
  const stage = stages.find((s) => s.slug === slug);
  if (!stage) return raw;
  return raw.map((h) => ({ ...h, label: stage.fileLabels?.[h.file] }));
}

export default stages;
