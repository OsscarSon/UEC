/* Lightweight Floating Canvas Scratchpad Drawer + Quick Bridge to Excalidraw */
(() => {
  'use strict';
  let activeKey = 'general', color = '#147a63', lineWidth = 2.5, drawing = false, lastPt = null, erasing = false;

  function safeEsc(s) {
    return typeof window.esc === 'function' ? window.esc(s) : String(s ?? '');
  }

  function storageKey(k) {
    return 'uec_scratch_' + (k || 'general');
  }

  function close() {
    document.getElementById('scratchpad-drawer')?.remove();
  }

  function open(lessonKey = 'general') {
    activeKey = lessonKey || 'general';
    close();
    const drawer = document.createElement('aside');
    drawer.id = 'scratchpad-drawer';
    drawer.className = 'uec-drawer';
    drawer.setAttribute('aria-label', '随手草稿纸');
    drawer.innerHTML = `
      <div class="panel-heading">
        <div>
          <span class="eyebrow">QUICK SCRATCHPAD</span>
          <h3 style="margin:2px 0">随手草稿纸 · ${safeEsc(activeKey)}</h3>
        </div>
        <button type="button" class="icon-button" data-a="scratch-close" aria-label="关闭草稿纸">${uiIcon('close')}</button>
      </div>
      <div class="row" style="gap:6px;margin-bottom:8px">
        <button type="button" data-a="scratch-color" data-c="#147a63">绿笔</button>
        <button type="button" data-a="scratch-color" data-c="#1d4ed8">蓝笔</button>
        <button type="button" data-a="scratch-color" data-c="#dc2626">红笔</button>
        <button type="button" data-a="scratch-erase">橡皮</button>
        <button type="button" data-a="scratch-clear">清空</button>
        <button type="button" data-a="scratch-save">保存图</button>
      </div>
      <canvas id="scratch-canvas" class="scratch-canvas" width="420" height="360"></canvas>
      <p class="mu" style="margin-top:8px">支持鼠标与触屏/Apple Pencil 直接草算，自动保存在本机。</p>
      <div class="row" style="margin-top:10px">
        <button type="button" class="primary" data-a="scratch-to-excalidraw">切换至完整 Excalidraw 白板 →</button>
      </div>`;
    document.body.append(drawer);
    initCanvas();
  }

  function initCanvas() {
    const canvas = document.getElementById('scratch-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const saved = localStorage.getItem(storageKey(activeKey));
    if (saved) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0);
      img.src = saved;
    }

    const pos = ev => {
      const r = canvas.getBoundingClientRect();
      const pt = ev.touches ? ev.touches[0] : ev;
      return [(pt.clientX - r.left) * (canvas.width / r.width), (pt.clientY - r.top) * (canvas.height / r.height)];
    };

    const start = ev => { drawing = true; lastPt = pos(ev); };
    const move = ev => {
      if (!drawing || !lastPt) return;
      ev.preventDefault();
      const p = pos(ev);
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = erasing ? 18 : lineWidth;
      if (erasing) ctx.globalCompositeOperation = 'destination-out';
      else ctx.strokeStyle = color;
      ctx.beginPath();
      ctx.moveTo(lastPt[0], lastPt[1]);
      ctx.lineTo(p[0], p[1]);
      ctx.stroke();
      ctx.restore();
      lastPt = p;
    };
    const end = () => {
      if (!drawing) return;
      drawing = false;
      lastPt = null;
      try { localStorage.setItem(storageKey(activeKey), canvas.toDataURL('image/png')); } catch (_) {}
    };

    canvas.addEventListener('pointerdown', start);
    canvas.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
  }

  document.addEventListener('click', ev => {
    const b = ev.target.closest('[data-a]');
    if (!b) return;
    const a = b.dataset.a;
    if (a === 'scratch-close') close();
    else if (a === 'scratch-color') { erasing = false; color = b.dataset.c || '#147a63'; }
    else if (a === 'scratch-erase') { erasing = true; }
    else if (a === 'scratch-clear') {
      const c = document.getElementById('scratch-canvas');
      if (c) { c.getContext('2d').clearRect(0, 0, c.width, c.height); localStorage.removeItem(storageKey(activeKey)); }
    } else if (a === 'scratch-save') {
      const c = document.getElementById('scratch-canvas');
      if (!c) return;
      const link = document.createElement('a');
      link.href = c.toDataURL('image/png');
      link.download = `uec-scratch-${activeKey}.png`;
      link.click();
    } else if (a === 'scratch-to-excalidraw') {
      close();
      window.StudyTools?.setTab?.('whiteboard');
      window.dashboardGo?.('tools');
    }
  });

  window.ScratchpadDrawer = { open, close };
})();
