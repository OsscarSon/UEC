/* Automated completeness and parity check for Note V2 -> notebook-sources Markdown + 12-pack ZIP export. */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { readZipBuffer } = require('../tools/lib/simple-zip.cjs');

const root = process.cwd();
const v2Dir = path.join(root, 'data', 'notes-v2');
const outDir = path.join(root, 'notebook-sources');

const checks = [];
function C(name, fn) {
  fn();
  checks.push({ name, status: 'pass' });
}

function asArray(val) {
  if (Array.isArray(val)) return val.filter(x => x !== undefined && x !== null && String(x).trim() !== '');
  if (val !== undefined && val !== null && String(val).trim() !== '') return [val];
  return [];
}

function stripLeadingStepNumber(s) {
  return String(s ?? '').replace(/^\s*\d+[.、)）]\s*/, '').trim();
}

function escapeTableCell(val) {
  return String(val ?? '')
    .replace(/\r?\n+/g, '<br>')
    .replace(/\\[\s\S]|(\|)/g, (m, pipe) => (pipe ? '\\|' : m))
    .trim();
}

function assertContainsText(md, mdFlat, raw, ctx) {
  const s = String(raw ?? '').trim();
  if (!s) return;
  const flatNeedle = s.replace(/\s+/g, ' ');
  assert.ok(
    md.includes(s) || mdFlat.includes(flatNeedle),
    `Missing exported text at ${ctx}: ${s.slice(0, 120)}`
  );
}

function assertExtraPrimitivesExported(obj, knownKeys, md, mdFlat, ctx) {
  if (!obj || typeof obj !== 'object') return;
  for (const [k, v] of Object.entries(obj)) {
    if (knownKeys.has(k) || v === undefined || v === null) continue;
    if (typeof v === 'string' && v.trim()) {
      assertContainsText(md, mdFlat, v, `${ctx}.extra[${k}]`);
    } else if (Array.isArray(v)) {
      for (const item of v) {
        if (typeof item === 'string' && item.trim()) {
          assertContainsText(md, mdFlat, item, `${ctx}.extra[${k}][]`);
        }
      }
    }
  }
}

// 1. Load source JSONs and compiled website bundle (vendor/notes-v2/notes-v2-bundle.js + kb-bundle.js)
const jsonFiles = fs.readdirSync(v2Dir).filter(f => f.endsWith('.json')).sort();
const sourceChapters = jsonFiles.map(f => ({
  file: f,
  data: JSON.parse(fs.readFileSync(path.join(v2Dir, f), 'utf8'))
}));

const kbCtx = { console, window: {} };
kbCtx.window = kbCtx;
vm.createContext(kbCtx);
vm.runInContext(fs.readFileSync(path.join(root, 'vendor', 'knowledge-base', 'kb-bundle.js'), 'utf8'), kbCtx);
const kbBundle = kbCtx.UEC_KNOWLEDGE_BASE;

const v2Ctx = {
  console,
  window: {},
  LESSONS: {},
  BATCH_NOTES: {},
  STUDY_FORMULAS: {}
};
v2Ctx.window = v2Ctx;
vm.createContext(v2Ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'vendor', 'notes-v2', 'notes-v2-bundle.js'), 'utf8'), v2Ctx);

C('Website runtime NOTES_V2 bundle matches canonical data/notes-v2/*.json for all 116 chapters', () => {
  assert.equal(sourceChapters.length, 116, `Expected 116 chapters, got ${sourceChapters.length}`);
  assert.equal(Object.keys(v2Ctx.NOTES_V2).length, 116, 'Website bundle NOTES_V2 count mismatch');
  for (const { file, data } of sourceChapters) {
    assert.ok(v2Ctx.NOTES_V2[data.lessonKey], `Website bundle missing ${data.lessonKey} (${file})`);
    assert.deepEqual(
      JSON.parse(JSON.stringify(v2Ctx.NOTES_V2[data.lessonKey])),
      data,
      `Website NOTES_V2 differs from canonical ${file}; run node tools/build-notes-v2.mjs first`
    );
  }
});

