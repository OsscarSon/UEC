/* Compile Note V2 chapters, Knowledge Base entries, and Exam Scopes into lossless Markdown packs + 12-pack ZIP archive. */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { createZipBuffer } = require('./lib/simple-zip.cjs');

const root = process.cwd();
const v2Dir = path.join(root, 'data', 'notes-v2');
const kbDir = path.join(root, 'data', 'knowledge-base');
const kbBooksDir = path.join(kbDir, 'books');
const kbManifestPath = path.join(kbDir, 'manifest.json');
const outDir = path.join(root, 'notebook-sources');

const SCOPE_LABELS = {
  sem1_final: '上半年期末考',
  pre_exam: '校内预试',
  sem2_final: '毕业考',
  uec: 'UEC 统考'
};

const KIND_LABELS = {
  definition: '核心定义',
  law: '定量定律',
  theorem: '核心定理',
  mechanism: '微观本质',
  experiment: '教材实验',
  table: '对比速览'
};

const KB_TYPE_LABELS = {
  definition: '定义',
  law: '定律/定理',
  formula: '公式',
  constant: '常数',
  experiment: '实验',
  table: '表格'
};

const curriculum = JSON.parse(fs.readFileSync(path.join(root, 'data', 'curriculum.json'), 'utf8'));

function loadKnowledgeBase() {
  const entries = [];
  const bookFiles = [];

  if (fs.existsSync(kbManifestPath)) {
    const manifest = JSON.parse(fs.readFileSync(kbManifestPath, 'utf8'));
    for (const meta of manifest.books || []) {
      const fp = path.join(kbDir, meta.dataFile);
      if (fs.existsSync(fp)) bookFiles.push(fp);
    }
  } else if (fs.existsSync(kbBooksDir)) {
    for (const f of fs.readdirSync(kbBooksDir).filter(x => x.endsWith('.json')).sort()) {
      bookFiles.push(path.join(kbBooksDir, f));
    }
  }

  for (const fp of bookFiles) {
    const payload = JSON.parse(fs.readFileSync(fp, 'utf8'));
    const book = payload.book || {};
    for (const e of payload.entries || []) {
      entries.push({
        ...e,
        bookId: e.bookId || book.id || '',
        shortTitle: e.shortTitle || book.shortTitle || book.id || '教材',
        bookTitle: e.bookTitle || book.title || '',
        edition: book.edition || ''
      });
    }
  }

  const byId = new Map();
  const byLessonSection = new Map();
  for (const e of entries) {
    if (e.id && !byId.has(e.id)) byId.set(e.id, e);
    if (e.lessonKey && e.section) {
      const key = `${e.lessonKey}/${e.section}`;
      if (!byLessonSection.has(key)) byLessonSection.set(key, []);
      byLessonSection.get(key).push(e);
    }
  }
  return { entries, byId, byLessonSection };
}

const kbIndex = loadKnowledgeBase();

function asArray(val) {
  if (Array.isArray(val)) return val.filter(x => x !== undefined && x !== null && String(x).trim() !== '');
  if (val !== undefined && val !== null && String(val).trim() !== '') return [val];
  return [];
}

function textStr(val) {
  return val === undefined || val === null ? '' : String(val).trim();
}

function escapeTableCell(val) {
  return String(val ?? '')
    .replace(/\r?\n+/g, '<br>')
    .replace(/\\[\s\S]|(\|)/g, (m, pipe) => (pipe ? '\\|' : m))
    .trim();
}

function renderMarkdownTable(tbl, fallbackTitle = '') {
  if (!tbl || typeof tbl !== 'object') return [];
  const rawHeaders = Array.isArray(tbl.headers) ? tbl.headers : (Array.isArray(tbl.columns) ? tbl.columns : []);
  const rawRows = Array.isArray(tbl.rows) ? tbl.rows : [];
  if (!rawHeaders.length && !rawRows.length) return [];

  const colCount = Math.max(
    rawHeaders.length,
    rawRows.reduce((max, r) => Math.max(max, Array.isArray(r) ? r.length : 0), 0)
  );
  if (colCount === 0) return [];

  const headers = Array.from({ length: colCount }, (_, i) => escapeTableCell(rawHeaders[i] ?? `列${i + 1}`) || ' ');
  const out = [];
  const cap = textStr(tbl.caption || tbl.title || fallbackTitle);
  if (cap) out.push(`**表格：${cap}**`);

  out.push(`| ${headers.join(' | ')} |`);
  out.push(`| ${headers.map(() => '---').join(' | ')} |`);
  for (const row of rawRows) {
    const arr = Array.isArray(row) ? row : [row];
    const cells = Array.from({ length: colCount }, (_, i) => escapeTableCell(arr[i] ?? ''));
    out.push(`| ${cells.join(' | ')} |`);
  }
  return out;
}

