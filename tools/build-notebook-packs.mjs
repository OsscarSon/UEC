/* Compile Note V2 chapters, Knowledge Base entries, and Exam Scopes into clean Markdown packs for Gemini Notebook. */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const v2Dir = path.join(root, 'data', 'notes-v2');
const kbBooksDir = path.join(root, 'data', 'knowledge-base', 'books');
const outDir = path.join(root, 'notebook-sources');

const curriculum = JSON.parse(fs.readFileSync(path.join(root, 'data', 'curriculum.json'), 'utf8'));

const kbEntries = [];
if (fs.existsSync(kbBooksDir)) {
  for (const f of fs.readdirSync(kbBooksDir).filter(x => x.endsWith('.json'))) {
    const book = JSON.parse(fs.readFileSync(path.join(kbBooksDir, f), 'utf8'));
    for (const e of book.entries || []) kbEntries.push(e);
  }
}
const kbById = new Map(kbEntries.map(e => [e.id, e]));

function chapterToMarkdown(ch) {
  const lines = [];
  lines.push(`# ${ch.subject} 第${ch.chapter}章：${ch.title}`);
  lines.push('');
  lines.push(`- **教材出处**：${ch.bookCitation || 'UEC 教材精校 V2'}`);
  lines.push(`- **考纲编号**：${ch.syllabus || 'UEC 统考考纲'}`);
  if (ch.examScopes?.length) lines.push(`- **适用大考**：${ch.examScopes.join(', ')}`);
  lines.push('');

  if (ch.chapterOverview?.summary) {
    lines.push('## 章节总览');
    lines.push(ch.chapterOverview.summary);
    lines.push('');
  }
  if (ch.chapterOverview?.conceptTree?.length) {
    lines.push('### 核心知识脉络');
    for (const b of ch.chapterOverview.conceptTree) {
      lines.push(`- **${b.branch}**：${(b.items || []).join('；')}`);
    }
    lines.push('');
  }
  if (ch.paperFocus?.length) {
    lines.push('### 校内考与 UEC 统考命题重点');
    for (const p of ch.paperFocus) lines.push(`- ${p}`);
    lines.push('');
  }

  for (const s of ch.sections || []) {
    lines.push(`---`);
    lines.push(`## ${s.id} ${s.t}（${s.anchor?.pages || ''}）`);
    if (s.anchor?.goals?.length) {
      lines.push('### 学习目标');
      for (const g of s.anchor.goals) lines.push(`- ${g}`);
      lines.push('');
    }
    if (s.concepts?.length) {
      lines.push('### 核心概念与本质');
      for (const c of s.concepts) {
        lines.push(`#### ${c.title} (${c.pageRef || ''})`);
        for (const p of c.body || []) lines.push(p);
        if (c.takeaway) lines.push(`> **核心提炼**：${c.takeaway}`);
        lines.push('');
      }
    }
    if (s.formulas?.length) {
      lines.push('### 必背公式与方程式');
      for (const f of s.formulas) {
        lines.push(`- **${f.title}** (${f.pageRef || ''})：\`${f.plain || f.tex}\` — 条件：${f.conditions}`);
      }
      lines.push('');
    }
    if (s.pitfalls?.length) {
      lines.push('### 高频陷阱与避坑指南');
      for (const p of s.pitfalls) {
        lines.push(`- **${p.title}**：错解「${p.wrong}」→ 病因：${p.diagnosis} → 正解：${p.right}（口诀：${p.checkRule}）`);
      }
      lines.push('');
    }
    if (s.cheatSheet?.length) {
      lines.push('### 考前 60 秒速记');
      for (const c of s.cheatSheet) lines.push(`- ${c}`);
      lines.push('');
    }
    const matchedKb = (s.kbEntryIds || []).map(id => kbById.get(id)).filter(Boolean);
    if (matchedKb.length) {
      lines.push('### 教材原文溯源');
      for (const k of matchedKb) {
        lines.push(`- [${k.shortTitle} ${k.page}] **${k.title}**：${k.summary}`);
      }
      lines.push('');
    }
  }
  return lines.join('\n');
}

const files = fs.existsSync(v2Dir) ? fs.readdirSync(v2Dir).filter(f => f.endsWith('.json')).sort() : [];
const chapters = files.map(f => ({ file: f, data: JSON.parse(fs.readFileSync(path.join(v2Dir, f), 'utf8')) }));

fs.mkdirSync(path.join(outDir, 'chem'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'phys'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'math'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'bundles'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'scopes'), { recursive: true });

const index = { generatedAt: new Date().toISOString(), chapters: [], bundles: [], scopes: [] };

