/* Verification suite for Note V2 schema (35 Chem + 27 Phys + 35 Math + 19 Bio = 116 chapters), KaTeX expressions, SVG diagrams, Knowledge Base bundles, UI cleanup, and runtime hooks. */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = process.cwd();
const checks = [];
function C(name, fn) {
  fn();
  checks.push({ name, status: 'pass' });
}

// 1. Load bundled vendor KaTeX inside VM (no node_modules needed)
const katexCtx = { console, window: {}, global: {}, self: {} };
katexCtx.window = katexCtx;
katexCtx.global = katexCtx;
katexCtx.self = katexCtx;
vm.createContext(katexCtx);
vm.runInContext(fs.readFileSync(path.join(root, 'vendor', 'katex', 'katex.min.js'), 'utf8'), katexCtx);
const katex = katexCtx.katex;

C('Knowledge Base manifest and book TOCs cover Chem SM1-3, Phys SM1-3, Bio SM1-3 and Adv Maths SM1-SM3 and match kb-bundle.js', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'manifest.json'), 'utf8'));
  const sm1 = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm1-chemistry-2017.json'), 'utf8'));
  const sm2 = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm2-chemistry-2018.json'), 'utf8'));
  const sm3 = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm3-chemistry-2019.json'), 'utf8'));
  const sm1Phys = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm1-physics-2017.json'), 'utf8'));
  const sm2Phys = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm2-physics-2018.json'), 'utf8'));
  const sm3Phys = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm3-physics-2020.json'), 'utf8'));
  const sm1Math = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm1-advmaths-2023.json'), 'utf8'));
  const sm2Math = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm2-advmaths-2024.json'), 'utf8'));
  const sm3Math = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm3-advmaths-2025.json'), 'utf8'));
  const sm1Bio = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm1-biology-2017.json'), 'utf8'));
  const sm2Bio = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm2-biology-2018.json'), 'utf8'));
  const sm3Bio = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm3-biology-2019.json'), 'utf8'));
  assert.equal(manifest.books.length, 12);
  assert.equal(manifest.books[0].status, 'complete_16_chapters');
  assert.equal(manifest.books[0].chaptersIndexed.length, 16);
  assert.equal(sm1.toc.length, 17); // Ch 1-16 + 附录
  assert.ok(sm1.toc.every(c => c.indexed === true));
  assert.ok(sm1.entries.length >= 60, `Expected >= 60 SM1 KB entries, got ${sm1.entries.length}`);

  assert.equal(manifest.books[1].id, 'sm2-chemistry-2018');
  assert.equal(manifest.books[1].status, 'complete_9_chapters');
  assert.deepEqual(manifest.books[1].chaptersIndexed, [17, 18, 19, 20, 21, 22, 23, 24, 25]);
  assert.equal(sm2.toc.length, 10); // Ch 17-25 + 附录
  assert.ok(sm2.toc.every(c => c.indexed === true));
  assert.ok(sm2.entries.length >= 36, `Expected >= 36 SM2 KB entries across 9 chapters, got ${sm2.entries.length}`);

  assert.equal(manifest.books[2].id, 'sm3-chemistry-2019');
  assert.equal(manifest.books[2].status, 'complete_10_chapters');
  assert.deepEqual(manifest.books[2].chaptersIndexed, [26, 27, 28, 29, 30, 31, 32, 33, 34, 35]);
  assert.equal(sm3.toc.length, 11); // Ch 26-35 + 附录
  assert.ok(sm3.toc.every(c => c.indexed === true));
  assert.ok(sm3.entries.length >= 50, `Expected >= 50 SM3 KB entries across 10 chapters, got ${sm3.entries.length}`);

  assert.equal(manifest.books[3].id, 'sm1-physics-2017');
  assert.equal(manifest.books[3].status, 'complete_11_chapters');
  assert.deepEqual(manifest.books[3].chaptersIndexed, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  assert.equal(sm1Phys.toc.length, 11); // Ch 1-11
  assert.ok(sm1Phys.toc.every(c => c.indexed === true));
  assert.ok(sm1Phys.entries.length >= 33, `Expected >= 33 SM1 Physics KB entries across 11 chapters, got ${sm1Phys.entries.length}`);

  assert.equal(manifest.books[4].id, 'sm2-physics-2018');
  assert.equal(manifest.books[4].status, 'complete_9_chapters');
  assert.deepEqual(manifest.books[4].chaptersIndexed, [12, 13, 14, 15, 16, 17, 18, 19, 20]);
  assert.equal(sm2Phys.toc.length, 9); // Ch 12-20
  assert.ok(sm2Phys.toc.every(c => c.indexed === true));
  assert.ok(sm2Phys.entries.length >= 27, `Expected >= 27 SM2 Physics KB entries across 9 chapters, got ${sm2Phys.entries.length}`);

  assert.equal(manifest.books[5].id, 'sm3-physics-2020');
  assert.equal(manifest.books[5].status, 'complete_7_chapters');
  assert.deepEqual(manifest.books[5].chaptersIndexed, [21, 22, 23, 24, 25, 26, 27]);
  assert.equal(sm3Phys.toc.length, 7); // Ch 21-27
  assert.ok(sm3Phys.toc.every(c => c.indexed === true));
  assert.ok(sm3Phys.entries.length >= 21, `Expected >= 21 SM3 Physics KB entries across 7 chapters, got ${sm3Phys.entries.length}`);

  assert.equal(manifest.books[6].id, 'sm1-advmaths-2023');
  assert.equal(manifest.books[6].status, 'complete_13_chapters');
  assert.deepEqual(manifest.books[6].chaptersIndexed, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]);
  assert.equal(sm1Math.toc.length, 13); // Ch 1-13
  assert.ok(sm1Math.toc.every(c => c.indexed === true));
  assert.ok(sm1Math.entries.length >= 39, `Expected >= 39 SM1 Math KB entries across 13 chapters, got ${sm1Math.entries.length}`);

  assert.equal(manifest.books[7].id, 'sm2-advmaths-2024');
  assert.equal(manifest.books[7].status, 'complete_14_chapters');
  assert.deepEqual(manifest.books[7].chaptersIndexed, [14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27]);
  assert.equal(sm2Math.toc.length, 14); // Ch 14-27
  assert.ok(sm2Math.toc.every(c => c.indexed === true));
  assert.ok(sm2Math.entries.length >= 42, `Expected >= 42 SM2 Math KB entries across 14 chapters, got ${sm2Math.entries.length}`);

  assert.equal(manifest.books[8].id, 'sm3-advmaths-2025');
  assert.equal(manifest.books[8].status, 'complete_8_chapters');
  assert.deepEqual(manifest.books[8].chaptersIndexed, [28, 29, 30, 31, 32, 33, 34, 35]);
  assert.equal(sm3Math.toc.length, 8); // Ch 28-35
  assert.ok(sm3Math.toc.every(c => c.indexed === true));
  assert.ok(sm3Math.entries.length >= 24, `Expected >= 24 SM3 Math KB entries across 8 chapters, got ${sm3Math.entries.length}`);

  assert.equal(manifest.books[9].id, 'sm1-biology-2017');
  assert.equal(manifest.books[9].status, 'complete_9_chapters');
  assert.deepEqual(manifest.books[9].chaptersIndexed, [1, 2, 3, 4, 5, 6, 7, 8, 9]);
  assert.equal(sm1Bio.toc.length, 9); // Ch 1-9
  assert.ok(sm1Bio.toc.every(c => c.indexed === true));
  assert.ok(sm1Bio.entries.length >= 18, `Expected >= 18 SM1 Bio KB entries across 9 chapters, got ${sm1Bio.entries.length}`);

  assert.equal(manifest.books[10].id, 'sm2-biology-2018');
  assert.equal(manifest.books[10].status, 'complete_7_chapters');
  assert.deepEqual(manifest.books[10].chaptersIndexed, [10, 11, 12, 13, 14, 15, 16]);
  assert.equal(sm2Bio.toc.length, 7); // Ch 10-16
  assert.ok(sm2Bio.toc.every(c => c.indexed === true));
  assert.ok(sm2Bio.entries.length >= 14, `Expected >= 14 SM2 Bio KB entries across 7 chapters, got ${sm2Bio.entries.length}`);

  assert.equal(manifest.books[11].id, 'sm3-biology-2019');
  assert.equal(manifest.books[11].status, 'complete_3_chapters');
  assert.deepEqual(manifest.books[11].chaptersIndexed, [17, 18, 19]);
  assert.equal(sm3Bio.toc.length, 3); // Ch 17-19
  assert.ok(sm3Bio.toc.every(c => c.indexed === true));
  assert.ok(sm3Bio.entries.length >= 6, `Expected >= 6 SM3 Bio KB entries across 3 chapters, got ${sm3Bio.entries.length}`);

  const filesInBooks = fs.readdirSync(path.join(root, 'data', 'knowledge-base', 'books'));
  assert.ok(!filesInBooks.some(f => f.startsWith('_part_')), 'Temporary _part_* files must be cleaned up');

  const ctx = { console, window: {} };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(root, 'vendor', 'knowledge-base', 'kb-bundle.js'), 'utf8'), ctx);
  const bundled = JSON.parse(JSON.stringify(ctx.UEC_KNOWLEDGE_BASE));
  assert.equal(bundled.books.length, 12);
  assert.equal(bundled.tocByBook['sm1-chemistry-2017'].length, 17);
  assert.equal(bundled.tocByBook['sm2-chemistry-2018'].length, 10);
  assert.equal(bundled.tocByBook['sm3-chemistry-2019'].length, 11);
  assert.equal(bundled.tocByBook['sm1-physics-2017'].length, 11);
  assert.equal(bundled.tocByBook['sm2-physics-2018'].length, 9);
  assert.equal(bundled.tocByBook['sm3-physics-2020'].length, 7);
  assert.equal(bundled.tocByBook['sm1-advmaths-2023'].length, 13);
  assert.equal(bundled.tocByBook['sm2-advmaths-2024'].length, 14);
  assert.equal(bundled.tocByBook['sm3-advmaths-2025'].length, 8);
  assert.equal(bundled.tocByBook['sm1-biology-2017'].length, 9);
  assert.equal(bundled.tocByBook['sm2-biology-2018'].length, 7);
  assert.equal(bundled.tocByBook['sm3-biology-2019'].length, 3);
  assert.equal(bundled.entries.length, sm1.entries.length + sm2.entries.length + sm3.entries.length + sm1Phys.entries.length + sm2Phys.entries.length + sm3Phys.entries.length + sm1Math.entries.length + sm2Math.entries.length + sm3Math.entries.length + sm1Bio.entries.length + sm2Bio.entries.length + sm3Bio.entries.length);
  for (let ch = 1; ch <= 35; ch++) {
    assert.ok((bundled.entriesByLesson[`化学${ch}`] || []).length >= 2, `Missing KB entries for 化学${ch}`);
  }
  for (let ch = 1; ch <= 27; ch++) {
    assert.ok((bundled.entriesByLesson[`物理${ch}`] || []).length >= 2, `Missing KB entries for 物理${ch}`);
  }
  for (let ch = 1; ch <= 35; ch++) {
    assert.ok((bundled.entriesByLesson[`数学${ch}`] || []).length >= 2, `Missing KB entries for 数学${ch}`);
  }
  for (let ch = 1; ch <= 19; ch++) {
    assert.ok((bundled.entriesByLesson[`生物${ch}`] || []).length >= 2, `Missing KB entries for 生物${ch}`);
  }
});