function stripLeadingStepNumber(s) {
  return String(s ?? '').replace(/^\s*\d+[.、)）]\s*/, '').trim();
}

function pushBullet(lines, label, val) {
  const s = textStr(val);
  if (!s) return;
  const parts = s.split(/\r?\n/);
  if (parts.length === 1) {
    lines.push(`- **${label}**：${parts[0]}`);
  } else {
    lines.push(`- **${label}**：${parts[0]}`);
    for (let i = 1; i < parts.length; i++) {
      lines.push(`  ${parts[i]}`);
    }
  }
}

function pushListField(lines, label, val) {
  const items = asArray(val);
  if (!items.length) return;
  if (items.length === 1 && typeof items[0] !== 'object') {
    pushBullet(lines, label, items[0]);
    return;
  }
  lines.push(`- **${label}**：`);
  for (const item of items) {
    if (item && typeof item === 'object') {
      lines.push(`  - ${JSON.stringify(item)}`);
    } else {
      lines.push(`  - ${String(item).trim()}`);
    }
  }
}

function renderExtraFields(obj, knownKeys, lines) {
  if (!obj || typeof obj !== 'object') return;
  for (const [k, v] of Object.entries(obj)) {
    if (knownKeys.has(k) || v === undefined || v === null) continue;
    if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
      const s = String(v).trim();
      if (s) lines.push(`- **${k}**：${s}`);
    } else if (Array.isArray(v)) {
      if (!v.length) continue;
      lines.push(`- **${k}**：`);
      for (const item of v) {
        if (item && typeof item === 'object') {
          if (Array.isArray(item.headers) || Array.isArray(item.rows)) {
            lines.push(...renderMarkdownTable(item));
          } else {
            lines.push(`  - ${JSON.stringify(item)}`);
          }
        } else if (String(item ?? '').trim()) {
          lines.push(`  - ${String(item).trim()}`);
        }
      }
    } else if (typeof v === 'object') {
      const entries = Object.entries(v).filter(([, x]) => x !== undefined && x !== null && String(x).trim() !== '');
      if (!entries.length) continue;
      if (Array.isArray(v.headers) || Array.isArray(v.rows)) {
        lines.push(...renderMarkdownTable(v, k));
      } else {
        lines.push(`- **${k}**：`);
        for (const [sk, sv] of entries) {
          lines.push(`  - **${sk}**：${typeof sv === 'object' ? JSON.stringify(sv) : String(sv).trim()}`);
        }
      }
    }
  }
}

function formatExamScopes(scopes) {
  const list = asArray(scopes);
  if (!list.length) return '';
  return list.map(sc => (SCOPE_LABELS[sc] ? `${SCOPE_LABELS[sc]} (${sc})` : sc)).join('、');
}

function renderSteps(steps, lines, heading = '规范解答步骤') {
  const list = asArray(steps);
  if (!list.length) return;
  lines.push(`- **${heading}**：`);
  list.forEach((st, idx) => {
    const clean = stripLeadingStepNumber(st);
    lines.push(`  ${idx + 1}. ${clean || String(st).trim()}`);
  });
}

function formatTierMeta(item) {
  const tier = textStr(item?.tier);
  const label = textStr(item?.tierLabel);
  if (tier && label) return label.includes(tier) ? label : `${tier} ${label}`;
  return label || tier;
}