for (const { file, data } of chapters) {
  const base = file.replace(/\.json$/, '.md');
  const subDir = data.courseCode === 'physics' ? 'phys' : (String(data.courseCode || '').startsWith('adv_math_') ? 'math' : 'chem');
  const rel = `${subDir}/${base}`;
  const md = chapterToMarkdown(data);
  fs.writeFileSync(path.join(outDir, rel), md, 'utf8');
  index.chapters.push({ lessonKey: data.lessonKey, courseCode: data.courseCode, chapter: data.chapter, title: data.title, path: rel, bytes: Buffer.byteLength(md) });
}

// Bundles: Chem S1-3, Phys S1-3, Adv Maths S1
const bundles = [
  { id: 'chem-s1', title: '高中化学（上册）第1–16章完整知识包', filter: ch => ch.courseCode === 'chemistry' && ch.chapter >= 1 && ch.chapter <= 16 },
  { id: 'chem-s2', title: '高中化学（中册）第17–25章完整知识包', filter: ch => ch.courseCode === 'chemistry' && ch.chapter >= 17 && ch.chapter <= 25 },
  { id: 'chem-s3', title: '高中化学（下册）第26–35章完整知识包', filter: ch => ch.courseCode === 'chemistry' && ch.chapter >= 26 && ch.chapter <= 35 },
  { id: 'phys-s1', title: '高中物理（上册）第1–11章完整知识包', filter: ch => ch.courseCode === 'physics' && ch.chapter >= 1 && ch.chapter <= 11 },
  { id: 'phys-s2', title: '高中物理（中册）第12–20章完整知识包', filter: ch => ch.courseCode === 'physics' && ch.chapter >= 12 && ch.chapter <= 20 },
  { id: 'phys-s3', title: '高中物理（下册）第21–27章完整知识包', filter: ch => ch.courseCode === 'physics' && ch.chapter >= 21 && ch.chapter <= 27 },
  { id: 'math-s1', title: '高中高级数学（高一上·下册）第1–13章完整知识包', filter: ch => String(ch.courseCode || '').startsWith('adv_math_') && ch.chapter >= 1 && ch.chapter <= 13 },
  { id: 'math-s2', title: '高中高级数学（高二上·下册）第14–27章完整知识包', filter: ch => String(ch.courseCode || '').startsWith('adv_math_') && ch.chapter >= 14 && ch.chapter <= 27 },
  { id: 'math-s3', title: '高中高级数学（高三上·下册）第28–35章完整知识包', filter: ch => String(ch.courseCode || '').startsWith('adv_math_') && ch.chapter >= 28 && ch.chapter <= 35 }
];
for (const b of bundles) {
  const subset = chapters.filter(c => b.filter(c.data));
  const md = `# ${b.title}\n\n` + subset.map(c => chapterToMarkdown(c.data)).join('\n\n');
  const rel = `bundles/${b.id}.md`;
  fs.writeFileSync(path.join(outDir, rel), md, 'utf8');
  index.bundles.push({ id: b.id, title: b.title, path: rel, chapters: subset.length, bytes: Buffer.byteLength(md) });
}

// Exam Scopes: sem1_final, pre_exam, sem2_final, uec
const SCOPE_NAMES = {
  sem1_final: '兴华2027 第一学期期末考范围总包',
  pre_exam: '兴华2027 校内预试范围总包',
  sem2_final: '兴华2027 毕业考全范围总包',
  uec: 'UEC 2027 正式统考范围总包'
};
for (const [scope, label] of Object.entries(SCOPE_NAMES)) {
  const scopedCurr = curriculum.filter(c => (c.examScopes || []).includes(scope));
  const lines = [`# ${label}`, '', `共收录 ${scopedCurr.length} 个考纲章节（已包含已精校 Note V2 化学正文 + 其余三科考纲目录）。`, ''];
  for (const subj of ['物理', '化学', '生物', '数学']) {
    const list = scopedCurr.filter(c => c.subject === subj);
    lines.push(`## ${subj}（${list.length} 章）`);
    for (const item of list) {
      lines.push(`- 第${item.chapter}章 ${item.title}（${item.syllabus} | 优先级 ${item.priority}）`);
    }
    lines.push('');
  }
  const v2Scoped = chapters.filter(c => (c.data.examScopes || []).includes(scope));
  if (v2Scoped.length) {
    lines.push('---', '# 已精校章节详细内容 (Note V2)', '');
    for (const c of v2Scoped) lines.push(chapterToMarkdown(c.data));
  }
  const md = lines.join('\n');
  const rel = `scopes/${scope}.md`;
  fs.writeFileSync(path.join(outDir, rel), md, 'utf8');
  index.scopes.push({ scope, title: label, path: rel, bytes: Buffer.byteLength(md) });
}

fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify(index, null, 2) + '\n', 'utf8');
console.log(`Built notebook-sources/: ${index.chapters.length} chapters, ${index.bundles.length} bundles, ${index.scopes.length} exam scopes.`);
