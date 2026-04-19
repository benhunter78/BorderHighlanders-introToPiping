#!/usr/bin/env node
// Converts the instructor guide .docx into HTML we can render in Astro.
import fs from 'node:fs';
import path from 'node:path';
import mammoth from 'mammoth';

const ROOT = path.resolve(new URL('..', import.meta.url).pathname);
const src = path.join(ROOT, 'public/instructor/instructor-guide.docx');
const dstHtml = path.join(ROOT, 'src/content/instructor-guide.html');
const dstText = path.join(ROOT, 'src/content/instructor-guide.txt');

const result = await mammoth.convertToHtml({ path: src });
const textResult = await mammoth.extractRawText({ path: src });

fs.writeFileSync(dstHtml, result.value);
fs.writeFileSync(dstText, textResult.value);
console.log(`Instructor guide: ${result.value.length} chars HTML, ${textResult.value.length} chars text.`);
if (result.messages.length) console.log('Messages:', result.messages.slice(0, 5));