function renderQuestionBlock(q, headingTitle, lines, stats) {
  const metaTags = [
    q.id ? `\`${q.id}\`` : '',
    formatTierMeta(q),
    q.examStyle || '',
    q.type || ''
  ].filter(Boolean);
  lines.push(`#### ${headingTitle}${metaTags.length ? `（${metaTags.join(' · ')}）` : ''}`);

  const stem = textStr(q.q || q.prompt || q.problem);
  if (stem) lines.push(stem);

  if (Array.isArray(q.options) && q.options.length) {
    lines.push('');
    for (const opt of q.options) {
      lines.push(`- ${String(opt).trim()}`);
    }
  }

  lines.push('');
  pushBullet(lines, '正确选项', q.correctOption);
  pushBullet(lines, '已知条件', q.given);
  pushBullet(lines, '思路提示', q.hint);
  pushListField(lines, '审题线索', q.clues || q.analysis);
  pushBullet(lines, '解题思路', q.thought);
  pushBullet(lines, '解题策略', q.method || q.strategy);
  pushBullet(lines, '原理依据', q.principle);
  renderSteps(q.steps, lines);
  pushBullet(lines, '标准答案', q.ans || q.answer);
  pushListField(lines, '采分点参考', q.markingPoints);
  pushBullet(lines, '验算校核', q.verification);
  pushBullet(lines, '失分警示', q.pitfall);
  pushBullet(lines, '核心提炼', q.takeaway);

  renderExtraFields(
    q,
    new Set([
      'id', 'tier', 'tierLabel', 'examStyle', 'type', 'q', 'prompt', 'problem',
      'options', 'correctOption', 'given', 'hint', 'clues', 'analysis', 'thought',
      'method', 'strategy', 'principle', 'steps', 'ans', 'answer', 'markingPoints',
      'verification', 'pitfall', 'takeaway'
    ]),
    lines
  );
  lines.push('');
  if (stats) stats.questions += 1;
}

function renderDiagram(d, lines, stats) {
  if (Array.isArray(d)) {
    const src = textStr(d[0]);
    const cap = textStr(d[1]);
    if (src || cap) {
      lines.push(`- **教材配图**：${cap || '图示'}（文件：\`${src}\`）`);
      if (stats) stats.diagrams += 1;
    }
    return;
  }
  if (!d || typeof d !== 'object') return;
  const title = textStr(d.title);
  const cap = textStr(d.caption);
  const alt = textStr(d.alt);
  const pageRef = textStr(d.pageRef);
  const src = textStr(d.src);
  const head = title || alt || cap || '配图说明';
  lines.push(`- **${head}**${pageRef ? `（${pageRef}）` : ''}`);
  if (cap && cap !== head) lines.push(`  - 图注：${cap}`);
  if (alt && alt !== head && alt !== cap) lines.push(`  - 图意描述：${alt}`);
  if (src) lines.push(`  - 图像路径：\`${src}\``);
  renderExtraFields(d, new Set(['src', 'title', 'caption', 'alt', 'pageRef']), lines);
  if (stats) stats.diagrams += 1;
}

