/* Self-hosted FSRS v5 Spaced Repetition Engine, 60-Second Swipe Flashcard Deck & 4-Exam ROI Engine */
(() => {
  'use strict';

  // FSRS v5 default 19 weights
  const W = [
    0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046,
    1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315,
    2.9898, 0.51655, 0.6621
  ];
  const DECAY = -0.5;
  const FACTOR = Math.pow(0.9, 1 / DECAY) - 1; // 19/81
  const DAY_MS = 86400000;

  function ensureStore() {
    if (!window.S) return { cards: {}, targetRetention: 0.9 };
    window.S.fsrs = window.S.fsrs || { cards: {}, targetRetention: 0.9 };
    window.S.fsrs.cards = window.S.fsrs.cards || {};
    return window.S.fsrs;
  }

  function initCard(id) {
    return {
      id,
      due: Date.now(),
      stability: 0,
      difficulty: 0,
      elapsed_days: 0,
      scheduled_days: 0,
      reps: 0,
      lapses: 0,
      state: 0, // 0=New, 1=Learning, 2=Review, 3=Relearning
      last_review: 0
    };
  }

  const clampD = d => Math.min(10, Math.max(1, d));

  function retrievability(card, now = Date.now()) {
    if (!card || card.state === 0 || !card.stability || !card.last_review) return 0;
    const elapsed = Math.max(0, (now - card.last_review) / DAY_MS);
    return Math.pow(1 + FACTOR * (elapsed / Math.max(0.1, card.stability)), DECAY);
  }

  function nextInterval(s, retention = 0.9) {
    const iv = (s / FACTOR) * (Math.pow(retention, 1 / DECAY) - 1);
    return Math.max(1, Math.min(365, Math.round(iv)));
  }

  // rating: 1=Again, 2=Hard, 3=Good, 4=Easy
  function schedule(card, rating, now = Date.now(), retention = 0.9) {
    const c = { ...card };
    const elapsed = c.last_review ? Math.max(0, (now - c.last_review) / DAY_MS) : 0;
    c.elapsed_days = elapsed;
    c.reps += 1;
    c.last_review = now;

    if (c.state === 0) {
      c.stability = Math.max(0.1, W[rating - 1]);
      c.difficulty = clampD(W[4] - Math.exp(W[5] * (rating - 1)) + 1);
      if (rating === 1) {
        c.state = 1;
        c.lapses += 1;
        c.scheduled_days = 0;
        c.due = now + 600000; // 10 min
      } else {
        c.state = 2;
        const iv = nextInterval(c.stability, retention);
        c.scheduled_days = iv;
        c.due = now + iv * DAY_MS;
      }
      return c;
    }

    const r = retrievability(card, now);
    const nextD = clampD(c.difficulty - W[6] * (rating - 3));
    c.difficulty = clampD(W[7] * W[4] + (1 - W[7]) * nextD);

    if (rating === 1) {
      c.lapses += 1;
      c.state = 3;
      const sFail = W[11] * Math.pow(c.difficulty, -W[12]) * (Math.pow(Math.max(0.1, c.stability) + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r));
      c.stability = Math.max(0.1, Math.min(c.stability, sFail));
      c.scheduled_days = 0;
      c.due = now + 600000;
    } else {
      c.state = 2;
      const hardPenalty = rating === 2 ? W[15] : 1;
      const easyBonus = rating === 4 ? W[16] : 1;
      const sRecall = c.stability * (1 + Math.exp(W[8]) * (11 - c.difficulty) * Math.pow(Math.max(0.1, c.stability), -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * hardPenalty * easyBonus);
      c.stability = Math.max(0.1, sRecall);
      const iv = nextInterval(c.stability, retention);
      c.scheduled_days = iv;
      c.due = now + iv * DAY_MS;
    }
    return c;
  }

  function previewIntervals(card, now = Date.now()) {
    const retention = ensureStore().targetRetention || 0.9;
    return [1, 2, 3, 4].map(r => {
      const next = schedule(card, r, now, retention);
      return next.scheduled_days === 0 ? '10分钟' : `${next.scheduled_days}天`;
    });
  }

  /* ------------------------------------------------------------------------ */
  /* Flashcard Deck Builder (Formulas + Pitfalls + CheatSheets + Mistakes)    */
  /* ------------------------------------------------------------------------ */

  function buildDeck({ chapterKey = '', mode = 'due' } = {}) {
    const store = ensureStore();
    const cards = [];
    const entries = chapterKey && window.NOTES_V2?.[chapterKey]
      ? [[chapterKey, window.NOTES_V2[chapterKey]]]
      : Object.entries(window.NOTES_V2 || {});

    if (mode !== 'mistakes') {
      for (const [k, ch] of entries) {
        for (const s of ch.sections || []) {
          for (let i = 0; i < (s.formulas || []).length; i++) {
            const f = s.formulas[i];
            cards.push({
              id: `v2:${k}:${s.id}:f${i}`,
              chapterKey: k,
              badge: `${ch.title} · ${s.id} 公式`,
              front: f.title,
              backTex: f.tex,
              backText: [f.conditions, f.note].filter(Boolean).join('\n')
            });
          }
          for (let i = 0; i < (s.pitfalls || []).length; i++) {
            const p = s.pitfalls[i];
            cards.push({
              id: `v2:${k}:${s.id}:p${i}`,
              chapterKey: k,
              badge: `${ch.title} · ${s.id} 避坑`,
              front: `常见错解：${p.wrong}`,
              backText: `病因：${p.diagnosis}\n正解：${p.right}\n口诀：${p.checkRule}`
            });
          }
          for (let i = 0; i < (s.cheatSheet || []).length; i++) {
            cards.push({
              id: `v2:${k}:${s.id}:c${i}`,
              chapterKey: k,
              badge: `${ch.title} · ${s.id} 速记`,
              front: `请回忆 ${s.id} ${s.t} 考前速记第 ${i + 1} 条`,
              backText: s.cheatSheet[i]
            });
          }
        }
      }
    }

    if (mode === 'mistakes' || mode === 'due') {
      for (const [idx, err] of (window.S?.err || []).entries()) {
        if (err.st >= 2) continue;
        cards.push({
          id: `err:${idx}:${err.d}:${(err.q || '').slice(0, 20)}`,
          chapterKey: (err.s || '') + (err.c || ''),
          badge: `错题复盘 · ${err.w || '错因未填'}`,
          front: err.q || '错题重做提醒',
          backText: `科目：${err.s} 第${err.c || '?'}章 · 已连续对 ${err.st}/2 次\n请合上解析独立推算一遍，确认不再犯「${err.w}」。`
        });
      }
    }

    const now = Date.now();
    if (mode === 'due') {
      const dueCards = cards.filter(c => {
        const st = store.cards[c.id];
        return !st || st.due <= now;
      });
      return (dueCards.length ? dueCards : cards).slice(0, 25);
    }
    return cards.slice(0, 30);
  }

  let deck = [], idx = 0, flipped = false;

  function safeEsc(s) {
    return typeof window.esc === 'function' ? window.esc(s) : String(s ?? '');
  }

  function renderRich(str) {
    return window.NoteV2?.richText ? window.NoteV2.richText(str) : safeEsc(str).replace(/\n/g, '<br>');
  }

  function renderDeckModal() {
    document.getElementById('fsrs-modal')?.remove();
    if (!deck.length) {
      window.studyToast?.('暂无可复习卡片，可先打开已精校的 Note V2 章节或添加错题。');
      return;
    }
    const item = deck[idx];
    const store = ensureStore();
    const cardState = store.cards[item.id] || initCard(item.id);
    const ivs = previewIntervals(cardState);

    const wrap = document.createElement('div');
    wrap.id = 'fsrs-modal';
    wrap.className = 'uec-modal-backdrop';
    wrap.innerHTML = `
      <div class="uec-modal-card" role="dialog" aria-modal="true" aria-label="60秒考前滑卡复习">
        <div class="panel-heading">
          <div>
            <span class="eyebrow">FSRS v5 SPACED REPETITION</span>
            <h3 style="margin:2px 0">60 秒考前滑卡 · ${idx + 1} / ${deck.length}</h3>
          </div>
          <button type="button" class="icon-button" data-a="fsrs-close" aria-label="关闭">${uiIcon('close')}</button>
        </div>
        <div class="flashcard-stage">
          <span class="note-v2-pill">${safeEsc(item.badge)}</span>
          <div style="font-size:1.1rem;font-weight:600">${renderRich(item.front)}</div>
          ${flipped ? `<div class="flashcard-answer">
            ${item.backTex ? `<div class="tex-block" data-tex="${safeEsc(item.backTex)}">${safeEsc(item.backTex)}</div>` : ''}
            <div>${renderRich(item.backText)}</div>
          </div>` : `<button type="button" class="primary" data-a="fsrs-flip" style="align-self:flex-start">点击揭晓答案 (Space)</button>`}
        </div>
        ${flipped ? `<div class="fsrs-rate-row">
          <button type="button" class="fsrs-rate-btn" data-a="fsrs-rate" data-rate="1">重来<small>${ivs[0]}</small></button>
          <button type="button" class="fsrs-rate-btn" data-a="fsrs-rate" data-rate="2">困难<small>${ivs[1]}</small></button>
          <button type="button" class="fsrs-rate-btn" data-a="fsrs-rate" data-rate="3">良好<small>${ivs[2]}</small></button>
          <button type="button" class="fsrs-rate-btn" data-a="fsrs-rate" data-rate="4">简单<small>${ivs[3]}</small></button>
        </div>` : '<p class="mu">先在脑海里主动回忆公式/结论，再点击揭晓。</p>'}
      </div>`;
    document.body.append(wrap);
    window.renderStudyMath?.();
  }

  function openDeck(opts = {}) {
    deck = buildDeck(opts);
    idx = 0;
    flipped = false;
    renderDeckModal();
  }

  function dueCount() {
    const store = ensureStore();
    const now = Date.now();
    const all = buildDeck({ mode: 'all' });
    return all.filter(c => {
      const st = store.cards[c.id];
      return !st || st.due <= now;
    }).length;
  }

  /* ------------------------------------------------------------------------ */
  /* 4-Exam ROI Priority Engine                                               */
  /* ------------------------------------------------------------------------ */

  function computeExamROI(scope = 'all', limit = 6) {
    if (!window.StudyApp || !window.D) return [];
    const results = [];
    const scopeWeight = { uec: 1.3, pre_exam: 1.2, sem2_final: 1.15, sem1_final: 1.25 };
    const courseList = StudyApp.uiCourses ? StudyApp.uiCourses() : StudyApp.courses();
    for (const course of courseList) {
      for (const d of StudyApp.units(course.code)) {
        const scopes = window.ExamScopeHelper?.scopesFor?.(course.code, d[2]) || [];
        if (scope !== 'all' && !scopes.includes(scope)) continue;
        const st = StudyApp.state(course.code, d[2]);
        const learned = !!st.learned_at;
        const prioBase = d[6] === 'P1' ? 40 : d[6] === 'P2' ? 30 : d[6] === 'P3' ? 25 : 15;
        const examMult = scope !== 'all' ? (scopeWeight[scope] || 1) : (1 + scopes.length * 0.12);
        const isMath = course.code.startsWith('adv_math_');
        const errBoost = (window.S?.err || []).filter(e => e.st < 2 && e.c === d[2] && (e.subject_code === course.code || (isMath && e.subject_code === 'adv_math_i') || e.s === d[0])).length * 14;
        const masteryPenalty = learned ? (st.mastery === 2 ? 0.25 : 0.6) : 1.0;
        const hasV2 = !!window.NOTES_V2?.[d[0] + d[2]];
        const radarMeta = isMath ? window.MathRadar?.chapterMeta?.(d[2]) : null;
        const sciMeta = !isMath ? window.ScienceRadar?.chapterMeta?.(course.code, d[2]) : null;
        const radarBoost = radarMeta
          ? ((radarMeta.iRank <= 8 || radarMeta.iiRank <= 8) ? 8 : (radarMeta.sem1Rank <= 6 ? 5 : 0))
          : (sciMeta ? (sciMeta.tier === 'S' ? 9 : sciMeta.tier === 'A' ? 5 : 0) : 0);
        const score = Math.round((prioBase * examMult * masteryPenalty) + errBoost + (hasV2 ? 6 : 0) + radarBoost);
        results.push({
          course: course.code,
          courseName: StudyApp.displayName ? StudyApp.displayName(course.code) : course.name,
          chapter: d[2],
          title: d[3],
          priority: d[6],
          learned,
          hasNotes: !!window.LS?.(d[0] + d[2]),
          score,
          scopes
        });
      }
    }
    return results.sort((a, b) => b.score - a.score).slice(0, limit);
  }

  document.addEventListener('click', ev => {
    if (ev.target?.id === 'fsrs-modal') {
      ev.target.remove();
      return;
    }
    const b = ev.target.closest('[data-a]');
    if (!b) return;
    const a = b.dataset.a;
    if (a === 'fsrs-close') {
      document.getElementById('fsrs-modal')?.remove();
    } else if (a === 'fsrs-flip') {
      flipped = true;
      renderDeckModal();
    } else if (a === 'fsrs-rate') {
      const rate = Number(b.dataset.rate) || 3;
      const item = deck[idx];
      const store = ensureStore();
      const prev = store.cards[item.id] || initCard(item.id);
      store.cards[item.id] = schedule(prev, rate, Date.now(), store.targetRetention || 0.9);
      window.save?.();
      idx++;
      if (idx >= deck.length) {
        document.getElementById('fsrs-modal')?.remove();
        window.studyToast?.(`太棒了！已完成本组 ${deck.length} 张 FSRS 记忆卡片。`);
      } else {
        flipped = false;
        renderDeckModal();
      }
    }
  });

  document.addEventListener('keydown', ev => {
    const modal = document.getElementById('fsrs-modal');
    if (!modal) return;
    if (ev.key === 'Escape') {
      modal.remove();
      return;
    }
    if (ev.code === 'Space' && !flipped && !ev.target.closest('input, textarea, select, [contenteditable]')) {
      ev.preventDefault();
      flipped = true;
      renderDeckModal();
    }
  });

  window.FSRSCards = {
    initCard,
    schedule,
    retrievability,
    previewIntervals,
    buildDeck,
    openDeck,
    dueCount,
    computeExamROI
  };
})();
