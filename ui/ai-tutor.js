/* Layer 2: In-App BYOK Gemini Science Tutor & Multimodal Vision Mistake Capture (Zero Server, User-Initiated Only) */
(() => {
  'use strict';

  const KEY_STORAGE = 'uec_gemini_api_key';
  const MODEL_STORAGE = 'uec_gemini_model';
  const packCache = new Map();
  let activeTab = 'chat', activeKey = '', messages = [], lastVisionResult = null;

  function safeEsc(s) {
    return typeof window.esc === 'function' ? window.esc(s) : String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  function getApiKey() {
    return localStorage.getItem(KEY_STORAGE) || '';
  }

  function getModel() {
    return localStorage.getItem(MODEL_STORAGE) || 'gemini-2.5-flash';
  }

  function unitLabel(lessonKey) {
    if (!lessonKey) return '';
    const d = typeof window.findUnit === 'function' ? window.findUnit(lessonKey) : null;
    return d ? `${lessonKey} · ${d[3]}` : lessonKey;
  }

  async function loadChapterPack(lessonKey) {
    if (!lessonKey) return '';
    if (packCache.has(lessonKey)) return packCache.get(lessonKey);
    const v2 = window.NOTES_V2?.[lessonKey];
    if (!v2?.chapter) return '';
    const dirMap = { chemistry: ['chem', 'chem'], physics: ['phys', 'phys'] };
    const spec = dirMap[v2.courseCode];
    if (!spec) return '';
    try {
      const url = `notebook-sources/${spec[0]}/${spec[1]}${String(v2.chapter).padStart(2, '0')}.md`;
      const resp = await fetch(url);
      if (!resp.ok) return '';
      let txt = await resp.text();
      if (txt.length > 18000) txt = txt.slice(0, 18000) + '\n\n（章节知识包已截断至核心部分）';
      packCache.set(lessonKey, txt);
      return txt;
    } catch (_) {
      return '';
    }
  }

  function buildGroundedContext(lessonKey, packMd = '') {
    if (!lessonKey) return '当前未指定章节，请围绕马来西亚独中 UEC 高三理科统考（物理/化学/生物/高数）解答。';
    const d = typeof window.findUnit === 'function' ? window.findUnit(lessonKey) : null;
    const v2 = window.NOTES_V2?.[lessonKey];
    const parts = [`当前学习章节：${lessonKey}${d ? ' · ' + d[3] : ''}`];
    if (packMd) {
      parts.push(`以下是本章完整精校知识包：\n${packMd}`);
      return parts.join('\n\n');
    }
    const kb = (window.UEC_KNOWLEDGE_BASE?.entriesByLesson?.[lessonKey] || []).slice(0, 8);
    if (v2) {
      parts.push(`教材出处：${v2.bookCitation}`);
      if (v2.chapterOverview?.summary) parts.push(`章节总览：${v2.chapterOverview.summary}`);
      const secTitles = (v2.sections || []).map(s => `${s.id} ${s.t}`).join('；');
      if (secTitles) parts.push(`小节目录：${secTitles}`);
      if (v2.paperFocus?.length) parts.push(`考情重点：\n${v2.paperFocus.join('\n')}`);
      if (v2.scoringNotes?.length) parts.push(`Paper 2 采分要点：\n${v2.scoringNotes.join('\n')}`);
      const formulas = (v2.sections || []).flatMap(s => s.formulas || []).slice(0, 16).map(f => `${f.title}: ${f.plain || f.tex} (${f.conditions})`);
      if (formulas.length) parts.push(`核心公式与方程式：\n${formulas.join('\n')}`);
      const pitfalls = (v2.sections || []).flatMap(s => s.pitfalls || []).slice(0, 10).map(p => `${p.title}: ${p.diagnosis} | 正解：${p.right}`);
      if (pitfalls.length) parts.push(`高频陷阱：\n${pitfalls.join('\n')}`);
      const cheats = (v2.sections || []).flatMap(s => s.cheatSheet || []).slice(0, 15);
      if (cheats.length) parts.push(`考前速记：\n${cheats.join('\n')}`);
    }
    if (kb.length) {
      parts.push(`教材原文锚点：\n${kb.map(k => `[${k.page}] ${k.title}: ${k.summary}`).join('\n')}`);
    }
    return parts.join('\n\n');
  }

  async function callGemini(parts, systemText) {
    const apiKey = getApiKey().trim();
    if (!apiKey) throw new Error('请先在上方填入你自己的 Google AI Studio 免费 Gemini API Key');
    const model = getModel();
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const body = {
      contents: [{ role: 'user', parts }],
      systemInstruction: { parts: [{ text: systemText }] }
    };
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data?.error?.message || `Gemini API 错误 (${resp.status})`);
    return data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('\n') || '（无返回内容）';
  }

  function renderMarkdownKaTeX(text) {
    return window.NoteV2?.richText ? window.NoteV2.richText(text) : safeEsc(text).replace(/\n/g, '<br>');
  }

  function close() {
    document.getElementById('ai-tutor-drawer')?.remove();
  }

  function renderDrawer() {
    close();
    const keySet = !!getApiKey();
    const drawer = document.createElement('aside');
    drawer.id = 'ai-tutor-drawer';
    drawer.className = 'uec-drawer';
    drawer.setAttribute('aria-label', 'AI 理科私教');
    drawer.innerHTML = `
      <div class="panel-heading">
        <div>
          <span class="eyebrow">BYOK GEMINI SCIENCE TUTOR</span>
          <h3 style="margin:2px 0">AI 理科私教 ${activeKey ? '· ' + safeEsc(unitLabel(activeKey)) : ''}</h3>
        </div>
        <button type="button" class="icon-button" data-a="ai-close" aria-label="关闭">${uiIcon('close')}</button>
      </div>

      <details ${keySet ? '' : 'open'} style="margin-bottom:10px;padding:8px 10px;border:1px solid var(--ed-border);border-radius:10px;background:var(--ed-subtle)">
        <summary style="font-size:12.5px">API Key 设置（仅存本机浏览器，免费使用）${keySet ? ' · 已配置 ✓' : ' · 待填写'}</summary>
        <div style="margin-top:8px;display:flex;flex-direction:column;gap:6px">
          <input id="ai-key-in" type="password" value="${safeEsc(getApiKey())}" placeholder="粘贴 Google AI Studio API Key (AIza...)" style="width:100%">
          <div class="row" style="gap:6px">
            <select id="ai-model-in" style="flex:1">
              <option value="gemini-2.5-flash" ${getModel() === 'gemini-2.5-flash' ? 'selected' : ''}>gemini-2.5-flash (极速免费)</option>
              <option value="gemini-2.5-pro" ${getModel() === 'gemini-2.5-pro' ? 'selected' : ''}>gemini-2.5-pro (深度推理)</option>
            </select>
            <button type="button" class="primary" data-a="ai-save-key">保存 Key</button>
          </div>
          <small class="mu">Key 仅保存在你的 localStorage 中，直接由浏览器发往 Google Gemini API。</small>
        </div>
      </details>

      <div class="note-v2-hero-tabs" style="margin-top:0;padding-top:0;border-top:0">
        <button type="button" class="note-v2-hero-tab ${activeTab === 'chat' ? 'is-active' : ''}" data-a="ai-tab" data-tab="chat">苏格拉底答疑</button>
        <button type="button" class="note-v2-hero-tab ${activeTab === 'drill' ? 'is-active' : ''}" data-a="ai-tab" data-tab="drill">变式题生成</button>
        <button type="button" class="note-v2-hero-tab ${activeTab === 'vision' ? 'is-active' : ''}" data-a="ai-tab" data-tab="vision">📸 拍照录错题</button>
      </div>

      <div id="ai-body" style="margin-top:10px;flex:1;display:flex;flex-direction:column">
        ${activeTab === 'chat' ? renderChatTab() : activeTab === 'drill' ? renderDrillTab() : renderVisionTab()}
      </div>`;
    document.body.append(drawer);
    window.renderStudyMath?.();
  }

  function renderChatTab() {
    const label = unitLabel(activeKey);
    const listHtml = messages.length
      ? messages.map(m => `<div class="ai-msg ${m.role === 'user' ? 'is-user' : 'is-bot'}">${renderMarkdownKaTeX(m.text)}</div>`).join('')
      : `<p class="mu">${label ? `已挂载「${safeEsc(label)}」精校笔记与知识库。` : '已挂载当前章节 Note V2 与教材知识点。'}卡壳时可勾选「苏格拉底模式」，AI 只给你一步提示而不直接剧透答案；按 Ctrl+Enter 发送。</p>`;
    return `
      <div class="ai-msg-list" id="ai-msg-list">${listHtml}</div>
      <label style="font-size:12.5px;display:flex;align-items:center;gap:6px;margin-bottom:6px">
        <input type="checkbox" id="ai-socratic" checked> 苏格拉底引导模式（只给下一步思路提示，不直接泄答案）
      </label>
      <textarea id="ai-chat-in" rows="3" placeholder="输入卡住的步骤、概念疑问或题目…" style="width:100%"></textarea>
      <div class="row" style="margin-top:8px">
        <button type="button" data-a="ai-clear-chat">清空对话</button>
        <button type="button" class="primary" data-a="ai-send-chat">发送给私教</button>
      </div>`;
  }

  function renderDrillTab() {
    return `
      <p class="mu">围绕当前章节考纲与易错陷阱，即时生成 2 道 UEC 统考风变式题。</p>
      <input id="ai-drill-topic" placeholder="指定考点或留空按整章生成，如：缓冲溶液 pH 计算" style="width:100%;margin:8px 0">
      <button type="button" class="primary" data-a="ai-gen-drill">生成 2 道同考点变式题</button>
      <div id="ai-drill-out" class="ai-msg-list" style="margin-top:10px"></div>`;
  }

  function renderVisionTab() {
    return `
      <p class="mu">上传或拍下学校考卷/手写草稿，Gemini Vision 自动诊断错在哪一步，并一键存入错题本与 FSRS！</p>
      <input id="ai-vision-file" type="file" accept="image/*" capture="environment" style="margin:8px 0;width:100%">
      <input id="ai-vision-hint" placeholder="补充说明（可选），如：化学第23章算错第2步" style="width:100%;margin-bottom:8px">
      <button type="button" class="primary" data-a="ai-analyze-vision">📸 识别并诊断错题</button>
      <div id="ai-vision-out" class="toolkit-result" style="margin-top:10px">
        ${lastVisionResult ? formatVisionResult(lastVisionResult) : '选择图片后点击识别按钮。'}
      </div>`;
  }

  function formatVisionResult(res) {
    return `<b>识别科目/章节：</b>${safeEsc(res.subject)} 第${safeEsc(res.chapter)}章<br>
      <b>题目摘要：</b>${safeEsc(res.summary)}<br>
      <b>失分诊断：</b>${safeEsc(res.stepError)}<br>
      <b>建议错因：</b><span class="tag">${safeEsc(res.rootCause)}</span><br>
      <details style="margin-top:6px"><summary>查看规范正解</summary><p>${renderMarkdownKaTeX(res.correctSolution || '')}</p></details>
      <button type="button" class="primary" style="margin-top:8px" data-a="ai-commit-vision">一键写入错题本 + 加入 FSRS</button>`;
  }

  function open(opts = {}) {
    activeKey = opts.lessonKey || window.getReadingContext?.()?.key || '';
    activeTab = opts.tab || 'chat';
    renderDrawer();
  }

  function fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result).split(',')[1]);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  }

  document.addEventListener('click', async ev => {
    const b = ev.target.closest('[data-a]');
    if (!b) return;
    const a = b.dataset.a;

    if (a === 'ai-close') close();
    else if (a === 'ai-tab') {
      activeTab = b.dataset.tab || 'chat';
      renderDrawer();
    } else if (a === 'ai-save-key') {
      const k = document.getElementById('ai-key-in')?.value.trim() || '';
      const m = document.getElementById('ai-model-in')?.value || 'gemini-2.5-flash';
      if (k) localStorage.setItem(KEY_STORAGE, k);
      else localStorage.removeItem(KEY_STORAGE);
      localStorage.setItem(MODEL_STORAGE, m);
      window.studyToast?.('已保存 Gemini API 设置到本机');
      renderDrawer();
    } else if (a === 'ai-clear-chat') {
      messages = [];
      renderDrawer();
    } else if (a === 'ai-send-chat') {
      const q = document.getElementById('ai-chat-in')?.value.trim();
      if (!q) return;
      const socratic = document.getElementById('ai-socratic')?.checked;
      messages.push({ role: 'user', text: q });
      renderDrawer();
      const box = document.getElementById('ai-msg-list');
      if (box) box.insertAdjacentHTML('beforeend', '<div class="ai-msg is-bot">思考中…</div>');
      try {
        const packMd = await loadChapterPack(activeKey);
        const sys = `你是马来西亚独中 UEC 高三理科（物理/化学/生物/高数）金牌私教。请严格基于以下章节资料回答，数学与化学公式必须用 \\(...\\) 或 \\[...\\] 包裹。\n${socratic ? '当前开启【苏格拉底引导模式】：请先给出1-2句核心原理启发和下一步思考提示，不要直接给出最终计算结果或完整答案。' : ''}\n\n${buildGroundedContext(activeKey, packMd)}`;
        const reply = await callGemini([{ text: q }], sys);
        messages.push({ role: 'bot', text: reply });
      } catch (err) {
        messages.push({ role: 'bot', text: '调用失败：' + err.message });
      }
      renderDrawer();
    } else if (a === 'ai-gen-drill') {
      const topic = document.getElementById('ai-drill-topic')?.value.trim() || '本章核心考点';
      const out = document.getElementById('ai-drill-out');
      if (out) out.innerHTML = '<div class="ai-msg is-bot">正在命制 UEC 风格变式题…</div>';
      try {
        const packMd = await loadChapterPack(activeKey);
        const sys = `你是马来西亚独中 UEC 命题老师。请用中文出 2 道针对「${topic}」的统考风格变式题（1道L2中等，1道L4综合），数学化学式用 \\(...\\) 或 \\[...\\]，并在每题后附可折叠提示式的标准步骤与采分点。\n\n${buildGroundedContext(activeKey, packMd)}`;
        const reply = await callGemini([{ text: `请围绕 ${topic} 出 2 道变式题。` }], sys);
        if (out) {
          out.innerHTML = `<div class="ai-msg is-bot">${renderMarkdownKaTeX(reply)}</div>`;
          window.renderStudyMath?.();
        }
      } catch (err) {
        if (out) out.innerHTML = `<div class="ai-msg is-bot">生成失败：${safeEsc(err.message)}</div>`;
      }
    } else if (a === 'ai-analyze-vision') {
      const file = document.getElementById('ai-vision-file')?.files?.[0];
      if (!file) { window.studyToast?.('请先选择一张错题照片'); return; }
      const out = document.getElementById('ai-vision-out');
      if (out) out.textContent = '正在识别图片并分析失分步骤…';
      try {
        const b64 = await fileToBase64(file);
        const hint = document.getElementById('ai-vision-hint')?.value.trim() || '';
        const prompt = `请识别图片中的理科题目与手写解题过程${hint ? '（学生备注：' + hint + '）' : ''}，并只输出合法 JSON 对象（不要用 markdown 代码块包裹），字段如下：
{"subject":"物理|化学|生物|数学","chapter":章节整数或0,"summary":"40字以内题目简述","stepError":"指出哪一步出错及原因","rootCause":"概念不懂|公式忘|计算错|没看清题目|Paper 2 表达不规范","correctSolution":"完整正确解答（公式用 \\\\(...\\\\)）"}`;
        const raw = await callGemini(
          [{ text: prompt }, { inlineData: { mimeType: file.type || 'image/jpeg', data: b64 } }],
          '你是严谨的 UEC 理科阅卷与错题诊断专家，严格输出纯 JSON。'
        );
        const jsonMatch = raw.match(/\{[\s\S]*\}/);
        lastVisionResult = JSON.parse(jsonMatch ? jsonMatch[0] : raw);
        if (out) {
          out.innerHTML = formatVisionResult(lastVisionResult);
          window.renderStudyMath?.();
        }
      } catch (err) {
        if (out) out.innerHTML = `<span class="wa">识别失败：${safeEsc(err.message)}</span>`;
      }
    } else if (a === 'ai-commit-vision' && lastVisionResult && window.S) {
      const r = lastVisionResult;
      const legacySubj = ['物理', '化学', '生物', '数学'].includes(r.subject) ? r.subject : '化学';
      const code = (window.SUBJECTS || []).find(s => s.legacy === legacySubj)?.code || (legacySubj === '数学' ? 'adv_math_ii' : 'chemistry');
      window.S.err.push({
        s: legacySubj === '数学' ? code : legacySubj,
        subject_code: code,
        c: Number(r.chapter) || 0,
        q: `${r.summary}（AI诊断：${r.stepError}）`,
        w: r.rootCause || '概念不懂',
        st: 0,
        last: '',
        d: typeof window.today === 'function' ? window.today() : new Date().toISOString().slice(0, 10),
        paper_no: null
      });
      window.StudyApp?.recordErrorAdded?.();
      window.save?.();
      window.studyToast?.('已写入错题本并纳入 FSRS 复习队列！');
    }
  });

  document.addEventListener('keydown', ev => {
    if (ev.target?.id === 'ai-chat-in' && (ev.ctrlKey || ev.metaKey) && ev.key === 'Enter') {
      ev.preventDefault();
      document.querySelector('[data-a="ai-send-chat"]')?.click();
    }
  });

  window.AITutor = { open, close };
})();
