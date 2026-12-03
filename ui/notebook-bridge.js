/* Direct Gemini Notebook Link & Weakness Pack Exporter */
(() => {
  'use strict';

  const NOTEBOOK_URL = 'https://notebook.google.com/notebook/692d5113-8fc0-4915-8e38-2391e60dc1c2';

  function open() {
    window.open(NOTEBOOK_URL, '_blank', 'noopener,noreferrer');
  }

  function buildWeaknessMarkdown() {
    const lines = [
      '# 我的 UEC 高三理科个人错题与薄弱点急救包',
      `导出日期：${typeof window.today === 'function' ? window.today() : new Date().toISOString().slice(0, 10)}`,
      ''
    ];
    const errs = (window.S?.err || []).filter(e => e.st < 2);
    lines.push(`## 一、活跃待重做错题（共 ${errs.length} 题）`);
    if (!errs.length) {
      lines.push('暂无未毕业错题。');
    } else {
      errs.forEach((x, idx) => {
        const k = (x.s || '') + (x.c || '');
        const d = typeof window.findUnit === 'function' ? window.findUnit(k) : null;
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
    window.studyToast?.('已下载个人错题急救包 (.md)');
  }

  function renderChapterNotes() {}

  window.NotebookBridge = {
    NOTEBOOK_URL,
    open,
    exportWeaknessPack,
    renderChapterNotes,
    buildWeaknessMarkdown
  };
})();