function chapterToMarkdown(ch, stats = null) {
  const lines = [];
  lines.push(`# ${ch.subject} 第${ch.chapter}章：${ch.title}`);
  lines.push('');
  lines.push(`- **教材出处**：${ch.bookCitation || 'UEC 教材精校 V2'}${ch.bookId ? `（\`${ch.bookId}\`）` : ''}`);
  if (ch.syllabus) lines.push(`- **考纲编号**：${ch.syllabus}`);
  const scopeStr = formatExamScopes(ch.examScopes);
  if (scopeStr) lines.push(`- **适用大考**：${scopeStr}`);
  lines.push('');

  if (ch.chapterOverview?.summary || ch.chapterOverview?.conceptTree?.length) {
    lines.push('## 章节总览');
    if (ch.chapterOverview.summary) {
      lines.push(ch.chapterOverview.summary);
      lines.push('');
    }
    if (ch.chapterOverview.conceptTree?.length) {
      lines.push('### 核心知识脉络');
      for (const b of ch.chapterOverview.conceptTree) {
        lines.push(`- **${b.branch}**：${(b.items || []).join('；')}`);
      }
      lines.push('');
    }
    renderExtraFields(ch.chapterOverview, new Set(['summary', 'conceptTree']), lines);
  }

  if (ch.paperFocus?.length) {
    lines.push('### 校内考与 UEC 统考命题重点');
    for (const p of ch.paperFocus) lines.push(`- ${p}`);
    lines.push('');
  }

  if (ch.solvingWorkflow?.length) {
    lines.push('### 标准解题流');
    ch.solvingWorkflow.forEach((item, idx) => {
      if (item && typeof item === 'object') {
        const rawStep = textStr(item.step);
        const stepLbl = rawStep
          ? (/^\d+$/.test(rawStep) ? `第 ${rawStep} 步` : rawStep)
          : `第 ${idx + 1} 步`;
        const titlePart = textStr(item.title);
        lines.push(`${idx + 1}. **${stepLbl}${titlePart ? ` · ${titlePart}` : ''}**`);
        if (item.action) lines.push(`   - 执行动作：${textStr(item.action)}`);
        if (item.check) lines.push(`   - 核验检查：${textStr(item.check)}`);
        renderExtraFields(item, new Set(['step', 'title', 'action', 'check']), lines);
      } else {
        lines.push(`${idx + 1}. ${stripLeadingStepNumber(item) || String(item).trim()}`);
      }
    });
    lines.push('');
  }

  if (ch.questionTypes?.length) {
    lines.push('### 高频题型');
    for (const qt of ch.questionTypes) lines.push(`- ${qt}`);
    lines.push('');
  }

  if (ch.scoringNotes?.length) {
    lines.push('### Paper 2 采分要点与扣分红线');
    for (const sn of ch.scoringNotes) lines.push(`- ${sn}`);
    lines.push('');
  }

  if (ch.pastPapers?.length) {
    lines.push('### 历届 UEC 真题索引');
    for (const pp of ch.pastPapers) {
      if (pp && typeof pp === 'object') {
        const title = [pp.year, pp.paper, pp.qno].filter(Boolean).join(' ');
        const model = textStr(pp.model);
        const hint = textStr(pp.hint);
        const url = textStr(pp.url);
        lines.push(`- **${title || '真题'}**${model ? ` · ${model}` : ''}${hint ? `（提示：${hint}）` : ''}${url ? ` [真题链接](${url})` : ''}`);
        renderExtraFields(pp, new Set(['year', 'paper', 'qno', 'model', 'hint', 'url']), lines);
      } else {
        lines.push(`- ${String(pp).trim()}`);
      }
    }
    lines.push('');
  }

  if (ch.vid?.length) {
    lines.push('### 推荐复习检索关键词');
    for (const v of ch.vid) {
      if (v && typeof v === 'object') {
        lines.push(`- **${textStr(v.t) || '专题'}**：\`${textStr(v.q)}\``);
      } else {
        lines.push(`- ${String(v).trim()}`);
      }
    }
    lines.push('');
  }

  renderExtraFields(
    ch,
    new Set([
      'lessonKey', 'courseCode', 'subject', 'chapter', 'title', 'syllabus',
      'bookId', 'bookCitation', 'examScopes', 'chapterOverview', 'paperFocus',
      'solvingWorkflow', 'questionTypes', 'scoringNotes', 'pastPapers', 'vid', 'sections'
    ]),
    lines
  );

  for (const s of ch.sections || []) {
    if (stats) stats.sections += 1;
    lines.push('---');
    lines.push(`## ${s.id} ${s.t}（${s.anchor?.pages || ''}）`);
    lines.push('');

    // Module 01: Anchor
    lines.push('### 01 考纲与教材锚点');
    const a = s.anchor || {};
    pushBullet(lines, '教材页码', a.pages);
    pushBullet(lines, '考纲条目', a.syllabus);
    pushBullet(lines, '适用大考', formatExamScopes(a.examScopes));
    pushBullet(lines, '考频权重', a.examWeight);
    const termsArr = asArray(a.terms);
    if (termsArr.length) {
      lines.push(`- **核心术语**：${termsArr.join(' · ')}`);
    }
    pushListField(lines, '前置基础', a.prerequisites);
    if (a.goals?.length) {
      lines.push('- **学习目标**：');
      for (const g of a.goals) lines.push(`  - ${g}`);
    }
    renderExtraFields(a, new Set(['pages', 'syllabus', 'examScopes', 'examWeight', 'terms', 'prerequisites', 'goals']), lines);
    lines.push('');

    // Module 02: Concepts, Experiments & Tables
    if (s.concepts?.length) {
      lines.push('### 02 核心概念、实验与对照表');
      for (const c of s.concepts) {
        const kindLabel = KIND_LABELS[c.kind] || textStr(c.kind);
        if (c.kind === 'experiment' && stats) stats.experiments += 1;
        lines.push(`#### ${kindLabel ? `[${kindLabel}] ` : ''}${c.title}${c.pageRef ? `（${c.pageRef}）` : ''}`);
        for (const p of asArray(c.body)) {
          lines.push(String(p));
          lines.push('');
        }
        if (c.table) {
          const tblLines = renderMarkdownTable(c.table);
          if (tblLines.length) {
            lines.push(...tblLines);
            lines.push('');
            if (stats) stats.tables += 1;
          }
        } else if (Array.isArray(c.tables)) {
          for (const t of c.tables) {
            const tblLines = renderMarkdownTable(t);
            if (tblLines.length) {
              lines.push(...tblLines);
              lines.push('');
              if (stats) stats.tables += 1;
            }
          }
        } else if (Array.isArray(c.columns) || Array.isArray(c.rows)) {
          const tblLines = renderMarkdownTable({ headers: c.columns || [], rows: c.rows || [] });
          if (tblLines.length) {
            lines.push(...tblLines);
            lines.push('');
            if (stats) stats.tables += 1;
          }
        }
        if (c.takeaway) {
          lines.push(`> **核心提炼**：${c.takeaway}`);
          lines.push('');
        }
        renderExtraFields(c, new Set(['kind', 'title', 'pageRef', 'body', 'table', 'tables', 'columns', 'rows', 'takeaway']), lines);
      }
    }

    // Module 03: Diagrams & Formulas
    const diagrams = [...asArray(s.diagrams), ...asArray(s.figs)];
    if (diagrams.length || s.formulas?.length) {
      lines.push('### 03 图表说明与必背公式卡');
      if (diagrams.length) {
        lines.push('#### 图表说明');
        for (const d of diagrams) renderDiagram(d, lines, stats);
        lines.push('');
      }
      if (s.formulas?.length) {
        lines.push('#### 必背公式与方程式');
        for (const f of s.formulas) {
          if (stats) stats.formulas += 1;
          lines.push(`##### ${f.title}${f.pageRef ? `（${f.pageRef}）` : ''}`);
          if (textStr(f.tex)) {
            lines.push('');
            lines.push('$$');
            lines.push(String(f.tex).trim());
            lines.push('$$');
            lines.push('');
          }
          if (textStr(f.plain) && textStr(f.plain) !== textStr(f.tex)) {
            pushBullet(lines, '文字表述', f.plain);
          }
          pushBullet(lines, '适用条件与单位', f.conditions);
          pushBullet(lines, '考场提醒', f.note);
          renderExtraFields(f, new Set(['title', 'tex', 'plain', 'conditions', 'pageRef', 'note']), lines);
          lines.push('');
        }
      }
    }

    // Module 04: Pitfalls
    if (s.pitfalls?.length) {
      lines.push('### 04 高频陷阱与避坑辨析');
      for (const p of s.pitfalls) {
        if (stats) stats.pitfalls += 1;
        lines.push(`#### ${p.title}${p.pageRef ? `（${p.pageRef}）` : ''}`);
        pushBullet(lines, '典型错解', p.wrong);
        pushBullet(lines, '病因诊断', p.diagnosis);
        pushBullet(lines, '正解规范', p.right);
        pushBullet(lines, '自检口诀', p.checkRule);
        renderExtraFields(p, new Set(['title', 'pageRef', 'wrong', 'diagnosis', 'right', 'checkRule']), lines);
        lines.push('');
      }
    }

    // Module 05: Worked Examples
    if (s.examples?.length) {
      lines.push('### 05 阶梯典例精讲');
      for (const ex of s.examples) {
        if (stats) stats.examples += 1;
        const meta = [formatTierMeta(ex), ex.tag, ex.pageRef].filter(Boolean).join(' · ');
        const titlePrefix = [ex.label, ex.title].filter(Boolean).join(' · ');
        lines.push(`#### ${titlePrefix || '典例'}${meta ? `（${meta}）` : ''}`);

        const problem = textStr(ex.problem);
        const prompt = textStr(ex.prompt);
        const mainStem = problem || prompt;
        if (mainStem) lines.push(mainStem);
        if (problem && prompt && prompt !== problem) {
          lines.push('');
          pushBullet(lines, '作答引导', prompt);
        }
        lines.push('');
        pushBullet(lines, '已知条件', ex.given);
        pushListField(lines, '审题线索', ex.clues);
        pushBullet(lines, '解题思路', ex.thought);
        pushBullet(lines, '解题策略', ex.strategy);
        pushBullet(lines, '原理依据', ex.principle);
        renderSteps(ex.steps, lines);
        pushBullet(lines, '标准答案', ex.answer || ex.ans);
        pushListField(lines, '采分点', ex.markingPoints);
        pushBullet(lines, '验算核对', ex.verification);
        pushBullet(lines, '易错提醒', ex.pitfall);
        pushBullet(lines, '核心提炼', ex.takeaway);
        renderExtraFields(
          ex,
          new Set([
            'label', 'title', 'tier', 'tierLabel', 'tag', 'pageRef', 'problem', 'prompt',
            'given', 'clues', 'thought', 'strategy', 'principle', 'steps', 'answer', 'ans',
            'markingPoints', 'verification', 'pitfall', 'takeaway'
          ]),
          lines
        );
        lines.push('');
      }
    }

    // Module 06: Practice Questions
    if (s.practice?.length) {
      lines.push('### 06 四阶实战练习题组');
      s.practice.forEach((q, idx) => {
        renderQuestionBlock(q, `第 ${idx + 1} 题`, lines, stats);
      });
    }

    // Module 07: 60s Cheat Sheet
    if (s.cheatSheet?.length) {
      lines.push('### 07 考前 60 秒速记');
      for (const item of s.cheatSheet) lines.push(`- ${item}`);
      lines.push('');
    }

    // Module 08: Quiz & Knowledge Base Provenance
    const matchedIds = new Set();
    const matchedKb = [];
    for (const id of s.kbEntryIds || []) {
      const k = kbIndex.byId.get(id);
      if (k && !matchedIds.has(k.id)) {
        matchedIds.add(k.id);
        matchedKb.push(k);
      }
    }
    for (const k of kbIndex.byLessonSection.get(`${ch.lessonKey}/${s.id}`) || []) {
      if (!matchedIds.has(k.id)) {
        matchedIds.add(k.id);
        matchedKb.push(k);
      }
    }

    if (s.quiz || matchedKb.length) {
      lines.push('### 08 本节通关自检与教材知识库溯源');
      if (s.quiz) {
        if (stats) stats.quizzes += 1;
        renderQuestionBlock(s.quiz, '本节通关快测', lines, null);
      }
      if (matchedKb.length) {
        lines.push('#### 关联教材知识库条目');
        for (const k of matchedKb) {
          if (stats) stats.kbLinks += 1;
          const typeLabel = KB_TYPE_LABELS[k.type] || textStr(k.type);
          const tagMeta = [typeLabel, k.bookTitle].filter(Boolean).join(' · ');
          lines.push(`- **[${k.shortTitle} ${k.page}] ${k.title}**${tagMeta ? `（${tagMeta}）` : ''}`);
          if (textStr(k.summary)) lines.push(`  - 核心内容：${textStr(k.summary)}`);
          if (textStr(k.tex)) {
            lines.push('  $$');
            lines.push(`  ${String(k.tex).trim()}`);
            lines.push('  $$');
          }
          for (const pt of asArray(k.points)) {
            lines.push(`  - 要点：${String(pt).trim()}`);
          }
          if (Array.isArray(k.tags) && k.tags.length) {
            lines.push(`  - 标签：${k.tags.join('、')}`);
          }
        }
        lines.push('');
      }
    }

    renderExtraFields(
      s,
      new Set([
        'id', 't', 'anchor', 'concepts', 'diagrams', 'figs', 'formulas',
        'pitfalls', 'examples', 'practice', 'cheatSheet', 'quiz', 'kbEntryIds'
      ]),
      lines
    );
  }

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