C('All 116 exported chapter MDs losslessly retain tables, prose, LaTeX, conditions, examples, experiments, diagrams, practice, quizzes, pitfalls, and KB provenance', () => {
  const kbById = new Map((kbBundle.entries || []).map(e => [e.id, e]));
  const kbByLessonSection = kbBundle.entriesBySection || {};

  const index = JSON.parse(fs.readFileSync(path.join(outDir, 'index.json'), 'utf8'));
  assert.equal(index.chapters.length, 116);

  let totalTables = 0;
  let totalExamples = 0;
  let totalPractice = 0;
  let totalQuizzes = 0;
  let totalDiagrams = 0;
  let chem03Tables = 0;

  for (const { file, data: ch } of sourceChapters) {
    const subDir = ch.courseCode === 'physics'
      ? 'phys'
      : (ch.courseCode === 'biology'
        ? 'bio'
        : (String(ch.courseCode || '').startsWith('adv_math_') ? 'math' : 'chem'));
    const rel = `${subDir}/${file.replace(/\.json$/, '.md')}`;
    const mdPath = path.join(outDir, rel);
    assert.ok(fs.existsSync(mdPath), `Missing exported markdown ${rel}`);

    const md = fs.readFileSync(mdPath, 'utf8');
    const mdFlat = md.replace(/\s+/g, ' ');
    const pipeLinesText = md
      .split(/\r?\n/)
      .filter(l => /^\|.*\|$/.test(l.trim()))
      .join('\n');

    // No broken placeholders
    assert.ok(!md.includes('[undefined'), `Found "[undefined" leak in ${rel}`);
    assert.ok(!md.includes('[object Object]'), `Found "[object Object]" leak in ${rel}`);
    assert.ok(!/：[ \t]*undefined\b/.test(md), `Found "undefined" value leak in ${rel}`);

    // Chapter header & overview metadata
    assertContainsText(md, mdFlat, ch.title, `${file}:title`);
    assertContainsText(md, mdFlat, ch.bookCitation, `${file}:bookCitation`);
    if (ch.syllabus) assertContainsText(md, mdFlat, ch.syllabus, `${file}:syllabus`);
    if (ch.chapterOverview?.summary) {
      assertContainsText(md, mdFlat, ch.chapterOverview.summary, `${file}:overview.summary`);
    }
    for (const b of ch.chapterOverview?.conceptTree || []) {
      assertContainsText(md, mdFlat, b.branch, `${file}:conceptTree.branch`);
      for (const it of b.items || []) assertContainsText(md, mdFlat, it, `${file}:conceptTree.item`);
    }
    for (const p of ch.paperFocus || []) assertContainsText(md, mdFlat, p, `${file}:paperFocus`);
    for (const wf of ch.solvingWorkflow || []) {
      if (wf && typeof wf === 'object') {
        if (wf.title) assertContainsText(md, mdFlat, wf.title, `${file}:solvingWorkflow.title`);
        if (wf.action) assertContainsText(md, mdFlat, wf.action, `${file}:solvingWorkflow.action`);
        if (wf.check) assertContainsText(md, mdFlat, wf.check, `${file}:solvingWorkflow.check`);
      } else {
        assertContainsText(md, mdFlat, stripLeadingStepNumber(wf) || wf, `${file}:solvingWorkflow`);
      }
    }
    for (const qt of ch.questionTypes || []) assertContainsText(md, mdFlat, qt, `${file}:questionTypes`);
    for (const sn of ch.scoringNotes || []) assertContainsText(md, mdFlat, sn, `${file}:scoringNotes`);
    for (const pp of ch.pastPapers || []) {
      if (pp && typeof pp === 'object') {
        if (pp.model) assertContainsText(md, mdFlat, pp.model, `${file}:pastPapers.model`);
        if (pp.qno) assertContainsText(md, mdFlat, pp.qno, `${file}:pastPapers.qno`);
        if (pp.hint) assertContainsText(md, mdFlat, pp.hint, `${file}:pastPapers.hint`);
        if (pp.url) assertContainsText(md, mdFlat, pp.url, `${file}:pastPapers.url`);
      }
    }
    for (const v of ch.vid || []) {
      if (v && typeof v === 'object') {
        if (v.t) assertContainsText(md, mdFlat, v.t, `${file}:vid.t`);
        if (v.q) assertContainsText(md, mdFlat, v.q, `${file}:vid.q`);
      }
    }
    assertExtraPrimitivesExported(
      ch,
      new Set([
        'lessonKey', 'courseCode', 'subject', 'chapter', 'title', 'syllabus',
        'bookId', 'bookCitation', 'examScopes', 'chapterOverview', 'paperFocus',
        'solvingWorkflow', 'questionTypes', 'scoringNotes', 'pastPapers', 'vid', 'sections'
      ]),
      md,
      mdFlat,
      file
    );

    // Sections
    for (const s of ch.sections || []) {
      const ctx = `${file}:${s.id}`;
      assertContainsText(md, mdFlat, s.id, `${ctx}:id`);
      assertContainsText(md, mdFlat, s.t, `${ctx}:t`);

      // Anchor
      const a = s.anchor || {};
      if (a.pages) assertContainsText(md, mdFlat, a.pages, `${ctx}:anchor.pages`);
      if (a.syllabus) assertContainsText(md, mdFlat, a.syllabus, `${ctx}:anchor.syllabus`);
      if (a.examWeight) assertContainsText(md, mdFlat, a.examWeight, `${ctx}:anchor.examWeight`);
      for (const tm of asArray(a.terms)) assertContainsText(md, mdFlat, tm, `${ctx}:anchor.terms`);
      for (const pr of asArray(a.prerequisites)) assertContainsText(md, mdFlat, pr, `${ctx}:anchor.prerequisites`);
      for (const gl of asArray(a.goals)) assertContainsText(md, mdFlat, gl, `${ctx}:anchor.goals`);
      assertExtraPrimitivesExported(a, new Set(['pages', 'syllabus', 'examScopes', 'examWeight', 'terms', 'prerequisites', 'goals']), md, mdFlat, `${ctx}:anchor`);

      // Concepts + Tables
      for (const c of s.concepts || []) {
        assertContainsText(md, mdFlat, c.title, `${ctx}:concept.title`);
        if (c.pageRef) assertContainsText(md, mdFlat, c.pageRef, `${ctx}:concept.pageRef`);
        for (const bp of asArray(c.body)) assertContainsText(md, mdFlat, bp, `${ctx}:concept.body`);
        if (c.takeaway) assertContainsText(md, mdFlat, c.takeaway, `${ctx}:concept.takeaway`);
        assertExtraPrimitivesExported(c, new Set(['kind', 'title', 'pageRef', 'body', 'table', 'tables', 'columns', 'rows', 'takeaway']), md, mdFlat, `${ctx}:concept`);

        const tbls = c.table
          ? [c.table]
          : (Array.isArray(c.tables)
            ? c.tables
            : ((Array.isArray(c.columns) || Array.isArray(c.rows))
              ? [{ headers: c.columns || [], rows: c.rows || [] }]
              : []));
        for (const tbl of tbls) {
          totalTables += 1;
          if (file === 'chem03.json') chem03Tables += 1;
          const headers = tbl.headers || tbl.columns || [];
          for (const h of headers) {
            const escH = escapeTableCell(h);
            if (escH) assert.ok(pipeLinesText.includes(escH), `Missing table header "${escH}" in ${ctx}`);
          }
          for (const row of tbl.rows || []) {
            for (const cell of Array.isArray(row) ? row : [row]) {
              const escC = escapeTableCell(cell);
              if (escC) assert.ok(pipeLinesText.includes(escC), `Missing table cell "${escC}" in ${ctx}`);
            }
          }
        }
      }

      // Diagrams
      for (const d of [...asArray(s.diagrams), ...asArray(s.figs)]) {
        totalDiagrams += 1;
        if (Array.isArray(d)) {
          if (d[0]) assertContainsText(md, mdFlat, d[0], `${ctx}:fig.src`);
          if (d[1]) assertContainsText(md, mdFlat, d[1], `${ctx}:fig.caption`);
        } else if (d && typeof d === 'object') {
          if (d.src) assertContainsText(md, mdFlat, d.src, `${ctx}:diagram.src`);
          if (d.title) assertContainsText(md, mdFlat, d.title, `${ctx}:diagram.title`);
          if (d.caption) assertContainsText(md, mdFlat, d.caption, `${ctx}:diagram.caption`);
          if (d.alt) assertContainsText(md, mdFlat, d.alt, `${ctx}:diagram.alt`);
          if (d.pageRef) assertContainsText(md, mdFlat, d.pageRef, `${ctx}:diagram.pageRef`);
        }
      }

      // Formulas (LaTeX + plain + conditions + note)
      for (const f of s.formulas || []) {
        assertContainsText(md, mdFlat, f.title, `${ctx}:formula.title`);
        if (f.pageRef) assertContainsText(md, mdFlat, f.pageRef, `${ctx}:formula.pageRef`);
        if (f.tex) {
          assertContainsText(md, mdFlat, f.tex, `${ctx}:formula.tex`);
          assert.ok(md.includes('$$'), `Missing LaTeX display fence in ${ctx}`);
        }
        if (f.plain && String(f.plain).trim() !== String(f.tex || '').trim()) {
          assertContainsText(md, mdFlat, f.plain, `${ctx}:formula.plain`);
        }
        if (f.conditions) assertContainsText(md, mdFlat, f.conditions, `${ctx}:formula.conditions`);
        if (f.note) assertContainsText(md, mdFlat, f.note, `${ctx}:formula.note`);
        assertExtraPrimitivesExported(f, new Set(['title', 'tex', 'plain', 'conditions', 'pageRef', 'note']), md, mdFlat, `${ctx}:formula`);
      }

      // Pitfalls
      for (const p of s.pitfalls || []) {
        assertContainsText(md, mdFlat, p.title, `${ctx}:pitfall.title`);
        if (p.wrong) assertContainsText(md, mdFlat, p.wrong, `${ctx}:pitfall.wrong`);
        if (p.diagnosis) assertContainsText(md, mdFlat, p.diagnosis, `${ctx}:pitfall.diagnosis`);
        if (p.right) assertContainsText(md, mdFlat, p.right, `${ctx}:pitfall.right`);
        if (p.checkRule) assertContainsText(md, mdFlat, p.checkRule, `${ctx}:pitfall.checkRule`);
        assertExtraPrimitivesExported(p, new Set(['title', 'pageRef', 'wrong', 'diagnosis', 'right', 'checkRule']), md, mdFlat, `${ctx}:pitfall`);
      }

      // Examples
      for (const ex of s.examples || []) {
        totalExamples += 1;
        if (ex.label) assertContainsText(md, mdFlat, ex.label, `${ctx}:example.label`);
        if (ex.title) assertContainsText(md, mdFlat, ex.title, `${ctx}:example.title`);
        if (ex.problem) assertContainsText(md, mdFlat, ex.problem, `${ctx}:example.problem`);
        if (ex.prompt) assertContainsText(md, mdFlat, ex.prompt, `${ctx}:example.prompt`);
        if (ex.given) assertContainsText(md, mdFlat, ex.given, `${ctx}:example.given`);
        for (const cl of asArray(ex.clues)) assertContainsText(md, mdFlat, cl, `${ctx}:example.clues`);
        if (ex.thought) assertContainsText(md, mdFlat, ex.thought, `${ctx}:example.thought`);
        if (ex.strategy) assertContainsText(md, mdFlat, ex.strategy, `${ctx}:example.strategy`);
        if (ex.principle) assertContainsText(md, mdFlat, ex.principle, `${ctx}:example.principle`);
        for (const st of asArray(ex.steps)) {
          assertContainsText(md, mdFlat, stripLeadingStepNumber(st) || st, `${ctx}:example.steps`);
        }
        if (ex.answer || ex.ans) assertContainsText(md, mdFlat, ex.answer || ex.ans, `${ctx}:example.answer`);
        for (const mp of asArray(ex.markingPoints)) assertContainsText(md, mdFlat, mp, `${ctx}:example.markingPoints`);
        if (ex.verification) assertContainsText(md, mdFlat, ex.verification, `${ctx}:example.verification`);
        if (ex.pitfall) assertContainsText(md, mdFlat, ex.pitfall, `${ctx}:example.pitfall`);
        if (ex.takeaway) assertContainsText(md, mdFlat, ex.takeaway, `${ctx}:example.takeaway`);
        assertExtraPrimitivesExported(
          ex,
          new Set([
            'label', 'title', 'tier', 'tierLabel', 'tag', 'pageRef', 'problem', 'prompt',
            'given', 'clues', 'thought', 'strategy', 'principle', 'steps', 'answer', 'ans',
            'markingPoints', 'verification', 'pitfall', 'takeaway'
          ]),
          md,
          mdFlat,
          `${ctx}:example`
        );
      }

      // Practice & Quiz
      const checkQ = (q, qCtx) => {
        if (q.id) assertContainsText(md, mdFlat, q.id, `${qCtx}:id`);
        assertContainsText(md, mdFlat, q.q || q.prompt, `${qCtx}:q`);
        for (const opt of q.options || []) assertContainsText(md, mdFlat, opt, `${qCtx}:options`);
        if (q.correctOption) assertContainsText(md, mdFlat, q.correctOption, `${qCtx}:correctOption`);
        if (q.hint) assertContainsText(md, mdFlat, q.hint, `${qCtx}:hint`);
        for (const cl of asArray(q.clues || q.analysis)) assertContainsText(md, mdFlat, cl, `${qCtx}:clues`);
        if (q.thought) assertContainsText(md, mdFlat, q.thought, `${qCtx}:thought`);
        if (q.given) assertContainsText(md, mdFlat, q.given, `${qCtx}:given`);
        if (q.method || q.strategy) assertContainsText(md, mdFlat, q.method || q.strategy, `${qCtx}:method`);
        if (q.principle) assertContainsText(md, mdFlat, q.principle, `${qCtx}:principle`);
        for (const st of asArray(q.steps)) {
          assertContainsText(md, mdFlat, stripLeadingStepNumber(st) || st, `${qCtx}:steps`);
        }
        assertContainsText(md, mdFlat, q.ans || q.answer, `${qCtx}:ans`);
        for (const mp of asArray(q.markingPoints)) assertContainsText(md, mdFlat, mp, `${qCtx}:markingPoints`);
        if (q.verification) assertContainsText(md, mdFlat, q.verification, `${qCtx}:verification`);
        if (q.pitfall) assertContainsText(md, mdFlat, q.pitfall, `${qCtx}:pitfall`);
        if (q.takeaway) assertContainsText(md, mdFlat, q.takeaway, `${qCtx}:takeaway`);
        assertExtraPrimitivesExported(
          q,
          new Set([
            'id', 'tier', 'tierLabel', 'examStyle', 'type', 'q', 'prompt', 'problem',
            'options', 'correctOption', 'given', 'hint', 'clues', 'analysis', 'thought',
            'method', 'strategy', 'principle', 'steps', 'ans', 'answer', 'markingPoints',
            'verification', 'pitfall', 'takeaway'
          ]),
          md,
          mdFlat,
          qCtx
        );
      };

      for (const q of s.practice || []) {
        totalPractice += 1;
        checkQ(q, `${ctx}:practice:${q.id}`);
      }
      for (const cs of s.cheatSheet || []) assertContainsText(md, mdFlat, cs, `${ctx}:cheatSheet`);
      if (s.quiz) {
        totalQuizzes += 1;
        checkQ(s.quiz, `${ctx}:quiz`);
      }

      // KB entries
      const seenKb = new Set();
      const kbMatches = [];
      for (const id of s.kbEntryIds || []) {
        const e = kbById.get(id);
        if (e && !seenKb.has(e.id)) {
          seenKb.add(e.id);
          kbMatches.push(e);
        }
      }
      for (const e of kbByLessonSection[`${ch.lessonKey}/${s.id}`] || []) {
        if (!seenKb.has(e.id)) {
          seenKb.add(e.id);
          kbMatches.push(e);
        }
      }
      for (const k of kbMatches) {
        assertContainsText(md, mdFlat, k.shortTitle, `${ctx}:kb.shortTitle`);
        assertContainsText(md, mdFlat, k.page, `${ctx}:kb.page`);
        assertContainsText(md, mdFlat, k.title, `${ctx}:kb.title`);
        assertContainsText(md, mdFlat, k.summary, `${ctx}:kb.summary`);
        if (k.tex) assertContainsText(md, mdFlat, k.tex, `${ctx}:kb.tex`);
        for (const pt of asArray(k.points)) assertContainsText(md, mdFlat, pt, `${ctx}:kb.points`);
      }
    }
  }

  assert.equal(chem03Tables, 5, `Expected 5 tables in chem03.json/chem03.md, got ${chem03Tables}`);
  console.log(
    `Export audit verified 116 chapters: ${totalTables} tables (incl. 5 in chem03), ${totalDiagrams} diagrams, ${totalExamples} worked examples, ${totalPractice} practice Qs, ${totalQuizzes} quizzes.`
  );
});

