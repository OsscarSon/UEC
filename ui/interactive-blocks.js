/* Self-hosted SVG Interactive Concept Mindmaps & Organic Synthesis Network */
(() => {
  'use strict';

  function safeEsc(s) {
    return typeof window.esc === 'function' ? window.esc(s) : String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  function renderConceptMindmap(v2Chapter) {
    const tree = v2Chapter?.chapterOverview?.conceptTree;
    if (!Array.isArray(tree) || !tree.length) return '';
    const branchH = 92;
    const totalH = Math.max(240, tree.length * branchH + 40);
    const rootX = 95;
    const rootY = Math.round(totalH / 2);

    const paths = [];
    const nodes = [];
    tree.forEach((b, i) => {
      const by = 46 + i * branchH;
      const bx = 310;
      paths.push(`<path d="M ${rootX + 75} ${rootY} C ${rootX + 145} ${rootY}, ${bx - 70} ${by}, ${bx} ${by}" fill="none" stroke="var(--ed-accent)" stroke-width="2" opacity="0.65"/>`);
      nodes.push(`<g transform="translate(${bx},${by - 18})">
        <rect width="190" height="36" rx="10" fill="var(--ed-surface)" stroke="var(--ed-accent)" stroke-width="1.5"/>
        <text x="12" y="23" font-size="12.5" font-weight="700" fill="var(--ed-ink)">${safeEsc(String(b.branch).slice(0, 16))}</text>
      </g>`);
      const itemsText = (b.items || []).slice(0, 3).join(' · ');
      paths.push(`<line x1="${bx + 190}" y1="${by}" x2="${bx + 225}" y2="${by}" stroke="var(--ed-border)" stroke-width="1.5"/>`);
      nodes.push(`<text x="${bx + 232}" y="${by + 4}" font-size="11.5" fill="var(--ed-ink-soft)">${safeEsc(itemsText.slice(0, 42))}${itemsText.length > 42 ? '…' : ''}</text>`);
    });

    const fallbackList = `<div class="note-v2-overview-tree">${tree.map(b => `<div class="note-v2-tree-branch"><b>${safeEsc(b.branch)}</b><ul>${(b.items || []).map(it => `<li>${safeEsc(it)}</li>`).join('')}</ul></div>`).join('')}</div>`;
    return `<div class="mindmap-svg-wrap">
      <svg viewBox="0 0 820 ${totalH}" width="100%" style="min-width:560px;height:auto;display:block" role="img" aria-label="${safeEsc(v2Chapter.title)} 概念导图">
        ${paths.join('')}
        <g transform="translate(${rootX - 75},${rootY - 22})">
          <rect width="150" height="44" rx="12" fill="var(--ed-accent)"/>
          <text x="75" y="27" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">${safeEsc(String(v2Chapter.title).slice(0, 11))}</text>
        </g>
        ${nodes.join('')}
      </svg>
    </div>${fallbackList}`;
  }

  window.InteractiveBlocks = {
    renderConceptMindmap
  };
})();