const files = fs.existsSync(v2Dir) ? fs.readdirSync(v2Dir).filter(f => f.endsWith('.json')).sort() : [];
const chapters = files.map(f => ({ file: f, data: JSON.parse(fs.readFileSync(path.join(v2Dir, f), 'utf8')) }));

fs.mkdirSync(path.join(outDir, 'chem'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'phys'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'bio'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'math'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'bundles'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'scopes'), { recursive: true });

const stats = {
  sections: 0,
  tables: 0,
  experiments: 0,
  diagrams: 0,
  formulas: 0,
  pitfalls: 0,
  examples: 0,
  questions: 0,
  quizzes: 0,
  kbLinks: 0
};

const index = { generatedAt: new Date().toISOString(), chapters: [], bundles: [], scopes: [] };
const chapterMarkdownCache = new Map();

for (const { file, data } of chapters) {
  const base = file.replace(/\.json$/, '.md');
  const subDir = data.courseCode === 'physics'
    ? 'phys'
    : (data.courseCode === 'biology'
      ? 'bio'
      : (String(data.courseCode || '').startsWith('adv_math_') ? 'math' : 'chem'));
  const rel = `${subDir}/${base}`;
  const md = chapterToMarkdown(data, stats);
  chapterMarkdownCache.set(file, md);
  fs.writeFileSync(path.join(outDir, rel), md, 'utf8');
  index.chapters.push({ lessonKey: data.lessonKey, courseCode: data.courseCode, chapter: data.chapter, title: data.title, path: rel, bytes: Buffer.byteLength(md) });
}

