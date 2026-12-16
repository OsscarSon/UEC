/* Zero-Download Past-Paper Study Studio + Optional Local PDF / Drive Viewer */
(() => {
  const store = SourceLibraryStore;
  const escape = value => esc(String(value ?? ''));
  const subjects = {
    adv_math_ii: '高级数学',
    adv_math_i: '高级数学',
    physics: '物理',
    chemistry: '化学',
    biology: '生物'
  };
  const textbookSubjects = { biology: '生物', chemistry: '化学', physics: '物理', math: '高级数学' };
  const EXAM_STAGES = [
    ['sem1_final', '上半年校内期末考'],
    ['pre_exam', '预试'],
    ['sem2_final', '下半年毕业考'],
    ['uec', 'UEC 正式统考']
  ];
  const EXAM_NAMES = {
    uec_math_i: '统考高数 I',
    uec_math_ii: '统考高数 II',
    semester_final: '上半年期末',
    preexam_math_ii: '高三预试',
    graduation_math_ii: '高三毕业考'
  };

  const accepted = { pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', avif: 'image/avif' };
  const collator = new Intl.Collator('zh-CN', { numeric: true });
  const filters = {
    textbooks: { subject: '', query: '', page: 1 }
  };
  const pageSize = 24;
  const maxFileBytes = 512 * 1024 ** 2;
  let local = [], loading, ready = false, busy = false, message = '', storageError = false;
  let archive, sourceByHash, archiveById, previewVersion = 0, previewUrl;
  let timerSeconds = 70 * 60, timerRunning = false, timerHandle = null;

  // Past-paper studio state
  let ppTab = 'chapter'; // 'chapter' | 'paper' | 'science'
  let ppChapter = 0; // 0 = all chapters
  let ppExam = 'all'; // 'all' | exam_type
  let ppFilter = 'all'; // 'all' | 'solved' | 'mcq' | 'written' | 'orig'
  let ppQuery = '';
  let ppPage = 0;
  let ppPaperExam = 'uec_math_i';
  let ppPaperYear = 0;

  const nameOnly = path => path.split(/[\\/]/).at(-1);
  function extension(name) {
    const normalized = nameOnly(name).normalize('NFKC').trim().toLowerCase();
    return normalized.replace(/(\.pdf)\s*\((?:副本|copy|\d+)\)$/, '$1').split('.').at(-1);
  }
  const mathResearch = () => (window.ExamRegistry ? window.ExamRegistry.getResearchData('math') : window.MATH_EXAM_RESEARCH);
  const mathHeat = () => (window.ExamRegistry ? window.ExamRegistry.getHeatData('math') : window.MATH_HEAT);
  const categoryName = code => EXAM_NAMES[code] || mathResearch()?.exam_types?.find(type => type.exam_type === code)?.title || code;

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
      const title = categoryName(source.exam_type);
      return {
        ...source,
        subject: 'adv_math_ii',
        category: title,
        status: annual?.status,
        year_label: String(source.year)
      };
    }).sort((a, b) => b.year - a.year || collator.compare(a.filename, b.filename));
    sourceByHash = new Map(archive.map(source => [source.sha256, source]));
    archiveById = new Map(archive.map(source => [source.source_id, source]));
    return archive;
  }

  function syncHashParams() {
    const p = new URLSearchParams(location.hash.slice(1));
    if (p.get('view') !== 'past-papers') return;
    const ch = Number(p.get('chapter'));
    if (ch >= 1 && ch <= 35) {
      ppTab = 'chapter';
      ppChapter = ch;
      ppPage = 0;
    }
    const ex = p.get('exam');
    if (ex && EXAM_NAMES[ex]) {
      ppTab = 'paper';
      ppPaperExam = ex;
      const yr = Number(p.get('year'));
      if (yr) ppPaperYear = yr;
    }
    const sub = p.get('sub');
    if (['chapter', 'paper', 'science'].includes(sub)) ppTab = sub;
  }

  const options = (rows, selected) => rows.map(([value, label]) =>
    `<option value="${escape(value)}"${String(value) === String(selected) ? ' selected' : ''}>${escape(label)}</option>`).join('');

  function chapterOptionsHtml() {
    const rows = [[0, '全部 35 章（综合按热度与年份浏览）']];
    for (let ch = 1; ch <= 35; ch++) {
      const meta = window.MathRadar?.chapterMeta?.(ch);
      const title = meta?.title || window.findUnit?.('数学' + ch)?.[3] || `第${ch}章`;
      const tag = meta ? ` · ${meta.badge}` : '';
      rows.push([ch, `第${ch}章 ${title}${tag}`]);
    }
    return options(rows, ppChapter);
  }

  function scienceTabHtml() {
    const phys = window.EXAM_SOURCES?.physics;
    const chem = window.EXAM_SOURCES?.chemistry;
    const bio = window.EXAM_SOURCES?.biology;
    return `<div class="pp-science-grid">
      <section class="panel pp-science-card">
        <div class="panel-heading"><h2>⚛️ 物理 2017–2022 考情与真题</h2><span class="subject-tag physics">27 章 V2 · 7大S级</span></div>
        <p>已接入 2017–2022 统考真题与官方答案雷达，一键直达 S/A 必抢大户及跨章大题 TOP 5；也可配合 NotebookLM 与外部解析库刷题。</p>
        ${phys?.official?.length ? `<ul class="muted">${phys.official.map(x => `<li>${escape(x)}</li>`).join('')}</ul>` : ''}
        <div class="pp-q-actions">
          <a class="primary" href="#view=mock&mode=research&subject=phys">查看物理拿分雷达 (2017–2022) →</a>
          <button type="button" data-a="nb-open">NotebookLM 真题私教 ↗</button>
          <a href="https://uec-physics-answer.netlify.app/" target="_blank" rel="noopener">2005–2025 外部解析库 ↗</a>
          <a href="#subject=physics">看全套物理 V2 笔记 →</a>
        </div>
      </section>
      <section class="panel pp-science-card">
        <div class="panel-heading"><h2>🧪 化学 2017–2022 考情与真题</h2><span class="subject-tag chemistry">35 章 V2 · 8大S级</span></div>
        <p>已接入 2017–2022 统考真题与官方答案雷达，覆盖计量、离子平衡、电化学、醇酚羧酸推断及 B 组探究得分规则。</p>
        ${chem?.official?.length ? `<ul class="muted">${chem.official.map(x => `<li>${escape(x)}</li>`).join('')}</ul>` : ''}
        <div class="pp-q-actions">
          <a class="primary" href="#view=mock&mode=research&subject=chem">查看化学拿分雷达 (2017–2022) →</a>
          <button type="button" data-a="nb-open">NotebookLM 真题私教 ↗</button>
          <a href="#view=mock">化学限时模拟 →</a>
          <a href="#subject=chemistry">看 35 章化学笔记 →</a>
        </div>
      </section>
      <section class="panel pp-science-card">
        <div class="panel-heading"><h2>🧬 生物 2017–2022 考情与真题</h2><span class="subject-tag biology">19 章 V2 · 6大S级</span></div>
        <p>已接入 2017–2022 统考真题与官方答案雷达，精准标明代谢、物质运输、神经体液调节与分子遗传图解踩分点。</p>
        ${bio?.official?.length ? `<ul class="muted">${bio.official.map(x => `<li>${escape(x)}</li>`).join('')}</ul>` : ''}
        <div class="pp-q-actions">
          <a class="primary" href="#view=mock&mode=research&subject=bio">查看生物拿分雷达 (2017–2022) →</a>
          <button type="button" data-a="nb-open">NotebookLM 真题私教 ↗</button>
          <a href="#view=mock">生物限时模拟 →</a>
          <a href="#subject=biology">看 19 章生物笔记 →</a>
        </div>
      </section>
    </div>`;
  }

  function view(mode) {
    if (mode === 'textbooks') {
      const filter = filters.textbooks;
      return `<div class="page-heading"><h1>课本资料</h1><p>按科目和册别收纳课本 PDF 与拍照页。</p></div>
        <section class="panel source-library" data-source-library="textbooks">
          <div class="panel-heading"><h2>我的课本</h2></div>
          <div class="source-filters">
            <label>科目<select data-source-filter="subject">${options([['', '全部科目'], ...Object.entries(textbookSubjects)], filter.subject)}</select></label>
            <label>搜索<input type="search" data-source-filter="query" value="${escape(filter.query)}" placeholder="名称、册别或文件名"></label>
          </div>
          <p class="muted" data-source-storage></p>
          <div data-source-results aria-busy="true"></div>
          <details class="source-import">
            <summary>导入课本 ZIP、PDF 或照片</summary>
            <form data-source-import>
              <label>科目<select name="subject">${options(Object.entries(textbookSubjects), filter.subject || 'math')}</select></label>
              <label>册别（可选）<input name="volume" maxlength="80" placeholder="例如 高一上册"></label>
              <label>选择文件<input name="files" type="file" multiple required accept=".zip,.pdf,.jpg,.jpeg,.png,.webp,.avif"></label>
              <button class="primary" type="submit">保存到本机</button>
            </form>
            <p data-source-message role="status">${escape(message)}</p>
          </details>
        </section>`;
    }

    syncHashParams();
    paperCatalog();
    const totalHist = mathHeat()?.independent_questions || 945;
    const totalOrig = window.MATH_EXAM_BANK?.items?.length || 84;
    const customLocalCount = local.filter(item => item.kind === 'paper').length + Object.keys(linkStore()).length;

    const filterBar = ppTab === 'chapter' ? `
      <div class="pp-filters">
        <label>章节
          <select data-pp-chapter>${chapterOptionsHtml()}</select>
        </label>
        <label>考试来源
          <select data-pp-exam>${options([['all', '全部 5 类考试（945+84题）'], ...Object.entries(EXAM_NAMES)], ppExam)}</select>
        </label>
        <label>搜索知识点 / 公式
          <input type="search" data-pp-query value="${escape(ppQuery)}" placeholder="例如：定积分、圆、韦达、求导…">
        </label>
      </div>
      <div class="pp-filter-pills" role="group" aria-label="题型筛选">
        ${[['all', '全部题目'], ['solved', '✅ 只看有答案/解析'], ['mcq', '卷一选择题'], ['written', '卷二作答题'], ['orig', '2026新制高仿原创']].map(([k, lbl]) =>
          `<button type="button" class="chip ${ppFilter === k ? 'on' : ''}" data-pp-filter="${k}">${lbl}</button>`
        ).join('')}
      </div>` : ppTab === 'paper' ? `
      <div class="pp-filters-stack">
        <div class="pp-filter-pills" role="group" aria-label="选择考试类别">
          ${Object.entries(EXAM_NAMES).map(([k, lbl]) =>
            `<button type="button" class="chip ${ppPaperExam === k ? 'on' : ''}" data-pp-paper-exam="${k}">${lbl}</button>`
          ).join('')}
        </div>
        <div id="pp-year-pills" class="pp-filter-pills"></div>
      </div>` : '';

    return `<div class="page-heading">
        <span class="eyebrow">ZERO-DOWNLOAD PAST PAPER STUDIO</span>
        <h1>免下载 · 历届真题直刷室</h1>
        <p>不用自己找卷、不用下载 PDF——已内置 <b>${totalHist} 道历届真实考题索引</b>（统考高数 I/II、上半年期末、预试、毕业考）+ <b>${totalOrig} 道 2026 新制完整解析题</b>，点开就能按章、按年份直接刷。</p>
      </div>
      <section class="panel source-library" data-source-library="past-papers">
        <div class="pp-header-row">
          <nav class="pp-tabs" role="tablist" aria-label="真题视图切换">
            <button type="button" role="tab" aria-selected="${ppTab === 'chapter'}" data-pp-tab="chapter">按章节刷高数真题</button>
            <button type="button" role="tab" aria-selected="${ppTab === 'paper'}" data-pp-tab="paper">按年份看高数整卷</button>
            <button type="button" role="tab" aria-selected="${ppTab === 'science'}" data-pp-tab="science">物理 / 化学 / 生物直达</button>
          </nav>
          <div class="pp-header-links">
            <a href="#view=mock&mode=research">看拿分雷达 →</a>
            <a class="primary" href="#view=mock&mode=structured">2026新制限时模拟 →</a>
          </div>
        </div>
        ${filterBar}
        <p class="muted" data-source-storage></p>
        <div data-source-results aria-busy="false"></div>
        <details class="source-import source-import-subtle">
          <summary>可选高级工具：导入本地原卷 PDF 或绑定 Google Drive 链接（日常刷题不需要 · 已有 ${customLocalCount} 份关联）</summary>
          <p class="muted">只有在你想对照原始扫描版面时才需要使用；导入后仅保存在本机浏览器。</p>
          <form data-source-import>
            <label>科目<select name="subject">${options([['adv_math_ii', '高级数学'], ['physics', '物理'], ['chemistry', '化学'], ['biology', '生物']], 'adv_math_ii')}</select></label>
            <label>大考分组<select name="examStage">${options(EXAM_STAGES, 'uec')}</select></label>
            <label>年份<input name="year" type="number" min="2000" max="2035" value="2026" style="width:90px"></label>
            <label>选择文件<input name="files" type="file" multiple required accept=".zip,.pdf"></label>
            <button type="submit">保存到本机</button>
          </form>
          <div id="pp-local-list" style="margin-top:10px"></div>
          <p data-source-message role="status">${escape(message)}</p>
        </details>
      </section>`;
  }

  function mount() {
    const panel = document.querySelector('[data-source-library]');
    if (!panel) return;
    draw(panel);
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

  async function drawPastPaperStudio(panel) {
    const results = panel.querySelector('[data-source-results]');
    const storageEl = panel.querySelector('[data-source-storage]');
    const localListEl = panel.querySelector('#pp-local-list');
    if (localListEl) {
      const localPapers = local.filter(x => x.kind === 'paper');
      localListEl.innerHTML = localPapers.length
        ? `<ul class="source-list">${localPapers.map(p => `<li><div class="source-row-copy"><b>${escape(p.name)}</b><small>${escape(p.year || '')}</small></div><button type="button" data-source-view-paper="${escape(p.id)}">看原卷PDF</button></li>`).join('')}</ul>`
        : '<small class="muted">本机尚未导入扫描 PDF；上方题库已可免下载直接刷题。</small>';
    }

    if (ppTab === 'science') {
      if (storageEl) storageEl.textContent = '物理、化学、生物 2017–2022 拿分雷达与 NotebookLM 真题私教入口已汇总：';
      if (results) results.innerHTML = scienceTabHtml();
      return;
    }

    if (!window.MathRadar?.loadEvidence) {
      if (results) results.innerHTML = '<p class="muted">正在等待真题模块加载…</p>';
      return;
    }

    if (results) results.setAttribute('aria-busy', 'true');
    if (storageEl) storageEl.textContent = '正在加载 945 道历届真题索引与 84 道原创精解…';

    try {
      const histAll = await window.MathRadar.loadEvidence();
      if (!panel.isConnected) return;
      const origAll = (window.MATH_EXAM_BANK?.items || []).map(q => ({ ...q, _isOriginal: true }));

      if (ppTab === 'paper') {
        const yearSet = [...new Set(histAll.filter(q => q.exam_type === ppPaperExam).map(q => q.year))].sort((a, b) => b - a);
        if (!yearSet.includes(ppPaperYear)) ppPaperYear = yearSet[0] || 0;
        const yearContainer = panel.querySelector('#pp-year-pills');
        if (yearContainer) {
          yearContainer.innerHTML = yearSet.map(yr =>
            `<button type="button" class="chip ${ppPaperYear === yr ? 'on' : ''}" data-pp-paper-year="${yr}">${yr}${yr === 2026 ? ' (新制)' : ''}</button>`
          ).join('');
        }
        const paperQs = histAll.filter(q => q.exam_type === ppPaperExam && q.year === ppPaperYear);
        const mcq = paperQs.filter(q => q.paper === 'mcq').sort((a, b) => a.number - b.number);
        const written = paperQs.filter(q => q.paper !== 'mcq').sort((a, b) => a.number - b.number);
        if (storageEl) storageEl.textContent = `${EXAM_NAMES[ppPaperExam]} · ${ppPaperYear} 年：共索引 ${paperQs.length} 道大题（卷一选择 ${mcq.length} 题 + 卷二作答 ${written.length} 题）`;
        if (results) {
          results.setAttribute('aria-busy', 'false');
          results.innerHTML = `
            <div class="pp-paper-section">
              <h3>试卷一 · 选择题（${mcq.length} 题）</h3>
              ${window.MathRadar.renderQuestionCards(mcq)}
            </div>
            <div class="pp-paper-section" style="margin-top:20px">
              <h3>试卷二 · 作答题（${written.length} 题）</h3>
              ${window.MathRadar.renderQuestionCards(written)}
            </div>`;
        }
        window.MathExamTypeset?.();
        return;
      }

      // Chapter / Topic studio
      const qLower = ppQuery.trim().toLowerCase();
      let pool = [];
      if (ppFilter === 'orig') {
        pool = origAll;
      } else if (ppFilter === 'all' && ppExam === 'all') {
        pool = [...origAll, ...histAll];
      } else {
        pool = histAll;
      }

      const filtered = pool.filter(item => {
        const ch = item.primary_chapter;
        const sec = item.secondary_chapters || [];
        if (ppChapter > 0 && ch !== ppChapter && !sec.includes(ppChapter)) return false;
        if (!item._isOriginal && ppExam !== 'all' && item.exam_type !== ppExam) return false;
        if (item._isOriginal && ppExam === 'uec_math_i' && ch > 29) return false;
        if (ppFilter === 'mcq') {
          const isMcq = item._isOriginal ? item.kind === 'mcq' : item.paper === 'mcq';
          if (!isMcq) return false;
        }
        if (ppFilter === 'written') {
          const isWr = item._isOriginal ? item.kind !== 'mcq' : item.paper !== 'mcq';
          if (!isWr) return false;
        }
        if (ppFilter === 'solved') {
          if (!item._isOriginal) {
            const hasSol = (item.references || []).some(r => r.answer || r.solution_steps?.length);
            if (!hasSol) return false;
          }
        }
        if (qLower) {
          const hay = item._isOriginal
            ? [item.topic, item.stem, item.answer, item.id].join(' ').toLowerCase()
            : [item.id, ...(item.references || []).map(r => [r.topic, r.formula, r.answer].join(' '))].join(' ').toLowerCase();
          if (!hay.includes(qLower)) return false;
        }
        return true;
      });

      const size = 20;
      const pages = Math.max(1, Math.ceil(filtered.length / size));
      ppPage = Math.max(0, Math.min(ppPage, pages - 1));
      const slice = filtered.slice(ppPage * size, (ppPage + 1) * size);

      const meta = ppChapter > 0 ? window.MathRadar.chapterMeta(ppChapter) : null;
      if (storageEl) {
        storageEl.innerHTML = ppChapter > 0
          ? `第 ${ppChapter} 章 ${escape(meta?.title || '')}（<b>${escape(meta?.badge || '')}</b> · ${escape(meta?.shortStat || '')}）：共 <b>${filtered.length}</b> 题，当前第 ${ppPage + 1}/${pages} 页`
          : `共筛选出 <b>${filtered.length}</b> 题（第 ${ppPage + 1}/${pages} 页，每页 20 题）`;
      }

      const paginationHtml = pages > 1 ? `<nav class="source-pagination" aria-label="真题分页">
        <button type="button" data-pp-page="${ppPage - 1}" ${ppPage === 0 ? 'disabled' : ''}>上一页</button>
        <span>${ppPage + 1} / ${pages}</span>
        <button type="button" data-pp-page="${ppPage + 1}" ${ppPage >= pages - 1 ? 'disabled' : ''}>下一页</button>
      </nav>` : '';

      if (results) {
        results.setAttribute('aria-busy', 'false');
        results.innerHTML = window.MathRadar.renderQuestionCards(slice) + paginationHtml;
      }
      window.MathExamTypeset?.();
    } catch (err) {
      if (results) {
        results.setAttribute('aria-busy', 'false');
        results.innerHTML = `<p class="muted">${escape(err.message)}</p>`;
      }
    }
  }

  function draw(panel) {
    const mode = panel.dataset.sourceLibrary;
    if (mode !== 'textbooks') {
      drawPastPaperStudio(panel);
      return;
    }

    const filter = filters.textbooks;
    const results = panel.querySelector('[data-source-results]');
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
  }

  function bookRow(item) {
    return `<li><div class="source-row-copy"><b>${escape(item.name)}</b><small>${escape(textbookSubjects[item.subject] || item.subject)} · ${escape(item.volume || '未填册别')}${item.path === item.name ? '' : ' · ' + escape(item.path)}</small></div>
      <button data-source-open="${escape(item.id)}">阅读</button></li>`;
  }

  function drivePreviewUrl(url) {
    const m = String(url || '').match(/\/d\/([a-zA-Z0-9_-]+)/);
    return m ? `https://drive.google.com/file/d/${m[1]}/preview` : url;
  }

  async function openPaper(id, page) {
    const hasLocal = local.some(row => row.id === id);
    if (hasLocal) return open(id, page);
    const driveInfo = linkStore()[id];
    if (driveInfo?.url) {
      const embed = drivePreviewUrl(driveInfo.url);
      const title = driveInfo.title || '云端考卷';
      show(title, `<div class="source-preview-actions"><a href="${escape(driveInfo.url)}" target="_blank" rel="noopener">在 Google Drive 新标签打开 ↗</a><button type="button" data-source-unbind-drive="${escape(id)}">移除链接</button></div><iframe src="${escape(embed)}" title="${escape(title)}"></iframe>`);
    }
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
      : { subject: subject?.value || 'adv_math_ii', examStage: examStage?.value || 'uec', year: year?.value || '2026' };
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
        paperCatalog();
        const matchedOfficial = isBook ? null : sourceByHash.get(hash);
        const id = isBook
          ? `textbook:${JSON.stringify([meta.subject, meta.volume, hash])}`
          : (matchedOfficial ? matchedOfficial.source_id : `paper:custom:${hash}`);
        if (seen.has(id)) { skipped++; continue; }
        const item = { id, kind: isBook ? 'textbook' : 'paper', name, path, type, ...meta };
        await store.put(item, blob.slice(0, blob.size, type));
        seen.add(id);
        added++;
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
      const controls = `<div class="source-preview-actions"><a href="${url}" target="_blank" rel="noopener">新标签打开</a>
        <a href="${previewUrl}" download="${escape(item.name)}">下载原文件</a>
        <button data-source-delete="${escape(item.id)}">移除本机副本</button></div>`;
      show(item.name, controls + (pdf ? `<iframe src="${url}" title="${escape(item.name)}"></iframe>` : `<img src="${url}" alt="${escape(item.name)}">`));
    } catch {
      if (ticket === previewVersion) show(item.name, '<p role="alert">无法读取本机副本，请重新导入。</p>');
    }
  }

  document.addEventListener('input', event => {
    const panel = event.target.closest('[data-source-library]');
    if (!panel) return;
    if (event.target.matches('[data-pp-query]')) {
      ppQuery = event.target.value;
      ppPage = 0;
      draw(panel);
      return;
    }
    const field = event.target.dataset.sourceFilter;
    if (!field) return;
    filters.textbooks[field] = event.target.value;
    filters.textbooks.page = 1;
    draw(panel);
  });

  document.addEventListener('change', event => {
    const panel = event.target.closest('[data-source-library]');
    if (!panel) return;
    if (event.target.matches('[data-pp-chapter]')) {
      ppChapter = Number(event.target.value) || 0;
      ppPage = 0;
      draw(panel);
    } else if (event.target.matches('[data-pp-exam]')) {
      ppExam = event.target.value;
      ppPage = 0;
      draw(panel);
    }
  });

  document.addEventListener('submit', event => {
    if (event.target.matches('[data-source-import]')) {
      event.preventDefault();
      importFiles(event.target);
    }
  });

  document.addEventListener('click', async event => {
    const button = event.target.closest('button');
    if (!button) return;
    const data = button.dataset;
    const panel = document.querySelector('[data-source-library]');

    if (data.ppTab && panel) {
      ppTab = data.ppTab;
      history.replaceState(null, '', '#view=past-papers&sub=' + ppTab);
      window.render?.();
      return;
    }
    if (data.ppFilter && panel) {
      ppFilter = data.ppFilter;
      ppPage = 0;
      panel.querySelectorAll('[data-pp-filter]').forEach(b => b.classList.toggle('on', b === button));
      draw(panel);
      return;
    }
    if (data.ppPage !== undefined && panel) {
      ppPage = Math.max(0, Number(data.ppPage));
      draw(panel);
      panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (data.ppPaperExam && panel) {
      ppPaperExam = data.ppPaperExam;
      ppPaperYear = 0;
      panel.querySelectorAll('[data-pp-paper-exam]').forEach(b => b.classList.toggle('on', b === button));
      draw(panel);
      return;
    }
    if (data.ppPaperYear && panel) {
      ppPaperYear = Number(data.ppPaperYear);
      draw(panel);
      return;
    }

    if (data.sourceOpen) open(data.sourceOpen, Number(data.sourcePdfPage) || undefined);
    if (data.sourceViewPaper) openPaper(data.sourceViewPaper);
    if (data.sourceUnbindDrive) {
      delete linkStore()[data.sourceUnbindDrive];
      window.save?.();
      dialog().close();
      if (panel) draw(panel);
      studyToast('已移除云端链接');
    }
    if (data.sourceClose !== undefined) dialog().close();
    if (data.sourcePage && panel) {
      filters.textbooks.page += Number(data.sourcePage);
      draw(panel);
    }
    if (data.sourceDelete && confirm('移除本机副本？')) {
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
