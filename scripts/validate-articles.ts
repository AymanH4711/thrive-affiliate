#!/usr/bin/env node
// Reusable validator for generated/revised blog articles.
// No external dependencies. Run with:
//   node --experimental-strip-types scripts/validate-articles.ts [file-or-dir ...]
// With no arguments it scans every .tsx file under src/pages/blog.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

interface Failure {
  rule: string;
  line: number;
  message: string;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const REPO_ROOT = resolve(__dirname, '..');
const BLOG_ROOT = join(REPO_ROOT, 'src', 'pages', 'blog');

function lineOf(source: string, index: number): number {
  return source.slice(0, Math.max(0, index)).split('\n').length;
}

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      walk(full, out);
    } else {
      out.push(full);
    }
  }
  return out;
}

function collectFiles(args: string[]): string[] {
  if (args.length === 0) {
    if (!existsSync(BLOG_ROOT)) return [];
    return walk(BLOG_ROOT)
      .filter((file) => file.endsWith('.tsx'))
      .sort();
  }

  const files: string[] = [];
  for (const arg of args) {
    const target = resolve(process.cwd(), arg);
    if (!existsSync(target)) {
      console.error(`Not found: ${arg}`);
      process.exitCode = 1;
      continue;
    }
    if (statSync(target).isDirectory()) {
      walk(target, files);
    } else {
      files.push(target);
    }
  }
  return files
    .filter((file) => file.endsWith('.tsx') || file.endsWith('.ts'))
    .sort();
}

function validateFile(file: string): Failure[] {
  const source = readFileSync(file, 'utf8');
  const failures: Failure[] = [];

  const add = (rule: string, index: number, message: string): void => {
    failures.push({ rule, line: lineOf(source, index), message });
  };

  const addAll = (rule: string, regex: RegExp, describe: (match: RegExpExecArray) => string): void => {
    regex.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(source)) !== null) {
      add(rule, match.index, describe(match));
      if (match[0].length === 0) regex.lastIndex += 1;
    }
  };

  // 1. Trailing-space keys ("intro ": ...) and attributes (target="_blank " ...).
  addAll(
    'trailing-space-key',
    /["']([A-Za-z0-9_-]+) ["']\s*:/g,
    (m) => `object key has trailing space: ${m[0].trim()}`,
  );
  addAll(
    'trailing-space-attribute',
    /\b[A-Za-z_:][\w:.-]*\s*=\s*(?:"([^"\n]*\s)"|'([^'\n]*\s)'|`([^`\n]*\s)`)/g,
    (m) => `attribute value has trailing whitespace: ${m[0].replace(/\s+/g, ' ').slice(0, 100)}`,
  );
  addAll(
    'malformed-attribute-spacing',
    /\b(?:class|className|href|src|target|rel|title|alt|loading|id|width|height|type|role)=\s+["'`]/g,
    (m) => `space between attribute name and value: ${m[0]}`,
  );
  addAll(
    'trailing-space-field',
    /\b(?:category|articleType|rel|readTime)\s*:\s*(["'`])([^"'`\n]*\s)\1/g,
    (m) => `field value has trailing whitespace: ${m[0].slice(0, 100)}`,
  );

  // 2. Broken closing tags.
  addAll(
    'broken-tag',
    /\/ >|<\/[A-Za-z0-9]+\s+>/g,
    (m) => `malformed closing tag: ${m[0]}`,
  );

  // 3. Duplicate citation IDs in the citations array.
  const citationsMatch = /const\s+citations\s*(?::\s*[^=]+)?=\s*\[/.exec(source);
  if (citationsMatch) {
    const start = citationsMatch.index;
    const endMarker = source.indexOf('\n];', start);
    const block = endMarker === -1 ? source.slice(start) : source.slice(start, endMarker);
    const seen = new Map<string, number>();
    const idRegex = /["']?id\s*["']?\s*:\s*(["'`])([^"'`]+)\1/g;
    let idMatch: RegExpExecArray | null;
    while ((idMatch = idRegex.exec(block)) !== null) {
      const id = idMatch[2];
      const absoluteIndex = start + idMatch.index;
      if (seen.has(id)) {
        add('duplicate-citation-id', absoluteIndex, `duplicate citation id "${id}" (first used on line ${seen.get(id)})`);
      } else {
        seen.set(id, lineOf(source, absoluteIndex));
      }
    }
  }

  // 4. Placeholder / LLM-failure phrases.
  addAll(
    'placeholder-phrase',
    /provided text|lacks any specific findings|Client Challenge|See source/g,
    (m) => `placeholder phrase found: "${m[0]}"`,
  );

  // 5. URLs ending in ")" or trailing whitespace.
  const urlRegex = /https?:\/\/[^\s"'`<>]+/g;
  let urlMatch: RegExpExecArray | null;
  while ((urlMatch = urlRegex.exec(source)) !== null) {
    const url = urlMatch[0];
    if (url.endsWith(')')) {
      add('url-trailing-paren', urlMatch.index, `URL ends with "): ${url}`);
    }
    const after = source.slice(urlMatch.index + url.length);
    if (/^[ \t]+["'`]/.test(after)) {
      add('url-trailing-whitespace', urlMatch.index, `URL has trailing whitespace before closing quote: ${url}`);
    }
  }

  // 6. Referenced local images must exist under public/.
  const imageRegex = /\/images\/[^\s"'`<>)\\]+/g;
  const checkedImages = new Set<string>();
  let imageMatch: RegExpExecArray | null;
  while ((imageMatch = imageRegex.exec(source)) !== null) {
    if (/[$`{}]/.test(imageMatch[0])) continue;
    const clean = imageMatch[0].split(/[?#]/)[0];
    if (checkedImages.has(clean)) continue;
    checkedImages.add(clean);
    const diskPath = join(REPO_ROOT, 'public', clean.replace(/^\//, ''));
    if (!existsSync(diskPath)) {
      add('missing-image', imageMatch.index, `referenced image does not exist: public${clean}`);
    }
  }

  // 7. Explicit marker for an evidence rating that still needs human review.
  addAll(
    'evidence-review-pending',
    /TODO-REVIEW-EVIDENCE/g,
    () => 'article still contains TODO-REVIEW-EVIDENCE; confirm the evidence rating and remove the marker before publishing',
  );

  // 8. "Best ..." keyword-stuffed titles.
  addAll(
    'best-title',
    /\btitle\s*[:=]\s*(["'`])\s*Best\s+([^"'`\n]*)\1/g,
    (m) => `title starts with keyword-stuffed "Best": ${m[0].replace(/\s+/g, ' ').slice(0, 110)}`,
  );

  return failures;
}

const files = collectFiles(process.argv.slice(2));
if (files.length === 0) {
  console.error('No article files found to validate.');
  process.exit(1);
}

let totalFailures = 0;
for (const file of files) {
  const failures = validateFile(file);
  const rel = relative(REPO_ROOT, file) || file;
  if (failures.length === 0) {
    console.log(`PASS ${rel}`);
    continue;
  }
  totalFailures += failures.length;
  console.log(`FAIL ${rel} (${failures.length})`);
  for (const failure of failures) {
    console.log(`  ${rel}:${failure.line} [${failure.rule}] ${failure.message}`);
  }
}

console.log(`\nChecked ${files.length} file(s): ${totalFailures} failure(s).`);
process.exit(totalFailures > 0 ? 1 : 0);
