/* 4-Subject Past Papers & Local Textbook Library with Free PDF Import, Progress Tracking & Exam Timer */
(() => {
  const store = SourceLibraryStore;
  const escape = value => esc(String(value ?? ''));
  const subjects = { physics: '物理', chemistry: '化学', biology: '生物', math: '高数' };
  const examStages = [
    ['UEC 统考', 'UEC 正式统考'],
    ['兴华期末', '兴华学期期末考'],
    ['兴华预试', '兴华校内预试'],
    ['毕业考', '毕业考 / 模拟考']
  ];
  const accepted = { pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', avif: 'image/avif' };
  const collator = new Intl.Collator('zh-CN', { numeric: true });
  const filters = {
    textbooks: { subject: '', query: '', page: 1 },
    'past-papers': { subject: '', type: '', year: '', query: '', page: 1 }
  };
  const pageSize = 24;
  const maxFileBytes = 512 * 1024 ** 2;
  let local = [], loading, ready = false, busy = false, message = '', storageError = false;
  let archive, sourceByHash, archiveById, previewVersion = 0, previewUrl;
  let timerSeconds = 70 * 60, timerRunning = false, timerHandle = null;

  const nameOnly = path => path.split(/[\\/]/).at(-1);
  function extension(name) {
    const normalized = nameOnly(name).normalize('NFKC').trim().toLowerCase();
    return normalized.replace(/(\.pdf)\s*\((?:副本|copy|\d+)\)$/, '$1').split('.').at(-1);
  }
  const mathResearch = () => (window.ExamRegistry ? window.ExamRegistry.getResearchData('math') : window.MATH_EXAM_RESEARCH);
  const mathHeat = () => (window.ExamRegistry ? window.ExamRegistry.getHeatData('math') : window.MATH_HEAT);
  const categoryName = code => mathResearch()?.exam_types?.find(type => type.exam_type === code)?.title || code;

  function paperStore() {
    if (!window.S) return {};
    window.S.paperProgress = window.S.paperProgress || {};
    return window.S.paperProgress;
  }

  function paperCatalog() {
    if (archive) return archive;
    const allInventories = window.ExamRegistry
      ? window.ExamRegistry.listSubjects().flatMap(cfg => {
          const research = window.ExamRegistry.getResearchData(cfg.id);
          return (research?.inventory || []).map(source => ({ ...source, subject_id: cfg.id, research }));
        })
      : (mathResearch()?.inventory || []).map(source => ({ ...source, subject_id: 'math', research: mathResearch() }));
    const heat = mathHeat();
    archive = allInventories.map(source => {
      const annual = heat?.exam_types.find(type => type.exam_type === source.exam_type)?.annual.find(row => row.year === source.year);
      const title = source.research?.exam_types?.find(t => t.exam_type === source.exam_type)?.title || categoryName(source.exam_type);
      return {
        ...source,
        subject: source.subject_id || 'math',
        category: title,
        status: annual?.status,
        year_label: String(source.year)
      };
    }).sort((a, b) => b.year - a.year || collator.compare(a.filename, b.filename));
    sourceByHash = new Map(archive.map(source => [source.sha256, source]));
    archiveById = new Map(archive.map(source => [source.source_id, source]));
    return archive;
  }

  const labels = {
    textbooks: { title: '课本资料', description: '按科目和册别收纳课本 PDF 与拍照页。' },
    'past-papers': { title: '历届考试资料', description: '支持物理、化学、生物、高数四科自由导入历届统考与校内考卷，内置计时与草稿刷题台。' }
  };

  const options = (rows, selected) => rows.map(([value, label]) =>
    `<option value="${escape(value)}"${String(value) === String(selected) ? ' selected' : ''}>${escape(label)}</option>`).join('');

  function view(mode) {
    const isBook = mode === 'textbooks';
    const filter = filters[mode];
    if (!isBook) paperCatalog();
    const customYears = local.filter(x => x.kind === 'paper' && x.year).map(x => String(x.year));
    const allYears = [...new Set([...(archive || []).map(s => String(s.year)), ...customYears])].sort((a, b) => Number(b) - Number(a));

    return `<div class="page-heading"><h1>${labels[mode].title}</h1><p>${labels[mode].description}</p></div>
      <section class="panel source-library" data-source-library="${mode}">
        <div class="panel-heading"><h2>${isBook ? '我的课本' : '四科真题与校内考卷库'}</h2>
          ${isBook ? '' : '<a href="#view=mock&mode=research">查看高数逐题统计 →</a>'}
        </div>
        <div class="source-filters">
          <label>科目<select data-source-filter="subject">${options([['', '全部科目'], ...Object.entries(subjects)], filter.subject)}</select></label>
          ${isBook ? '' : `<label>考试类别<select data-source-filter="type">${options([['', '全部类别'], ...(mathResearch()?.exam_types || []).map(s => [s.exam_type, s.title]), ...examStages], filter.type)}</select></label>
            <label>年份<select data-source-filter="year">${options([['', '全部年份'], ...allYears.map(y => [y, y])], filter.year)}</select></label>`}
          <label>搜索<input type="search" data-source-filter="query" value="${escape(filter.query)}" placeholder="${isBook ? '名称、册别或文件名' : '试卷名、科目、类别或年份'}"></label>
        </div>
        <p class="muted" data-source-storage></p>
        <div data-source-results aria-busy="true"></div>
        <details class="source-import" ${!local.some(item => item.kind === (isBook ? 'textbook' : 'paper')) ? 'open' : ''}>
          <summary>${isBook ? '导入课本 ZIP、PDF 或照片' : '自由导入物理 / 化学 / 生物 / 高数原卷 PDF 或 ZIP'}</summary>
          <p>${isBook ? '为本次文件选择科目和册别。照片按文件名数字顺序排列。' : '支持任意四科历届统考、兴华期末、预试真题 PDF（自动识别已有高数目录，其余直接归入本机四科真题库）。'}</p>
          <form data-source-import>
            <label>科目<select name="subject">${options(Object.entries(subjects), filter.subject || (isBook ? 'biology' : 'chemistry'))}</select></label>
            ${isBook
              ? '<label>册别（可选）<input name="volume" maxlength="80" placeholder="例如 高三下册"></label>'
              : `<label>考试类别<select name="examStage">${options(examStages, 'UEC 统考')}</select></label>
                 <label>年份<input name="year" type="number" min="2000" max="2035" value="2025" style="width:90px"></label>`}
            <label>选择文件<input name="files" type="file" multiple required accept="${isBook ? '.zip,.pdf,.jpg,.jpeg,.png,.webp,.avif' : '.zip,.pdf'}"></label>
            <button class="primary" type="submit">保存到本机</button>
          </form>
          <p class="muted">原文件保存在当前浏览器 IndexedDB。换设备前请注意保留原 PDF。</p>
          <p data-source-message role="status">${escape(message)}</p>
        </details>
      </section>`;
  }

  function mount() {
    const panel = document.querySelector('[data-source-library]');
    if (!panel) return;
    rememberExamLink(panel);
    draw(panel);
    SourceTools.prepareSearch(() => { if (panel.isConnected) draw(panel); });
    if (ready || loading) return;
    loading = refresh().then(() => {
      const visible = document.querySelector('[data-source-library]');
      if (visible) draw(visible);
    }).finally(() => { loading = null; });
  }

  async function refresh() {
    try {
      local = await store.list();
      storageError = false;
    } catch {
      storageError = true;
    }
    ready = true;
  }

  function rememberExamLink(panel) {
    if (panel.dataset.sourceLibrary !== 'past-papers') return;
    const source = new URLSearchParams(location.hash.slice(1)).get('source');
    if (!source || !archive.some(item => item.source_id === source)) return;
    filters['past-papers'].query = source;
    filters['past-papers'].subject = '';
    filters['past-papers'].type = '';
    filters['past-papers'].year = '';
    filters['past-papers'].page = 1;
    panel.querySelector('[data-source-filter="query"]').value = source;
    panel.querySelector('[data-source-filter="subject"]').value = '';
    panel.querySelector('[data-source-filter="type"]').value = '';
    panel.querySelector('[data-source-filter="year"]').value = '';
  }

  function combinedPapers() {
    paperCatalog();
    const custom = local
      .filter(item => item.kind === 'paper' && !archiveById.has(item.id))
      .map(item => ({
        source_id: item.id,
        filename: item.name,
        subject: item.subject || 'chemistry',
        exam_type: item.examStage || 'UEC 统考',
        category: item.examStage || '自导入真题',
        year: Number(item.year) || 2025,
        year_label: String(item.year || '2025'),
        pages: item.pages || 'PDF',
        isCustom: true
      }));
    return [...custom, ...archive];
  }

  function draw(panel) {
    const mode = panel.dataset.sourceLibrary;
    const filter = filters[mode];
    const isBook = mode === 'textbooks';
    const textbooks = local.filter(item => item.kind === 'textbook');
    const available = new Set(local.filter(item => item.kind === 'paper').map(item => item.id));
    const allPapers = isBook ? [] : combinedPapers();

    const listing = isBook
      ? textbooks.filter(item => !filter.subject || item.subject === filter.subject)
          .sort((a, b) => collator.compare(a.volume, b.volume) || collator.compare(a.path, b.path))
      : allPapers.filter(item =>
          (!filter.subject || item.subject === filter.subject) &&
          (!filter.type || item.exam_type === filter.type) &&
          (!filter.year || item.year_label === filter.year));

    const keys = isBook ? ['name', 'volume', 'path'] : ['filename', 'category', 'year_label', 'source_id', 'subject'];
    const exactSource = !isBook && listing.find(item => item.source_id === filter.query.trim());
    const matches = exactSource ? [exactSource] : filter.query.trim() ? SourceTools.find(filter.query, listing, keys, listing.length).rows : listing;
    const results = panel.querySelector('[data-source-results]');
    const pages = Math.max(1, Math.ceil(matches.length / pageSize));
    filter.page = Math.min(filter.page, pages);
    const visible = matches.slice((filter.page - 1) * pageSize, filter.page * pageSize);
    const count = isBook ? `本机 ${textbooks.length} 份课本文件` : `目录 ${allPapers.length} 份 · 本机已存 ${available.size} 份（支持四科自由导入）`;

    panel.querySelector('[data-source-storage]').textContent = storageError ? '浏览器无法读取本地资料。请检查网站储存权限。' : count;
    panel.querySelector('[data-source-message]').textContent = message;
    panel.querySelectorAll('form input, form select, form button').forEach(control => { control.disabled = busy || storageError; });
    results.setAttribute('aria-busy', String(!ready));
    results.innerHTML = visible.length
      ? `<ul class="source-list">${visible.map(item => isBook ? bookRow(item) : examRow(item, available)).join('')}</ul>`
        + (pages > 1 ? `<nav class="source-pagination" aria-label="资料分页"><button data-source-page="-1" ${filter.page === 1 ? 'disabled' : ''}>上一页</button>
          <span>${filter.page} / ${pages} · ${matches.length} 份</span><button data-source-page="1" ${filter.page === pages ? 'disabled' : ''}>下一页</button></nav>` : '')
      : `<p class="source-empty">${!ready ? '正在读取本机资料…' : filter.query ? '没有符合关键词的资料。' : isBook ? '还没有课本文件，可在下方导入。' : '当前筛选下没有原卷，可在下方直接导入四科 PDF。'}</p>`;
  }

  function bookRow(item) {
    return `<li><div class="source-row-copy"><b>${escape(item.name)}</b><small>${escape(subjects[item.subject] || item.subject)} · ${escape(item.volume || '未填册别')}${item.path === item.name ? '' : ' · ' + escape(item.path)}</small></div>
      <button data-source-open="${escape(item.id)}">阅读</button></li>`;
  }

  function examRow(item, available) {
    const annual = item.status === 'year_unconfirmed' ? ' · 年份待核' : item.status === 'partial_paper' ? ' · 卷别不全' : '';
    const params = new URLSearchParams(location.hash.slice(1));
    const page = params.get('source') === item.source_id ? Number(params.get('page')) : 0;
    const pdfPage = Number.isInteger(page) && page > 0 ? page : 1;
    const label = item.year === 2026 ? `${item.year} 新制` : item.year;
    const subjLabel = subjects[item.subject] || '高数';
    const prog = paperStore()[item.source_id] || { status: 'todo', score: '' };
    const statusMap = { todo: '未做', done: '已完成', reviewed: '已复盘' };

    return `<li>
      <div class="source-row-copy">
        <b><span class="tag">${escape(subjLabel)}</span> ${escape(item.filename)}</b>
        <small>${escape(item.category)} · ${label} · ${escape(item.pages)} 页${annual}${prog.score ? ` · 得分 ${escape(prog.score)}` : ''}</small>
      </div>
      <select class="source-prog-select" data-source-prog="${escape(item.source_id)}" aria-label="做卷进度">
        ${Object.entries(statusMap).map(([k, v]) => `<option value="${k}" ${prog.status === k ? 'selected' : ''}>${v}</option>`).join('')}
      </select>
      ${available.has(item.source_id)
        ? `<button class="primary" data-source-open="${escape(item.source_id)}" data-source-pdf-page="${pdfPage}">开始刷卷</button>`
        : `<button data-source-import-link>导入原卷</button>`}
      ${item.isCustom ? '' : `<button data-source-evidence="${escape(item.source_id)}">来源</button>`}
    </li>`;
  }

  async function* archiveFiles(file, prefix = '', depth = 0) {
    const { ZipReader, BlobReader, BlobWriter } = await SourceTools.load('zip');
    const zip = new ZipReader(new BlobReader(file), { useWebWorkers: false, checkSignature: true });
    try {
      for await (const entry of zip.getEntriesGenerator()) {
        const ext = extension(entry.filename);
        if (entry.directory || entry.filename.includes('__MACOSX/') || nameOnly(entry.filename).startsWith('.')) continue;
        const nested = ext === 'zip' && depth === 0;
        if (!nested && !Object.hasOwn(accepted, ext)) continue;
        const path = prefix + entry.filename;
        let blob = null;
        if (entry.uncompressedSize <= maxFileBytes && !entry.encrypted) {
          try { blob = await entry.getData(new BlobWriter(nested ? 'application/zip' : accepted[ext])); } catch {}
        }
        if (nested && blob) yield* archiveFiles(blob, path + '/', depth + 1);
        else yield { path, blob };
      }
    } finally {
      await zip.close();
    }
  }

  async function* filesFrom(picked) {
    for (const file of picked) {
      if (extension(file.name) === 'zip') yield* archiveFiles(file);
      else yield { path: file.name, blob: file };
    }
  }

  function headerMatches(ext, h) {
    const ascii = (start, end) => String.fromCharCode(...h.slice(start, end));
    if (ext === 'pdf') return ascii(0, 5) === '%PDF-';
    if (ext === 'jpg' || ext === 'jpeg') return h[0] === 255 && h[1] === 216 && h[2] === 255;
    if (ext === 'png') return h[0] === 137 && ascii(1, 4) === 'PNG';
    if (ext === 'webp') return ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP';
    return ascii(4, 8) === 'ftyp' && /^avi[fs]$/.test(ascii(8, 12));
  }

  async function importFiles(form) {
    if (busy) return;
    const panel = form.closest('[data-source-library]');
    const isBook = panel.dataset.sourceLibrary === 'textbooks';
    const { subject, volume, examStage, year, files } = form.elements;
    const meta = isBook
      ? { subject: subject.value, volume: volume.value.trim() }
      : { subject: subject?.value || 'chemistry', examStage: examStage?.value || 'UEC 统考', year: year?.value || '2025' };
    const picked = [...files.files];
    const seen = new Set(local.map(item => item.id));
    let added = 0, skipped = 0;
    busy = true;
    message = '正在读取资料…';
    draw(panel);
    try {
      for await (const { path, blob } of filesFrom(picked)) {
        const name = nameOnly(path), ext = extension(name), type = accepted[ext];
        if (!blob || blob.size > maxFileBytes || !Object.hasOwn(accepted, ext) || (!isBook && ext !== 'pdf')
          || !headerMatches(ext, new Uint8Array(await blob.slice(0, 16).arrayBuffer()))) {
          skipped++;
          continue;
        }
        const digest = await crypto.subtle.digest('SHA-256', await blob.arrayBuffer());
        const hash = [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('');
        const matchedOfficial = isBook ? null : sourceByHash.get(hash);
        const id = isBook
          ? `textbook:${JSON.stringify([meta.subject, meta.volume, hash])}`
          : (matchedOfficial ? matchedOfficial.source_id : `paper:custom:${hash}`);
        if (seen.has(id)) { skipped++; continue; }
        const item = { id, kind: isBook ? 'textbook' : 'paper', name, path, type, ...meta };
        await store.put(item, blob.slice(0, blob.size, type));
        seen.add(id);
        added++;
        panel.querySelector('[data-source-message]').textContent = `已保存 ${added} 份…`;
      }
      message = `已保存 ${added} 份${skipped ? `，跳过 ${skipped} 份重复或不适用文件` : ''}。`;
      studyToast(message, added ? 'success' : 'info');
      files.value = '';
    } catch (error) {
      message = `已保存 ${added} 份。导入中断，${error.name === 'QuotaExceededError' ? '浏览器储存空间不足' : '请检查文件或权限'}。`;
      studyToast(message, 'error');
    } finally {
      await refresh();
      busy = false;
      const visible = document.querySelector('[data-source-library]');
      if (visible) draw(visible);
    }
  }

  function formatTimer(sec) {
    const m = Math.floor(sec / 60), s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function stopExamTimer() {
    timerRunning = false;
    clearInterval(timerHandle);
    timerHandle = null;
  }

  function dialog() {
    let element = document.getElementById('source-preview');
    if (element) return element;
    element = document.createElement('dialog');
    element.id = 'source-preview';
    element.setAttribute('aria-labelledby', 'source-preview-title');
    element.addEventListener('close', () => {
      previewVersion++;
      stopExamTimer();
      clearPreviewUrl();
      element.replaceChildren();
    });
    document.body.append(element);
    return element;
  }

  function clearPreviewUrl() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }

  function show(title, body) {
    const element = dialog();
    element.innerHTML = `<header><h2 id="source-preview-title">${escape(title)}</h2><button type="button" data-source-close autofocus>关闭</button></header>${body}`;
    if (!element.open) element.showModal();
    return element;
  }

  async function open(id, page) {
    const ticket = ++previewVersion;
    const item = local.find(row => row.id === id);
    if (!item) return studyToast('请先导入这份原卷。');
    const element = show(item.name, '<p role="status">正在打开…</p>');
    try {
      const blob = await store.read(id);
      if (ticket !== previewVersion || !element.open) return;
      if (!blob) throw Error('找不到资料');
      clearPreviewUrl();
      previewUrl = URL.createObjectURL(blob);
      const pdf = item.type === 'application/pdf';
      const url = previewUrl + (pdf && page ? `#page=${page}` : '');
      const siblings = pdf ? [] : local.filter(row => row.kind === 'textbook' && row.type !== 'application/pdf' && row.subject === item.subject && row.volume === item.volume)
        .sort((a, b) => collator.compare(a.path, b.path));
      const index = siblings.indexOf(item);
      const isPaper = item.kind === 'paper';
      const prog = paperStore()[id] || { status: 'todo', score: '' };

      const examBar = (isPaper && pdf) ? `<div class="source-exam-bar">
        <strong id="source-timer-clock">${formatTimer(timerSeconds)}</strong>
        <button type="button" data-source-timer="toggle">开始计时</button>
        <button type="button" data-source-timer="70">70分(P1)</button>
        <button type="button" data-source-timer="120">120分(P2)</button>
        <button type="button" data-source-scratch="${escape(item.name)}">随手草稿</button>
        <button type="button" data-source-ai="${escape(item.subject || 'chemistry')}">📸 拍照问AI</button>
        <input type="text" data-source-score="${escape(id)}" value="${escape(prog.score || '')}" placeholder="分数如 82/100" style="width:110px">
      </div>` : '';

      const controls = `<div class="source-preview-actions"><a href="${url}" target="_blank" rel="noopener">新标签打开</a>
        <a href="${previewUrl}" download="${escape(item.name)}">下载原文件</a>
        <button data-source-delete="${escape(item.id)}">移除本机副本</button></div>`;
      const paging = siblings.length > 1 ? `<nav class="source-pagination" aria-label="课本照片翻页"><button data-source-open="${escape(siblings[index - 1]?.id)}" ${index === 0 ? 'disabled' : ''}>上一张</button>
        <span>${index + 1} / ${siblings.length}</span><button data-source-open="${escape(siblings[index + 1]?.id)}" ${index === siblings.length - 1 ? 'disabled' : ''}>下一张</button></nav>` : '';
      show(item.name, examBar + controls + paging + (pdf ? `<iframe src="${url}" title="${escape(item.name)}"></iframe>` : `<img src="${url}" alt="${escape(item.name)}">`));
    } catch {
      if (ticket === previewVersion) show(item.name, '<p role="alert">无法读取本机副本，请重新导入。</p>');
    }
  }

  function evidence(id) {
    const item = archive.find(source => source.source_id === id);
    if (!item) return;
    ++previewVersion;
    clearPreviewUrl();
    const ready = local.some(row => row.id === id);
    show(item.filename, `<p>${escape(item.category)} · 来源标年 ${item.year} · ${item.pages} 个 PDF 页面</p>
      <dl class="source-evidence"><dt>来源 ID</dt><dd>${escape(id)}</dd><dt>SHA-256</dt><dd>${escape(item.sha256)}</dd></dl>
      <div class="source-preview-actions"><a href="reports/math-exams/GAP_REGISTER.json" target="_blank" rel="noopener">逐份核验缺口</a>
      ${ready ? `<button data-source-open="${escape(id)}">开始刷卷</button>` : '<button data-source-import-link>导入匹配原卷</button>'}</div>`);
  }

  document.addEventListener('input', event => {
    if (event.target.dataset.sourceScore) {
      const id = event.target.dataset.sourceScore;
      const storeMap = paperStore();
      storeMap[id] = { ...(storeMap[id] || { status: 'done' }), score: event.target.value };
      window.save?.();
      return;
    }
    const panel = event.target.closest('[data-source-library]');
    const field = event.target.dataset.sourceFilter;
    if (!panel || !field) return;
    const filter = filters[panel.dataset.sourceLibrary];
    if (panel.dataset.sourceLibrary === 'past-papers' && new URLSearchParams(location.hash.slice(1)).has('source')) {
      history.replaceState(null, '', '#view=past-papers');
    }
    filter[field] = event.target.value;
    filter.page = 1;
    draw(panel);
  });

  document.addEventListener('change', event => {
    if (event.target.dataset.sourceProg) {
      const id = event.target.dataset.sourceProg;
      const storeMap = paperStore();
      storeMap[id] = { ...(storeMap[id] || {}), status: event.target.value };
      window.save?.();
    }
  });

  document.addEventListener('submit', event => {
    if (!event.target.matches('[data-source-import]')) return;
    event.preventDefault();
    importFiles(event.target);
  });

  document.addEventListener('click', async event => {
    const button = event.target.closest('button');
    if (!button) return;
    const data = button.dataset;
    const panel = document.querySelector('[data-source-library]');
    if (data.sourceOpen) open(data.sourceOpen, Number(data.sourcePdfPage) || undefined);
    if (data.sourceEvidence) evidence(data.sourceEvidence);
    if (data.sourceClose !== undefined) dialog().close();
    if (data.sourceTimer) {
      if (data.sourceTimer === 'toggle') {
        if (timerRunning) {
          stopExamTimer();
          button.textContent = '继续计时';
        } else {
          timerRunning = true;
          button.textContent = '暂停计时';
          timerHandle = setInterval(() => {
            if (timerSeconds > 0) timerSeconds--;
            const clk = document.getElementById('source-timer-clock');
            if (clk) clk.textContent = formatTimer(timerSeconds);
            if (timerSeconds <= 0) { stopExamTimer(); studyToast('模拟考试时间到！'); }
          }, 1000);
        }
      } else {
        stopExamTimer();
        timerSeconds = Number(data.sourceTimer) * 60;
        const clk = document.getElementById('source-timer-clock');
        if (clk) clk.textContent = formatTimer(timerSeconds);
      }
    }
    if (data.sourceScratch) {
      window.ScratchpadDrawer?.open?.(data.sourceScratch);
    }
    if (data.sourceAi) {
      dialog().close();
      window.AITutor?.open?.({ tab: 'vision' });
    }
    if (data.sourceImportLink !== undefined && panel) {
      if (dialog().open) dialog().close();
      panel.querySelector('.source-import').open = true;
      panel.querySelector('[name="files"]').focus();
    }
    if (data.sourcePage && panel) {
      filters[panel.dataset.sourceLibrary].page += Number(data.sourcePage);
      draw(panel);
      panel.querySelector('[data-source-results] button')?.focus();
    }
    if (data.sourceDelete && confirm('移除本机副本？你仍可重新导入原文件。')) {
      try {
        await store.remove(data.sourceDelete);
        await refresh();
        dialog().close();
        if (panel?.isConnected) draw(panel);
        studyToast('已移除本机副本', 'success');
      } catch { studyToast('移除失败，请重试', 'error'); }
    }
  });

  window.SourceLibrary = { view, mount };
})();
