/* 5-Subject Past Papers (Collapsed Accordions -> 4 Exams -> Year) + Click-to-View (Local PDF / Google Drive) & Exam Timer */
(() => {
  const store = SourceLibraryStore;
  const escape = value => esc(String(value ?? ''));
  const subjects = {
    adv_math_ii: '高级数学 (II)',
    adv_math_i: '高级数学 (I)',
    physics: '物理',
    chemistry: '化学',
    biology: '生物'
  };
  const textbookSubjects = { biology: '生物', chemistry: '化学', physics: '物理', math: '高数' };
  const SUBJECT_ORDER = ['adv_math_i', 'adv_math_ii', 'physics', 'chemistry', 'biology'];
  const EXAM_STAGES = [
    ['sem1_final', '上半年校内期末考'],
    ['pre_exam', '预试'],
    ['sem2_final', '下半年毕业考'],
    ['uec', 'UEC 正式统考']
  ];
  const EXAM_MAP = {
    semester_final: { subject: 'adv_math_ii', stage: 'sem1_final' },
    preexam_math_ii: { subject: 'adv_math_ii', stage: 'pre_exam' },
    graduation_math_ii: { subject: 'adv_math_ii', stage: 'sem2_final' },
    uec_math_i: { subject: 'adv_math_i', stage: 'uec' },
    uec_math_ii: { subject: 'adv_math_ii', stage: 'uec' }
  };

  const accepted = { pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', avif: 'image/avif' };
  const collator = new Intl.Collator('zh-CN', { numeric: true });
  const filters = {
    textbooks: { subject: '', query: '', page: 1 },
    'past-papers': { stage: '', year: '', query: '' }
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

  function linkStore() {
    if (!window.S) return {};
    window.S.paperLinks = window.S.paperLinks || {};
    return window.S.paperLinks;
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
      const mapped = EXAM_MAP[source.exam_type] || { subject: source.subject_id === 'math' ? 'adv_math_ii' : (source.subject_id || 'adv_math_ii'), stage: 'uec' };
      return {
        ...source,
        subject: mapped.subject,
        examStage: mapped.stage,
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
    'past-papers': { title: '历届考试资料', description: '按五科折叠整理，内部依四大考与年份分组；点击考卷即可直接刷卷计时。' }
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
        <div class="panel-heading"><h2>${isBook ? '我的课本' : '五科历届考卷（点击科目展开）'}</h2>
          ${isBook ? '' : '<a href="#view=mock&mode=research">高数逐题统计 →</a>'}
        </div>
        <div class="source-filters">
          ${isBook
            ? `<label>科目<select data-source-filter="subject">${options([['', '全部科目'], ...Object.entries(textbookSubjects)], filter.subject)}</select></label>`
            : `<label>大考分组<select data-source-filter="stage">${options([['', '全部四大考'], ...EXAM_STAGES], filter.stage)}</select></label>
               <label>年份<select data-source-filter="year">${options([['', '全部年份'], ...allYears.map(y => [y, y])], filter.year)}</select></label>`}
          <label>搜索<input type="search" data-source-filter="query" value="${escape(filter.query)}" placeholder="${isBook ? '名称、册别或文件名' : '输入年份或考卷关键词…'}"></label>
        </div>
        <p class="muted" data-source-storage></p>
        <div data-source-results aria-busy="true"></div>
        <details class="source-import">
          <summary>${isBook ? '导入课本 ZIP、PDF 或照片' : '导入考卷 PDF / ZIP，或登记 Google Drive 云端考卷链接'}</summary>
          <p>${isBook ? '为本次文件选择科目和册别。照片按文件名数字顺序排列。' : '上传的 PDF 保存在本机浏览器离线直看；也可粘贴 Google Drive 分享链接，实现点击直接阅卷。'}</p>
          <form data-source-import>
            <label>科目<select name="subject">${options(isBook ? Object.entries(textbookSubjects) : SUBJECT_ORDER.map(k => [k, subjects[k]]), isBook ? (filter.subject || 'biology') : 'chemistry')}</select></label>
            ${isBook
              ? '<label>册别（可选）<input name="volume" maxlength="80" placeholder="例如 高三下册"></label>'
              : `<label>大考分组<select name="examStage">${options(EXAM_STAGES, 'uec')}</select></label>
                 <label>年份<input name="year" type="number" min="2000" max="2035" value="2025" style="width:90px"></label>`}
            <label>选择文件<input name="files" type="file" multiple required accept="${isBook ? '.zip,.pdf,.jpg,.jpeg,.png,.webp,.avif' : '.zip,.pdf'}"></label>
            <button class="primary" type="submit">保存到本机</button>
          </form>
          ${isBook ? '' : `<form data-source-drive-form style="margin-top:12px;padding-top:12px;border-top:1px dashed var(--bd)">
            <label>科目<select name="subject">${options(SUBJECT_ORDER.map(k => [k, subjects[k]]), 'chemistry')}</select></label>
            <label>大考分组<select name="examStage">${options(EXAM_STAGES, 'uec')}</select></label>
            <label>年份<input name="year" type="number" min="2000" max="2035" value="2025" style="width:90px"></label>
            <label>考卷名称<input name="title" required placeholder="例如 2025 UEC 化学 统考卷一+二" style="min-width:180px"></label>
            <label>Google Drive 链接<input name="driveUrl" type="url" required placeholder="https://drive.google.com/file/d/.../view" style="min-width:220px"></label>
            <button type="submit">添加云端考卷</button>
          </form>`}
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
    filters['past-papers'].stage = '';
    filters['past-papers'].year = '';
    panel.querySelector('[data-source-filter="query"]').value = source;
    panel.querySelector('[data-source-filter="stage"]').value = '';
    panel.querySelector('[data-source-filter="year"]').value = '';
  }

  function normalizePaperStage(val) {
    if (['sem1_final', 'pre_exam', 'sem2_final', 'uec'].includes(val)) return val;
    if (String(val).includes('期末')) return 'sem1_final';
    if (String(val).includes('预试')) return 'pre_exam';
    if (String(val).includes('毕业')) return 'sem2_final';
    return 'uec';
  }

  function combinedPapers() {
    paperCatalog();
    const customLocal = local
      .filter(item => item.kind === 'paper' && !archiveById.has(item.id))
      .map(item => ({
        source_id: item.id,
        filename: item.name,
        subject: subjects[item.subject] ? item.subject : (item.subject === 'math' ? 'adv_math_ii' : 'chemistry'),
        examStage: normalizePaperStage(item.examStage),
        year: Number(item.year) || 2025,
        year_label: String(item.year || '2025'),
        pages: item.pages || 'PDF',
        isCustom: true
      }));
    const cloudOnly = Object.entries(linkStore())
      .filter(([id, meta]) => id.startsWith('drive:custom:') && meta?.url)
      .map(([id, meta]) => ({
        source_id: id,
        filename: meta.title || '云端考卷',
        subject: subjects[meta.subject] ? meta.subject : 'chemistry',
        examStage: normalizePaperStage(meta.examStage),
        year: Number(meta.year) || 2025,
        year_label: String(meta.year || '2025'),
        pages: 'Drive',
        isCustom: true
      }));
    return [...customLocal, ...cloudOnly, ...archive];
  }

  function draw(panel) {
    const mode = panel.dataset.sourceLibrary;
    const filter = filters[mode];
    const isBook = mode === 'textbooks';
    const results = panel.querySelector('[data-source-results]');

    if (isBook) {
      const textbooks = local.filter(item => item.kind === 'textbook');
      const listing = textbooks
        .filter(item => !filter.subject || item.subject === filter.subject)
        .sort((a, b) => collator.compare(a.volume, b.volume) || collator.compare(a.path, b.path));
      const matches = filter.query.trim() ? SourceTools.find(filter.query, listing, ['name', 'volume', 'path'], listing.length).rows : listing;
      const pages = Math.max(1, Math.ceil(matches.length / pageSize));
      filter.page = Math.min(filter.page, pages);
      const visible = matches.slice((filter.page - 1) * pageSize, filter.page * pageSize);
      panel.querySelector('[data-source-storage]').textContent = storageError ? '浏览器无法读取本地资料。' : `本机 ${textbooks.length} 份课本文件`;
      panel.querySelector('[data-source-message]').textContent = message;
      results.setAttribute('aria-busy', String(!ready));
      results.innerHTML = visible.length
        ? `<ul class="source-list">${visible.map(bookRow).join('')}</ul>`
          + (pages > 1 ? `<nav class="source-pagination" aria-label="资料分页"><button data-source-page="-1" ${filter.page === 1 ? 'disabled' : ''}>上一页</button><span>${filter.page} / ${pages}</span><button data-source-page="1" ${filter.page === pages ? 'disabled' : ''}>下一页</button></nav>` : '')
        : `<p class="source-empty">${!ready ? '正在读取本机资料…' : '还没有课本文件，可在下方导入。'}</p>`;
      return;
    }

    const available = new Set(local.filter(item => item.kind === 'paper').map(item => item.id));
    const links = linkStore();
    const progMap = paperStore();
    const allPapers = combinedPapers();
    const filtered = allPapers.filter(item =>
      (!filter.stage || item.examStage === filter.stage) &&
      (!filter.year || item.year_label === filter.year)
    );
    const q = filter.query.trim();
    const matches = q ? SourceTools.find(q, filtered, ['filename', 'year_label', 'source_id', 'subject', 'examStage'], filtered.length).rows : filtered;
    const openByFilter = Boolean(q || filter.stage || filter.year);

    const readyCount = allPapers.filter(x => available.has(x.source_id) || links[x.source_id]?.url).length;
    panel.querySelector('[data-source-storage]').textContent = storageError
      ? '浏览器无法读取本地资料。'
      : `共 ${allPapers.length} 份目录 · 已可点击直看 ${readyCount} 份（默认折叠，点科目展开）`;
    panel.querySelector('[data-source-message]').textContent = message;
    panel.querySelectorAll('form input, form select, form button').forEach(control => { control.disabled = busy || storageError; });
    results.setAttribute('aria-busy', String(!ready));

    results.innerHTML = SUBJECT_ORDER.map(subjCode => {
      const subjItems = matches.filter(p => p.subject === subjCode);
      const readySubj = subjItems.filter(p => available.has(p.source_id) || links[p.source_id]?.url).length;
      const doneSubj = subjItems.filter(p => ['done', 'reviewed'].includes(progMap[p.source_id]?.status)).length;

      const stageBlocks = EXAM_STAGES.map(([stageId, stageName]) => {
        const stageItems = subjItems.filter(p => p.examStage === stageId);
        if (!stageItems.length) return '';
        const years = [...new Set(stageItems.map(p => p.year_label))].sort((a, b) => Number(b) - Number(a));
        return `<div class="paper-exam-group">
          <div class="paper-exam-title"><b>${escape(stageName)}</b><small class="mu">${stageItems.length} 份</small></div>
          ${years.map(yr => {
            const yrItems = stageItems.filter(p => p.year_label === yr);
            return `<div class="paper-year-group">
              <span class="paper-year-pill">${escape(yr)} 年</span>
              <ul class="source-list">${yrItems.map(item => examRow(item, available, links, progMap)).join('')}</ul>
            </div>`;
          }).join('')}
        </div>`;
      }).join('');

      return `<details class="paper-subj-accordion" data-subj="${escape(subjCode)}" ${openByFilter && subjItems.length ? 'open' : ''}>
        <summary>
          <span><span class="subject-tag ${escape(subjCode)}">${escape(subjects[subjCode])}</span> <b>${subjItems.length} 份考卷</b></span>
          <span class="mu">可直看 ${readySubj} · 已做 ${doneSubj}</span>
        </summary>
        <div class="paper-subj-body">
          ${stageBlocks || '<p class="mu" style="padding:8px 0">暂无考卷，可在页面下方导入 PDF 或绑定 Google Drive 链接。</p>'}
        </div>
      </details>`;
    }).join('');
  }

  function bookRow(item) {
    return `<li><div class="source-row-copy"><b>${escape(item.name)}</b><small>${escape(textbookSubjects[item.subject] || item.subject)} · ${escape(item.volume || '未填册别')}${item.path === item.name ? '' : ' · ' + escape(item.path)}</small></div>
      <button data-source-open="${escape(item.id)}">阅读</button></li>`;
  }

  function examRow(item, available, links, progMap) {
    const hasLocal = available.has(item.source_id);
    const hasDrive = !!links[item.source_id]?.url;
    const prog = progMap[item.source_id] || { status: 'todo', score: '' };
    const statusMap = { todo: '未做', done: '已完成', reviewed: '已复盘' };
    const badge = hasLocal ? '<span class="tag">本机PDF</span>' : hasDrive ? '<span class="tag">云端Drive</span>' : '<span class="mu" style="font-size:11.5px">未导入</span>';

    return `<li>
      <div class="source-row-copy">
        <button type="button" class="paper-title-btn" data-source-view-paper="${escape(item.source_id)}">${escape(item.filename)}</button>
        <small>${badge} · ${escape(item.pages)} 页${prog.score ? ` · 得分 ${escape(prog.score)}` : ''}</small>
      </div>
      <select class="source-prog-select" data-source-prog="${escape(item.source_id)}" aria-label="做卷进度">
        ${Object.entries(statusMap).map(([k, v]) => `<option value="${k}" ${prog.status === k ? 'selected' : ''}>${v}</option>`).join('')}
      </select>
      ${hasLocal || hasDrive
        ? `<button class="primary" data-source-view-paper="${escape(item.source_id)}">看卷刷题</button>`
        : `<button data-source-bind-drive="${escape(item.source_id)}" data-paper-name="${escape(item.filename)}">绑Drive/导入</button>`}
    </li>`;
  }

  function drivePreviewUrl(url) {
    const m = String(url || '').match(/\/d\/([a-zA-Z0-9_-]+)/);
    return m ? `https://drive.google.com/file/d/${m[1]}/preview` : url;
  }

  async function openPaper(id, page) {
    const all = combinedPapers();
    const meta = all.find(p => p.source_id === id);
    const hasLocal = local.some(row => row.id === id);
    if (hasLocal) return open(id, page);

    const driveInfo = linkStore()[id];
    if (driveInfo?.url) {
      const embed = drivePreviewUrl(driveInfo.url);
      const prog = paperStore()[id] || { status: 'todo', score: '' };
      const title = meta?.filename || driveInfo.title || '云端考卷';
      const examBar = `<div class="source-exam-bar">
        <strong id="source-timer-clock">${formatTimer(timerSeconds)}</strong>
        <button type="button" data-source-timer="toggle">开始计时</button>
        <button type="button" data-source-timer="70">70分(P1)</button>
        <button type="button" data-source-timer="120">120分(P2)</button>
        <button type="button" data-source-scratch="${escape(title)}">随手草稿</button>
        <button type="button" data-source-ai="${escape(meta?.subject || 'chemistry')}">📸 拍照问AI</button>
        <input type="text" data-source-score="${escape(id)}" value="${escape(prog.score || '')}" placeholder="分数如 82/100" style="width:110px">
      </div>`;
      const actions = `<div class="source-preview-actions"><a href="${escape(driveInfo.url)}" target="_blank" rel="noopener">在 Google Drive 新标签打开 ↗</a><button type="button" data-source-unbind-drive="${escape(id)}">移除链接</button></div>`;
      show(title, examBar + actions + `<iframe src="${escape(embed)}" title="${escape(title)}"></iframe>`);
      return;
    }

    promptBindOrImport(id, meta?.filename || id);
  }

  function promptBindOrImport(id, name) {
    show(name, `<p>这份考卷还没有关联本地 PDF 或 Google Drive 链接，任选一种方式即可直接点击阅卷：</p>
      <div class="toolkit-card" style="margin-bottom:12px">
        <h4>方式 A：绑定你的 Google Drive 考卷链接（跨设备可用）</h4>
        <div class="row" style="gap:8px;margin-top:8px">
          <input id="bind-drive-url" type="url" placeholder="粘贴 https://drive.google.com/file/d/.../view" style="flex:1">
          <button type="button" class="primary" data-source-save-drive="${escape(id)}" data-paper-name="${escape(name)}">保存并立即看卷</button>
        </div>
      </div>
      <div class="toolkit-card">
        <h4>方式 B：直接从电脑导入本地 PDF（完全离线）</h4>
        <button type="button" data-source-import-link>去下方选择本地 PDF 导入 →</button>
      </div>`);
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
      : { subject: subject?.value || 'chemistry', examStage: examStage?.value || 'uec', year: year?.value || '2025' };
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
    if ('page' in filter) filter.page = 1;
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
    if (event.target.matches('[data-source-import]')) {
      event.preventDefault();
      importFiles(event.target);
    } else if (event.target.matches('[data-source-drive-form]')) {
      event.preventDefault();
      const { subject, examStage, year, title, driveUrl } = event.target.elements;
      const id = 'drive:custom:' + Date.now();
      linkStore()[id] = {
        subject: subject.value,
        examStage: examStage.value,
        year: year.value || '2025',
        title: title.value.trim(),
        url: driveUrl.value.trim()
      };
      window.save?.();
      event.target.reset();
      studyToast('已添加 Google Drive 云端考卷！', 'success');
      const panel = document.querySelector('[data-source-library]');
      if (panel) draw(panel);
    }
  });

  document.addEventListener('click', async event => {
    const button = event.target.closest('button');
    if (!button) return;
    const data = button.dataset;
    const panel = document.querySelector('[data-source-library]');
    if (data.sourceOpen) open(data.sourceOpen, Number(data.sourcePdfPage) || undefined);
    if (data.sourceViewPaper) openPaper(data.sourceViewPaper);
    if (data.sourceBindDrive) promptBindOrImport(data.sourceBindDrive, data.paperName || data.sourceBindDrive);
    if (data.sourceSaveDrive) {
      const url = document.getElementById('bind-drive-url')?.value.trim();
      if (!url) return studyToast('请先粘贴 Google Drive 链接');
      linkStore()[data.sourceSaveDrive] = { ...(linkStore()[data.sourceSaveDrive] || {}), title: data.paperName || '', url };
      window.save?.();
      if (panel) draw(panel);
      openPaper(data.sourceSaveDrive);
    }
    if (data.sourceUnbindDrive) {
      delete linkStore()[data.sourceUnbindDrive];
      window.save?.();
      dialog().close();
      if (panel) draw(panel);
      studyToast('已移除云端链接');
    }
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
    if (data.sourceScratch) window.ScratchpadDrawer?.open?.(data.sourceScratch);
    if (data.sourceAi) { dialog().close(); window.AITutor?.open?.({ tab: 'vision' }); }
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