C('All 35 Chem + 27 Phys + 35 SM1-SM3 Math + 19 Bio chapters satisfy complete 8-module schema, L1-L4 practice, and valid SVGs', () => {
  const sm1 = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm1-chemistry-2017.json'), 'utf8'));
  const sm2 = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm2-chemistry-2018.json'), 'utf8'));
  const sm3 = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm3-chemistry-2019.json'), 'utf8'));
  const sm1Phys = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm1-physics-2017.json'), 'utf8'));
  const sm2Phys = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm2-physics-2018.json'), 'utf8'));
  const sm3Phys = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm3-physics-2020.json'), 'utf8'));
  const sm1Math = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm1-advmaths-2023.json'), 'utf8'));
  const sm2Math = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm2-advmaths-2024.json'), 'utf8'));
  const sm3Math = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm3-advmaths-2025.json'), 'utf8'));
  const sm1Bio = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm1-biology-2017.json'), 'utf8'));
  const sm2Bio = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm2-biology-2018.json'), 'utf8'));
  const sm3Bio = JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', 'sm3-biology-2019.json'), 'utf8'));
  const kbIds = new Set([...sm1.entries, ...sm2.entries, ...sm3.entries, ...sm1Phys.entries, ...sm2Phys.entries, ...sm3Phys.entries, ...sm1Math.entries, ...sm2Math.entries, ...sm3Math.entries, ...sm1Bio.entries, ...sm2Bio.entries, ...sm3Bio.entries].map(e => e.id));
  let totalSections = 0;
  let totalPractice = 0;
  const svgPaths = new Set();

  const specs = [
    ...Array.from({ length: 35 }, (_, i) => ({
      file: `chem${String(i + 1).padStart(2, '0')}.json`,
      lessonKey: `化学${i + 1}`,
      chapter: i + 1,
      bookId: i + 1 <= 16 ? 'sm1-chemistry-2017' : i + 1 <= 25 ? 'sm2-chemistry-2018' : 'sm3-chemistry-2019'
    })),
    ...Array.from({ length: 27 }, (_, i) => ({
      file: `phys${String(i + 1).padStart(2, '0')}.json`,
      lessonKey: `物理${i + 1}`,
      chapter: i + 1,
      bookId: i + 1 <= 11 ? 'sm1-physics-2017' : i + 1 <= 20 ? 'sm2-physics-2018' : 'sm3-physics-2020'
    })),
    ...Array.from({ length: 35 }, (_, i) => ({
      file: `math${String(i + 1).padStart(2, '0')}.json`,
      lessonKey: `数学${i + 1}`,
      chapter: i + 1,
      bookId: i + 1 <= 13 ? 'sm1-advmaths-2023' : i + 1 <= 27 ? 'sm2-advmaths-2024' : 'sm3-advmaths-2025'
    })),
    ...Array.from({ length: 19 }, (_, i) => ({
      file: `bio${String(i + 1).padStart(2, '0')}.json`,
      lessonKey: `生物${i + 1}`,
      chapter: i + 1,
      bookId: i + 1 <= 9 ? 'sm1-biology-2017' : i + 1 <= 16 ? 'sm2-biology-2018' : 'sm3-biology-2019'
    }))
  ];

  for (const spec of specs) {
    const file = path.join(root, 'data', 'notes-v2', spec.file);
    assert.ok(fs.existsSync(file), `Missing ${file}`);
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    assert.equal(data.lessonKey, spec.lessonKey);
    assert.equal(data.chapter, spec.chapter);
    assert.equal(data.bookId, spec.bookId);
    assert.ok(Array.isArray(data.sections) && data.sections.length >= 2, `${spec.file} sections missing`);

    for (const s of data.sections) {
      totalSections += 1;
      assert.ok(Array.isArray(s.anchor?.goals) && s.anchor.goals.length >= 3, `${data.lessonKey}:${s.id} goals < 3`);
      assert.ok(Array.isArray(s.concepts) && s.concepts.length >= 3, `${data.lessonKey}:${s.id} concepts < 3`);
      assert.ok(Array.isArray(s.formulas) && s.formulas.length >= 2, `${data.lessonKey}:${s.id} formulas < 2`);
      assert.ok(Array.isArray(s.pitfalls) && s.pitfalls.length >= 2, `${data.lessonKey}:${s.id} pitfalls < 2`);
      assert.ok(Array.isArray(s.examples) && s.examples.length >= 2, `${data.lessonKey}:${s.id} examples < 2`);
      assert.ok(Array.isArray(s.practice) && s.practice.length >= 4, `${data.lessonKey}:${s.id} practice < 4`);
      assert.ok(Array.isArray(s.cheatSheet) && s.cheatSheet.length >= 3, `${data.lessonKey}:${s.id} cheatSheet < 3`);
      assert.ok(s.quiz && s.quiz.q && s.quiz.ans, `${data.lessonKey}:${s.id} quiz incomplete`);

      const tiers = new Set(s.practice.map(q => q.tier));
      assert.ok(tiers.has('L1') && tiers.has('L2') && tiers.has('L3') && tiers.has('L4'), `${data.lessonKey}:${s.id} missing L1-L4 spread`);
      for (const q of s.practice) {
        if (q.options) {
          assert.equal(q.options.length, 4, `${q.id} options must be 4`);
          assert.ok(['A', 'B', 'C', 'D'].includes(q.correctOption), `${q.id} invalid correctOption`);
        }
      }
      totalPractice += s.practice.length;

      for (const id of s.kbEntryIds || []) {
        assert.ok(kbIds.has(id), `${data.lessonKey}:${s.id} references unknown kbEntryId "${id}"`);
      }

      for (const d of s.diagrams || []) {
        assert.ok(d.src && d.src.startsWith('assets/fig/v2/'), `${data.lessonKey}:${s.id} invalid diagram path ${d.src}`);
        svgPaths.add(d.src);
      }
    }
  }

  for (const rel of svgPaths) {
    const abs = path.join(root, rel);
    assert.ok(fs.existsSync(abs), `Missing SVG diagram: ${rel}`);
    const svg = fs.readFileSync(abs, 'utf8');
    assert.ok(svg.includes('<svg') && svg.includes('</svg>'), `Malformed SVG: ${rel}`);
    assert.ok(!svg.includes('<script') && !svg.includes('<foreignObject'), `Forbidden element in SVG: ${rel}`);
  }
  assert.ok(svgPaths.size >= 214, `Expected >= 214 bespoke SVG diagrams across 116 chapters, got ${svgPaths.size}`);
  assert.ok(totalPractice >= 2150, `Expected >= 2150 practice questions across 116 chapters, got ${totalPractice}`);
  console.log(`Schema summary: 116 chapters (35 Chem + 27 Phys + 35 Math + 19 Bio), ${totalSections} sections, ${totalPractice} practice questions, ${svgPaths.size} SVG diagrams.`);
});

