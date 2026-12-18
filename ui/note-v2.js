/* Note V2 8-Module Renderer, KaTeX Inline/Display Hydrator & Interactive Question Controls */
(() => {
  'use strict';

  const MODULE_TITLES_V2 = [
    '考纲与教材锚点',
    '核心概念与本质',
    '公式与方程式卡',
    '高频陷阱与辨析',
    '阶梯典例精讲',
    '四阶实战题组',
    '考前60秒速记',
    '自检与知识库溯源'
  ];

  const KIND_LABELS = {
    definition: '核心定义',
    law: '定量定律',
    mechanism: '微观本质',
    experiment: '教材实验',
    table: '对比速览'
  };

  function safeEsc(s) {
    return typeof window.esc === 'function'
      ? window.esc(s)
      : String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  // Safely render markdown-lite bold/code AND KaTeX display \[...\] / inline \(...\) without double-escaping TeX.
  function richText(str) {
    const raw = String(str ?? '');
    const mathTokens = [];
    const tokenized = raw.replace(/\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)/g, (_, disp, inl) => {
      const idx = mathTokens.length;
      mathTokens.push({ disp: disp !== undefined, tex: (disp !== undefined ? disp : inl).trim() });
      return `@@TEX_${idx}@@`;
    });
    let html = safeEsc(tokenized)
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\n/g, '<br>');
    html = html.replace(/@@TEX_(\d+)@@/g, (_, idxStr) => {
      const tok = mathTokens[Number(idxStr)];
      if (!tok) return '';
      if (tok.disp) {
        return `<div class="tex-block" data-tex="${safeEsc(tok.tex)}">${safeEsc(tok.tex)}</div>`;
      }
      return `<span class="tex-inline" data-tex-inline="${safeEsc(tok.tex)}">${safeEsc(tok.tex)}</span>`;
    });
    return html;
  }

  function richList(arr, ordered = false) {
    const tag = ordered ? 'ol' : 'ul';
    return `<${tag}>${(arr || []).map(item => `<li>${richText(item)}</li>`).join('')}</${tag}>`;
  }

  function renderTable(tbl) {
    if (!tbl || !Array.isArray(tbl.headers)) return '';
    return `<div class="note-v2-table-wrap"><table class="note-v2-table"><thead><tr>${tbl.headers
      .map(h => `<th>${richText(h)}</th>`)
      .join('')}</tr></thead><tbody>${(tbl.rows || [])
      .map(r => `<tr>${r.map(c => `<td>${richText(c)}</td>`).join('')}</tr>`)
      .join('')}</tbody></table></div>`;
  }

  function tierClass(tier) {
    return /^L[1-4]$/.test(tier) ? `tier-${tier}` : 'tier-L2';
  }

  function renderQuestionV2(q, show = false, idxLabel = '') {
    const tierBadge = q.tier
      ? `<span class="note-v2-tier ${tierClass(q.tier)}">${safeEsc(q.tierLabel || q.tier)}</span>`
      : '';
    const styleBadge = q.examStyle ? `<span class="tag">${safeEsc(q.examStyle)}</span>` : '';
    const head = (tierBadge || styleBadge || idxLabel)
      ? `<div class="note-v2-qhead"><span>${idxLabel ? `<b>${safeEsc(idxLabel)}</b> ` : ''}${tierBadge} ${styleBadge}</span>${q.subject_code ? `<button class="text-button" data-a="reader-v2-add-error" data-course="${safeEsc(q.subject_code)}" data-chapter="${safeEsc(q.chapter_id || '')}" data-qid="${safeEsc(q.id || '')}" data-q="${safeEsc(String(q.q || '').slice(0, 140))}">+ 记入错题本</button>` : ''}</div>`
      : '';
    const mcqHtml = Array.isArray(q.options) && q.options.length
      ? `<div class="note-v2-mcq-list" role="group" aria-label="选择题选项">${q.options
          .map((opt, idx) => {
            const letter = ['A', 'B', 'C', 'D'][idx] || opt.slice(0, 1);
            return `<button type="button" class="note-v2-mcq-btn" data-a="reader-v2-mcq" data-choice="${safeEsc(letter)}" data-correct="${safeEsc(q.correctOption || '')}">${richText(opt)}</button>`;
          })
          .join('')}</div>`
      : '';
    const stages = [
      q.analysis ? `<p><b>审题线索：</b>${richText(q.analysis)}</p>` : '',
      q.given ? `<p><b>已知条件：</b>${richText(q.given)}</p>` : '',
      q.method ? `<p><b>解题策略：</b>${richText(q.method)}</p>` : '',
      q.principle ? `<p><b>原理依据：</b>${richText(q.principle)}</p>` : ''
    ].join('');
    const rubric = Array.isArray(q.markingPoints) && q.markingPoints.length
      ? `<div class="note-v2-rubric"><b>采分点参考：</b>${richList(q.markingPoints)}</div>`
      : '';
    return `${head}<p>${richText(q.q)}</p>${mcqHtml}<details class="note-v2-sol-box" ${show ? 'open' : ''}><summary>规范解答与采分点</summary>${stages}${richList(q.steps || [], true)}<p><b>标准答案：</b>${richText(q.ans)}</p>${rubric}${q.verification ? `<p><b>验算校核：</b>${richText(q.verification)}</p>` : ''}${q.pitfall ? `<p><b>失分警示：</b>${richText(q.pitfall)}</p>` : ''}</details>`;
  }

  function renderSectionV2(s, chData, k, stateKey) {
    const v2Sec = chData.sections.find(x => x.id === s.id);
    if (!v2Sec) return null;
    const base = `unit-${stateKey}-${s.id}`;
    const check = `${stateKey}:${s.id}`;
    const kbEntries = (window.UEC_KNOWLEDGE_BASE?.entries || []).filter(e =>
      (v2Sec.kbEntryIds || []).includes(e.id) || (e.lessonKey === k && e.section === s.id)
    );

    const m1 = `
      <div class="note-v2-provenance">
        <span class="note-v2-pill is-source">${safeEsc(v2Sec.anchor.pages)}</span>
        <span class="note-v2-pill">考纲 ${safeEsc(v2Sec.anchor.syllabus)}</span>
        <span>${safeEsc(v2Sec.anchor.examWeight || '')}</span>
      </div>
      <div class="note-v2-anchor-grid">
        <div class="note-v2-anchor-box"><h5>本节核心学习目标</h5>${richList(v2Sec.anchor.goals)}</div>
        <div class="note-v2-anchor-box"><h5>前置知识与英语术语</h5>${richList(v2Sec.anchor.prerequisites || [])}${v2Sec.anchor.terms ? `<p class="mu">术语：${safeEsc(v2Sec.anchor.terms)}</p>` : ''}</div>
      </div>`;

    const m2 = `<div class="note-v2-concepts">${v2Sec.concepts.map(c => `
      <article class="note-v2-concept-card" data-kind="${safeEsc(c.kind)}">
        <div class="note-v2-concept-head">
          <h5><span class="tag">${safeEsc(KIND_LABELS[c.kind] || c.kind)}</span> ${richText(c.title)}</h5>
          <span class="note-v2-page-tag">${safeEsc(c.pageRef)}</span>
        </div>
        ${(c.body || []).map(p => `<p>${richText(p)}</p>`).join('')}
        ${renderTable(c.table)}
        ${c.takeaway ? `<div class="note-v2-takeaway"><b>核心提炼：</b>${richText(c.takeaway)}</div>` : ''}
      </article>`).join('')}</div>`;

    const v2FigsHtml = Array.isArray(v2Sec.diagrams) && v2Sec.diagrams.length
      ? `<div class="note-v2-figure-grid">${v2Sec.diagrams.map(d => `<figure class="note-v2-figure"><button type="button" class="figure-open" data-a="figure-open" data-src="${safeEsc(d.src)}" data-caption="${safeEsc(d.caption || d.alt || '')}" aria-label="放大查看：${safeEsc(d.caption || d.alt || '')}"><img src="${safeEsc(d.src)}" alt="${safeEsc(d.alt || d.caption || '')}" decoding="async"></button><figcaption>${d.pageRef ? `<span class="note-v2-page-tag">${safeEsc(d.pageRef)}</span> ` : ''}${richText(d.caption || '')} <span class="mu">· 点击放大</span></figcaption></figure>`).join('')}</div>`
      : '';

    const legacyFigs = (s.figs || [])
      .filter(f => !(window.QUARANTINED_LEGACY_FIGURES || []).includes(f[0]) && !Object.hasOwn(window.V22_SUPERSEDED_FIGURES || {}, f[0]))
      .map(f => typeof window.figureBlock === 'function' ? window.figureBlock(f[0], f[1]) : '')
      .join('');

    const m3 = `${v2FigsHtml || legacyFigs}<div class="note-v2-formula-grid">${v2Sec.formulas.map(f => `
      <article class="note-v2-formula-card">
        <div class="note-v2-concept-head"><b>${safeEsc(f.title)}</b><span class="note-v2-page-tag">${safeEsc(f.pageRef)}</span></div>
        <div class="tex-block" data-tex="${safeEsc(f.tex)}">${safeEsc(f.tex)}</div>
        <div class="note-v2-formula-meta">
          <p><b>适用条件与单位：</b>${richText(f.conditions)}</p>
          ${f.note ? `<p><b>考场提醒：</b>${richText(f.note)}</p>` : ''}
        </div>
      </article>`).join('')}</div>`;

    const m4 = `<div class="note-v2-pitfall-grid">${v2Sec.pitfalls.map(p => `
      <article class="note-v2-pitfall-card">
        <h5>${richText(p.title)}</h5>
        <p><b>典型错解：</b>${richText(p.wrong)}</p>
        <p><b>病因诊断：</b>${richText(p.diagnosis)}</p>
        <p class="pitfall-right"><b>正解规范：</b>${richText(p.right)}</p>
        <p class="mu"><b>自检口诀：</b>${richText(p.checkRule)}</p>
      </article>`).join('')}</div>`;

    const m5 = v2Sec.examples.map(ex => `
      <article class="note-v2-example-card">
        <div class="note-v2-qhead">
          <span><b>${safeEsc(ex.label)} · ${safeEsc(ex.title)}</b></span>
          <span class="note-v2-tier ${tierClass(ex.tier)}">${safeEsc(ex.tierLabel || ex.tier)}</span>
        </div>
        <p>${richText(ex.prompt)}</p>
        <p><b>审题线索：</b>${richText(ex.clues)}</p>
        <p><b>解题策略：</b>${richText(ex.strategy)}</p>
        <details class="note-v2-sol-box">
          <summary>展开规范步骤与采分点（建议先独立思索 60 秒）</summary>
          ${richList(ex.steps, true)}
          <p><b>答案：</b>${richText(ex.answer)}</p>
          ${ex.markingPoints ? `<div class="note-v2-rubric"><b>采分点：</b>${richList(ex.markingPoints)}</div>` : ''}
          ${ex.verification ? `<p><b>验算核对：</b>${richText(ex.verification)}</p>` : ''}
          ${ex.pitfall ? `<p class="mu"><b>易错提醒：</b>${richText(ex.pitfall)}</p>` : ''}
        </details>
      </article>`).join('');

    const m6 = `
      <div class="note-v2-practice-toolbar" role="group" aria-label="按难度筛选练习题">
        <button type="button" class="on" data-a="reader-v2-tier" data-tier="all">全部 (${v2Sec.practice.length})</button>
        ${['L1', 'L2', 'L3', 'L4'].map(t => {
          const n = v2Sec.practice.filter(q => q.tier === t).length;
          const lbl = { L1: 'L1 基础', L2: 'L2 期末', L3: 'L3 预试', L4: 'L4 统考压轴' }[t];
          return n ? `<button type="button" data-a="reader-v2-tier" data-tier="${t}">${lbl} (${n})</button>` : '';
        }).join('')}
      </div>
      ${v2Sec.practice.map((q, idx) => `
        <article class="note-v2-qcard" id="${base}-q${idx + 1}" data-tier="${safeEsc(q.tier)}">
          ${renderQuestionV2({ ...q, subject_code: chData.courseCode, chapter_id: chData.chapter }, false, `第 ${idx + 1} 题`)}
        </article>`).join('')}`;

    const m7 = `<div class="note-v2-cheatsheet">${richList(v2Sec.cheatSheet)}</div>`;

    const curCheck = window.S?.checks?.[check];
    const m8 = `
      ${kbEntries.length ? `<div><b>关联内置知识库条目（点击查阅原书页码）：</b><div class="note-v2-kb-links">${kbEntries.map(e => `<button type="button" class="note-v2-kb-chip" data-a="dash-kb-open" data-kbid="${safeEsc(e.id)}">[${safeEsc(e.shortTitle)} ${safeEsc(e.page)}] ${safeEsc(e.title)} →</button>`).join('')}</div></div>` : ''}
      <div class="note-v2-qcard">${renderQuestionV2(v2Sec.quiz, false, '本节通关快测')}</div>
      <div class="row">
        <span class="mu">掌握度自评（保存于本机）：</span>
        ${['需重学', '看解析才会', '能独立解释'].map((v, i) => `<button type="button" data-a="section-check" data-k="${safeEsc(check)}" data-v="${i}" class="${curCheck === i ? 'on' : ''}">${v}${curCheck === i ? ' ✓' : ''}</button>`).join('')}
      </div>`;

    const blocks = [m1, m2, m3, m4, m5, m6, m7, m8];
    return `<details class="card lesson-section lesson-section-v2" id="${base}" data-note-version="2" open>
      <summary>${safeEsc(s.id)} ${safeEsc(s.t)} <span class="note-v2-pill">教材精校 V2 · 8模块</span><span class="note-v2-pill is-source">${safeEsc(v2Sec.anchor.pages)}</span></summary>
      <div class="module-links">${MODULE_TITLES_V2.map((t, i) => `<a href="#${base}-m${i + 1}">${String(i + 1).padStart(2, '0')} ${t}</a>`).join('')}</div>
      ${blocks.map((b, i) => `<section class="note-module note-module-v2" data-module="${i + 1}" data-module-title="${MODULE_TITLES_V2[i]}" id="${base}-m${i + 1}"><h4>${String(i + 1).padStart(2, '0')} ${MODULE_TITLES_V2[i]}</h4>${b}</section>`).join('')}
    </details>`;
  }

  // Wrap renderSection
  const prevRenderSection = window.renderSection;
  if (typeof prevRenderSection === 'function') {
    window.renderSection = function (s, k, stateKey = k) {
      const v2 = window.NOTES_V2?.[k];
      if (v2) {
        const html = renderSectionV2(s, v2, k, stateKey);
        if (html) return html;
      }
      return prevRenderSection(s, k, stateKey);
    };
  }

  // Wrap renderQuestion globally so Question Bank / Mock / Search also render KaTeX + L1-L4 tiers cleanly.
  const prevRenderQuestion = window.renderQuestion;
  if (typeof prevRenderQuestion === 'function') {
    window.renderQuestion = function (q, show = false) {
      if (q && (q.tier || q.options || q.markingPoints || /\\\(|\\\[/.test(String(q.q || '') + String(q.ans || '')))) {
        return renderQuestionV2(q, show);
      }
      return prevRenderQuestion(q, show);
    };
  }

  const SCOPE_MAP = { sem1_final: '上半年期末考', pre_exam: '预试', sem2_final: '毕业考', uec: 'UEC 统考' };

  function buildHeroBlock(v2, k, extraBadgesHtml = '') {
    const scopeHtml = (v2.examScopes || []).map(sc => `<span class="note-v2-pill is-scope">${SCOPE_MAP[sc] || sc}</span>`).join('');
    const treeHtml = window.InteractiveBlocks?.renderConceptMindmap
      ? window.InteractiveBlocks.renderConceptMindmap(v2)
      : (v2.chapterOverview?.conceptTree
        ? `<div class="note-v2-overview-tree">${v2.chapterOverview.conceptTree.map(b => `<div class="note-v2-tree-branch"><b>${safeEsc(b.branch)}</b><ul>${b.items.map(it => `<li>${safeEsc(it)}</li>`).join('')}</ul></div>`).join('')}</div>`
        : '');
    const pastPapersHtml = Array.isArray(v2.pastPapers) && v2.pastPapers.length
      ? `<h5>2018–2025 UEC 历届真题直达（按本章模型筛选）</h5>
         <p class="mu">逆向提分用法：先自己画图列式，卡住超过 3 分钟只点开网站里的「一句话提示」，不要直接看完整解答。</p>
         <ul>${v2.pastPapers.map(p => `<li><a href="${safeEsc(p.url)}" target="_blank" rel="noopener"><b>${safeEsc(p.year)} ${safeEsc(p.paper)} ${safeEsc(p.qno)}</b> · ${safeEsc(p.model)}</a>${p.hint ? ` <small class="mu">（提示：${safeEsc(p.hint)}）</small>` : ''}</li>`).join('')}</ul>`
      : '';
    const examGuideHtml = `
      ${v2.paperFocus?.length ? `<h5>命题结构对齐</h5>${richList(v2.paperFocus)}` : ''}
      ${v2.solvingWorkflow?.length ? `<h5>标准解题流</h5>${richList(v2.solvingWorkflow, true)}` : ''}
      ${v2.questionTypes?.length ? `<h5>高频题型</h5>${richList(v2.questionTypes)}` : ''}
      ${v2.scoringNotes?.length ? `<h5>Paper 2 采分要点</h5>${richList(v2.scoringNotes)}` : ''}
      ${pastPapersHtml}`;

    const clozeOn = typeof document !== 'undefined' && document.body?.classList?.contains('cloze-mode');
    const sprintOn = typeof document !== 'undefined' && document.body?.classList?.contains('sprint-review-mode');

    return `
      <div class="note-v2-badge-row">
        <span class="note-v2-pill">UEC 教材精校 V2 · 8模块</span>
        <span class="note-v2-pill is-source">${safeEsc(v2.bookCitation)}</span>
        ${extraBadgesHtml}
        ${scopeHtml}
      </div>
      <div class="note-v2-actions" role="toolbar" aria-label="本章高效学习工具">
        <button type="button" data-a="reader-v2-sprint" aria-pressed="${Boolean(sprintOn)}" title="只展开公式、陷阱与60秒速记">${sprintOn ? '退出速览' : '考前速览'}</button>
        <button type="button" data-a="reader-v2-toggle-sections">折叠全部小节</button>
        <button type="button" data-a="reader-v2-cloze" aria-pressed="${Boolean(clozeOn)}" title="快捷键 Space">挖空背诵</button>
        <button type="button" data-a="fsrs-open-chapter" data-key="${safeEsc(k)}">60秒滑卡</button>
        <button type="button" data-a="nb-open-chapter" data-key="${safeEsc(k)}">Gemini Notebook ↗</button>
        <button type="button" data-a="scratch-open-chapter" data-key="${safeEsc(k)}">随手草稿</button>
        <button type="button" data-a="reader-v2-print">打印 PDF</button>
      </div>
      <div class="note-v2-hero-tabs" role="tablist" aria-label="章节导览切换">
        <button type="button" class="note-v2-hero-tab is-active" role="tab" aria-selected="true" data-a="reader-v2-hero-tab" data-pane="content">正文精讲</button>
        <button type="button" class="note-v2-hero-tab" role="tab" aria-selected="false" data-a="reader-v2-hero-tab" data-pane="mindmap">概念导图</button>
        <button type="button" class="note-v2-hero-tab" role="tab" aria-selected="false" data-a="reader-v2-hero-tab" data-pane="exam">考情与踩分攻略</button>
      </div>
      <div class="note-v2-hero-pane" data-hero-pane="mindmap">
        ${v2.chapterOverview?.summary ? `<p>${richText(v2.chapterOverview.summary)}</p>` : ''}
        ${treeHtml}
      </div>
      <div class="note-v2-hero-pane" data-hero-pane="exam">
        ${examGuideHtml}
      </div>`;
  }

  function heroMotifTheme(v2, k) {
    const key = String(k || '');
    const code = String(v2?.courseCode || '');
    const subj = String(v2?.subject || '');
    if (key.startsWith('数学') || code.startsWith('adv_math') || subj === '数学') return 'math';
    if (key.startsWith('物理') || subj === '物理') return 'physics';
    if (key.startsWith('化学') || subj === '化学') return 'chemistry';
    return 'biology';
  }

  function wrapHeroSvg(body) {
    return `<svg viewBox="0 0 280 156" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  function chapterHeroMotif(v2, k) {
    const theme = heroMotifTheme(v2, k);
    const title = String(v2?.title || '');

    if (theme === 'math') {
      if (/概率|统计|排列|组合|二项|常态|分布/.test(title)) {
        return {
          theme,
          svg: wrapHeroSvg(
            '<path d="M24 128 H258 M142 20 V136" stroke-opacity="0.45"/>' +
            '<path d="M98 128 V84 H116 V128 M120 128 V48 H138 V128 M146 128 V48 H164 V128 M168 128 V84 H186 V128" stroke-dasharray="3 3" stroke-opacity="0.5"/>' +
            '<path d="M32 126 C66 126 84 114 102 80 C118 48 128 32 142 32 C156 32 166 48 182 80 C200 114 218 126 252 126" stroke-width="2"/>' +
            '<circle cx="142" cy="32" r="2.8" fill="currentColor"/>'
          )
        };
      }
      if (/微分|积分|导数|极限/.test(title)) {
        return {
          theme,
          svg: wrapHeroSvg(
            '<path d="M28 126 H254 M52 18 V140" stroke-opacity="0.45"/>' +
            '<path d="M96 126 V88 H114 V126 M114 126 V72 H132 V126 M132 126 V58 H150 V126 M150 126 V64 H168 V126" stroke-dasharray="2.5 2.5" stroke-opacity="0.55"/>' +
            '<path d="M46 116 C78 112 104 72 138 56 C172 40 202 88 242 34" stroke-width="2"/>' +
            '<path d="M74 90 L198 30" stroke-dasharray="4 3"/>' +
            '<circle cx="138" cy="56" r="3.2" fill="currentColor"/>'
          )
        };
      }
      if (/三角|正弦|余弦|弧度/.test(title)) {
        return {
          theme,
          svg: wrapHeroSvg(
            '<circle cx="76" cy="78" r="44"/>' +
            '<path d="M22 78 H258 M76 22 V134" stroke-opacity="0.45"/>' +
            '<path d="M76 78 L108 48 V78" stroke-dasharray="3 3"/>' +
            '<circle cx="108" cy="48" r="2.8" fill="currentColor"/>' +
            '<path d="M132 78 Q154 32 176 78 T220 78 T254 58" stroke-width="1.9"/>'
          )
        };
      }
      if (/向量|空间|立体|平面/.test(title)) {
        return {
          theme,
          svg: wrapHeroSvg(
            '<path d="M130 92 V22 M130 92 L242 92 M130 92 L66 134" stroke-opacity="0.5"/>' +
            '<path d="M130 92 L214 44 L190 112 Z" stroke-dasharray="3 3" stroke-opacity="0.55"/>' +
            '<path d="M130 92 L214 44 M206 42 L214 44 L211 52" stroke-width="1.9"/>' +
            '<path d="M130 92 L190 112 M183 106 L190 112 L181 115" stroke-width="1.7"/>' +
            '<circle cx="214" cy="44" r="2.6" fill="currentColor"/>'
          )
        };
      }
      if (/圆锥|椭圆|抛物线|双曲线|圆|坐标|直线|解析/.test(title)) {
        return {
          theme,
          svg: wrapHeroSvg(
            '<path d="M26 78 H256 M142 18 V140" stroke-opacity="0.45"/>' +
            '<ellipse cx="142" cy="78" rx="78" ry="42" stroke-width="1.8"/>' +
            '<path d="M62 28 L222 128 M62 128 L222 28" stroke-dasharray="4 4" stroke-opacity="0.45"/>' +
            '<circle cx="94" cy="78" r="2.8" fill="currentColor"/><circle cx="190" cy="78" r="2.8" fill="currentColor"/>'
          )
        };
      }
      if (/复数|矩阵|行列式|数列|级数/.test(title)) {
        return {
          theme,
          svg: wrapHeroSvg(
            '<path d="M62 34 H50 V122 H62 M134 34 H146 V122 H134" stroke-width="1.9"/>' +
            '<circle cx="78" cy="56" r="3"/><circle cx="118" cy="56" r="3"/><circle cx="78" cy="78" r="3"/><circle cx="118" cy="78" r="3"/><circle cx="78" cy="100" r="3"/><circle cx="118" cy="100" r="3"/>' +
            '<path d="M168 78 H254 M210 28 V128" stroke-opacity="0.45"/>' +
            '<circle cx="210" cy="78" r="34" stroke-dasharray="3 3" stroke-opacity="0.55"/>' +
            '<path d="M210 78 L236 52 M229 52 L236 52 L236 59" stroke-width="1.8"/>'
          )
        };
      }
      return {
        theme,
        svg: wrapHeroSvg(
          '<path d="M30 124 H252 M56 20 V140" stroke-opacity="0.45"/>' +
          '<path d="M44 134 L172 22" stroke-dasharray="4 4" stroke-opacity="0.5"/>' +
          '<path d="M58 118 C110 114 148 96 178 28" stroke-width="1.9"/>' +
          '<path d="M74 122 C88 68 134 46 236 38" stroke-width="1.6" stroke-opacity="0.8"/>' +
          '<circle cx="144" cy="64" r="2.8" fill="currentColor"/>'
        )
      };
    }

    if (theme === 'physics') {
      if (/光|反射|折射|透镜|棱镜/.test(title)) {
        return {
          theme,
          svg: wrapHeroSvg(
            '<polygon points="108,34 62,122 154,122" stroke-width="1.8"/>' +
            '<path d="M24 94 L85 78" stroke-width="1.8"/>' +
            '<path d="M85 78 L131 82" stroke-dasharray="3 3"/>' +
            '<path d="M131 82 L248 54 M131 82 L250 82 M131 82 L246 112" stroke-width="1.5"/>' +
            '<path d="M196 36 C206 60 206 100 196 124 C186 100 186 60 196 36 Z" stroke-opacity="0.6"/>'
          )
        };
      }
      if (/波|振动|声|干涉|衍射/.test(title)) {
        return {
          theme,
          svg: wrapHeroSvg(
            '<path d="M24 78 H258" stroke-opacity="0.4"/>' +
            '<path d="M28 78 Q52 28 76 78 T124 78 T172 78 T220 78 T254 54" stroke-width="2"/>' +
            '<path d="M28 78 Q52 128 76 78 T124 78 T172 78 T220 78" stroke-dasharray="3 3" stroke-opacity="0.55"/>' +
            '<circle cx="76" cy="78" r="2.6" fill="currentColor"/><circle cx="124" cy="78" r="2.6" fill="currentColor"/><circle cx="172" cy="78" r="2.6" fill="currentColor"/>'
          )
        };
      }
      if (/电|磁|感应|交流|场|流/.test(title)) {
        return {
          theme,
          svg: wrapHeroSvg(
            '<path d="M52 78 C52 52 72 52 72 78 C72 104 92 104 92 78 C92 52 112 52 112 78 C112 104 132 104 132 78 C132 52 152 52 152 78" stroke-width="1.8"/>' +
            '<ellipse cx="102" cy="78" rx="68" ry="44" stroke-dasharray="3 3" stroke-opacity="0.6"/>' +
            '<path d="M174 78 Q194 40 214 78 T254 78" stroke-width="1.8"/>' +
            '<path d="M168 78 H256" stroke-opacity="0.4"/>'
          )
        };
      }
      if (/热|温度|气体|热力学/.test(title)) {
        return {
          theme,
          svg: wrapHeroSvg(
            '<path d="M46 24 V128 H248" stroke-opacity="0.5"/>' +
            '<path d="M64 36 C82 88 124 108 232 116" stroke-width="1.9"/>' +
            '<path d="M84 28 C102 74 146 94 242 102" stroke-dasharray="3 3"/>' +
            '<circle cx="176" cy="52" r="3"/><path d="M176 52 L196 40"/><circle cx="212" cy="64" r="3"/><path d="M212 64 L230 74"/>'
          )
        };
      }
      if (/量子|原子|核|相对论|近代/.test(title)) {
        return {
          theme,
          svg: wrapHeroSvg(
            '<ellipse cx="152" cy="78" rx="64" ry="22" transform="rotate(28 152 78)"/>' +
            '<ellipse cx="152" cy="78" rx="64" ry="22" transform="rotate(-28 152 78)"/>' +
            '<ellipse cx="152" cy="78" rx="22" ry="64" stroke-dasharray="3 3" stroke-opacity="0.65"/>' +
            '<circle cx="152" cy="78" r="5" fill="currentColor"/>' +
            '<circle cx="206" cy="54" r="3" fill="currentColor"/>'
          )
        };
      }
      return {
        theme,
        svg: wrapHeroSvg(
          '<polygon points="44,126 226,126 226,46" stroke-opacity="0.6"/>' +
          '<rect x="136" y="64" width="32" height="22" transform="rotate(-23.5 152 75)" stroke-width="1.8"/>' +
          '<path d="M152 75 L152 118 M152 75 L196 56 M190 54 L196 56 L193 62" stroke-width="1.6"/>' +
          '<path d="M38 110 Q106 20 198 110" stroke-dasharray="3 3" stroke-opacity="0.65"/>'
        )
      };
    }

    if (theme === 'chemistry') {
      if (/有机|烷|烯|炔|芳香|苯|卤|醇|酚|醛|酮|酸|酯|高分子|碳水|胺/.test(title)) {
        return {
          theme,
          svg: wrapHeroSvg(
            '<polygon points="94,42 128,62 128,100 94,120 60,100 60,62" stroke-width="1.9"/>' +
            '<circle cx="94" cy="81" r="21" stroke-dasharray="3 3"/>' +
            '<path d="M128 62 L162 42 L196 62 L230 42 L252 56" stroke-width="1.8"/>' +
            '<path d="M193 62 V94 M199 62 V94"/>'
          )
        };
      }
      if (/电化学|氧化|还原|电池|电解/.test(title)) {
        return {
          theme,
          svg: wrapHeroSvg(
            '<path d="M46 54 V124 H116 V54 M174 54 V124 H244 V54" stroke-width="1.7"/>' +
            '<path d="M46 86 H116 M174 86 H244" stroke-dasharray="3 3" stroke-opacity="0.55"/>' +
            '<path d="M68 42 V108 M222 42 V108" stroke-width="2.4"/>' +
            '<path d="M96 100 V46 Q145 26 194 46 V100" stroke-width="1.5"/>' +
            '<path d="M68 42 C108 16 182 16 222 42 M214 38 L222 42 L217 49" stroke-dasharray="3 3"/>'
          )
        };
      }
      if (/原子|周期|化学键|分子|晶体/.test(title)) {
        return {
          theme,
          svg: wrapHeroSvg(
            '<circle cx="152" cy="78" r="7" fill="currentColor"/>' +
            '<circle cx="152" cy="78" r="28"/>' +
            '<circle cx="152" cy="78" r="52" stroke-dasharray="4 3"/>' +
            '<circle cx="180" cy="78" r="3" fill="currentColor"/>' +
            '<circle cx="116" cy="40" r="3" fill="currentColor"/>' +
            '<circle cx="188" cy="116" r="3" fill="currentColor"/>'
          )
        };
      }
      if (/平衡|离子|酸碱|溶液|速率|能量/.test(title)) {
        return {
          theme,
          svg: wrapHeroSvg(
            '<path d="M42 22 V128 H250" stroke-opacity="0.5"/>' +
            '<path d="M48 34 C94 38 118 76 164 82 H242" stroke-width="1.9"/>' +
            '<path d="M48 122 C94 118 118 86 164 82 H242" stroke-dasharray="3 3" stroke-width="1.6"/>' +
            '<path d="M164 26 V128" stroke-opacity="0.35"/>'
          )
        };
      }
      return {
        theme,
        svg: wrapHeroSvg(
          '<path d="M118 26 H162 M126 26 V58 L84 124 H196 L154 58 V26" stroke-width="1.8"/>' +
          '<path d="M100 100 Q140 92 180 100" stroke-dasharray="3 3"/>' +
          '<circle cx="132" cy="84" r="3"/><circle cx="148" cy="72" r="2.5"/><circle cx="138" cy="52" r="2"/>' +
          '<polygon points="218,54 236,64 236,84 218,94 200,84 200,64" stroke-opacity="0.65"/>'
        )
      };
    }

    if (/遗传|基因|DNA|核酸|分裂|生殖|生物技术|应用/.test(title)) {
      return {
        theme,
        svg: wrapHeroSvg(
          '<path d="M64 36 C104 36 104 120 144 120 C184 120 184 36 224 36 C244 36 254 54 262 72" stroke-width="1.9"/>' +
          '<path d="M64 120 C104 120 104 36 144 36 C184 36 184 120 224 120 C244 120 254 102 262 84" stroke-width="1.9"/>' +
          '<path d="M84 44 V112 M104 70 V86 M124 44 V112 M164 44 V112 M184 70 V86 M204 44 V112" stroke-dasharray="2.5 2.5"/>'
        )
      };
    }
    if (/细胞|分化|酶|光合|呼吸|物质|能量|代谢/.test(title)) {
      return {
        theme,
        svg: wrapHeroSvg(
          '<ellipse cx="152" cy="78" rx="84" ry="44" stroke-width="1.8"/>' +
          '<path d="M88 78 C98 54 114 96 126 62 C138 42 152 104 166 60 C178 44 196 100 212 72" stroke-width="1.5"/>' +
          '<circle cx="116" cy="52" r="9" stroke-dasharray="3 3"/><circle cx="192" cy="96" r="6"/>'
        )
      };
    }
    if (/生态|保育|多样性|演化|植物/.test(title)) {
      return {
        theme,
        svg: wrapHeroSvg(
          '<path d="M74 122 C88 64 156 28 232 34 C220 96 154 130 74 122 Z" stroke-width="1.8"/>' +
          '<path d="M58 134 C104 102 158 72 232 34" stroke-width="1.5"/>' +
          '<path d="M126 92 L118 62 M154 76 L148 48 M142 82 L176 86 M168 68 L202 68" stroke-dasharray="3 3"/>'
        )
      };
    }
    return {
      theme,
      svg: wrapHeroSvg(
        '<circle cx="102" cy="78" r="24" stroke-width="1.8"/>' +
        '<circle cx="102" cy="78" r="8" stroke-dasharray="2.5 2.5"/>' +
        '<path d="M84 62 L64 42 M78 78 L52 78 M84 94 L64 114 M114 56 L124 34 M126 78 H196"/>' +
        '<rect x="136" y="70" width="18" height="16" rx="4"/><rect x="162" y="70" width="18" height="16" rx="4"/>' +
        '<path d="M196 78 L206 78 L214 48 L224 106 L232 78 H254" stroke-width="1.7"/>'
      )
    };
  }

  function renderMathHero(k, headerHtml = '', extraBadgesHtml = '') {
    const v2 = window.NOTES_V2?.[k];
    if (!v2) return '';
    const motif = chapterHeroMotif(v2, k);
    return `<section class="card note-v2-hero" data-subject="${motif.theme}"><div class="note-v2-hero-art" aria-hidden="true">${motif.svg}</div>${headerHtml}${buildHeroBlock(v2, k, extraBadgesHtml)}</section>`;
  }

  // Wrap vLesson to render compact V2 chapter hero, tabbed metadata, unwritten syllabus card, and strip duplicate legacy dumps.
  const prevVLesson = window.vLesson;
  if (typeof prevVLesson === 'function') {
    window.vLesson = function (k) {
      const html = prevVLesson(k);
      const v2 = window.NOTES_V2?.[k];
      if (typeof document === 'undefined') return html;

      if (!v2) {
        const L = typeof window.LS === 'function' ? window.LS(k) : null;
        const d = typeof window.findUnit === 'function' ? window.findUnit(k) : null;
        if (!L && d) {
          const scopes = (window.ExamScopeHelper?.scopesFor?.(d[0], d[2]) || []).map(sc => SCOPE_MAP[sc] || sc);
          const scopeHtml = scopes.map(sc => `<span class="note-v2-pill is-scope">${safeEsc(sc)}</span>`).join('');
          const z = typeof window.zone === 'function' ? window.zone(d) : '';
          return `<section class="syllabus-action-card">
            <div class="note-v2-hero-header-bar">
              <button data-a="tab" data-k="map">← 课程地图</button>
              <span class="note-v2-pill">章节考纲作战卡 · 待精校编写</span>
            </div>
            <h3>${safeEsc((window.SN?.[d[0]] || d[0]))} 第${d[2]}章 · ${safeEsc(d[3])}</h3>
            <div class="note-v2-badge-row">
              <span class="tag P${safeEsc(d[6]?.[1] || '1')}">${safeEsc(d[6] || '核心')}</span>
              ${z ? `<span class="tag zb">${safeEsc(z)}</span>` : ''}
              ${scopeHtml}
            </div>
            <div class="syllabus-meta-grid">
              <div class="syllabus-meta-box"><b>考纲条目</b><p>${safeEsc(d[4] || '对照 UEC 考纲')}</p></div>
              <div class="syllabus-meta-box"><b>备考备注</b><p>${safeEsc(d[7] || '本章保留原目录，完整 Note V2 正在按大考优先级补齐。')}</p></div>
            </div>
            <div class="note-v2-actions">
              <button type="button" class="primary" data-a="nb-open-chapter" data-key="${safeEsc(k)}">打开 Gemini Notebook ↗</button>
              <button type="button" data-a="scratch-open-chapter" data-key="${safeEsc(k)}">随手草稿纸</button>
            </div>
          </section>`;
        }
        return html;
      }

      const holder = document.createElement('div');
      holder.innerHTML = html;

      const topCard = holder.firstElementChild;
      if (topCard) {
        const motif = chapterHeroMotif(v2, k);
        topCard.classList.add('note-v2-hero');
        topCard.dataset.subject = motif.theme;
        const art = document.createElement('div');
        art.className = 'note-v2-hero-art';
        art.setAttribute('aria-hidden', 'true');
        art.innerHTML = motif.svg;
        topCard.prepend(art);
        topCard.querySelectorAll(':scope > .mu').forEach(el => {
          const txt = el.textContent?.trim() || '';
          if (!txt || txt === v2.bookCitation || /教材精校|化上|化中|化下/.test(txt)) {
            el.remove();
          }
        });
        const compactBar = document.createElement('div');
        compactBar.innerHTML = buildHeroBlock(v2, k);
        topCard.append(compactBar);
      }

      // Remove redundant legacy bottom ex/pr/toc/exam cards if already integrated inside V2 hero, reader rail & 8-module sections.
      holder.querySelectorAll(':scope > section.card:not(.note-v2-hero), :scope > details.card:not(.lesson-section)').forEach(el => {
        const h3 = el.querySelector(':scope > h3')?.textContent?.trim() || '';
        const sum = el.querySelector(':scope > summary')?.textContent?.trim() || '';
        if (h3 === '本章小节目录' || ['兴华校内与UEC正式统考资料', '考试答题方式', '例题（含完整步骤）', '练习与模拟题（基础→困难）'].some(x => sum.startsWith(x))) {
          el.remove();
        }
      });

      return holder.innerHTML;
    };
  }

  // Upgrade renderStudyMath so KaTeX renders in ALL views (V2 notes, KB, Bank, Mock Review, Search) with both display and inline math.
  let katexPromise = null;
  function ensureKatex() {
    if (window.katex) return Promise.resolve();
    if (!katexPromise) {
      if (!document.getElementById('katex-style')) {
        const l = document.createElement('link');
        l.id = 'katex-style';
        l.rel = 'stylesheet';
        l.href = 'vendor/katex/katex.min.css';
        document.head.append(l);
      }
      katexPromise = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'vendor/katex/katex.min.js';
        s.onload = resolve;
        s.onerror = () => {
          katexPromise = null;
          s.remove();
          reject(new Error('KaTeX load failed'));
        };
        document.head.append(s);
      });
    }
    return katexPromise;
  }

  const prevRenderStudyMath = window.renderStudyMath;
  window.renderStudyMath = async function () {
    // Sync V2 formulas into STUDY_FORMULAS for legacy consumers
    for (const [key, ch] of Object.entries(window.NOTES_V2 || {})) {
      window.STUDY_FORMULAS = window.STUDY_FORMULAS || {};
      for (const s of ch.sections || []) {
        if (s.formulas?.length) {
          window.STUDY_FORMULAS[`${key}/${s.id}`] = s.formulas.map(f => [f.title, f.tex, f.conditions]);
        }
      }
    }

    // Legacy Module 5 formula card injection for non-V2 chapters
    const legacySections = [...document.querySelectorAll('.lesson-section:not(.lesson-section-v2)')];
    for (const section of legacySections) {
      const m = section.id.match(/^unit-(?:(?:adv_math_i|adv_math_ii):)?((?:数学|物理|化学|生物)\d+)-([\d.]+)$/);
      if (!m) continue;
      const entries = window.STUDY_FORMULAS?.[m[1] + '/' + m[2]];
      if (!entries) continue;
      const host = section.querySelector('[data-module="5"]');
      if (!host || host.querySelector('.typeset-formulas')) continue;
      const box = document.createElement('div');
      box.className = 'typeset-formulas';
      box.innerHTML = '<h5>公式速览</h5>' + entries.map(([title, tex, condition]) => `<div class="formula-card"><b>${safeEsc(title)}</b><div class="tex-formula" data-tex="${safeEsc(tex)}">${safeEsc(tex)}</div><small>${safeEsc(condition)}</small></div>`).join('');
      host.querySelector('h4')?.after(box);
    }

    const displayNodes = [...document.querySelectorAll('[data-tex]:not([data-typeset="true"])')];
    const inlineNodes = [...document.querySelectorAll('[data-tex-inline]:not([data-typeset="true"])')];
    if (!displayNodes.length && !inlineNodes.length) {
      if (typeof prevRenderStudyMath === 'function' && legacySections.length) {
        return prevRenderStudyMath();
      }
      return;
    }

    try {
      await ensureKatex();
      for (const el of displayNodes) {
        window.katex.render(el.dataset.tex, el, { displayMode: true, throwOnError: false, trust: false, strict: 'warn' });
        el.dataset.typeset = 'true';
      }
      for (const el of inlineNodes) {
        window.katex.render(el.dataset.texInline, el, { displayMode: false, throwOnError: false, trust: false, strict: 'warn' });
        el.dataset.typeset = 'true';
      }
    } catch (_) {
      // Plain text / TeX fallback stays readable if KaTeX assets fail to load.
    }
  };

  // Interactive event listeners for Note V2 tier filter, MCQ grading, and error logging
  if (typeof document !== 'undefined') {
    document.addEventListener('click', ev => {
      const btn = ev.target.closest('[data-a]');
      if (!btn) return;
      const act = btn.dataset.a;

      if (act === 'reader-v2-tier') {
        const mod = btn.closest('.note-module');
        if (!mod) return;
        const chosen = btn.dataset.tier || 'all';
        btn.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === btn));
        mod.querySelectorAll('.note-v2-qcard').forEach(card => {
          card.classList.toggle('is-hidden', chosen !== 'all' && card.dataset.tier !== chosen);
        });
      } else if (act === 'reader-v2-mcq') {
        const group = btn.closest('.note-v2-mcq-list');
        if (!group) return;
        const correct = btn.dataset.correct;
        const choice = btn.dataset.choice;
        group.querySelectorAll('.note-v2-mcq-btn').forEach(b => {
          b.classList.remove('is-correct', 'is-wrong');
          if (correct && b.dataset.choice === correct) b.classList.add('is-correct');
          else if (b === btn && choice !== correct) b.classList.add('is-wrong');
        });
        const card = btn.closest('.note-v2-qcard') || btn.closest('.card');
        const sol = card?.querySelector('details.note-v2-sol-box');
        if (sol) sol.open = true;
        if (correct && choice !== correct) {
          card?.querySelector('[data-a="reader-v2-add-error"]')?.classList.add('is-suggest-error');
        }
      } else if (act === 'reader-v2-add-error') {
        if (!window.S) return;
        const rawCode = btn.dataset.course || 'chemistry';
        const isMath = rawCode === 'math_shared' || rawCode.startsWith('adv_math_');
        const code = isMath ? 'adv_math_ii' : rawCode;
        const legacy = isMath ? 'adv_math_ii' : ((window.SUBJECTS || []).find(s => s.code === code)?.legacy || '化学');
        const ch = Number(btn.dataset.chapter) || 0;
        const qText = btn.dataset.q || '章节练习错题';
        const qid = btn.dataset.qid || '';
        const dup = qid && window.S.err.some(e => e.noteRef === qid);
        if (!dup) {
          window.S.err.push({
            s: legacy,
            subject_code: code,
            c: ch,
            q: qText,
            w: '概念不懂',
            st: 0,
            last: '',
            d: typeof window.today === 'function' ? window.today() : new Date().toISOString().slice(0, 10),
            noteRef: qid || undefined,
            paper_no: null
          });
          window.StudyApp?.recordErrorAdded?.();
          window.save?.();
          btn.textContent = '已入错题本 ✓';
          btn.classList.remove('is-suggest-error');
          btn.classList.add('is-added');
          window.studyToast?.('已将该题加入错题本');
        } else {
          btn.textContent = '已在错题本 ✓';
          btn.classList.remove('is-suggest-error');
          btn.classList.add('is-added');
          window.studyToast?.('此题已在错题本中');
        }
      } else if (act === 'reader-v2-hero-tab') {
        const hero = btn.closest('.note-v2-hero');
        if (!hero) return;
        const pane = btn.dataset.pane || 'content';
        hero.querySelectorAll('.note-v2-hero-tab').forEach(t => {
          const on = t === btn;
          t.classList.toggle('is-active', on);
          t.setAttribute('aria-selected', String(on));
        });
        hero.querySelectorAll('.note-v2-hero-pane').forEach(p => {
          p.classList.toggle('is-active', p.dataset.heroPane === pane);
        });
      } else if (act === 'reader-v2-sprint') {
        const on = document.body.classList.toggle('sprint-review-mode');
        btn.setAttribute('aria-pressed', String(on));
        btn.textContent = on ? '退出速览' : '考前速览';
        window.studyToast?.(on ? '已开启考前速览：仅展开公式卡、高频陷阱与 60 秒速记' : '已恢复完整 8 模块精学模式');
      } else if (act === 'reader-v2-toggle-sections') {
        const secs = [...document.querySelectorAll('.lesson-section-v2')];
        const shouldClose = secs.some(s => s.open);
        secs.forEach(s => { s.open = !shouldClose; });
        btn.textContent = shouldClose ? '展开全部小节' : '折叠全部小节';
      } else if (act === 'reader-v2-cloze') {
        const on = document.body.classList.toggle('cloze-mode');
        btn.setAttribute('aria-pressed', String(on));
        document.querySelectorAll('.is-revealed').forEach(el => el.classList.remove('is-revealed'));
        window.studyToast?.(on ? '已开启挖空背诵模式：点击模糊公式或要点即可揭晓' : '已关闭挖空背诵模式');
      } else if (act === 'reader-v2-print') {
        document.querySelectorAll('.lesson-section').forEach(d => { d.open = true; });
        window.print();
      } else if (act === 'nb-open-chapter') {
        window.NotebookBridge?.open?.(btn.dataset.key);
      } else if (act === 'fsrs-open-chapter') {
        window.FSRSCards?.openDeck?.({ chapterKey: btn.dataset.key, mode: 'chapter' });
      } else if (act === 'scratch-open-chapter') {
        window.ScratchpadDrawer?.open?.(btn.dataset.key);
      }
    });

    document.addEventListener('click', ev => {
      if (!document.body.classList.contains('cloze-mode')) return;
      const target = ev.target.closest('.tex-block, .tex-inline, .note-v2-takeaway, .note-v2-cheatsheet li, .pitfall-right');
      if (target) target.classList.toggle('is-revealed');
    });

    document.addEventListener('keydown', ev => {
      if (ev.defaultPrevented || ev.metaKey || ev.ctrlKey || ev.altKey) return;
      if (ev.target.closest('input, textarea, select, [contenteditable], .excalidraw, .uec-modal-backdrop, .uec-drawer')) return;
      if (!document.querySelector('.lesson-section')) return;
      if (ev.code === 'Space' && !ev.target.closest('button, a, summary')) {
        ev.preventDefault();
        const btn = document.querySelector('[data-a="reader-v2-cloze"]');
        if (btn) btn.click();
        else document.body.classList.toggle('cloze-mode');
      } else if (ev.key.toLowerCase() === 'f') {
        const btn = document.querySelector('[data-a="reader-focus"]');
        if (btn) btn.click();
      }
    });

    window.addEventListener('scroll', () => {
      let bar = document.getElementById('reading-progress-bar');
      if (!document.body.classList.contains('is-reader')) {
        if (bar) bar.style.width = '0%';
        return;
      }
      if (!bar) {
        bar = document.createElement('div');
        bar.id = 'reading-progress-bar';
        document.body.append(bar);
      }
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / docH) * 100));
      bar.style.width = pct.toFixed(1) + '%';
    }, { passive: true });
  }

  window.NoteV2 = {
    MODULE_TITLES: MODULE_TITLES_V2,
    richText,
    renderQuestion: renderQuestionV2,
    renderSection: renderSectionV2,
    renderMathHero
  };
})();
