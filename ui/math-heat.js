/* Actionable Exam Score Radar & Unified Math Chapter Heat API (replaces heavy ECharts grid). */
(() => {
  'use strict';

  const e = v => (window.esc ? window.esc(String(v ?? '')) : String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));

  const EXAM_META = {
    uec_math_i: { label: '统考高数 I', short: '高数 I', pill: '🎯 统考高数 I (Ch 1–29)', maxCh: 29, formatNote: '2026新制起全卷必答：选择 15×2=30分 · 卷二 5×4 + 5×6 + 2×10 = 70分（不考 Ch 30–35）' },
    uec_math_ii: { label: '统考高数 II', short: '高数 II', pill: '🎯 统考高数 II (Ch 1–35)', maxCh: 35, formatNote: '2026新制起全卷必答：选择 15×2=30分 · 卷二 5×4 + 5×6 + 2×10 = 70分（Ch 30–35 占逾 4 成）' },
    semester_final: { label: '高三上半年期末', short: '校内期末', pill: '🏫 高三上半年期末', maxCh: 35, formatNote: '校内 2026 新制：选择 15×2=30分 · 卷二 5×4 + 5×6 + 2×10 = 70分（复数/微积分二/积分法/数学方法为主力）' },
    preexam_math_ii: { label: '高三预试', short: '预试', pill: '📝 高三预试', maxCh: 35, formatNote: '高三全范围冲刺模拟：重点检视大题建模与压轴抢分点' },
    graduation_math_ii: { label: '高三毕业考', short: '毕业考', pill: '🎓 高三毕业考', maxCh: 35, formatNote: '高中三年全范围总检阅：巩固高数 I+II 核心大题' }
  };

  let activeExam = 'uec_math_i';
  let activeChapter = 0;
  let activeYearFilter = 0;
  let metaCache = null;
  let evidencePromise = null;
  const cardPayload = new Map();

  function heatRoot() {
    return window.MATH_HEAT || window.ExamRegistry?.getHeatData?.('math') || null;
  }

  function examEntry(type, ch) {
    const t = heatRoot()?.exam_types?.find(x => x.exam_type === type);
    const comb = t?.boards?.combined?.entries?.find(x => x.chapter === ch) || null;
    const oldB = t?.boards?.old?.entries?.find(x => x.chapter === ch) || null;
    const newB = t?.boards?.new?.entries?.find(x => x.chapter === ch) || null;
    return { t, comb, oldB, newB };
  }

  function buildMetaCache() {
    if (metaCache) return metaCache;
    metaCache = new Map();
    const dRows = (window.D || []).filter(x => x[0] === '数学');
    for (let ch = 1; ch <= 35; ch++) {
      const row = dRows.find(x => x[2] === ch);
      const i = examEntry('uec_math_i', ch);
      const ii = examEntry('uec_math_ii', ch);
      const sem1 = examEntry('semester_final', ch);
      const pre = examEntry('preexam_math_ii', ch);
      const grad = examEntry('graduation_math_ii', ch);

      const iCount = i.comb?.question_count || 0;
      const iiCount = ii.comb?.question_count || 0;
      const sem1Count = sem1.comb?.question_count || 0;
      const iRank = iCount > 0 ? (i.comb?.rank || 99) : 99;
      const iiRank = iiCount > 0 ? (ii.comb?.rank || 99) : 99;
      const sem1Rank = sem1Count > 0 ? (sem1.comb?.rank || 99) : 99;

      let badge = '⚪ 防爆雷基础';
      let tone = 'muted';
      if (iRank <= 8 && iiRank <= 8) {
        badge = '🔥 I·II双料必考';
        tone = 'hot';
      } else if (iRank <= 5) {
        badge = '🔴 高数I必抢';
        tone = 'red';
      } else if (iiRank <= 5) {
        badge = '🟣 高数II必抢';
        tone = 'purple';
      } else if (sem1Rank <= 5 && sem1Count > 0) {
        badge = '⚡ 校内期末主力';
        tone = 'amber';
      } else if (ch >= 30) {
        badge = '📘 高数II专属';
        tone = 'blue';
      } else if (iiCount === 0 && iCount > 0) {
        badge = '🟢 高数I专属';
        tone = 'green';
      } else if (iRank <= 14 || iiRank <= 14) {
        badge = '🟠 高频稳拿';
        tone = 'warm';
      }

      const parts = [];
      if (ch <= 29) parts.push(iCount > 0 ? `I #${iRank}` : 'I 低频');
      else parts.push('仅高数II');
      parts.push(iiCount > 0 ? `II #${iiRank}` : 'II 低频');
      if (sem1Rank <= 6 && sem1Count > 0) parts.push('期末主力');

      metaCache.set(ch, {
        ch,
        title: row?.[3] || i.comb?.title || ii.comb?.title || `第${ch}章`,
        inI: ch <= 29,
        iRank,
        iShare: i.comb?.mean_annual_share || 0,
        iCount,
        iYears: i.comb?.appearance_count || 0,
        iYearDenom: i.comb?.year_denominator || 0,
        i2026: i.newB?.question_count ?? null,
        iiRank,
        iiShare: ii.comb?.mean_annual_share || 0,
        iiCount,
        iiYears: ii.comb?.appearance_count || 0,
        iiYearDenom: ii.comb?.year_denominator || 0,
        ii2026: ii.newB?.question_count ?? null,
        sem1Rank,
        sem1Count,
        sem12026: sem1.newB?.question_count ?? null,
        preCount: pre.comb?.question_count || 0,
        gradCount: grad.comb?.question_count || 0,
        totalCount: iCount + iiCount + sem1Count + (pre.comb?.question_count || 0) + (grad.comb?.question_count || 0),
        badge,
        tone,
        shortStat: parts.join(' · ')
      });
    }
    return metaCache;
  }

  function chapterMeta(ch) {
    return buildMetaCache().get(Number(ch)) || null;
  }

  function tiersForExam(examType) {
    const t = heatRoot()?.exam_types?.find(x => x.exam_type === examType);
    const meta = EXAM_META[examType] || EXAM_META.uec_math_ii;
    const maxCh = meta.maxCh;
    const combEntries = (t?.boards?.combined?.entries || []).filter(x => x.chapter <= maxCh && !x.scope_conflict);
    const newMap = new Map((t?.boards?.new?.entries || []).map(x => [x.chapter, x]));

    const sorted = [...combEntries].sort((a, b) =>
      (b.mean_annual_share || 0) - (a.mean_annual_share || 0)
      || (b.question_count || 0) - (a.question_count || 0)
      || a.chapter - b.chapter
    );

    const maxShare = Math.max(0.01, ...sorted.map(x => x.mean_annual_share || 0));
    const S = [];
    const A = [];
    const B = [];
    const C = [];

    let rankIdx = 0;
    for (const entry of sorted) {
      const ch = entry.chapter;
      const qCount = entry.question_count || 0;
      const newEntry = newMap.get(ch);
      const q2026 = newEntry ? (newEntry.question_count || 0) : null;
      const chInfo = chapterMeta(ch);
      const barPct = qCount > 0 ? Math.max(12, Math.round(((entry.mean_annual_share || 0) / maxShare) * 100)) : 4;
      const row = {
        ch,
        title: chInfo?.title || entry.title,
        entry,
        qCount,
        q2026,
        mcqCount: entry.mcq_count || 0,
        writtenCount: entry.written_count || 0,
        yearsShown: entry.appearance_count || 0,
        yearDenom: entry.year_denominator || 0,
        sharePct: entry.mean_annual_share ? (entry.mean_annual_share * 100).toFixed(1) + '%' : '0%',
        barPct,
        badge: chInfo?.badge || '',
        tone: chInfo?.tone || 'muted'
      };

      if (qCount > 0) {
        rankIdx++;
        if (rankIdx <= 6) S.push(row);
        else if (rankIdx <= 14) A.push(row);
        else if (qCount >= 2 || (q2026 !== null && q2026 > 0)) B.push(row);
        else C.push(row);
      } else {
        C.push(row);
      }
    }

    return { S, A, B, C, typeData: t, meta };
  }

  function loadEvidence() {
    if (!evidencePromise) {
      const url = heatRoot()?.evidence_url || 'data/math-exams/independent-questions.json';
      evidencePromise = fetch(url)
        .then(r => {
          if (!r.ok) throw Error('真题索引加载失败');
          return r.json();
        })
        .catch(err => {
          evidencePromise = null;
          throw err;
        });
    }
    return evidencePromise;
  }

  function renderInlineTex(v) {
    return e(v).replace(/\\\(([\s\S]*?)\\\)/g, (_, t) => `<span class="exam-inline-tex" data-exam-tex="${t}"></span>`);
  }

  function renderFormulaTex(tex) {
    if (!tex) return '';
    return `<span class="exam-inline-tex" data-exam-tex="${e(tex)}"></span>`;
  }

  function registerPayload(id, ch, qText, paperNo) {
    cardPayload.set(id, { c: ch, q: qText, paper_no: paperNo ?? null });
  }

  function renderQuestionCards(items, opts = {}) {
    if (!items.length) return '<p class="muted">该筛选条件下暂无题目。</p>';
    const inv = window.MATH_EXAM_RESEARCH?.inventory || [];
    const examTitles = {
      uec_math_i: '统考高数 I',
      uec_math_ii: '统考高数 II',
      semester_final: '上半年期末',
      preexam_math_ii: '预试',
      graduation_math_ii: '毕业考'
    };

    return items.map(item => {
      if (item._isOriginal || item.question_origin === 'original_generated') {
        const ch = item.primary_chapter;
        const pid = `orig:${item.id}`;
        registerPayload(pid, ch, item.stem, item.kind === 'mcq' ? 1 : 2);
        const ansText = item.kind === 'mcq'
          ? `${'ABCD'[item.correct_option]}　${item.options?.[item.correct_option]?.text || item.answer || ''}`
          : (item.answer || '');
        return `<article class="pp-q-card is-original">
          <div class="pp-q-head">
            <span class="pp-q-badge is-orig">2026新制高仿原创 · ${e(item.id)}</span>
            <span class="pp-q-meta">第${ch}章 · ${item.kind === 'mcq' ? '选择题' : '作答题'} · ${item.marks}分 · ${{ basic: '基础', medium: '中等', hard: '较难' }[item.difficulty] || '标准'}</span>
          </div>
          <p class="pp-q-topic">${e(item.topic || '')}</p>
          <div class="pp-q-stem">${renderInlineTex(item.stem)}</div>
          ${item.figure ? `<figure class="exam-figure"><img src="${e(item.figure)}" alt="试题配图"></figure>` : ''}
          ${item.options ? `<div class="exam-options">${item.options.map((o, i) => `<p>${'ABCD'[i]}. ${renderInlineTex(o.text)}</p>`).join('')}</div>` : ''}
          <details class="pp-q-sol">
            <summary>查看完整解析与评分点</summary>
            <p><b>答案：</b>${renderInlineTex(ansText)}</p>
            ${item.solution_steps?.length ? `<ol>${item.solution_steps.map(s => `<li>${renderInlineTex(s)}</li>`).join('')}</ol>` : ''}
            ${item.marking_points?.length ? `<p class="muted"><b>教学评分点：</b>${item.marking_points.map(p => `${renderInlineTex(p.description)}（${p.marks}分）`).join('；')}</p>` : ''}
            ${item.common_error ? `<p class="muted"><b>易错提醒：</b>${renderInlineTex(item.common_error)}</p>` : ''}
          </details>
          <div class="pp-q-actions">
            <button type="button" data-radar-add-err="${e(pid)}">+ 记入错题本</button>
            ${opts.hideNoteLink ? '' : `<a class="text-button" href="#subject=adv_math_ii&chapter=${ch}">看第${ch}章笔记 →</a>`}
          </div>
        </article>`;
      }

      const refs = item.references || [];
      const firstRef = refs[0] || {};
      const ch = item.primary_chapter;
      const examLabel = examTitles[item.exam_type] || item.exam_type;
      const paperLabel = item.paper === 'mcq' ? '卷一选择' : '卷二作答';
      const qTitle = `${item.year} ${examLabel} ${paperLabel} 第${item.number}题`;
      const formulaPlain = refs.map(r => r.topic + (r.formula ? '：' + r.formula : '')).filter(Boolean).join('；');
      const pid = `hist:${item.id}`;
      registerPayload(pid, ch, `[${qTitle}] ${formulaPlain}`, item.paper === 'mcq' ? 1 : 2);
      const hasAnswer = refs.some(r => r.answer || r.solution_steps?.length);

      return `<article class="pp-q-card">
        <div class="pp-q-head">
          <span class="pp-q-badge">${e(qTitle)}</span>
          <span class="pp-q-meta">第${ch}章${item.secondary_chapters?.length ? `（涉第${item.secondary_chapters.join('、')}章）` : ''} · ${item.printed_marks ? item.printed_marks + '分' : '分值待核'}${hasAnswer ? ' · ✅ 有答案/解析' : ''}</span>
        </div>
        <div class="pp-q-refs">
          ${refs.map(r => {
            const file = inv.find(f => f.source_id === r.pdf);
            const subLabel = r.subquestion && r.subquestion !== 'whole' ? `(${r.subquestion}) ` : '';
            return `<div class="pp-q-ref">
              <div class="pp-q-topic"><b>${e(subLabel + (r.topic || '真题考点'))}</b>${r.printed_marks ? ` <small class="muted">(${r.printed_marks}分)</small>` : ''}</div>
              ${r.formula ? `<div class="pp-q-formula">${renderFormulaTex(r.formula)}</div>` : ''}
              ${r.options ? `<div class="exam-options">${Object.entries(r.options).map(([k, v]) => `<p>${e(k)}. ${renderInlineTex(v)}</p>`).join('')}</div>` : ''}
              ${r.figure && !String(r.figure).includes('无图形依赖') ? `<p class="muted"><small>原图提示：${e(r.figure)}</small></p>` : ''}
              ${(r.answer || r.solution_steps?.length || r.marking_points?.length) ? `<details class="pp-q-sol">
                <summary>查看核算答案${r.solution_steps?.length ? '与逐步解析' : ''}</summary>
                ${r.answer ? `<p><b>答案：</b>${renderInlineTex(r.answer)}</p>` : ''}
                ${r.solution_steps?.length ? `<ol>${r.solution_steps.map(s => `<li>${renderInlineTex(s)}</li>`).join('')}</ol>` : ''}
                ${r.marking_points?.length ? `<p class="muted"><b>教学评分点：</b>${r.marking_points.map(p => `${renderInlineTex(p.description)}（${p.marks}分）`).join('；')}</p>` : ''}
              </details>` : `<p class="muted"><small>来源索引：${e(file?.filename || r.pdf)} 第${r.page}页</small></p>`}
            </div>`;
          }).join('')}
        </div>
        <div class="pp-q-actions">
          <button type="button" data-radar-add-err="${e(pid)}">+ 记入错题本</button>
          ${opts.hideNoteLink ? '' : `<a class="text-button" href="#subject=adv_math_ii&chapter=${ch}">看第${ch}章笔记 →</a>`}
        </div>
      </article>`;
    }).join('');
  }

  function tierSection(key, title, subtitle, list, collapsed = false) {
    if (!list.length) return '';
    const grid = `<div class="radar-grid">${list.map(item => {
      const st = window.StudyApp?.state?.('adv_math_ii', item.ch) || {};
      const learned = !!st.learned_at;
      const countText = item.qCount > 0
        ? `${item.yearsShown}/${item.yearDenom}年出题 · 共${item.qCount}题（选${item.mcqCount}/答${item.writtenCount}）`
        : '历年几乎未主考';
      const newBadge = item.q2026 !== null
        ? (item.q2026 > 0 ? `<span class="radar-2026-pill on">2026考 ${item.q2026}题</span>` : `<span class="radar-2026-pill">2026未出</span>`)
        : '';
      return `<article class="radar-ch-card ${learned ? 'is-learned' : ''}">
        <div class="radar-ch-top">
          <span class="radar-ch-num">Ch ${String(item.ch).padStart(2, '0')}</span>
          <b>${e(item.title)}</b>
          <span class="radar-status-pill ${learned ? 'done' : ''}">${learned ? '✓ 已学' : '待学'}</span>
        </div>
        <div class="radar-ch-stats">
          <span>${countText}</span>
          ${newBadge}
        </div>
        <div class="radar-bar" aria-hidden="true"><span style="width:${item.barPct}%"></span></div>
        <div class="radar-ch-actions">
          <a class="radar-btn-note" href="#subject=adv_math_ii&chapter=${item.ch}">看笔记</a>
          <button type="button" class="radar-btn-drill" data-math-nb-prompt="${item.ch}">复制真题演练指令</button>
        </div>
      </article>`;
    }).join('')}</div>`;

    if (collapsed) {
      return `<details class="panel radar-tier radar-tier-${key}">
        <summary><span><b>${title}</b>（${list.length} 章）</span><small class="muted">${subtitle} · 点击展开</small></summary>
        ${grid}
      </details>`;
    }
    return `<section class="panel radar-tier radar-tier-${key}">
      <div class="panel-heading"><h2>${title} <span class="count-pill">${list.length}章</span></h2><span class="muted">${subtitle}</span></div>
      ${grid}
    </section>`;
  }

  function render(examType) {
    if (examType && EXAM_META[examType]) activeExam = examType;
    const { S, A, B, C, meta } = tiersForExam(activeExam);
    const coreList = [...S, ...A];
    const coreLearned = coreList.filter(x => window.StudyApp?.state?.('adv_math_ii', x.ch)?.learned_at).length;

    return `<section class="panel radar-hero-panel">
      <div class="radar-exam-pills" role="group" aria-label="切换备考战场">
        ${Object.entries(EXAM_META).map(([k, v]) => `<button type="button" data-radar-exam="${k}" aria-pressed="${activeExam === k}">${v.pill}</button>`).join('')}
      </div>
      <div class="radar-budget-strip">
        <div>
          <strong>${meta.label} · 2026新制卷二全必答配分</strong>
          <p class="muted">${meta.formatNote}</p>
        </div>
        <div class="radar-budget-kpis">
          <div><b>${coreLearned}/${coreList.length}</b><span>S+A级高频已学</span></div>
          <button type="button" class="primary" data-a="nb-open">打开 NotebookLM 真题私教 ↗</button>
        </div>
      </div>
    </section>
    ${tierSection('s', '🔴 S 级 · 必抢大户', '年年常考、分值最重，决定你能不能冲上 75–85+', S)}
    ${tierSection('a', '🟠 A 级 · 高频稳拿', '卷一选择 + 卷二 4/6 分主力，投入产出比最高', A)}
    ${tierSection('b', '🟡 B 级 · 轮考防爆雷', '新制 12 题全部必答，不能留彻底空白的章节', B)}
    ${tierSection('c', '⚪ C 级 · 本卷低频 / 极少考', '时间紧张时排在最后', C, true)}`;
  }

  async function showChapter(ch, year = 0) {
    activeChapter = Number(ch);
    activeYearFilter = Number(year) || 0;
    const node = document.getElementById('radar-evidence');
    if (!node) return;
    const chInfo = chapterMeta(activeChapter);
    node.innerHTML = `<p role="status">正在加载第${activeChapter}章 ${e(chInfo?.title || '')} 的真题…</p>`;
    try {
      const qs = await loadEvidence();
      if (!node.isConnected) return;
      const hist = qs
        .filter(q => q.primary_chapter === activeChapter || (q.secondary_chapters || []).includes(activeChapter))
        .filter(q => !activeYearFilter || q.year === activeYearFilter)
        .sort((a, b) => (b.exam_type === activeExam ? 1 : 0) - (a.exam_type === activeExam ? 1 : 0) || b.year - a.year || a.number - b.number);
      const orig = (window.MATH_EXAM_BANK?.items || [])
        .filter(q => q.primary_chapter === activeChapter)
        .map(q => ({ ...q, _isOriginal: true }));

      node.innerHTML = `<div class="panel-heading">
        <h2>第${activeChapter}章 ${e(chInfo?.title || '')} · 真题直刷（${hist.length} 历届 + ${orig.length} 原创）</h2>
        <div class="row" style="gap:8px">
          <a href="#subject=adv_math_ii&chapter=${activeChapter}">进入本章笔记 →</a>
          <button type="button" class="primary" data-a="nb-open">打开 NotebookLM 真题私教 ↗</button>
        </div>
      </div>
      ${renderQuestionCards([...orig, ...hist.slice(0, 18)], { hideNoteLink: true })}
      ${hist.length > 18 ? `<p class="muted">此处展示前 18 题，共 ${hist.length} 道历届真题（可在 NotebookLM 中针对本章继续抽题演练）。</p>` : ''}`;
      window.MathExamTypeset?.();
      node.focus({ preventScroll: true });
      node.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } catch (err) {
      node.innerHTML = `<p class="muted">${e(err.message)}</p>`;
    }
  }

  function showCell(year, chapter) {
    return showChapter(chapter, year);
  }

  function mount(type) {
    if (type === null || type === false) return;
    if (typeof type === 'string' && EXAM_META[type]) activeExam = type;
    window.MathExamTypeset?.();
    if (activeChapter && document.getElementById('radar-evidence')) {
      showChapter(activeChapter, activeYearFilter);
    }
  }

  function cleanup() {}

  function buildNotebookPrompt(chNum) {
    const chInfo = chapterMeta(chNum);
    const examInfo = EXAM_META[activeExam] || EXAM_META.uec_math_i;
    const title = chInfo?.title || `第${chNum}章`;
    return [
      `请针对【${examInfo.label}】第 ${chNum} 章《${title}》（${chInfo?.badge || '重点章节'}）：`,
      `1. 从历届统考/校内真题中抽取 2 道试卷一选择题 + 1 道试卷二作答题。`,
      `2. 先只出原题与分值，不要立刻给答案，等我作答后再核对官方答案逐步批改。`,
      `3. 批改时请重点排查定义域、符号运算、分类讨论与步骤采分点。`
    ].join('\n');
  }

  function copyText(text) {
    if (navigator.clipboard?.writeText) {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.append(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch {}
    ta.remove();
    return Promise.resolve();
  }

  document.addEventListener('click', ev => {
    const examBtn = ev.target.closest('[data-radar-exam]');
    if (examBtn) {
      activeExam = examBtn.dataset.radarExam;
      activeChapter = 0;
      activeYearFilter = 0;
      window.render?.();
      return;
    }
    const nbBtn = ev.target.closest('[data-math-nb-prompt]');
    if (nbBtn) {
      const chNum = Number(nbBtn.dataset.mathNbPrompt);
      const promptText = buildNotebookPrompt(chNum);
      copyText(promptText).then(() => {
        const orig = nbBtn.textContent;
        nbBtn.textContent = '已复制指令 ✓';
        setTimeout(() => { if (nbBtn.isConnected) nbBtn.textContent = orig; }, 2200);
        window.studyToast?.(`已复制高数第${chNum}章 NotebookLM 真题演练指令，打开 NotebookLM 粘贴即可开刷！`);
      });
      return;
    }
    const chBtn = ev.target.closest('[data-radar-chapter]');
    if (chBtn) {
      showChapter(chBtn.dataset.radarChapter);
      return;
    }
    const errBtn = ev.target.closest('[data-radar-add-err]');
    if (errBtn) {
      const payload = cardPayload.get(errBtn.dataset.radarAddErr);
      if (!payload || !window.S?.err) return;
      const dup = window.S.err.some(x => x.q === payload.q && Number(x.c) === Number(payload.c));
      if (!dup) {
        window.S.err.push({
          s: 'adv_math_ii',
          subject_code: 'adv_math_ii',
          c: payload.c,
          q: payload.q,
          w: '概念不懂',
          st: 0,
          last: '',
          d: typeof window.today === 'function' ? window.today() : new Date().toISOString().slice(0, 10),
          paper_no: payload.paper_no
        });
        window.StudyApp?.recordErrorAdded?.();
        window.save?.();
      }
      errBtn.textContent = dup ? '已在错题本 ✓' : '已加入错题本 ✓';
      errBtn.disabled = true;
      window.studyToast?.(dup ? '此题已在错题本中' : '已加入高级数学错题本');
    }
  });

  window.MathRadar = {
    EXAM_META,
    chapterMeta,
    tiersForExam,
    loadEvidence,
    renderInlineTex,
    renderFormulaTex,
    renderQuestionCards
  };
  window.MathHeatViews = { render, mount, cleanup, showCell, showChapter };
})();