C('Every single TeX expression across all 116 Chem+Phys+Math+Bio chapters and all 12 KB books passes strict KaTeX rendering', () => {
  let count = 0;
  function checkStr(s, loc) {
    if (typeof s !== 'string') return;
    for (const m of s.matchAll(/\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]/g)) {
      const tex = m[1] || m[2];
      try {
        katex.renderToString(tex, { throwOnError: true, displayMode: Boolean(m[2]), strict: 'error' });
      } catch (err) {
        throw new Error(`KaTeX error at ${loc}: ${err.message} | tex=${tex}`);
      }
      count++;
    }
  }
  function walk(v, loc) {
    if (Array.isArray(v)) v.forEach((item, i) => walk(item, `${loc}[${i}]`));
    else if (v && typeof v === 'object') {
      if (typeof v.tex === 'string') {
        try {
          katex.renderToString(v.tex, { throwOnError: true, displayMode: true, strict: 'error' });
        } catch (err) {
          throw new Error(`KaTeX error at ${loc}.tex: ${err.message} | tex=${v.tex}`);
        }
        count++;
      }
      for (const [k, val] of Object.entries(v)) {
        if (k !== 'tex') walk(val, `${loc}.${k}`);
      }
    } else {
      checkStr(v, loc);
    }
  }
  for (let ch = 1; ch <= 35; ch++) {
    const fname = `chem${String(ch).padStart(2, '0')}.json`;
    walk(JSON.parse(fs.readFileSync(path.join(root, 'data', 'notes-v2', fname), 'utf8')), fname);
  }
  for (let ch = 1; ch <= 27; ch++) {
    const fname = `phys${String(ch).padStart(2, '0')}.json`;
    walk(JSON.parse(fs.readFileSync(path.join(root, 'data', 'notes-v2', fname), 'utf8')), fname);
  }
  for (let ch = 1; ch <= 35; ch++) {
    const fname = `math${String(ch).padStart(2, '0')}.json`;
    walk(JSON.parse(fs.readFileSync(path.join(root, 'data', 'notes-v2', fname), 'utf8')), fname);
  }
  for (let ch = 1; ch <= 19; ch++) {
    const fname = `bio${String(ch).padStart(2, '0')}.json`;
    walk(JSON.parse(fs.readFileSync(path.join(root, 'data', 'notes-v2', fname), 'utf8')), fname);
  }
  for (const kbFile of ['sm1-chemistry-2017.json', 'sm2-chemistry-2018.json', 'sm3-chemistry-2019.json', 'sm1-physics-2017.json', 'sm2-physics-2018.json', 'sm3-physics-2020.json', 'sm1-advmaths-2023.json', 'sm2-advmaths-2024.json', 'sm3-advmaths-2025.json', 'sm1-biology-2017.json', 'sm2-biology-2018.json', 'sm3-biology-2019.json']) {
    walk(JSON.parse(fs.readFileSync(path.join(root, 'data', 'knowledge-base', 'books', kbFile), 'utf8')), kbFile);
  }
  assert.ok(count >= 3800, `Expected >= 3800 KaTeX expressions across all 116 chapters & 12 KB books, got ${count}`);
  console.log(`Strict KaTeX verified ${count} expressions.`);
});