// Bundles: Chem S1-3, Phys S1-3, Bio S1-3, Adv Maths S1-3 (12 complete packs)
const bundles = [
  { id: 'chem-s1', title: '高中化学（上册）第1–16章完整知识包', filter: ch => ch.courseCode === 'chemistry' && ch.chapter >= 1 && ch.chapter <= 16 },
  { id: 'chem-s2', title: '高中化学（中册）第17–25章完整知识包', filter: ch => ch.courseCode === 'chemistry' && ch.chapter >= 17 && ch.chapter <= 25 },
  { id: 'chem-s3', title: '高中化学（下册）第26–35章完整知识包', filter: ch => ch.courseCode === 'chemistry' && ch.chapter >= 26 && ch.chapter <= 35 },
  { id: 'phys-s1', title: '高中物理（上册）第1–11章完整知识包', filter: ch => ch.courseCode === 'physics' && ch.chapter >= 1 && ch.chapter <= 11 },
  { id: 'phys-s2', title: '高中物理（中册）第12–20章完整知识包', filter: ch => ch.courseCode === 'physics' && ch.chapter >= 12 && ch.chapter <= 20 },
  { id: 'phys-s3', title: '高中物理（下册）第21–27章完整知识包', filter: ch => ch.courseCode === 'physics' && ch.chapter >= 21 && ch.chapter <= 27 },
  { id: 'bio-s1', title: '高中生物（上册）第1–9章完整知识包', filter: ch => ch.courseCode === 'biology' && ch.chapter >= 1 && ch.chapter <= 9 },
  { id: 'bio-s2', title: '高中生物（中册）第10–16章完整知识包', filter: ch => ch.courseCode === 'biology' && ch.chapter >= 10 && ch.chapter <= 16 },
  { id: 'bio-s3', title: '高中生物（下册）第17–19章完整知识包', filter: ch => ch.courseCode === 'biology' && ch.chapter >= 17 && ch.chapter <= 19 },
  { id: 'math-s1', title: '高中高级数学（高一上·下册）第1–13章完整知识包', filter: ch => String(ch.courseCode || '').startsWith('adv_math_') && ch.chapter >= 1 && ch.chapter <= 13 },
  { id: 'math-s2', title: '高中高级数学（高二上·下册）第14–27章完整知识包', filter: ch => String(ch.courseCode || '').startsWith('adv_math_') && ch.chapter >= 14 && ch.chapter <= 27 },
  { id: 'math-s3', title: '高中高级数学（高三上·下册）第28–35章完整知识包', filter: ch => String(ch.courseCode || '').startsWith('adv_math_') && ch.chapter >= 28 && ch.chapter <= 35 }
];

