'use strict';

/**
 * One-time typography migration for existing article TSX files.
 *
 * Uses the SAME implementation as the server renderer (lib/typography.js in
 * the Flowise repo) — there is no second parser here. It rewrites only the
 * HTML inside JS string/template literals, then proves the migration is
 * typography-only:
 *
 *   - text content before/after must be identical (whitespace and em/en dash
 *     normalisation excepted) — zero wording/claim/citation changes;
 *   - every tag must still parse, and every non-void element must balance;
 *   - a split can never land inside a tag because the splitter works on tokens.
 *
 * Usage:
 *   node scripts/format-article-typography.cjs            # dry run + report
 *   node scripts/format-article-typography.cjs --write    # apply
 *
 * Module path: TYPOGRAPHY_MODULE env var, or FLOWISE_DIR/lib/typography.js,
 * or D:/Ayman/Flowise/lib/typography.js.
 */

const fs = require('fs');
const path = require('path');

const REPO_ROOT = path.resolve(__dirname, '..');
const BLOG_ROOT = path.join(REPO_ROOT, 'src', 'pages', 'blog');
const MODULE_PATH = process.env.TYPOGRAPHY_MODULE
  || path.join(process.env.FLOWISE_DIR || 'D:/Ayman/Flowise', 'lib', 'typography.js');

const typo = require(MODULE_PATH);
const WRITE = process.argv.includes('--write');

const HTML_HINT = /<(?:p|h[1-6]|ul|ol|li|blockquote|table|div)\b/i;

// Only rewrite literals that contain a complete block element. JSX files often
// hold single fragments ("<p>", "</p>") in props; those are not article bodies
// and must never be touched.
function hasCompleteBlock(html) {
  return /<(p|h[1-6]|ul|ol|blockquote|table|div)\b[^>]*>[\s\S]*?<\/\1>/i.test(html);
}

// ── literal scanner ──────────────────────────────────────────────────────────

function scanLiterals(source) {
  const literals = [];
  let i = 0;

  while (i < source.length) {
    const ch = source[i];

    if (ch === '/' && source[i + 1] === '/') {
      const nl = source.indexOf('\n', i);
      i = nl === -1 ? source.length : nl + 1;
      continue;
    }
    if (ch === '/' && source[i + 1] === '*') {
      const end = source.indexOf('*/', i + 2);
      i = end === -1 ? source.length : end + 2;
      continue;
    }

    if (ch === '"' || ch === "'" || ch === '`') {
      const quote = ch;
      const start = i;
      i += 1;
      let closed = false;
      let interpolated = false;

      while (i < source.length) {
        const c = source[i];
        if (c === '\\') {
          i += 2;
          continue;
        }
        if (quote === '`' && c === '$' && source[i + 1] === '{') {
          interpolated = true;
          // Skip the interpolation expression so a quote inside it cannot end
          // the literal early. Balanced-brace scan.
          let depth = 0;
          i += 1;
          while (i < source.length) {
            if (source[i] === '{') depth += 1;
            else if (source[i] === '}') {
              depth -= 1;
              if (depth === 0) { i += 1; break; }
            }
            i += 1;
          }
          continue;
        }
        if (c === quote) {
          closed = true;
          i += 1;
          break;
        }
        i += 1;
      }

      if (closed) {
        const raw = source.slice(start, i);
        literals.push({ start, end: i, quote, raw, interpolated });
      }
      continue;
    }

    i += 1;
  }

  return literals;
}

function decodeLiteral(raw, quote) {
  const inner = raw.slice(1, -1);
  return inner.replace(/\\(u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|[\s\S])/g, (m, esc) => {
    switch (esc[0]) {
      case 'n': return '\n';
      case 'r': return '\r';
      case 't': return '\t';
      case 'b': return '\b';
      case 'f': return '\f';
      case 'v': return '\v';
      case '0': return '\0';
      case 'u': return String.fromCharCode(parseInt(esc.slice(1), 16));
      case 'x': return String.fromCharCode(parseInt(esc.slice(1), 16));
      case '\n': return '';
      case '\r': return '';
      default: return esc;
    }
  });
}