C('UI cleanup & runtime integration: redundant tabs removed, math-research-entry placement fixed, Note V2 (Ch1-35 Chem, Ch1-27 Phys, Ch1-35 Math, Ch1-19 Bio) + KB runtime active', () => {
  const dashSrc = fs.readFileSync(path.join(root, 'ui', 'dashboard.js'), 'utf8');
  assert.ok(!dashSrc.includes("['textbooks','课本资料']"));
  assert.ok(!dashSrc.includes("['plan','原四周计划']"));
  const mathUiSrc = fs.readFileSync(path.join(root, 'ui', 'math-exams.js'), 'utf8');
  assert.ok(!mathUiSrc.includes("document.getElementById('v').prepend(n)"));

  const curriculum = JSON.parse(fs.readFileSync(path.join(root, 'data', 'curriculum.json'), 'utf8'));
  const ctx = {
    console,
    crypto: require('node:crypto').webcrypto,
    localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
    navigator: {},
    document: {
      hidden: false,
      addEventListener: () => {},
      querySelector: () => null,
      querySelectorAll: () => [],
      getElementById: () => null,
      head: { append: () => {} },
      createElement: () => ({ style: {}, classList: { toggle: () => {} }, append: () => {}, setAttribute: () => {}, querySelector: () => null })
    },
    window: null,
    addEventListener: () => {},
    requestAnimationFrame: cb => cb(),
    S: { mast: {}, learn: {}, rv: {}, done: {}, start: '', err: [], ex: [], checks: {} },
    save: () => true,
    today: () => '2026-11-28',
    days: () => 0,
    esc: s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])),
    D: curriculum.map(c => [c.subject, c.volume, c.chapter, c.title, c.syllabus, c.status, c.priority, c.note]),
    SN: { 物理: '物理', 化学: '化学', 生物: '生物', 数学: '高数' },
    SC: { 物理: '#3b82f6', 化学: '#d97706', 生物: '#16a34a', 数学: '#9333ea' },
    IV: [1, 3, 7, 14, 30],
    IM: { 物理: 'physics', 化学: 'chemistry', 生物: 'biology', 数学: 'math' },
    CAUSE: ['概念不懂', '公式忘', '计算错', '没看清题目'],
    LESSONS: {},
    BATCH_NOTES: {},
    render: () => {},
    vToday: () => '',
    vMap: () => '',
    vErr: () => '',
    vLesson: k => `<section class="card"><h2>${k}</h2></section>` + ctx.LESSONS[k].sections.map(() => '<details open></details>').join(''),
    vCal: () => '',
    ul: a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`,
    ol: a => `<ol>${a.map(x => `<li>${x}</li>`).join('')}</ol>`,
    fm: s => String(s)
  };
  ctx.K = d => d[0] + d[2];
  ctx.find = k => ctx.D.find(d => ctx.K(d) === k);
  ctx.findUnit = ctx.find;
  ctx.ch = (s, c) => ctx.find(s + c);
  ctx.LS = k => ctx.LESSONS?.[k];
  ctx.window = ctx;
  vm.createContext(ctx);

  for (const rel of [
    'data/subjects.js',
    'data/math-courses.js',
    'data/curriculum-scopes.js',
    'lessons/phys03.js',
    'lessons/bio04.js',
    'lessons/chem03.js',
    'lessons/chem19.js',
    'lessons/batch-notes.js',
    'lessons/batch05-notes.js',
    'lessons/batch06-notes.js',
    'vendor/knowledge-base/kb-bundle.js',
    'vendor/notes-v2/notes-v2-bundle.js',
    'batch-ui.js',
    'ui/icons.js',
    'ui/dashboard-state.js',
    'data/formula-cards.js',
    'ui/study-tools.js',
    'ui/note-v2.js',
    'ui/knowledge-base.js',
    'data/prerequisites.js',
    'ui/learning-engine.js'
  ]) {
    vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), ctx);
  }

  for (let ch = 1; ch <= 35; ch++) {
    const key = `化学${ch}`;
    assert.ok(ctx.NOTES_V2[key], `Missing NOTES_V2[${key}]`);
    const html = ctx.renderSection(ctx.LESSONS[key].sections[0], key);
    const v2Mods = html.match(/class="note-module note-module-v2"/g) || [];
    assert.equal(v2Mods.length, 8, `${key} section[0] should render 8 V2 modules`);
  }
  for (let ch = 1; ch <= 27; ch++) {
    const key = `物理${ch}`;
    assert.ok(ctx.NOTES_V2[key], `Missing NOTES_V2[${key}]`);
    const html = ctx.renderSection(ctx.LESSONS[key].sections[0], key);
    const v2Mods = html.match(/class="note-module note-module-v2"/g) || [];
    assert.equal(v2Mods.length, 8, `${key} section[0] should render 8 V2 modules`);
  }
  for (let ch = 1; ch <= 35; ch++) {
    const key = `数学${ch}`;
    assert.ok(ctx.NOTES_V2[key], `Missing NOTES_V2[${key}]`);
    const html = ctx.renderSection(ctx.LESSONS[key].sections[0], key);
    const v2Mods = html.match(/class="note-module note-module-v2"/g) || [];
    assert.equal(v2Mods.length, 8, `${key} section[0] should render 8 V2 modules`);
  }
  for (let ch = 1; ch <= 19; ch++) {
    const key = `生物${ch}`;
    assert.ok(ctx.NOTES_V2[key], `Missing NOTES_V2[${key}]`);
    const html = ctx.renderSection(ctx.LESSONS[key].sections[0], key);
    const v2Mods = html.match(/class="note-module note-module-v2"/g) || [];
    assert.equal(v2Mods.length, 8, `${key} section[0] should render 8 V2 modules`);
  }

  const chemBank = ctx.questionBank().filter(q => q.subject_code === 'chemistry' && q.chapter_id >= 1 && q.chapter_id <= 35);
  assert.ok(chemBank.length >= 620, `Expected >= 620 chemistry bank questions, got ${chemBank.length}`);
  const physBank = ctx.questionBank().filter(q => q.subject_code === 'physics' && q.chapter_id >= 1 && q.chapter_id <= 27);
  assert.ok(physBank.length >= 560, `Expected >= 560 physics bank questions, got ${physBank.length}`);
  const mathBank = ctx.questionBank().filter(q => (q.subject_code === 'adv_math_ii' || q.subject_code === 'adv_math_i' || q.subject_code === 'math_shared') && q.chapter_id >= 1 && q.chapter_id <= 35);
  assert.ok(mathBank.length >= 610, `Expected >= 610 SM1-SM3 math bank questions, got ${mathBank.length}`);
  const bioBank = ctx.questionBank().filter(q => q.subject_code === 'biology' && q.chapter_id >= 1 && q.chapter_id <= 19);
  assert.ok(bioBank.length >= 380, `Expected >= 380 biology bank questions, got ${bioBank.length}`);
  const kbHtml = ctx.KnowledgeBaseUI.view();
  assert.ok(kbHtml.includes('sm1-chemistry-2017'));
  assert.ok(kbHtml.includes('sm2-chemistry-2018'));
  assert.ok(kbHtml.includes('sm3-chemistry-2019'));
  assert.ok(kbHtml.includes('sm1-physics-2017'));
  assert.ok(kbHtml.includes('sm2-physics-2018'));
  assert.ok(kbHtml.includes('sm3-physics-2020'));
  assert.ok(kbHtml.includes('sm1-advmaths-2023'));
  assert.ok(kbHtml.includes('sm2-advmaths-2024'));
  assert.ok(kbHtml.includes('sm3-advmaths-2025'));
  assert.ok(kbHtml.includes('sm1-biology-2017'));
  assert.ok(kbHtml.includes('sm2-biology-2018'));
  assert.ok(kbHtml.includes('sm3-biology-2019'));
});

for (const c of checks) console.log(`PASS: ${c.name}`);
console.log(`ALL ${checks.length} NOTE-V2 & KB CHECKS PASSED.`);