C('All 12 three-year subject MD bundles contain exact chapter sets and verbatim chapter Markdown', () => {
  const expectedBundles = [
    ['chem-s1', 'chemistry', 1, 16, 16],
    ['chem-s2', 'chemistry', 17, 25, 9],
    ['chem-s3', 'chemistry', 26, 35, 10],
    ['phys-s1', 'physics', 1, 11, 11],
    ['phys-s2', 'physics', 12, 20, 9],
    ['phys-s3', 'physics', 21, 27, 7],
    ['bio-s1', 'biology', 1, 9, 9],
    ['bio-s2', 'biology', 10, 16, 7],
    ['bio-s3', 'biology', 17, 19, 3],
    ['math-s1', 'adv_math', 1, 13, 13],
    ['math-s2', 'adv_math', 14, 27, 14],
    ['math-s3', 'adv_math', 28, 35, 8]
  ];

  const index = JSON.parse(fs.readFileSync(path.join(outDir, 'index.json'), 'utf8'));
  assert.equal(index.bundles.length, 12);

  let bundledChapterSum = 0;
  for (const [id, subjPrefix, minCh, maxCh, count] of expectedBundles) {
    const bundlePath = path.join(outDir, 'bundles', `${id}.md`);
    assert.ok(fs.existsSync(bundlePath), `Missing bundle ${id}.md`);
    const bundleMd = fs.readFileSync(bundlePath, 'utf8');
    const meta = index.bundles.find(b => b.id === id);
    assert.ok(meta && meta.chapters === count, `Bundle ${id} chapter count mismatch`);

    const subset = sourceChapters
      .filter(({ data: ch }) => {
        const okSubj = subjPrefix === 'adv_math'
          ? String(ch.courseCode || '').startsWith('adv_math_')
          : ch.courseCode === subjPrefix;
        return okSubj && ch.chapter >= minCh && ch.chapter <= maxCh;
      })
      .sort((a, z) => Number(a.data.chapter) - Number(z.data.chapter));
    assert.equal(subset.length, count, `Source subset mismatch for ${id}`);

    let prevPos = -1;
    for (const { file, data: ch } of subset) {
      const subDir = ch.courseCode === 'physics'
        ? 'phys'
        : (ch.courseCode === 'biology'
          ? 'bio'
          : (String(ch.courseCode || '').startsWith('adv_math_') ? 'math' : 'chem'));
      const chMd = fs.readFileSync(path.join(outDir, subDir, file.replace(/\.json$/, '.md')), 'utf8');
      const idx = bundleMd.indexOf(chMd);
      assert.ok(idx > prevPos, `Bundle ${id}.md missing or out-of-order verbatim content for ${file}`);
      prevPos = idx;
      bundledChapterSum += 1;
    }
  }
  assert.equal(bundledChapterSum, 116, '12 bundles must cover all 116 chapters');
});

