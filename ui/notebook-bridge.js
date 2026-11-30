/* Layer 1: Gemini Notebook (NotebookLM) Static Source Bridge, Weakness Pack Exporter & Bidirectional Markdown Notes */
(() => {
  'use strict';

  const GITHUB_PAGES_BASE = 'https://osscarson.github.io/UEC/notebook-sources/';
  const DB_NAME = 'uec_notebook_imports_v1';
  const STORE_NAME = 'notes';

  const PROMPTS = {
    podcast: `请以两位马来西亚独中理科名师对谈的形式，针对我导入资料里的核心考点与我的错题误区，录制一段 8 分钟重点复盘播客：\n1. 先点出这批章节最容易在 UEC 统考 Paper 1 被选项误导的 3 个陷阱；\n2. 重点讲解 Paper 2 简答题必须写出的踩分关键词；\n3. 针对我的错题病因给出可执行的考前口诀。`,
    compare: `请把这份资料中所有容易混淆的概念、化学试剂、反应条件、物理适用前提或生物相似结构，整理成一张清晰的考前对比表；最后出 5 道 UEC 统考风格的陷阱判断题考我（先只给题目，等我回答再核对解析）。`,
    drill: `请根据这份资料与我的薄弱项，按马来西亚独中 UEC 高三理科统考标准，生成 3 道 L2 校内考题 + 2 道 L4 压轴综合题，每题附上详细的步骤评分标准（Marking Scheme）与易错提醒。`
  };

  function safeEsc(s) {
    return typeof window.esc === 'function' ? window.esc(s) : String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  function openDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) { reject(new Error('IndexedDB unavailable')); return; }
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(STORE_NAME)) {
          req.result.createObjectStore(STORE_NAME, { keyPath: 'lessonKey' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveImportedNote(lessonKey, { notebookUrl = '', markdown = '' }) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put({ lessonKey, notebookUrl, markdown, updatedAt: Date.now() });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function loadImportedNote(lessonKey) {
    try {
      const db = await openDb();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).get(lessonKey);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    } catch (_) {
      return null;
    }
  }

  function sourceUrlForChapter(lessonKey) {
    const ch = window.NOTES_V2?.[lessonKey];
    if (!ch) return '';
    if (ch.courseCode === 'chemistry') {
      return `${GITHUB_PAGES_BASE}chem/chem${String(ch.chapter).padStart(2, '0')}.md`;
    }
    return '';
  }

  function buildWeaknessMarkdown() {
    const lines = ['# 我的 UEC 高三理科个人错题与薄弱点急救包', `导出日期：${typeof window.today === 'function' ? window.today() : new Date().toISOString().slice(0, 10)}`, ''];
    const errs = (window.S?.err || []).filter(e => e.st < 2);
    lines.push(`## 一、活跃待重做错题（共 ${errs.length} 题）`);
    if (!errs.length) {
      lines.push('暂无未毕业错题。');
    } else {
      errs.forEach((x, idx) => {
        const k = (x.s || '') + (x.c || '');
        const d = typeof window.find === 'function' ? window.find(k) : null;
        lines.push(`### ${idx + 1}. [${x.s}${x.c ? ' 第' + x.c + '章' : ''}${d ? ' ' + d[3] : ''}] 错因：${x.w}`);
        lines.push(`- 题目描述：${x.q || '（未填写）'}`);
        lines.push(`- 掌握进度：连续做对 ${x.st}/2 次（录入于 ${x.d}）`);
        const v2 = window.NOTES_V2?.[k];
        if (v2?.sections?.[0]?.pitfalls?.length) {
          lines.push(`- 关联高频陷阱：${v2.sections[0].pitfalls.map(p => p.title + '（' + p.checkRule + '）').join('；')}`);
        }
        lines.push('');
      });
    }

    const weak = window.StudyApp?.weak?.() || [];
    lines.push(`## 二、自评需巩固知识点（共 ${weak.length} 项）`);
    for (const w of weak) {
      lines.push(`- ${w.section} ${w.title}（${w.reason}）`);
    }
    return lines.join('\n');
  }

  function downloadMd(filename, content) {
    const url = URL.createObjectURL(new Blob([content], { type: 'text/markdown;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportWeaknessPack() {
    const md = buildWeaknessMarkdown();
    downloadMd(`uec-weakness-pack-${typeof window.today === 'function' ? window.today() : 'export'}.md`, md);
    navigator.clipboard?.writeText(PROMPTS.podcast).catch(() => {});
    window.studyToast?.('已下载错题急救包 .md，并顺带复制了播客复盘提示词！');
  }

  async function renderChapterNotes() {
    const host = document.getElementById('nb-chapter-notes');
    if (!host) return;
    const key = host.dataset.nbKey;
    if (!key) return;
    const data = await loadImportedNote(key);
    if (!data || (!data.notebookUrl && !data.markdown)) return;
    const htmlMd = safeEsc(data.markdown || '')
      .replace(/^### (.+)$/gm, '<h5>$1</h5>')
      .replace(/^## (.+)$/gm, '<h4>$1</h4>')
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/\n/g, '<br>');
    host.innerHTML = `<details class="note-v2-sol-box" style="margin-top:12px" open>
      <summary>已回流的 Gemini Notebook 笔记 ${data.notebookUrl ? `· <a href="${safeEsc(data.notebookUrl)}" target="_blank" rel="noopener">打开原笔记本 ↗</a>` : ''}</summary>
      <div style="margin-top:8px;font-size:14px;line-height:1.7">${htmlMd || '<span class="mu">已绑定笔记本链接，暂未导入文字摘要。</span>'}</div>
    </details>`;
  }

  let currentChapterKey = '';

  async function open(chapterKey = '') {
    currentChapterKey = chapterKey || '';
    document.getElementById('nb-modal')?.remove();

    const chapUrl = currentChapterKey ? sourceUrlForChapter(currentChapterKey) : '';
    const saved = currentChapterKey ? await loadImportedNote(currentChapterKey) : null;

    const modal = document.createElement('div');
    modal.id = 'nb-modal';
    modal.className = 'uec-modal-backdrop';
    modal.innerHTML = `
      <div class="uec-modal-card" role="dialog" aria-modal="true" aria-label="Gemini Notebook 联动工作台">
        <div class="panel-heading">
          <div>
            <span class="eyebrow">GEMINI NOTEBOOK (NOTEBOOKLM) BRIDGE</span>
            <h3 style="margin:2px 0">Gemini Notebook 知识包双向联动</h3>
          </div>
          <button type="button" class="icon-button" data-a="nb-close" aria-label="关闭">${uiIcon('close')}</button>
        </div>

        <section class="toolkit-card" style="margin-bottom:12px">
          <h4>1. 复制永久 .md 网址 → 粘进 Gemini Notebook「添加来源 → 网站」</h4>
          ${chapUrl ? `<div class="row" style="gap:6px;margin-top:6px"><input readonly value="${safeEsc(chapUrl)}" style="flex:1"><button type="button" class="primary" data-a="nb-copy-text" data-text="${safeEsc(chapUrl)}">复制本章源 URL</button></div>` : ''}
          <div class="note-v2-actions" style="margin-top:8px">
            <button type="button" data-a="nb-copy-text" data-text="${GITHUB_PAGES_BASE}bundles/chem-s1.md">复制 化学高一(1-16) 源 URL</button>
            <button type="button" data-a="nb-copy-text" data-text="${GITHUB_PAGES_BASE}bundles/chem-s2.md">复制 化学高二(17-25) 源 URL</button>
            <button type="button" data-a="nb-copy-text" data-text="${GITHUB_PAGES_BASE}scopes/sem1_final.md">复制 第一学期期末范围 URL</button>
            <button type="button" data-a="nb-copy-text" data-text="${GITHUB_PAGES_BASE}scopes/pre_exam.md">复制 校内预试范围 URL</button>
            <button type="button" data-a="nb-copy-text" data-text="${GITHUB_PAGES_BASE}scopes/uec.md">复制 UEC 统考全范围 URL</button>
          </div>
          <div class="row" style="margin-top:10px">
            <a href="https://notebooklm.google.com/" target="_blank" rel="noopener" class="primary" style="padding:7px 14px;border-radius:9px;color:#fff">打开 Gemini Notebook ↗</a>
          </div>
        </section>

        <section class="toolkit-card" style="margin-bottom:12px">
          <h4>2. 导出个人错题急救包 &amp; 一键复制统考专用 Prompt</h4>
          <p class="mu">把当前待重做错题 + 对应笔记陷阱打包成 <code>.md</code> 拖入 Notebook，立刻生成个人复盘播客或混淆对比表。</p>
          <div class="note-v2-actions">
            <button type="button" class="primary" data-a="nb-export-weakness">下载个人错题急救包 (.md)</button>
            <button type="button" data-a="nb-copy-text" data-text="${safeEsc(PROMPTS.podcast)}">复制🎧播客复盘 Prompt</button>
            <button type="button" data-a="nb-copy-text" data-text="${safeEsc(PROMPTS.compare)}">复制📊易混对比表 Prompt</button>
            <button type="button" data-a="nb-copy-text" data-text="${safeEsc(PROMPTS.drill)}">复制🎯统考押题 Prompt</button>
          </div>
        </section>

        ${currentChapterKey ? `<section class="toolkit-card">
          <h4>3. 双向回流：把 Notebook 精华存回「${safeEsc(currentChapterKey)}」</h4>
          <label style="display:block;margin-top:6px;font-size:12.5px">绑定本章 Notebook 链接（可选）<input id="nb-link-in" value="${safeEsc(saved?.notebookUrl || '')}" placeholder="https://notebooklm.google.com/notebook/..." style="width:100%;margin-top:4px"></label>
          <div class="nb-dropzone" id="nb-dropzone" style="margin-top:8px">
            <p style="margin:0">将从 Notebook 导出的 <code>.md</code> 文件拖放到此处，或直接在下方粘贴总结内容</p>
            <input type="file" id="nb-file-in" accept=".md,.txt" style="margin-top:6px">
          </div>
          <textarea id="nb-md-in" rows="4" placeholder="粘贴 Gemini Notebook 生成的总结、思维导图大纲或问答记录…" style="width:100%;margin-top:8px">${safeEsc(saved?.markdown || '')}</textarea>
          <div class="row" style="margin-top:8px"><button type="button" class="primary" data-a="nb-save-backflow">保存到本章下方</button></div>
        </section>` : '<p class="mu">提示：进入任意章节后点「Gemini Notebook」，还可将该章专属 Notebook 笔记双向回流保存到页面下方。</p>'}
      </div>`;
    document.body.append(modal);

    const dz = document.getElementById('nb-dropzone');
    const fi = document.getElementById('nb-file-in');
    if (dz) {
      dz.addEventListener('dragover', ev => { ev.preventDefault(); dz.classList.add('is-dragover'); });
      dz.addEventListener('dragleave', () => dz.classList.remove('is-dragover'));
      dz.addEventListener('drop', ev => {
        ev.preventDefault();
        dz.classList.remove('is-dragover');
        const f = ev.dataTransfer?.files?.[0];
        if (f) f.text().then(txt => { document.getElementById('nb-md-in').value = txt; });
      });
    }
    if (fi) {
      fi.addEventListener('change', () => {
        const f = fi.files?.[0];
        if (f) f.text().then(txt => { document.getElementById('nb-md-in').value = txt; });
      });
    }
  }

  document.addEventListener('click', async ev => {
    const b = ev.target.closest('[data-a]');
    if (!b) return;
    const a = b.dataset.a;
    if (a === 'nb-close') {
      document.getElementById('nb-modal')?.remove();
    } else if (a === 'nb-copy-text') {
      const txt = b.dataset.text || '';
      navigator.clipboard?.writeText(txt).then(
        () => window.studyToast?.('已复制到剪贴板！'),
        () => window.studyToast?.('复制失败，请手动复制')
      );
    } else if (a === 'nb-save-backflow' && currentChapterKey) {
      const notebookUrl = document.getElementById('nb-link-in')?.value.trim() || '';
      const markdown = document.getElementById('nb-md-in')?.value.trim() || '';
      await saveImportedNote(currentChapterKey, { notebookUrl, markdown });
      document.getElementById('nb-modal')?.remove();
      await renderChapterNotes();
      window.studyToast?.('已回流保存到本章笔记下方！');
    }
  });

  window.NotebookBridge = {
    open,
    exportWeaknessPack,
    renderChapterNotes,
    buildWeaknessMarkdown
  };
})();
