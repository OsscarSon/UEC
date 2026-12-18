/* Interactive 2-Column Electronic Textbook Knowledge Base + Senior 3 Organic Synthesis Network */
(() => {
  'use strict';

  const TYPE_LABELS = {
    all: '全部条目',
    definition: '核心定义',
    law: '定量定律',
    formula: '核心公式',
    constant: '常数参数',
    experiment: '教材实验',
    table: '参考数据表'
  };

  // Senior 3 Organic Chemistry (Ch 26-35) Interactive Synthesis Network
  const ORG_NODES = [
    { id: 'alkane', label: '烷烃 R-H', ch: 'Ch27', x: 75, y: 55 },
    { id: 'halo', label: '卤代烃 R-X', ch: 'Ch31', x: 245, y: 55 },
    { id: 'alkene', label: '烯烃 C=C', ch: 'Ch28', x: 430, y: 55 },
    { id: 'alkyne', label: '炔烃 C≡C', ch: 'Ch29', x: 615, y: 55 },
    { id: 'alcohol', label: '醇 R-OH', ch: 'Ch32', x: 245, y: 170 },
    { id: 'carbonyl', label: '醛 / 酮 -CHO/-CO-', ch: 'Ch33', x: 430, y: 170 },
    { id: 'acid', label: '羧酸 -COOH', ch: 'Ch34', x: 615, y: 170 },
    { id: 'arene', label: '芳香烃 Ar-H / 酚', ch: 'Ch30/32', x: 75, y: 170 },
    { id: 'ester', label: '酯 / 酰胺 RCOOR\'', ch: 'Ch34', x: 430, y: 270 },
    { id: 'polymer', label: '加聚 / 缩聚高分子', ch: 'Ch35', x: 615, y: 270 }
  ];

  const ORG_EDGES = [
    { from: 'alkane', to: 'halo', title: '自由基取代', cond: 'X₂ (Cl₂/Br₂) + 光照(hν) 或加热', trap: '多取代产物混杂，并非只得一卤代物' },
    { from: 'halo', to: 'alkene', title: '卤代烃消去', cond: 'NaOH/KOH 醇溶液 + 加热 (△)', trap: '注意扎伊采夫规则：主要生成双键碳上烷基较多的烯烃' },
    { from: 'halo', to: 'alcohol', title: '卤代烃水解(取代)', cond: 'NaOH 水溶液 + 加热 (△)', trap: '水溶液=取代得醇；醇溶液=消去得烯！切勿混淆' },
    { from: 'alkene', to: 'halo', title: '亲电加成', cond: 'HX 或 X₂/CCl₄（常温）', trap: 'HX 加成遵循马氏规则（氢加在氢多碳上）；过氧化物存在时反马氏' },
    { from: 'alkene', to: 'alcohol', title: '水合加成', cond: 'H₂O + H₃PO₄/浓H₂SO₄ 催化加热', trap: '实验室逆过程为乙醇 170°C 浓硫酸消去制乙烯' },
    { from: 'alkene', to: 'polymer', title: '烯烃加聚', cond: '催化剂 / 加热加压', trap: '单体必须是含 C=C 双键，无小分子生成' },
    { from: 'alkyne', to: 'alkene', title: '部分加氢', cond: 'H₂ + 林德拉(Lindlar)催化剂', trap: '得顺式烯烃；用 Na/NH₃(l) 得反式烯烃' },
    { from: 'alkyne', to: 'carbonyl', title: '炔烃水合', cond: 'H₂O + HgSO₄ / H₂SO₄', trap: '乙炔水合得乙醛（烯醇重排），其余端炔得酮' },
    { from: 'alcohol', to: 'alkene', title: '醇分子内脱水', cond: '浓 H₂SO₄ + 170°C（乙醇）', trap: '140°C 时主要发生分子间脱水生成乙醚！' },
    { from: 'alcohol', to: 'carbonyl', title: '醇催化氧化', cond: 'Cu/Ag △ 或 K₂Cr₂O₇(H⁺) / PCC', trap: '伯醇→醛→羧酸；仲醇→酮；叔醇不能被催化氧化' },
    { from: 'carbonyl', to: 'alcohol', title: '还原加成', cond: 'H₂/Ni 或 NaBH₄ / LiAlH₄', trap: '醛还原得伯醇，酮还原得仲醇' },
    { from: 'carbonyl', to: 'acid', title: '醛氧化', cond: '银氨 [Ag(NH₃)₂]⁺ / 斐林试剂 / KMnO₄(H⁺)', trap: '酮不能发生银镜与斐林反应（区分醛酮铁律）' },
    { from: 'alcohol', to: 'ester', title: '酯化反应', cond: '羧酸 + 浓 H₂SO₄ + 加热（可逆）', trap: '断键规律：酸脱羟基(-OH)、醇脱氢(-H)；用饱和 Na₂CO₃ 收集' },
    { from: 'acid', to: 'ester', title: '羧酸酯化', cond: '醇 + 浓 H₂SO₄ △（可逆）', trap: '提高产率：蒸出酯或加入过量反应物之一' },
    { from: 'ester', to: 'acid', title: '酯水解', cond: '稀 H₂SO₄ △（可逆）或 NaOH △（彻底皂化）', trap: '碱性水解直接得羧酸钠盐，酸化才变回羧酸' },
    { from: 'acid', to: 'polymer', title: '缩聚反应', cond: '二元酸 + 二元醇/二元胺 加热催化', trap: '必考副产物小分子（H₂O），端基保留原子不可漏写' },
    { from: 'arene', to: 'halo', title: '苯环卤代 / 侧链卤代', cond: '环上：X₂ + FeBr₃；侧链：Cl₂ + 光照', trap: '催化剂不同位置完全不同！浓溴水与苯酚立刻生成三溴苯酚白沉淀' }
  ];

  let mode = 'reader'; // 'reader' | 'organic-map' | 'toc'
  let bookFilter = 'all';
  let chapterFilter = 'all';
  let typeFilter = 'all';
  let query = '';
  let focusedEntryId = '';
  let kbCloze = false;
  let kbExpStep = false;
  let tocExpandAll = false;
  let selectedOrgNode = 'alkene';
  let selectedOrgEdge = -1;
  let orgQuizMode = false;
  let searchDebounce = null;
  const revealedStepMap = new Map();

  function safeEsc(s) {
    return typeof window.esc === 'function'
      ? window.esc(s)
      : String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  function rich(s) {
    return window.NoteV2?.richText ? window.NoteV2.richText(s) : safeEsc(s);
  }

  function kbData() {
    return window.UEC_KNOWLEDGE_BASE || { books: [], tocByBook: {}, entries: [] };
  }

  function readStore() {
    if (!window.S) return {};
    window.S.kbRead = window.S.kbRead || {};
    return window.S.kbRead;
  }

  function filteredEntries() {
    const { entries } = kbData();
    const q = query.trim().toLowerCase();
    return entries.filter(e => {
      if (bookFilter !== 'all' && e.bookId !== bookFilter) return false;
      if (chapterFilter !== 'all' && String(e.chapter) !== String(chapterFilter)) return false;
      if (typeFilter !== 'all' && e.type !== typeFilter) return false;
      if (q) {
        const hay = [e.title, e.summary, e.page, e.section, ...(e.points || []), ...(e.tags || [])].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function sortedChapters(entries) {
    return [...new Set(entries.map(e => String(e.chapter)))].sort((a, b) => {
      const na = Number(a), nb = Number(b);
      if (Number.isFinite(na) && Number.isFinite(nb)) return na - nb;
      if (Number.isFinite(na)) return -1;
      if (Number.isFinite(nb)) return 1;
      return a.localeCompare(b, 'zh-CN');
    });
  }

  function renderBookShelf(kb) {
    const books = kb.books || [];
    if (!books.length) return '<div class="panel"><p>尚未索引任何课本。</p></div>';
    const reads = readStore();
    return `<div class="kb-shelf">${books.map(b => {
      const bookEntries = (kb.entries || []).filter(e => e.bookId === b.id);
      const readCnt = bookEntries.filter(e => reads[e.id]).length;
      const pct = bookEntries.length ? Math.round((readCnt / bookEntries.length) * 100) : 0;
      const active = bookFilter === b.id;
      return `<button type="button" class="kb-book-card ${active ? 'is-active' : ''}" data-book-id="${safeEsc(b.id)}" data-a="dash-kb-book" data-book="${safeEsc(b.id)}">
        <div class="kb-entry-head">
          <span class="tag">${safeEsc(b.shortTitle)} · ${safeEsc(b.subject)}</span>
          <span class="mu">${safeEsc(b.edition)}</span>
        </div>
        <h3>${safeEsc(b.title)}</h3>
        <div class="kb-book-progress">
          <div class="progress-track"><span style="width:${pct}%"></span></div>
          <small class="mu">精校 ${(b.chaptersIndexed || []).length} 章 · 原书精读 ${readCnt}/${bookEntries.length} 条</small>
        </div>
      </button>`;
    }).join('')}</div>`;
  }

  function renderEntryCard(e) {
    const reads = readStore();
    const isRead = !!reads[e.id];
    const isExp = e.type === 'experiment';
    const revealed = revealedStepMap.get(e.id) || 1;
    const pts = e.points || [];
    const visiblePts = (isExp && kbExpStep) ? pts.slice(0, revealed) : pts;

    return `<article class="kb-entry-card ${focusedEntryId === e.id ? 'is-highlighted' : ''} ${isRead ? 'is-read' : ''}" data-entry-type="${safeEsc(e.type)}" id="kb-item-${safeEsc(e.id)}">
      <div class="kb-entry-head">
        <span><span class="kb-entry-type">${safeEsc(TYPE_LABELS[e.type] || e.type)}</span> <span class="note-v2-page-tag">${safeEsc(e.shortTitle)} ${safeEsc(e.page)}</span></span>
        <span class="kb-entry-actions">
          <button type="button" class="text-button ${isRead ? 'is-read-btn' : ''}" data-a="dash-kb-toggle-read" data-kbid="${safeEsc(e.id)}">${isRead ? '已精读 ✓' : '标记已读'}</button>
          ${e.lessonKey ? `<a href="#lesson=${encodeURIComponent(e.lessonKey)}&section=${encodeURIComponent(e.section || '')}">精校笔记 →</a>` : ''}
        </span>
      </div>
      <h4>${rich(e.title)}</h4>
      <p class="kb-cloze-target">${rich(e.summary)}</p>
      ${e.tex ? `<div class="tex-block kb-cloze-target" data-tex="${safeEsc(e.tex)}">${safeEsc(e.tex)}</div>` : ''}
      ${visiblePts.length ? `<ul class="kb-point-list">${visiblePts.map(p => `<li class="kb-cloze-target">${rich(p)}</li>`).join('')}</ul>` : ''}
      ${isExp && kbExpStep && revealed < pts.length ? `<button type="button" class="primary" style="margin-top:6px" data-a="dash-kb-exp-next" data-kbid="${safeEsc(e.id)}">揭晓下一步 (${revealed}/${pts.length}) →</button>` : ''}
      ${e.tags?.length ? `<div class="kb-meta-row">${e.tags.map(t => `<span class="tag">${safeEsc(t)}</span>`).join('')}</div>` : ''}
    </article>`;
  }

  function renderEntriesListHtml(kb) {
    const list = filteredEntries();
    if (!list.length) {
      return '<div class="panel"><p>没有找到匹配的教材条目，可清空关键词或切换其他章节。</p></div>';
    }
    const chList = sortedChapters(list);
    return chList.map(ch => {
      const items = list.filter(x => String(x.chapter) === ch);
      const first = items[0];
      return `<section class="kb-chapter-group">
        <div class="kb-chapter-head">
          <h3>第 ${safeEsc(ch)} 章 · ${safeEsc(first.lessonKey || '')}</h3>
          <span class="mu">${items.length} 条目</span>
        </div>
        <div class="kb-entry-list">${items.map(renderEntryCard).join('')}</div>
      </section>`;
    }).join('') + renderChapterPager(kb);
  }

  function renderChapterPager(kb) {
    const scopeEntries = (kb.entries || []).filter(e => bookFilter === 'all' || e.bookId === bookFilter);
    const allCh = sortedChapters(scopeEntries);
    if (chapterFilter === 'all' || allCh.length < 2) return '';
    const idx = allCh.indexOf(String(chapterFilter));
    if (idx === -1) return '';
    const prev = allCh[idx - 1], next = allCh[idx + 1];
    return `<div class="kb-pager">
      <button type="button" ${prev ? '' : 'disabled'} data-a="dash-kb-chapter" data-ch="${safeEsc(prev || '')}">← 上一章${prev ? ' (第' + prev + '章)' : ''}</button>
      <span class="mu">第 ${safeEsc(chapterFilter)} 章</span>
      <button type="button" ${next ? '' : 'disabled'} data-a="dash-kb-chapter" data-ch="${safeEsc(next || '')}">${next ? '下一章 (第' + next + '章)' : '已到末章'} →</button>
    </div>`;
  }

  function renderReaderView(kb) {
    const scopeEntries = (kb.entries || []).filter(e => bookFilter === 'all' || e.bookId === bookFilter);
    const chapters = sortedChapters(scopeEntries);
    const tocMap = new Map();
    for (const b of kb.books || []) {
      for (const ch of kb.tocByBook?.[b.id] || []) {
        tocMap.set(String(ch.chapter), ch);
      }
    }

    return `<div class="kb-layout ${kbCloze ? 'kb-cloze-on' : ''}">
      <aside class="kb-sidebar-toc" aria-label="教材章节目录">
        <div class="kb-toc-title"><b>章节目次</b><button type="button" class="text-button" data-a="dash-kb-chapter" data-ch="all">全部 (${scopeEntries.length})</button></div>
        <div class="kb-chapter-nav">
          ${chapters.map(c => {
            const meta = tocMap.get(c);
            const cnt = scopeEntries.filter(e => String(e.chapter) === c).length;
            return `<button type="button" class="kb-ch-btn ${String(chapterFilter) === c ? 'is-active' : ''}" data-a="dash-kb-chapter" data-ch="${safeEsc(c)}">
              <span>第${safeEsc(c)}章 ${meta ? safeEsc(meta.title) : ''}</span>
              <small>${cnt}</small>
            </button>`;
          }).join('')}
        </div>
      </aside>
      <div class="kb-main-pane">
        <section class="panel kb-toolbar-panel">
          <div class="kb-filter-bar">
            <input id="kb-query" type="search" value="${safeEsc(query)}" placeholder="搜索定义、公式、实验、页码（支持即时筛选）…" aria-label="搜索内置知识库">
            <button type="button" class="${kbCloze ? 'on' : ''}" data-a="dash-kb-cloze" aria-pressed="${kbCloze}">挖空自测</button>
            <button type="button" class="${kbExpStep ? 'on' : ''}" data-a="dash-kb-expstep" aria-pressed="${kbExpStep}">实验分步推演</button>
            <button type="button" data-a="dash-kb-reset">重置</button>
          </div>
          <div class="kb-type-chips" role="group" aria-label="知识条目类型筛选">
            ${Object.entries(TYPE_LABELS).map(([k, lbl]) => `<button type="button" class="${typeFilter === k ? 'on' : ''}" data-a="dash-kb-type" data-type="${k}">${lbl}</button>`).join('')}
          </div>
        </section>
        <div id="kb-reader-results">${renderEntriesListHtml(kb)}</div>
      </div>
    </div>`;
  }

  function renderOrganicMapView() {
    const nodeById = new Map(ORG_NODES.map(n => [n.id, n]));
    const related = ORG_EDGES.filter(e => e.from === selectedOrgNode || e.to === selectedOrgNode);
    const activeEdge = selectedOrgEdge >= 0 ? ORG_EDGES[selectedOrgEdge] : null;
    const displayedEdges = activeEdge ? [activeEdge] : related;
    const selNode = nodeById.get(selectedOrgNode) || ORG_NODES[2];

    const lines = ORG_EDGES.map((e, idx) => {
      const a = nodeById.get(e.from), b = nodeById.get(e.to);
      const ax = a.x + 65, ay = a.y + 22;
      const bx = b.x + 65, by = b.y + 22;
      const dx = bx - ax, dy = by - ay;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len, uy = dy / len;
      const px = -uy, py = ux;
      const hasReverse = ORG_EDGES.some(x => x.from === e.to && x.to === e.from);
      const shift = hasReverse ? 7 : 0;
      const tx = Math.abs(ux) > 1e-6 ? 65 / Math.abs(ux) : 1e9;
      const ty = Math.abs(uy) > 1e-6 ? 22 / Math.abs(uy) : 1e9;
      const dist = Math.min(tx, ty) + 4;
      const x1 = (ax + px * shift + ux * dist).toFixed(1);
      const y1 = (ay + py * shift + uy * dist).toFixed(1);
      const x2 = (bx + px * shift - ux * (dist + 3)).toFixed(1);
      const y2 = (by + py * shift - uy * (dist + 3)).toFixed(1);
      const hot = activeEdge ? selectedOrgEdge === idx : (e.from === selectedOrgNode || e.to === selectedOrgNode);
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${hot ? 'var(--ed-accent)' : 'var(--ed-border)'}" stroke-width="${hot ? '2.6' : '1.4'}" stroke-dasharray="${hot ? '0' : '4 3'}" opacity="${hot ? '1' : '0.65'}" marker-end="url(#${hot ? 'org-arrow-hot' : 'org-arrow'})"/><line class="org-edge-hit" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="transparent" stroke-width="14" data-a="dash-kb-orgedge" data-edge="${idx}"/>`;
    }).join('');

    const nodesSvg = ORG_NODES.map(n => {
      const active = n.id === selectedOrgNode;
      return `<g class="org-node" transform="translate(${n.x},${n.y})" data-a="dash-kb-orgnode" data-node="${n.id}" style="cursor:pointer">
        <rect width="130" height="44" rx="10" fill="${active ? 'var(--ed-accent)' : 'var(--ed-surface)'}" stroke="var(--ed-accent)" stroke-width="${active ? '2' : '1.3'}"/>
        <text x="65" y="21" text-anchor="middle" font-size="12.5" font-weight="700" fill="${active ? '#ffffff' : 'var(--ed-ink)'}">${safeEsc(n.label)}</text>
        <text x="65" y="36" text-anchor="middle" font-size="10" fill="${active ? '#e6f4f0' : 'var(--ed-ink-soft)'}">${safeEsc(n.ch)}</text>
      </g>`;
    }).join('');

    const detailHeading = activeEdge
      ? `${nodeById.get(activeEdge.from).label} → ${nodeById.get(activeEdge.to).label} · ${activeEdge.title}`
      : `${selNode.label}（${selNode.ch}）相关转化 · 共 ${related.length} 条`;

    return `<section class="panel">
      <div class="panel-heading">
        <div>
          <h2>高三有机化学合成转化全景网 (Ch 26–35)</h2>
          <span class="muted">点击官能团或任意箭头查看反应条件，开启自测可默写试剂与条件</span>
        </div>
        <div class="row" style="gap:6px">
          ${activeEdge ? '<button type="button" data-a="dash-kb-orgall">查看该官能团全部转化</button>' : ''}
          <button type="button" class="${orgQuizMode ? 'on' : ''}" data-a="dash-kb-orgquiz" aria-pressed="${orgQuizMode}">遮盖试剂与条件（默写自测）</button>
        </div>
      </div>
      <div class="mindmap-svg-wrap">
        <svg viewBox="0 0 800 335" width="100%" style="min-width:620px;height:auto;display:block" role="img" aria-label="高三有机合成转化网">
          <defs>
            <marker id="org-arrow" viewBox="0 0 10 8" refX="8" refY="4" markerWidth="7" markerHeight="6" markerUnits="userSpaceOnUse" orient="auto">
              <path d="M0,1 L9,4 L0,7 z" fill="var(--ed-border)"/>
            </marker>
            <marker id="org-arrow-hot" viewBox="0 0 10 8" refX="8" refY="4" markerWidth="7" markerHeight="6" markerUnits="userSpaceOnUse" orient="auto">
              <path d="M0,1 L9,4 L0,7 z" fill="var(--ed-accent)"/>
            </marker>
          </defs>
          ${lines}
          ${nodesSvg}
        </svg>
      </div>
      <div class="kb-org-detail">
        <h3>${safeEsc(detailHeading)}</h3>
        <div class="kb-org-grid">${displayedEdges.map(r => {
          const isOut = r.from === selectedOrgNode;
          const fromN = nodeById.get(r.from), toN = nodeById.get(r.to);
          const condHtml = orgQuizMode ? `<span class="kb-org-cloze" title="点击揭晓">${safeEsc(r.cond)}</span>` : safeEsc(r.cond);
          const trapHtml = orgQuizMode ? `<span class="kb-org-cloze" title="点击揭晓">${safeEsc(r.trap)}</span>` : safeEsc(r.trap);
          return `<article class="kb-entry-card" data-entry-type="${isOut ? 'formula' : 'experiment'}">
            <div class="kb-entry-head"><b>${safeEsc(fromN.label)} → ${safeEsc(toN.label)}</b><span class="tag">${safeEsc(r.title)}</span></div>
            <p><b>试剂与条件：</b>${condHtml}</p>
            <p class="mu"><b>考场避坑：</b>${trapHtml}</p>
          </article>`;
        }).join('')}</div>
      </div>
    </section>`;
  }

  function renderTocView(kb) {
    const books = kb.books.filter(b => bookFilter === 'all' || b.id === bookFilter);
    const scopeNames = { sem1_final: '上半年期末', pre_exam: '预试', sem2_final: '毕业考', uec: 'UEC统考' };
    return `<section class="panel">
      <div class="row" style="margin-bottom:10px">
        <span class="mu">默认折叠保持页面整洁；点击任意章可直接跳进精读模式。</span>
        <div class="row" style="gap:6px">
          <button type="button" data-a="dash-kb-toc-expand" data-open="1">全部展开</button>
          <button type="button" data-a="dash-kb-toc-expand" data-open="0">全部收起</button>
        </div>
      </div>
      ${books.map(b => {
        const toc = kb.tocByBook[b.id] || [];
        return `<h2>${safeEsc(b.title)} · 完整原书目录${b.printedPages ? `（p.1–${safeEsc(b.printedPages)}）` : ''}</h2>
          <div class="kb-toc-grid">${toc.map(ch => `
            <details class="kb-toc-chapter" ${tocExpandAll ? 'open' : ''}>
              <summary>
                <span><b>${typeof ch.chapter === 'number' ? '第 ' + ch.chapter + ' 章' : safeEsc(ch.chapter)} · ${safeEsc(ch.title)}</b> <span class="note-v2-page-tag">${safeEsc(ch.pageRange)}</span> ${ch.indexed ? '<span class="note-v2-pill">已入库</span>' : ''}</span>
                <span>${(ch.examScopes || []).map(sc => `<span class="tag">${scopeNames[sc] || sc}</span>`).join(' ')} ${ch.indexed ? `<button type="button" class="text-button" data-a="dash-kb-jump-reader" data-book="${safeEsc(b.id)}" data-ch="${safeEsc(ch.chapter)}">双栏精读 →</button>` : ''}</span>
              </summary>
              <ul class="kb-toc-sections">
                ${(ch.sections || []).map(sec => `<li><b>${safeEsc(sec.id)} ${safeEsc(sec.title)}</b> <span class="mu">(${safeEsc(sec.page)})</span>${sec.subsections?.length ? `<ul>${sec.subsections.map(sub => `<li>${safeEsc(sub.id)} ${safeEsc(sub.title)} <span class="mu">(${safeEsc(sub.page)})</span></li>`).join('')}</ul>` : ''}</li>`).join('')}
              </ul>
            </details>`).join('')}
          </div>`;
      }).join('')}
    </section>`;
  }

  function view() {
    const kb = kbData();
    const totalChapters = Object.values(kb.tocByBook).reduce((n, t) => n + t.length, 0);
    return `
      <div class="page-heading">
        <span class="eyebrow">INTERACTIVE TEXTBOOK KB</span>
        <h1>内置教材知识库</h1>
        <p>双栏交互式电子教材：支持原书页码溯源、公式条件挖空自测、实验分步推演与高三有机合成转化网。</p>
      </div>
      ${renderBookShelf(kb)}
      <div class="kb-mode-tabs" role="tablist" aria-label="知识库浏览模式">
        <button type="button" class="${mode === 'reader' ? 'on' : ''}" data-a="dash-kb-mode" data-mode="reader">${window.uiIcon?.('book', 15) || ''}<span>交互式课本精读 (${kb.entries.length})</span></button>
        <button type="button" class="${mode === 'organic-map' ? 'on' : ''}" data-a="dash-kb-mode" data-mode="organic-map">${window.uiIcon?.('flask', 15) || ''}<span>高三有机合成转化网</span></button>
        <button type="button" class="${mode === 'toc' ? 'on' : ''}" data-a="dash-kb-mode" data-mode="toc">${window.uiIcon?.('layers', 15) || ''}<span>原书目录与页码树 (${totalChapters})</span></button>
      </div>
      ${mode === 'reader' ? renderReaderView(kb) : mode === 'organic-map' ? renderOrganicMapView() : renderTocView(kb)}`;
  }

  function openEntry(entryId) {
    mode = 'reader';
    bookFilter = 'all';
    chapterFilter = 'all';
    typeFilter = 'all';
    query = '';
    focusedEntryId = entryId || '';
    if (typeof window.dashboardGo === 'function') {
      window.dashboardGo('kb');
      requestAnimationFrame(() => document.getElementById('kb-item-' + focusedEntryId)?.scrollIntoView({ block: 'center' }));
    }
  }

  function refreshReaderPane() {
    const host = document.getElementById('kb-reader-results');
    if (!host) return window.render?.();
    host.innerHTML = renderEntriesListHtml(kbData());
    window.renderStudyMath?.();
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('click', ev => {
      const btn = ev.target.closest('[data-a]');
      if (!btn) {
        if (kbCloze) {
          const target = ev.target.closest('.kb-cloze-target');
          if (target) target.classList.toggle('is-revealed');
        }
        if (orgQuizMode) {
          const orgTarget = ev.target.closest('.kb-org-cloze');
          if (orgTarget) orgTarget.classList.toggle('is-revealed');
        }
        return;
      }
      const a = btn.dataset.a;
      if (a === 'dash-kb-mode') {
        mode = btn.dataset.mode || 'reader';
        window.render?.();
      } else if (a === 'dash-kb-book') {
        const next = btn.dataset.book || 'all';
        bookFilter = bookFilter === next ? 'all' : next;
        chapterFilter = 'all';
        window.render?.();
      } else if (a === 'dash-kb-chapter') {
        chapterFilter = btn.dataset.ch || 'all';
        window.render?.();
      } else if (a === 'dash-kb-type') {
        typeFilter = btn.dataset.type || 'all';
        focusedEntryId = '';
        window.render?.();
      } else if (a === 'dash-kb-cloze') {
        kbCloze = !kbCloze;
        window.render?.();
      } else if (a === 'dash-kb-expstep') {
        kbExpStep = !kbExpStep;
        window.render?.();
      } else if (a === 'dash-kb-exp-next') {
        const id = btn.dataset.kbid;
        revealedStepMap.set(id, (revealedStepMap.get(id) || 1) + 1);
        refreshReaderPane();
      } else if (a === 'dash-kb-toggle-read') {
        const id = btn.dataset.kbid;
        const st = readStore();
        if (st[id]) delete st[id]; else st[id] = true;
        window.save?.();
        window.render?.();
      } else if (a === 'dash-kb-orgnode') {
        selectedOrgNode = btn.dataset.node || 'alkene';
        selectedOrgEdge = -1;
        window.render?.();
      } else if (a === 'dash-kb-orgedge') {
        selectedOrgEdge = Number(btn.dataset.edge);
        window.render?.();
      } else if (a === 'dash-kb-orgall') {
        selectedOrgEdge = -1;
        window.render?.();
      } else if (a === 'dash-kb-orgquiz') {
        orgQuizMode = !orgQuizMode;
        window.render?.();
      } else if (a === 'dash-kb-toc-expand') {
        tocExpandAll = btn.dataset.open === '1';
        window.render?.();
      } else if (a === 'dash-kb-jump-reader') {
        mode = 'reader';
        bookFilter = btn.dataset.book || 'all';
        chapterFilter = btn.dataset.ch || 'all';
        window.render?.();
      } else if (a === 'dash-kb-reset') {
        bookFilter = 'all';
        chapterFilter = 'all';
        typeFilter = 'all';
        query = '';
        focusedEntryId = '';
        window.render?.();
      } else if (a === 'dash-kb-open') {
        openEntry(btn.dataset.kbid);
      }
    });

    document.addEventListener('input', ev => {
      if (ev.target.id === 'kb-query') {
        query = ev.target.value;
        focusedEntryId = '';
        clearTimeout(searchDebounce);
        searchDebounce = setTimeout(refreshReaderPane, 150);
      }
    });
  }

  window.KnowledgeBaseUI = { view, openEntry };
})();