function encodeLiteral(text, quote) {
  const body = text.replace(/\r\n?/g, '\n');
  if (quote === '`') {
    return '`' + body
      .replace(/\\/g, '\\\\')
      .replace(/`/g, '\\`')
      .replace(/\$\{/g, '\\${')
      .replace(/\u2028/g, '\\u2028')
      .replace(/\u2029/g, '\\u2029') + '`';
  }
  return quote + body
    .replace(/\\/g, '\\\\')
    .replace(new RegExp('\\' + quote, 'g'), '\\' + quote)
    .replace(/\n/g, '\\n')
    .replace(/\r/g, '\\r')
    .replace(/\t/g, '\\t') + quote;
}

// ── typography-only proof ────────────────────────────────────────────────────

function normalisedText(html) {
  return typo.normalizeDashText(typo.textOfTokens(typo.tokenize(html)))
    .replace(/\s+/g, ' ')
    .trim();
}

function tagProblem(html) {
  const tokens = typo.tokenize(html);
  const tags = tokens.filter(t => t.type === 'tag');
  for (const t of tags) {
    if (!/^<\/?[A-Za-z][^>]*>$/.test(t.raw)) return `malformed tag: ${t.raw.slice(0, 60)}`;
  }

  const stack = [];
  const voidTags = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
  for (const t of tags) {
    const m = t.raw.match(/^<\s*(\/?)\s*([A-Za-z][\w:-]*)/);
    if (!m) continue;
    const closing = Boolean(m[1]);
    const name = m[2].toLowerCase();
    if (voidTags.has(name)) continue;
    if (closing) {
      const at = stack.lastIndexOf(name);
      if (at === -1) return `unexpected closing </${name}>`;
      stack.length = at;
    } else if (!/\/\s*>$/.test(t.raw)) {
      stack.push(name);
    }
  }
  if (stack.length) return `unclosed <${stack[stack.length - 1]}>`;
  return null;
}

// ── per-file migration ───────────────────────────────────────────────────────

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(p));
    // Generated articles are the `*-article.tsx` files. Every other page under
    // src/pages/blog is hand-written JSX (no HTML string body) and is reported
    // as SKIP rather than parsed.
    else if (entry.name.endsWith('-article.tsx')) out.push(p);
  }
  return out;
}

function processFile(file) {
  const source = fs.readFileSync(file, 'utf8');
  const literals = scanLiterals(source);
  const edits = [];
  let scanned = 0;
  let changed = 0;
  let skipped = 0;
  let failures = [];

  for (const lit of literals) {
    if (!HTML_HINT.test(lit.raw)) continue;
    scanned += 1;

    if (lit.interpolated) {
      skipped += 1;
      failures.push('template literal contains ${...}; left untouched');
      continue;
    }

    const html = decodeLiteral(lit.raw, lit.quote);
    if (!hasCompleteBlock(html)) {
      skipped += 1;
      continue;
    }
    const formatted = typo.formatArticleHtml(html);

    if (formatted === html) continue;

    const beforeText = normalisedText(html);
    const afterText = normalisedText(formatted);
    if (beforeText !== afterText) {
      failures.push('text content changed (wording/claim/citation) — refusing');
      continue;
    }

    const problem = tagProblem(formatted);
    if (problem) {
      failures.push(`tag integrity: ${problem}`);
      continue;
    }

    edits.push({ start: lit.start, end: lit.end, value: encodeLiteral(formatted, lit.quote) });
    changed += 1;
  }

  let output = source;
  for (const edit of edits.sort((a, b) => b.start - a.start)) {
    output = output.slice(0, edit.start) + edit.value + output.slice(edit.end);
  }

  return {
    file: path.relative(REPO_ROOT, file).replace(/\\/g, '/'),
    scanned,
    changed,
    skipped,
    failures,
    status: failures.length ? 'FAIL' : changed ? 'PASS (changed)' : scanned ? 'PASS (no-op)' : 'SKIP (JSX/no HTML literals)',
    output,
    source
  };
}

function firstDiffLine(a, b) {
  const la = a.split(/\r?\n/);
  const lb = b.split(/\r?\n/);
  const max = Math.max(la.length, lb.length);
  for (let i = 0; i < max; i += 1) {
    if (la[i] !== lb[i]) return i + 1;
  }
  return 0;
}

const files = walk(BLOG_ROOT);
const results = files.map(processFile);
const failed = results.filter(r => r.status === 'FAIL');

console.log('file'.padEnd(72) + 'lit  chg  skip  status');
console.log('-'.repeat(110));
for (const r of results) {
  console.log(`${r.file.padEnd(72)}${String(r.scanned).padEnd(5)}${String(r.changed).padEnd(5)}${String(r.skipped).padEnd(6)}${r.status}`);
  for (const f of r.failures) console.log(`    ! ${f}`);
  if (r.changed) console.log(`    first changed line: ${firstDiffLine(r.source, r.output)}`);
}

if (WRITE) {
  for (const r of results) {
    if (r.output !== r.source) fs.writeFileSync(path.join(REPO_ROOT, r.file), r.output, 'utf8');
  }
  console.log(`\nwrote ${results.filter(r => r.output !== r.source).length} file(s)`);
} else {
  console.log('\n(dry run — pass --write to apply)');
}

process.exit(failed.length ? 1 : 0);