const zipEntries = [];
for (const b of bundles) {
  const subset = chapters
    .filter(c => b.filter(c.data))
    .sort((a, z) => Number(a.data.chapter) - Number(z.data.chapter));
  const tocLines = subset.map(c => `- 第${c.data.chapter}章：${c.data.title}（${c.data.sections.length} 节）`);
  const md = [
    `# ${b.title}`,
    '',
    `> 共收录 ${subset.length} 章精校完整版笔记（含表格、公式、适用条件、例题解答、实验、图表说明、练习题与教材知识库溯源）。`,
    '',
    '## 本知识包章节目录',
    ...tocLines,
    '',
    '---',
    '',
    subset.map(c => chapterMarkdownCache.get(c.file)).join('\n---\n\n')
  ].join('\n');
  const rel = `bundles/${b.id}.md`;
  fs.writeFileSync(path.join(outDir, rel), md, 'utf8');
  const bytes = Buffer.byteLength(md);
  index.bundles.push({ id: b.id, title: b.title, path: rel, chapters: subset.length, bytes });
  zipEntries.push({ name: `${b.id}.md`, data: Buffer.from(md, 'utf8') });
}

const zipRel = 'bundles/uec-notebook-bundles-12packs.zip';
const zipBuf = createZipBuffer(zipEntries, new Date());
fs.writeFileSync(path.join(outDir, zipRel), zipBuf);
index.bundleZip = {
  path: zipRel,
  files: zipEntries.map(e => e.name),
  bytes: zipBuf.length
};