C('ZIP archive packages all 12 regenerated bundle MD files with valid CRC-32 and byte-for-byte parity', () => {
  const index = JSON.parse(fs.readFileSync(path.join(outDir, 'index.json'), 'utf8'));
  assert.ok(index.bundleZip && index.bundleZip.path, 'index.json missing bundleZip metadata');

  const zipPath = path.join(outDir, index.bundleZip.path);
  assert.ok(fs.existsSync(zipPath), `Missing ZIP archive ${index.bundleZip.path}`);

  const zipBuf = fs.readFileSync(zipPath);
  const parsed = readZipBuffer(zipBuf);
  const expectedNames = [
    'chem-s1.md', 'chem-s2.md', 'chem-s3.md',
    'phys-s1.md', 'phys-s2.md', 'phys-s3.md',
    'bio-s1.md', 'bio-s2.md', 'bio-s3.md',
    'math-s1.md', 'math-s2.md', 'math-s3.md'
  ];

  assert.deepEqual(parsed.map(e => e.name), expectedNames, 'ZIP file list mismatch');
  for (const entry of parsed) {
    const diskBuf = fs.readFileSync(path.join(outDir, 'bundles', entry.name));
    assert.equal(Buffer.compare(entry.data, diskBuf), 0, `ZIP content mismatch for ${entry.name}`);
  }
  console.log(`ZIP integrity verified: ${index.bundleZip.path} (${zipBuf.length} bytes, ${parsed.length} files).`);
});

for (const c of checks) console.log(`PASS: ${c.name}`);
console.log(`ALL ${checks.length} NOTEBOOK-PACK COMPLETENESS CHECKS PASSED.`);