// Exam Scopes: sem1_final, pre_exam, sem2_final, uec
const SCOPE_NAMES = {
  sem1_final: '兴华2027 第一学期期末考范围总包',
  pre_exam: '兴华2027 校内预试范围总包',
  sem2_final: '兴华2027 毕业考全范围总包',
  uec: 'UEC 2027 正式统考范围总包'
};
for (const [scope, label] of Object.entries(SCOPE_NAMES)) {
  const scopedCurr = curriculum.filter(c => (c.examScopes || []).includes(scope));
  const v2Scoped = chapters
    .filter(c => (c.data.examScopes || []).includes(scope))
    .sort((a, z) => `${a.data.subject}-${String(a.data.chapter).padStart(3, '0')}`.localeCompare(`${z.data.subject}-${String(z.data.chapter).padStart(3, '0')}`));
  const lines = [
    `# ${label}`,
    '',
    `共收录 ${scopedCurr.length} 个考纲章节（含已精校物理、化学、生物、高级数学 Note V2 完整 ${v2Scoped.length} 章正文）。`,
    ''
  ];
  for (const subj of ['物理', '化学', '生物', '数学']) {
    const list = scopedCurr.filter(c => c.subject === subj);
    lines.push(`## ${subj}（${list.length} 章）`);
    for (const item of list) {
      lines.push(`- 第${item.chapter}章 ${item.title}（${item.syllabus} | 优先级 ${item.priority}）`);
    }
    lines.push('');
  }
  if (v2Scoped.length) {
    lines.push('---', '# 已精校章节详细内容 (Note V2)', '');
    for (const c of v2Scoped) lines.push(chapterMarkdownCache.get(c.file));
  }
  const md = lines.join('\n');
  const rel = `scopes/${scope}.md`;
  fs.writeFileSync(path.join(outDir, rel), md, 'utf8');
  index.scopes.push({ scope, title: label, path: rel, bytes: Buffer.byteLength(md) });
}

fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify(index, null, 2) + '\n', 'utf8');
console.log(
  `Built notebook-sources/: ${index.chapters.length} chapters (${stats.sections} sections, ${stats.tables} tables, ${stats.experiments} experiments, ${stats.diagrams} diagrams, ${stats.formulas} formulas, ${stats.examples} examples, ${stats.questions} practice Qs, ${stats.quizzes} quizzes, ${stats.kbLinks} KB links), ${index.bundles.length} bundles, ${index.scopes.length} exam scopes, ZIP ${zipRel} (${zipBuf.length} bytes).`
);
