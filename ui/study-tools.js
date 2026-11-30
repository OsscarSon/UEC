/* 4-Subject UEC Science Toolkit (Math/Physics Graph+Matrix+SI, Chem Balancer+Mole+pH, Periodic+Tests, Bio Punnett+Glossary, Excalidraw). */
(() => {
  'use strict';
  const I = uiIcon, A = StudyApp;
  const VALID_TABS = ['graph', 'chem', 'periodic', 'bio', 'whiteboard'];
  let selected = 'graph', ctx = null, board = null, drawRoot = null, mountId = 0, saveTimer, pendingSave, lastScene = '';
  let selectedElemZ = 6, chemTestView = 'organic', bioQuery = '';
  const promises = new Map();

  function loadScript(path) {
    if (!promises.has(path)) {
      promises.set(path, new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = path;
        s.onload = resolve;
        s.onerror = () => {
          promises.delete(path);
          s.remove();
          reject(new Error('资源加载失败：' + path));
        };
        document.head.append(s);
      }));
    }
    return promises.get(path);
  }

  function css(path, id) {
    if (!document.getElementById(id)) {
      const l = document.createElement('link');
      l.id = id;
      l.rel = 'stylesheet';
      l.href = path;
      document.head.append(l);
    }
  }

  const latexReady = () => {
    css('vendor/katex/katex.min.css', 'katex-style');
    return loadScript('vendor/katex/katex.min.js');
  };

  window.renderStudyMath = async () => {
    const modules = [...document.querySelectorAll('.lesson-section')];
    if (!modules.length) return;
    for (const section of modules) {
      const m = section.id.match(/^unit-(?:(?:adv_math_i|adv_math_ii):)?((?:数学|物理|化学|生物)\d+)-([\d.]+)$/);
      if (!m) continue;
      const entries = STUDY_FORMULAS[m[1] + '/' + m[2]];
      if (!entries) continue;
      const host = section.querySelector('[data-module="5"]');
      if (!host || host.querySelector('.typeset-formulas')) continue;
      const box = document.createElement('div');
      box.className = 'typeset-formulas';
      box.innerHTML = '<h5>公式速览</h5>' + entries.map(([title, tex, condition]) => `<div class="formula-card"><b>${esc(title)}</b><div class="tex-formula" data-tex="${esc(tex)}">${esc(tex)}</div><small>${esc(condition)}</small></div>`).join('');
      host.querySelector('h4')?.after(box);
    }
    try {
      await latexReady();
      document.querySelectorAll('[data-tex]').forEach(el => {
        if (!el.dataset.typeset) {
          katex.render(el.dataset.tex, el, { displayMode: true, throwOnError: false, trust: false, strict: 'warn' });
          el.dataset.typeset = 'true';
        }
      });
    } catch (_) {}
  };

  function syncPreferences() {
    const d = A.ensure();
    if (d.toolTab === 'formula') d.toolTab = 'chem';
    selected = VALID_TABS.includes(d.toolTab) ? d.toolTab : 'graph';
    const candidate = d.toolContext;
    ctx = candidate && A.courses().some(s => s.code === candidate.course) && LS(candidate.key)?.sections.some(s => s.id === candidate.section)
      ? candidate
      : null;
  }

  function contextId() {
    return ctx ? ctx.course + ':' + ctx.key + ':' + ctx.section : 'general';
  }

  function contextText() {
    return ctx ? (subjectByCode(ctx.course)?.name || '') + ' · ' + ctx.section + ' ' + ctx.title : '自由学习草稿';
  }

  /* ------------------------------------------------------------------------ */
  /* Chemistry Data & Algorithms (Atomic Weights, Equation Balancer, Periodic) */
  /* ------------------------------------------------------------------------ */

  const ATOMIC_MASS = {
    H:1.008,He:4.0026,Li:6.94,Be:9.0122,B:10.81,C:12.011,N:14.007,O:15.999,F:18.998,Ne:20.180,
    Na:22.990,Mg:24.305,Al:26.982,Si:28.085,P:30.974,S:32.06,Cl:35.45,Ar:39.948,K:39.098,Ca:40.078,
    Sc:44.956,Ti:47.867,V:50.942,Cr:51.996,Mn:54.938,Fe:55.845,Co:58.933,Ni:58.693,Cu:63.546,Zn:65.38,
    Ga:69.723,Ge:72.630,As:74.922,Se:78.971,Br:79.904,Kr:83.798,Rb:85.468,Sr:87.62,Y:88.906,Zr:91.224,
    Nb:92.906,Mo:95.95,Tc:98,Ru:101.07,Rh:102.91,Pd:106.42,Ag:107.87,Cd:112.41,In:114.82,Sn:118.71,
    Sb:121.76,Te:127.60,I:126.90,Xe:131.29,Cs:132.91,Ba:137.33,La:138.91,Ce:140.12,Pr:140.91,Nd:144.24,
    Pm:145,Sm:150.36,Eu:151.96,Gd:157.25,Tb:158.93,Dy:162.50,Ho:164.93,Er:167.26,Tm:168.93,Yb:173.05,
    Lu:174.97,Hf:178.49,Ta:180.95,W:183.84,Re:186.21,Os:190.23,Ir:192.22,Pt:195.08,Au:196.97,Hg:200.59,
    Tl:204.38,Pb:207.2,Bi:208.98,Po:209,At:210,Rn:222,Fr:223,Ra:226,Ac:227,Th:232.04,Pa:231.04,U:238.03,
    Np:237,Pu:244,Am:243,Cm:247,Bk:247,Cf:251,Es:252,Fm:257,Md:258,No:259,Lr:266,Rf:267,Db:268,Sg:269,
    Bh:270,Hs:277,Mt:278,Ds:281,Rg:282,Cn:285,Nh:286,Fl:289,Mc:290,Lv:293,Ts:294,Og:294
  };

  function parseFormula(formulaStr) {
    const clean = String(formulaStr || '').trim().replace(/\s+/g, '');
    if (!clean) throw new Error('请输入化学式');
    const parts = clean.split(/[·.*]/);
    const total = {};
    for (const part of parts) {
      if (!part) continue;
      let i = 0;
      const numMatch = part.match(/^(\d+)/);
      const mult = numMatch ? Number(numMatch[1]) : 1;
      if (numMatch) i = numMatch[1].length;
      const sub = parseSegment(part.slice(i));
      for (const [el, cnt] of Object.entries(sub)) {
        total[el] = (total[el] || 0) + cnt * mult;
      }
    }
    return total;
  }

  function parseSegment(s) {
    const stack = [{}];
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (ch === '(' || ch === '[') {
        stack.push({});
        i++;
      } else if (ch === ')' || ch === ']') {
        if (stack.length < 2) throw new Error('括号不匹配');
        i++;
        let num = '';
        while (i < s.length && /\d/.test(s[i])) num += s[i++];
        const mult = num ? Number(num) : 1;
        const top = stack.pop();
        const cur = stack[stack.length - 1];
        for (const [el, cnt] of Object.entries(top)) cur[el] = (cur[el] || 0) + cnt * mult;
      } else if (/[A-Z]/.test(ch)) {
        let sym = ch;
        i++;
        while (i < s.length && /[a-z]/.test(s[i])) sym += s[i++];
        if (!Object.hasOwn(ATOMIC_MASS, sym)) throw new Error('未知元素：' + sym);
        let num = '';
        while (i < s.length && /\d/.test(s[i])) num += s[i++];
        const mult = num ? Number(num) : 1;
        const cur = stack[stack.length - 1];
        cur[sym] = (cur[sym] || 0) + mult;
      } else {
        throw new Error('无法识别字符：' + ch);
      }
    }
    if (stack.length !== 1) throw new Error('括号未闭合');
    return stack[0];
  }

  function calcMolarMass(formulaStr) {
    const counts = parseFormula(formulaStr);
    let mass = 0;
    const breakdown = [];
    for (const [el, cnt] of Object.entries(counts)) {
      const sub = ATOMIC_MASS[el] * cnt;
      mass += sub;
      breakdown.push(`${el}×${cnt} (${sub.toFixed(3)})`);
    }
    return { mass, counts, breakdown };
  }

  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a || 1; };
  const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);
  function normFrac(n, d = 1) {
    if (d < 0) { n = -n; d = -d; }
    if (n === 0) return [0, 1];
    const g = gcd(n, d);
    return [n / g, d / g];
  }
  const fSub = (a, b) => normFrac(a[0] * b[1] - b[0] * a[1], a[1] * b[1]);
  const fMul = (a, b) => normFrac(a[0] * b[0], a[1] * b[1]);
  const fDiv = (a, b) => normFrac(a[0] * b[1], a[1] * b[0]);

  function balanceEquation(rawInput) {
    const norm = String(rawInput || '').replace(/→|=>|==|=/g, '->');
    const sides = norm.split('->');
    if (sides.length !== 2) throw new Error('请使用 "->" 或 "=" 分隔反应物与生成物');
    const lhs = sides[0].split('+').map(x => x.trim().replace(/^\d+\s*/, '')).filter(Boolean);
    const rhs = sides[1].split('+').map(x => x.trim().replace(/^\d+\s*/, '')).filter(Boolean);
    if (!lhs.length || !rhs.length) throw new Error('反应物或生成物不能为空');
    const species = [...lhs, ...rhs];
    const parsed = species.map(parseFormula);
    const elements = [...new Set(parsed.flatMap(p => Object.keys(p)))];
    const cols = species.length;
    const rows = elements.length;
    const mat = elements.map(el => species.map((_, j) => normFrac((j < lhs.length ? 1 : -1) * (parsed[j][el] || 0), 1)));

    let r = 0;
    const pivots = [];
    for (let c = 0; c < cols && r < rows; c++) {
      let piv = -1;
      for (let i = r; i < rows; i++) if (mat[i][c][0] !== 0) { piv = i; break; }
      if (piv === -1) continue;
      [mat[r], mat[piv]] = [mat[piv], mat[r]];
      const div = mat[r][c];
      for (let j = c; j < cols; j++) mat[r][j] = fDiv(mat[r][j], div);
      for (let i = 0; i < rows; i++) {
        if (i === r || mat[i][c][0] === 0) continue;
        const factor = mat[i][c];
        for (let j = c; j < cols; j++) mat[i][j] = fSub(mat[i][j], fMul(factor, mat[r][j]));
      }
      pivots.push(c);
      r++;
    }
    const freeCols = [];
    for (let c = 0; c < cols; c++) if (!pivots.includes(c)) freeCols.push(c);
    if (freeCols.length !== 1) throw new Error('该方程式系数不唯一或元素不守恒，请核对化学式');
    const free = freeCols[0];
    const vec = Array(cols).fill([0, 1]);
    vec[free] = [1, 1];
    for (let i = 0; i < pivots.length; i++) {
      const pc = pivots[i];
      vec[pc] = normFrac(-mat[i][free][0], mat[i][free][1]);
    }
    let commonDen = 1;
    for (const [, d] of vec) commonDen = lcm(commonDen, d);
    let ints = vec.map(([n, d]) => (n * commonDen) / d);
    if (ints.some(x => x <= 0)) {
      if (ints.every(x => x < 0)) ints = ints.map(x => -x);
      else throw new Error('无法求得全正整数系数，请检查反应物与生成物');
    }
    const g = ints.reduce((a, b) => gcd(a, b));
    ints = ints.map(x => x / g);
    const fmt = (sp, idx) => (ints[idx] > 1 ? `<b>${ints[idx]}</b> ` : '') + esc(sp);
    return {
      coeffs: ints,
      lhs: lhs.map((s, i) => fmt(s, i)).join(' + '),
      rhs: rhs.map((s, i) => fmt(s, lhs.length + i)).join(' + '),
      plain: `${lhs.map((s, i) => (ints[i] > 1 ? ints[i] : '') + s).join(' + ')} → ${rhs.map((s, i) => (ints[lhs.length + i] > 1 ? ints[lhs.length + i] : '') + s).join(' + ')}`
    };
  }

  // Compact 118-element Periodic Table dataset: [Z, Symbol, Chinese, GroupCol(1-18), PeriodRow(1-9), Cat, Mass, Config, EN, Note]
  const ELEMENTS = [
    [1,'H','氢',1,1,'nonmetal','1.008','1s1','2.20','共价/酸碱核心，H+ 与 H-'],
    [2,'He','氦',18,1,'noble','4.0026','1s2','-','单原子惰性气体'],
    [3,'Li','锂',1,2,'alkali','6.94','[He]2s1','0.98','最轻金属，焰色洋红'],
    [4,'Be','铍',2,2,'alkaline','9.012','[He]2s2','1.57','两性金属，BeCl2 共价'],
    [5,'B','硼',13,2,'metalloid','10.81','[He]2s2 2p1','2.04','缺电子，BF3 平面三角形'],
    [6,'C','碳',14,2,'nonmetal','12.011','[He]2s2 2p2','2.55','有机化学骨架，sp/sp2/sp3'],
    [7,'N','氮',15,2,'nonmetal','14.007','[He]2s2 2p3','3.04','-3 到 +5 价，N2 三键极稳'],
    [8,'O','氧',16,2,'nonmetal','15.999','[He]2s2 2p4','3.44','常见 -2，过氧化物 -1'],
    [9,'F','氟',17,2,'halogen','18.998','[He]2s2 2p5','3.98','电负性最大，只有 -1 价'],
    [10,'Ne','氖',18,2,'noble','20.180','[He]2s2 2p6','-','8电子稳定结构'],
    [11,'Na','钠',1,3,'alkali','22.990','[Ne]3s1','0.93','焰色黄，Na2O2 淡黄色供氧'],
    [12,'Mg','镁',2,3,'alkaline','24.305','[Ne]3s2','1.31','燃烧耀眼白光，MgO 高熔点'],
    [13,'Al','铝',13,3,'metal','26.982','[Ne]3s2 3p1','1.61','两性 Al/Al2O3/Al(OH)3 必考'],
    [14,'Si','硅',14,3,'metalloid','28.085','[Ne]3s2 3p2','1.90','半导体，SiO2 原子晶体'],
    [15,'P','磷',15,3,'nonmetal','30.974','[Ne]3s2 3p3','2.19','白磷/红磷，PCl5 扩展八隅'],
    [16,'S','硫',16,3,'nonmetal','32.06','[Ne]3s2 3p4','2.58','SO2 漂白还原，浓 H2SO4 脱水氧化'],
    [17,'Cl','氯',17,3,'halogen','35.45','[Ne]3s2 3p5','3.16','Cl2 黄绿色，AgCl 白色不溶于酸'],
    [18,'Ar','氩',18,3,'noble','39.948','[Ne]3s2 3p6','-','保护气'],
    [19,'K','钾',1,4,'alkali','39.098','[Ar]4s1','0.82','焰色紫(透过蓝色钴玻璃)'],
    [20,'Ca','钙',2,4,'alkaline','40.078','[Ar]4s2','1.00','焰色砖红，CaCO3/Ca(OH)2 检验CO2'],
    [21,'Sc','钪',3,4,'transition','44.956','[Ar]3d1 4s2','1.36','第一过渡系起点'],
    [22,'Ti','钛',4,4,'transition','47.867','[Ar]3d2 4s2','1.54','耐腐蚀航空金属'],
    [23,'V','钒',5,4,'transition','50.942','[Ar]3d3 4s2','1.63','V2O5 接触法制硫酸催化剂'],
    [24,'Cr','铬',6,4,'transition','51.996','[Ar]3d5 4s1','1.66','半充满例外！Cr2O7^2-(橙)↔CrO4^2-(黄)'],
    [25,'Mn','锰',7,4,'transition','54.938','[Ar]3d5 4s2','1.55','KMnO4 紫红强氧化剂，Mn2+ 浅粉'],
    [26,'Fe','铁',8,4,'transition','55.845','[Ar]3d6 4s2','1.83','Fe2+浅绿，Fe3+棕黄，KSCN 血红'],
    [27,'Co','钴',9,4,'transition','58.933','[Ar]3d7 4s2','1.88','CoCl2 无水蓝/水合粉红(测水)'],
    [28,'Ni','镍',10,4,'transition','58.693','[Ar]3d8 4s2','1.91','烯烃炔烃加氢催化剂'],
    [29,'Cu','铜',11,4,'transition','63.546','[Ar]3d10 4s1','1.90','全充满例外！Cu2+蓝，Cu2O砖红'],
    [30,'Zn','锌',12,4,'transition','65.38','[Ar]3d10 4s2','1.65','两性 Zn(OH)2，原电池负极'],
    [31,'Ga','镓',13,4,'metal','69.723','[Ar]3d10 4s2 4p1','1.81','低熔点金属'],
    [32,'Ge','锗',14,4,'metalloid','72.630','[Ar]3d10 4s2 4p2','2.01','半导体材料'],
    [33,'As','砷',15,4,'metalloid','74.922','[Ar]3d10 4s2 4p3','2.18','VA族准金属'],
    [34,'Se','硒',16,4,'nonmetal','78.971','[Ar]3d10 4s2 4p4','2.55','光敏材料'],
    [35,'Br','溴',17,4,'halogen','79.904','[Ar]3d10 4s2 4p5','2.96','常温唯一液态非金属，Br2/CCl4 褪色测烯炔'],
    [36,'Kr','氪',18,4,'noble','83.798','[Ar]3d10 4s2 4p6','3.00','稀有气体'],
    [37,'Rb','铷',1,5,'alkali','85.468','[Kr]5s1','0.82','碱金属，反应剧烈'],
    [38,'Sr','锶',2,5,'alkaline','87.62','[Kr]5s2','0.95','焰色洋红'],
    [39,'Y','钇',3,5,'transition','88.906','[Kr]4d1 5s2','1.22','过渡元素'],
    [40,'Zr','锆',4,5,'transition','91.224','[Kr]4d2 5s2','1.33','耐高温'],
    [41,'Nb','铌',5,5,'transition','92.906','[Kr]4d4 5s1','1.60','超导合金'],
    [42,'Mo','钼',6,5,'transition','95.95','[Kr]4d5 5s1','2.16','固氮酶核心'],
    [43,'Tc','锝',7,5,'transition','98','[Kr]4d5 5s2','1.90','人造放射性元素'],
    [44,'Ru','钌',8,5,'transition','101.07','[Kr]4d7 5s1','2.20','催化元素'],
    [45,'Rh','铑',9,5,'transition','102.91','[Kr]4d8 5s1','2.28','汽车尾气催化剂'],
    [46,'Pd','钯',10,5,'transition','106.42','[Kr]4d10','2.20','林德拉催化部分加氢(炔→顺烯)'],
    [47,'Ag','银',11,5,'transition','107.87','[Kr]4d10 5s1','1.93','银镜反应 [Ag(NH3)2]+，AgBr/AgI 沉淀'],
    [48,'Cd','镉',12,5,'transition','112.41','[Kr]4d10 5s2','1.69','镍镉电池'],
    [49,'In','铟',13,5,'metal','114.82','[Kr]4d10 5s2 5p1','1.78','ITO 透明电极'],
    [50,'Sn','锡',14,5,'metal','118.71','[Kr]4d10 5s2 5p2','1.96','+2/+4价，SnCl2 还原性'],
    [51,'Sb','锑',15,5,'metalloid','121.76','[Kr]4d10 5s2 5p3','2.05','阻燃剂'],
    [52,'Te','碲',16,5,'metalloid','127.60','[Kr]4d10 5s2 5p4','2.10','热电材料'],
    [53,'I','碘',17,5,'halogen','126.90','[Kr]4d10 5s2 5p5','2.66','紫黑色易升华，遇淀粉变蓝，碘仿CHI3黄沉淀'],
    [54,'Xe','氙',18,5,'noble','131.29','[Kr]4d10 5s2 5p6','2.60','可形成 XeF4 等氟化物'],
    [55,'Cs','铯',1,6,'alkali','132.91','[Xe]6s1','0.79','极活泼碱金属，原子钟'],
    [56,'Ba','钡',2,6,'alkaline','137.33','[Xe]6s2','0.89','焰色黄绿，BaSO4 不溶于酸(检验SO4^2-)'],
    [57,'La','镧',3,8,'transition','138.91','[Xe]5d1 6s2','1.10','镧系起点'],
    [72,'Hf','铪',4,6,'transition','178.49','[Xe]4f14 5d2 6s2','1.30','高熔点'],
    [73,'Ta','钽',5,6,'transition','180.95','[Xe]4f14 5d3 6s2','1.50','耐酸金属'],
    [74,'W','钨',6,6,'transition','183.84','[Xe]4f14 5d4 6s2','2.36','熔点最高金属'],
    [75,'Re','铼',7,6,'transition','186.21','[Xe]4f14 5d5 6s2','1.90','高温合金'],
    [76,'Os','锇',8,6,'transition','190.23','[Xe]4f14 5d6 6s2','2.20','密度最大金属'],
    [77,'Ir','铱',9,6,'transition','192.22','[Xe]4f14 5d7 6s2','2.20','极耐腐蚀'],
    [78,'Pt','铂',10,6,'transition','195.08','[Xe]4f14 5d9 6s1','2.28','惰性电极与加氢催化剂'],
    [79,'Au','金',11,6,'transition','196.97','[Xe]4f14 5d10 6s1','2.54','溶王水生成 [AuCl4]-'],
    [80,'Hg','汞',12,6,'transition','200.59','[Xe]4f14 5d10 6s2','2.00','常温唯一液态金属'],
    [81,'Tl','铊',13,6,'metal','204.38','[Xe]4f14 5d10 6s2 6p1','1.62','+1/+3价'],
    [82,'Pb','铅',14,6,'metal','207.2','[Xe]4f14 5d10 6s2 6p2','2.33','铅蓄电池，PbI2 金黄沉淀'],
    [83,'Bi','铋',15,6,'metal','208.98','[Xe]4f14 5d10 6s2 6p3','2.02','+3价稳定'],
    [84,'Po','钋',16,6,'metalloid','209','[Xe]4f14 5d10 6s2 6p4','2.00','放射性'],
    [85,'At','砹',17,6,'halogen','210','[Xe]4f14 5d10 6s2 6p5','2.20','放射性卤素'],
    [86,'Rn','氡',18,6,'noble','222','[Xe]4f14 5d10 6s2 6p6','-','放射性惰性气体'],
    [87,'Fr','钫',1,7,'alkali','223','[Rn]7s1','0.70','放射性碱金属'],
    [88,'Ra','镭',2,7,'alkaline','226','[Rn]7s2','0.90','居里夫人发现'],
    [89,'Ac','锕',3,9,'transition','227','[Rn]6d1 7s2','1.10','锕系起点'],
    [92,'U','铀',6,9,'transition','238.03','[Rn]5f3 6d1 7s2','1.38','核裂变燃料 U-235']
  ];

  const ORGANIC_TESTS = [
    ['烯烃 / 炔烃 (C=C, C≡C)', 'Br₂/CCl₄ 或酸性 KMnO₄', '红棕色褪去 / 紫红色褪去', '端炔另可用 [Ag(NH₃)₂]⁺ 生成白色炔银沉淀'],
    ['醇 (R-OH)', '金属 Na / 卢卡斯试剂(浓HCl+ZnCl₂) / K₂Cr₂O₇(H⁺)', 'Na 产生 H₂；叔醇立即浑浊、仲醇数分钟、伯醇加热；伯仲醇使橙色变绿', '区分伯、仲、叔醇最经典考点'],
    ['酚 (Ar-OH)', 'FeCl₃(aq) / 浓溴水', 'FeCl₃ 显紫色；溴水生成三溴苯酚白色沉淀', '酸性比碳酸弱，不与 NaHCO₃ 反应'],
    ['醛 (-CHO)', '银氨溶液(Tollens) / 斐林试剂(Fehling)', '水浴加热生成银镜 / 砖红色 Cu₂O 沉淀', '甲酸与甲酸酯含 -CHO 结构也能发生银镜'],
    ['甲基酮 / 乙醛 / 乙醇 (CH₃CO- / CH₃CH(OH)-)', 'I₂ + NaOH (碘仿反应)', '生成淡黄色 CHI₃ 沉淀（有特殊气味）', '区分 2-戊酮 与 3-戊酮 必用！'],
    ['羧酸 (-COOH)', 'NaHCO₃(aq) / Na₂CO₃(aq)', '产生无色无味气泡 CO₂', '利用酸性强弱差异区分羧酸与酚']
  ];

  const ION_TESTS = [
    ['Cu²⁺', '蓝色溶液；加 NaOH 生成蓝色絮状沉淀；加过量 NH₃·H₂O 呈深蓝色 [Cu(NH₃)₄]²⁺'],
    ['Fe³⁺ / Fe²⁺', 'Fe³⁺ 遇 KSCN 显血红色，遇 NaOH 得红褐色 Fe(OH)₃；Fe²⁺ 遇 NaOH 先白沉淀后变灰绿再红褐'],
    ['Al³⁺ / Zn²⁺', '加 NaOH 先白沉淀后溶于过量 NaOH（两性）；Al(OH)₃ 不溶于氨水，Zn(OH)₂ 溶于过量氨水'],
    ['SO₄²⁻', '先加稀 HCl 酸化无现象，再加 BaCl₂ 得不溶于酸的白色沉淀 BaSO₄'],
    ['Cl⁻ / Br⁻ / I⁻', 'AgNO₃ + 稀 HNO₃：AgCl 白（溶氨水）、AgBr 淡黄、AgI 黄（均不溶硝酸）'],
    ['NH₄⁺', '加 NaOH 加热产生刺激性氨气，使湿润红色石蕊试纸变蓝']
  ];

  const BIO_TERMS = [
    ['酶 / 活化能', 'Enzyme / Activation Energy', '生物催化剂，降低反应活化能；受温度与 pH 影响变性'],
    ['三磷酸腺苷', 'ATP (Adenosine Triphosphate)', '细胞直接能源物质，高能磷酸键水解供能'],
    ['有氧呼吸 / 糖酵解', 'Aerobic Respiration / Glycolysis', '细胞质基质糖酵解产丙酮酸，线粒体基质柠檬酸循环与嵴电子传递链'],
    ['光反应 / 卡尔文循环', 'Light Reaction / Calvin Cycle', '类囊体薄膜产 ATP 与 NADPH；叶绿体基质固碳还原'],
    ['半保留复制', 'Semi-conservative Replication', 'DNA 复制每个子代保留一条母链与一条新链；解旋酶与 DNA 聚合酶'],
    ['转录 / 翻译', 'Transcription / Translation', '细胞核 RNA 聚合酶合成 mRNA；核糖体 tRNA 反密码子配对合成多肽'],
    ['有丝分裂 / 减数分裂', 'Mitosis / Meiosis', '减数分裂 I 同源染色体联会与交叉互换（基因重组关键）'],
    ['等位基因 / 基因型 / 表现型', 'Allele / Genotype / Phenotype', '显性/隐性、纯合子/杂合子、共显性与伴性遗传'],
    ['突触 / 动作电位', 'Synapse / Action Potential', 'Na⁺ 内流去极化，K⁺ 外流复极化；突触单向传递靠神经递质'],
    ['渗透作用 / 水势', 'Osmosis / Water Potential (Ψ)', '水分子经半透膜由高水势向低水势扩散；植物质壁分离'],
    ['体液免疫 / 细胞免疫', 'Humoral / Cell-mediated Immunity', 'B 细胞分化浆细胞产抗体；T 细胞裂解靶细胞；记忆细胞二次应答快且强'],
    ['生态金字塔 / 富营养化', 'Ecological Pyramid / Eutrophication', '能量传递效率约 10%；氮磷过量致藻华消耗溶氧']
  ];

  /* ------------------------------------------------------------------------ */
  /* View Renderers                                                           */
  /* ------------------------------------------------------------------------ */

  function view() {
    syncPreferences();
    return `<div class="page-heading"><span class="eyebrow">UEC 4-SUBJECT SCIENCE TOOLKIT</span><h1>四科理科实战工具箱</h1><p>把刷题计算、配平配对、周期表鉴别、遗传模拟、数理画图与草稿整合在同一工作台。</p></div>
      <div class="tool-context"><span>${I('book', 18)}${esc(contextText())}</span>${ctx ? `<a href="${A.href(ctx.course, ctx.chapter, ctx.section)}">返回本节笔记 ${I('arrow', 15)}</a><button class="text-button" data-a="tool-free-context">自由草稿</button>` : ''}</div>
      <div class="tool-tabs" role="tablist" aria-label="四科工具切换">
        <button role="tab" data-a="tool-tab" data-tool="graph" aria-selected="${selected === 'graph'}">${I('chart', 18)}数理画图与矩阵 <small>JSXGraph</small></button>
        <button role="tab" data-a="tool-tab" data-tool="chem" aria-selected="${selected === 'chem'}">${I('flask', 18)}配平与摩尔/pH <small>化学计算</small></button>
        <button role="tab" data-a="tool-tab" data-tool="periodic" aria-selected="${selected === 'periodic'}">${I('atom', 18)}周期表与鉴别 <small>无机/有机</small></button>
        <button role="tab" data-a="tool-tab" data-tool="bio" aria-selected="${selected === 'bio'}">${I('leaf', 18)}遗传棋盘与术语 <small>生物中英</small></button>
        <button role="tab" data-a="tool-tab" data-tool="whiteboard" aria-selected="${selected === 'whiteboard'}">${I('pen', 18)}手绘白板 <small>Excalidraw</small></button>
      </div>
      ${selected === 'graph' ? graphView() : selected === 'chem' ? chemView() : selected === 'periodic' ? periodicView() : selected === 'bio' ? bioView() : whiteboardView()}`;
  }

  function graphView() {
    const initial = ctx?.key === '物理7' ? 'work' : ctx?.key === '数学1' ? 'coordinates' : ctx?.key?.startsWith('数学') ? 'quadratic' : 'quadratic';
    return `<section class="panel graph-workspace">
      <div class="panel-heading"><h2>拖动参数与实时图像分析</h2>
        <label>模型<select id="graph-model" aria-label="图形模型">
          <option value="quadratic" ${initial === 'quadratic' ? 'selected' : ''}>二次函数与判别式</option>
          <option value="coordinates" ${initial === 'coordinates' ? 'selected' : ''}>两点距离与斜率</option>
          <option value="work" ${initial === 'work' ? 'selected' : ''}>力—位移与功</option>
          <option value="calculus">导数切线与定积分面积</option>
          <option value="wave">简谐波与相位 (物理)</option>
        </select></label>
      </div>
      <div class="graph-layout">
        <div><div id="jsx-board" class="jxgbox" role="img" aria-label="可交互教学坐标图"></div><p class="muted">支持滚轮缩放与画布拖动；两点模型可直接拖拽 A、B 两点。</p></div>
        <aside id="graph-controls"></aside>
      </div>
      <div class="model-boundary"><b>模型的边界</b><p id="graph-boundary">图形用于观察和验证，推导与适用条件仍需结合原笔记。</p></div>
    </section>
    <div class="toolkit-grid">
      <section class="toolkit-card">
        <h3>矩阵行列式与向量速算</h3>
        <p class="mu">快速验算 2×2 矩阵逆矩阵、行列式，或 3D 向量点积 / 叉积。</p>
        <div class="row" style="gap:6px;margin-top:8px">
          <input id="mat-a" type="number" step="any" value="2" style="width:62px" aria-label="矩阵a">
          <input id="mat-b" type="number" step="any" value="1" style="width:62px" aria-label="矩阵b">
          <input id="mat-c" type="number" step="any" value="5" style="width:62px" aria-label="矩阵c">
          <input id="mat-d" type="number" step="any" value="3" style="width:62px" aria-label="矩阵d">
          <button type="button" data-a="kit-matrix-calc">算 2×2 矩阵</button>
        </div>
        <div id="kit-matrix-out" class="toolkit-result">det(A) = 1.000；存在逆矩阵</div>
        <hr style="border:0;border-top:1px dashed var(--ed-border);margin:12px 0">
        <div class="row" style="gap:6px">
          <span>u:</span><input id="vec-u" value="1, 2, -1" style="width:110px" aria-label="向量u">
          <span>v:</span><input id="vec-v" value="2, -1, 3" style="width:110px" aria-label="向量v">
          <button type="button" data-a="kit-vec-calc">算向量</button>
        </div>
        <div id="kit-vec-out" class="toolkit-result">u·v = -3，u×v = (5, -5, -5)</div>
      </section>
      <section class="toolkit-card">
        <h3>物理常数与 SI 单位换算</h3>
        <div class="row" style="gap:6px;margin-top:8px">
          <input id="si-val" type="number" step="any" value="1" style="width:90px" aria-label="换算数值">
          <select id="si-kind" aria-label="换算类型">
            <option value="ev2j">eV → J (×1.602×10⁻¹⁹)</option>
            <option value="j2ev">J → eV</option>
            <option value="kmh2ms">km/h → m/s (÷3.6)</option>
            <option value="ms2kmh">m/s → km/h (×3.6)</option>
            <option value="c2k">°C → K (+273.15)</option>
            <option value="atm2pa">atm → Pa (×101325)</option>
          </select>
          <button type="button" data-a="kit-si-calc">换算</button>
        </div>
        <div id="kit-si-out" class="toolkit-result">1 eV = 1.6022e-19 J</div>
        <div class="toolkit-result" style="font-size:12.5px;line-height:1.6">
          <b>统考高频常数：</b> g = 9.81 m/s² · c = 3.00×10⁸ m/s · h = 6.626×10⁻³⁴ J·s · e = 1.602×10⁻¹⁹ C · Nₐ = 6.022×10²³ mol⁻¹ · R = 8.314 J/(mol·K) · k = 8.99×10⁹ N·m²/C²
        </div>
      </section>
    </div>`;
  }

  function chemView() {
    return `<div class="toolkit-grid">
      <section class="toolkit-card">
        <h3>化学方程式自动配平</h3>
        <p class="mu">支持括号与氧化还原复杂方程，输入如 <code>KMnO4 + HCl -> KCl + MnCl2 + Cl2 + H2O</code></p>
        <input id="chem-eq-in" value="KMnO4 + HCl -> KCl + MnCl2 + Cl2 + H2O" style="width:100%;margin-top:8px" aria-label="化学方程式输入">
        <div class="row" style="gap:6px;margin-top:8px">
          <button type="button" class="primary" data-a="kit-chem-balance">立即配平</button>
          <button type="button" data-a="kit-eq-preset" data-eq="Fe + O2 -> Fe2O3">Fe+O₂</button>
          <button type="button" data-a="kit-eq-preset" data-eq="Cu + HNO3 -> Cu(NO3)2 + NO + H2O">Cu+稀HNO₃</button>
          <button type="button" data-a="kit-eq-preset" data-eq="C2H5OH + O2 -> CO2 + H2O">乙醇燃烧</button>
        </div>
        <div id="kit-eq-out" class="toolkit-result">点击“立即配平”查看各物质化学计量数。</div>
      </section>
      <section class="toolkit-card">
        <h3>摩尔质量 Mᵣ 与物质的量速算</h3>
        <p class="mu">支持结晶水合物与括号，例如 <code>CuSO4·5H2O</code>、<code>Ca(OH)2</code>、<code>CH3COOH</code></p>
        <div class="row" style="gap:6px;margin-top:8px">
          <input id="chem-mr-formula" value="CuSO4·5H2O" style="flex:1;min-width:130px" aria-label="化学式">
          <input id="chem-mr-mass" type="number" step="any" value="25" style="width:90px" aria-label="质量克数">
          <span>g</span>
          <button type="button" class="primary" data-a="kit-mr-calc">计算</button>
        </div>
        <div id="kit-mr-out" class="toolkit-result">输入化学式与质量，自动算 Mᵣ、摩尔数 n 与标况/室温气体体积。</div>
      </section>
      <section class="toolkit-card">
        <h3>溶液 pH / 弱酸 Kₐ / 缓冲液计算</h3>
        <div class="row" style="gap:6px;margin-top:8px">
          <select id="ph-mode" aria-label="酸碱计算类型">
            <option value="strong_acid">强酸 [H⁺] = c (mol/L)</option>
            <option value="strong_base">强碱 [OH⁻] = c (mol/L)</option>
            <option value="weak_acid">一元弱酸 (输入 c 与 Kₐ)</option>
            <option value="buffer">缓冲溶液 (输入 [A⁻]/[HA] 与 pKₐ)</option>
          </select>
        </div>
        <div class="row" style="gap:6px;margin-top:8px">
          <label style="font-size:12.5px">浓度/比值 <input id="ph-c" type="number" step="any" value="0.01" style="width:95px"></label>
          <label style="font-size:12.5px">Kₐ 或 pKₐ <input id="ph-ka" type="number" step="any" value="1.8e-5" style="width:105px"></label>
          <button type="button" class="primary" data-a="kit-ph-calc">算 pH</button>
        </div>
        <div id="kit-ph-out" class="toolkit-result">25°C 下自动求 pH、pOH 与 [H⁺]。</div>
      </section>
    </div>`;
  }

  function periodicView() {
    const sel = ELEMENTS.find(x => x[0] === selectedElemZ) || ELEMENTS[5];
    const gridCells = ELEMENTS.map(el =>
      `<button type="button" class="pt-cell cat-${el[5]} ${el[0] === sel[0] ? 'is-selected' : ''}" style="grid-column:${el[3]};grid-row:${el[4]}" data-a="kit-pt-pick" data-z="${el[0]}"><span>${el[0]}</span><b>${el[1]}</b><small>${el[2]}</small></button>`
    ).join('');
    return `<section class="panel">
      <div class="panel-heading"><h2>交互式元素周期表 (UEC 高频重点)</h2><span class="muted">点击任意元素查看电子排布与考点</span></div>
      <div class="ptable-scroll"><div class="ptable-grid">${gridCells}</div></div>
      <div class="toolkit-result" id="kit-pt-detail">
        <b>${sel[0]} · ${sel[1]}（${sel[2]}）</b> · 相对原子质量：${sel[6]} · 电子排布：<code>${sel[7]}</code> · 电负性：${sel[8]}
        <p style="margin:6px 0 0"><b>统考高频考点：</b>${sel[9]}</p>
      </div>
    </section>
    <section class="panel">
      <div class="panel-heading">
        <h2>化学检验与鉴别速查</h2>
        <div class="row" style="gap:6px">
          <button type="button" class="${chemTestView === 'organic' ? 'on' : ''}" data-a="kit-chem-test" data-mode="organic">高三有机官能团鉴别</button>
          <button type="button" class="${chemTestView === 'ions' ? 'on' : ''}" data-a="kit-chem-test" data-mode="ions">常见离子沉淀与显色</button>
        </div>
      </div>
      <div class="note-v2-table-wrap"><table class="note-v2-table">
        ${chemTestView === 'organic'
          ? `<thead><tr><th>官能团/类别</th><th>常用试剂</th><th>典型现象</th><th>考场避坑</th></tr></thead><tbody>${ORGANIC_TESTS.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`).join('')}</tbody>`
          : `<thead><tr><th>离子</th><th>检验现象与关键细节</th></tr></thead><tbody>${ION_TESTS.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td></tr>`).join('')}</tbody>`}
      </table></div>
    </section>`;
  }

  function gametes(g) {
    if (g.length === 2) return [g[0], g[1]];
    if (g.length === 4) return [g[0] + g[2], g[0] + g[3], g[1] + g[2], g[1] + g[3]];
    throw new Error('请输入 2 个字母（单杂交如 Aa）或 4 个字母（双杂交如 AaBb）');
  }

  function normGenotype(a, b) {
    if (a.length === 1) return [a, b].sort((x, y) => x.toLowerCase().localeCompare(y.toLowerCase()) || x.localeCompare(y)).join('');
    const p1 = [a[0], b[0]].sort((x, y) => x.localeCompare(y)).join('');
    const p2 = [a[1], b[1]].sort((x, y) => x.localeCompare(y)).join('');
    return p1 + p2;
  }

  function renderPunnettHtml(p1Raw, p2Raw) {
    const p1 = String(p1Raw || 'Aa').trim(), p2 = String(p2Raw || 'Aa').trim();
    if (p1.length !== p2.length || ![2, 4].includes(p1.length)) return '<p class="wa">父母本基因型长度需一致（同为2字母如 Aa，或同为4字母如 AaBb）。</p>';
    const g1 = gametes(p1), g2 = gametes(p2);
    const counts = {}, pheno = {};
    const rows = g1.map(x => `<tr><th>${esc(x)}</th>${g2.map(y => {
      const geno = normGenotype(x, y);
      counts[geno] = (counts[geno] || 0) + 1;
      const ph = geno.length === 2
        ? (/[A-Z]/.test(geno) ? '显性[A_]' : '隐性[aa]')
        : ((/[A-Z]/.test(geno.slice(0, 2)) ? 'A_' : 'aa') + (/[A-Z]/.test(geno.slice(2, 4)) ? 'B_' : 'bb'));
      pheno[ph] = (pheno[ph] || 0) + 1;
      return `<td><code>${esc(geno)}</code></td>`;
    }).join('')}</tr>`).join('');
    const total = g1.length * g2.length;
    return `<table class="punnett-table"><thead><tr><th>亲本配子</th>${g2.map(y => `<th>${esc(y)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>
      <p style="margin-top:8px"><b>基因型比例（共 ${total} 格）：</b>${Object.entries(counts).map(([k, v]) => `${k}: ${v}/${total}`).join(' · ')}</p>
      <p><b>表现型比例：</b>${Object.entries(pheno).map(([k, v]) => `${k}: ${v}/${total}`).join(' · ')}</p>`;
  }

  function bioView() {
    const q = bioQuery.trim().toLowerCase();
    const hits = BIO_TERMS.filter(([zh, en, desc]) => !q || zh.toLowerCase().includes(q) || en.toLowerCase().includes(q) || desc.toLowerCase().includes(q));
    return `<div class="toolkit-grid">
      <section class="toolkit-card">
        <h3>孟德尔遗传棋盘 (Punnett Square)</h3>
        <p class="mu">输入单杂交（如 <code>Aa</code> × <code>aa</code>）或双杂交（如 <code>AaBb</code> × <code>AaBb</code>）</p>
        <div class="row" style="gap:6px;margin-top:8px">
          <input id="bio-p1" value="AaBb" style="width:90px" aria-label="亲本1基因型">
          <span>×</span>
          <input id="bio-p2" value="AaBb" style="width:90px" aria-label="亲本2基因型">
          <button type="button" class="primary" data-a="kit-punnett-calc">生成棋盘</button>
          <button type="button" data-a="kit-punnett-preset" data-p1="Aa" data-p2="Aa">Aa×Aa</button>
        </div>
        <div id="kit-punnett-out" class="toolkit-result">${renderPunnettHtml('AaBb', 'AaBb')}</div>
      </section>
      <section class="toolkit-card">
        <h3>生物高频中英术语速查</h3>
        <input id="bio-term-q" value="${esc(bioQuery)}" placeholder="搜索中文/英文术语，如 ATP、Meiosis、免疫" style="width:100%;margin-top:8px" aria-label="搜索生物术语">
        <div id="kit-bio-terms" style="margin-top:10px;max-height:360px;overflow-y:auto">
          ${hits.map(([zh, en, desc]) => `<div style="padding:7px 0;border-bottom:1px solid var(--ed-border)"><b>${esc(zh)}</b> <small class="mu">${esc(en)}</small><p style="margin:2px 0 0;font-size:13px">${esc(desc)}</p></div>`).join('') || '<p class="mu">未找到匹配术语</p>'}
        </div>
      </section>
    </div>`;
  }

  function whiteboardView() {
    return `<section class="panel whiteboard-workspace"><div class="panel-heading"><div><h2>给思路一张白纸</h2><p class="muted">${esc(contextText())} · ${ctx ? '本节草稿与其他科目独立保存' : '独立自由草稿'}</p></div><div class="row"><span id="board-save-status" role="status">正在加载白板…</span><button data-a="tool-board-export">${I('download', 16)}导出草稿</button></div></div><div id="study-whiteboard"><div class="tool-loading">正在加载手绘工具…</div></div><p class="panel-note">草图用于个人思考，不作为审核通过的教材插图。草稿保存在本设备，并包含在完整学习备份中。</p></section>`;
  }

  async function mount() {
    const id = ++mountId;
    try {
      if (selected === 'graph') {
        css('vendor/jsxgraph/jsxgraph.css', 'jsxgraph-style');
        await loadScript('vendor/jsxgraph/jsxgraphcore.js');
        if (id !== mountId || !document.getElementById('jsx-board')) return;
        mountGraph();
      } else if (selected === 'whiteboard') {
        css('vendor/draw/whiteboard.css', 'excalidraw-style');
        window.EXCALIDRAW_ASSET_PATH = new URL('vendor/draw/', document.baseURI).href;
        const module = await import('../vendor/draw/whiteboard.js');
        if (id !== mountId || !document.getElementById('study-whiteboard')) return;
        const key = contextId(), initial = A.ensure() && S.studyTools.boards[key];
        lastScene = '';
        drawRoot = module.mountBoard(document.getElementById('study-whiteboard'), initial || null, scene => {
          const payload = JSON.stringify(scene);
          if (payload === lastScene) return;
          lastScene = payload;
          pendingSave = { key, scene };
          clearTimeout(saveTimer);
          saveTimer = setTimeout(flushBoard, 450);
        });
        window.studyBoardRoot = drawRoot;
        $('#board-save-status').textContent = initial ? '已恢复本地草稿' : '本地自动保存已开启';
      }
    } catch (error) {
      const el = $('#study-whiteboard') || $('#graph-controls');
      if (el) el.innerHTML = '<p class="tool-error">工具暂时无法加载。原笔记与学习记录不受影响。</p><button data-a="tool-retry">重试加载</button>';
      console.warn('Study tool unavailable', error.message);
    }
  }

  function flushBoard() {
    if (!pendingSave) return;
    const { key, scene } = pendingSave;
    pendingSave = null;
    S.studyTools.boards[key] = { ...scene, updatedAt: Date.now() };
    try {
      localStorage.setItem('uec27', JSON.stringify(S));
      if ($('#board-save-status')) $('#board-save-status').textContent = '已保存到本设备';
    } catch (_) {
      if ($('#board-save-status')) $('#board-save-status').textContent = '本地空间不足，请立即导出草稿';
      studyToast('白板尚未成功保存，请导出草稿后再离开。');
    }
  }

  function unmount() {
    ++mountId;
    clearTimeout(saveTimer);
    flushBoard();
    if (board) {
      JXG.JSXGraph.freeBoard(board);
      board = null;
      window.activeStudyGraph = null;
    }
    if (drawRoot) {
      drawRoot.unmount();
      drawRoot = null;
      window.studyBoardRoot = null;
    }
  }

  function mountGraph() {
    if (board) JXG.JSXGraph.freeBoard(board);
    const type = $('#graph-model').value, controls = $('#graph-controls');
    document.getElementById('jsx-board').innerHTML = '';
    const opts = {
      boundingbox: type === 'work' ? [-1, 12, 5, -10] : [-6, 8, 6, -6],
      axis: true, showCopyright: false, showNavigation: true, keepaspectratio: false,
      pan: { enabled: true }, zoom: { enabled: true, wheel: true }, keyboard: { enabled: true },
      defaultAxes: {
        x: { name: type === 'work' ? 'x / m' : 'x', withLabel: true, label: { position: 'rt', offset: [-30, 20] } },
        y: { name: type === 'work' ? 'Fₓ / N' : 'y', withLabel: true, label: { position: 'rt', offset: [18, -14] } }
      }
    };
    board = JXG.JSXGraph.initBoard('jsx-board', opts);
    window.activeStudyGraph = board;

    if (type === 'coordinates') {
      controls.innerHTML = '<h3>两点之间的关系</h3><p>拖动A、B，比较距离和斜率的变化。</p><div id="graph-result" class="graph-result" aria-live="polite"></div><p>距离总是非负。竖直线斜率不存在；A、B重合时不能确定唯一的直线。</p>';
      const a = board.create('point', [-2, 1], { name: 'A', size: 4, strokeColor: '#16826a', fillColor: '#16826a' });
      const b = board.create('point', [3, 4], { name: 'B', size: 4, strokeColor: '#5488c5', fillColor: '#5488c5' });
      board.create('line', [a, b], { strokeColor: '#16826a', strokeWidth: 2, visible: () => Math.hypot(a.X() - b.X(), a.Y() - b.Y()) > 1e-8 });
      const update = () => {
        const dx = b.X() - a.X(), dy = b.Y() - a.Y(), dist = Math.hypot(dx, dy);
        $('#graph-result').innerHTML = `<p>A(${a.X().toFixed(2)}, ${a.Y().toFixed(2)})</p><p>B(${b.X().toFixed(2)}, ${b.Y().toFixed(2)})</p><strong>距离 d = ${dist.toFixed(3)}</strong><p>${dist < 1e-8 ? '两点重合，不能确定唯一的直线。' : Math.abs(dx) < 1e-8 ? '竖直线：斜率不存在。' : '斜率 m = ' + (dy / dx).toFixed(3)}</p>`;
      };
      board.on('update', update);
      update();
      $('#graph-boundary').textContent = '平面直角坐标系，显示值按小数近似。竖直线、重合点须单独处理。';
    } else if (type === 'calculus') {
      const values = { a: 0.3, x0: 1.5, b: 2.5 };
      const f = x => values.a * x * x * x - 1.5 * x + 1;
      const df = x => 3 * values.a * x * x - 1.5;
      controls.innerHTML = `<h3>导数切线与定积分面积</h3><p>f(x)=ax³-1.5x+1，拖动 x₀ 与积分上限 b。</p>
        <label class="graph-slider">a<output id="out-a">${values.a}</output><input aria-label="参数a" data-calc="a" type="range" min="-1" max="1" step="0.1" value="${values.a}"></label>
        <label class="graph-slider">x₀<output id="out-x0">${values.x0}</output><input aria-label="切点x0" data-calc="x0" type="range" min="-2.5" max="2.5" step="0.1" value="${values.x0}"></label>
        <label class="graph-slider">上限b<output id="out-b">${values.b}</output><input aria-label="上限b" data-calc="b" type="range" min="0" max="3" step="0.1" value="${values.b}"></label>
        <div id="graph-result" class="graph-result" aria-live="polite"></div>`;
      board.create('functiongraph', [x => f(x)], { strokeColor: '#16826a', strokeWidth: 3 });
      board.create('integral', [[0, () => values.b], board.create('functiongraph', [x => f(x)], { visible: false })], { color: '#68ba9e', fillOpacity: 0.22 });
      const p = board.create('point', [() => values.x0, () => f(values.x0)], { name: 'P', size: 4, fixed: true });
      board.create('line', [p, [() => values.x0 + 1, () => f(values.x0) + df(values.x0)]], { strokeColor: '#d97706', strokeWidth: 2, dash: 2 });
      const update = () => {
        const area = 0.25 * values.a * Math.pow(values.b, 4) - 0.75 * Math.pow(values.b, 2) + values.b;
        $('#graph-result').innerHTML = `<strong>切线斜率 f'(${values.x0.toFixed(1)}) = ${df(values.x0).toFixed(3)}</strong><p>切点 P(${values.x0.toFixed(1)}, ${f(values.x0).toFixed(3)})</p><p>∫₀^${values.b.toFixed(1)} f(x)dx = ${area.toFixed(3)}</p>`;
      };
      controls.querySelectorAll('[data-calc]').forEach(inp => inp.addEventListener('input', () => {
        values[inp.dataset.calc] = Number(inp.value);
        $('#out-' + inp.dataset.calc).textContent = inp.value;
        board.update();
        update();
      }));
      update();
      $('#graph-boundary').textContent = '定积分取有向面积（x 轴下方为负）；求几何总面积时需按零点分段取绝对值。';
    } else if (type === 'wave') {
      const values = { A: 2, k: 1.5, phi: 0 };
      controls.innerHTML = `<h3>简谐波模型</h3><p>y = A sin(kx - φ)</p>
        <label class="graph-slider">振幅A<output id="out-A">${values.A}</output><input aria-label="振幅A" data-wave="A" type="range" min="0.5" max="4" step="0.5" value="${values.A}"></label>
        <label class="graph-slider">波数k<output id="out-k">${values.k}</output><input aria-label="波数k" data-wave="k" type="range" min="0.5" max="4" step="0.25" value="${values.k}"></label>
        <label class="graph-slider">初相φ<output id="out-phi">${values.phi}</output><input aria-label="初相phi" data-wave="phi" type="range" min="0" max="6.28" step="0.2" value="${values.phi}"></label>
        <div id="graph-result" class="graph-result" aria-live="polite"></div>`;
      board.create('functiongraph', [x => values.A * Math.sin(values.k * x - values.phi)], { strokeColor: '#2563eb', strokeWidth: 3 });
      const update = () => {
        const lambda = (2 * Math.PI) / values.k;
        $('#graph-result').innerHTML = `<strong>波长 λ = 2π/k = ${lambda.toFixed(3)} m</strong><p>振幅 A = ${values.A} m</p>`;
      };
      controls.querySelectorAll('[data-wave]').forEach(inp => inp.addEventListener('input', () => {
        values[inp.dataset.wave] = Number(inp.value);
        $('#out-' + inp.dataset.wave).textContent = inp.value;
        board.update();
        update();
      }));
      update();
      $('#graph-boundary').textContent = '横轴为空间坐标 x (m)，波速 v = λf。';
    } else {
      const params = type === 'work' ? [['a', -3, 3, 1, .1], ['b', -6, 6, 2, .1]] : [['a', -3, 3, 1, .1], ['b', -5, 5, 0, .1], ['c', -5, 5, -2, .1]];
      const values = Object.fromEntries(params.map(([n, , , v]) => [n, v]));
      controls.innerHTML = `<h3>${type === 'work' ? '线性变力模型' : '二次函数模型'}</h3><p>${type === 'work' ? 'Fₓ=ax+b，位移从0到4 m。' : 'y=ax²+bx+c，拖动参数观察顶点与实根。'}</p>${params.map(([n, min, max, v, step]) => `<label class="graph-slider">${n}<output id="out-${n}">${v}</output><input aria-label="参数${n}" data-graph-param="${n}" type="range" min="${min}" max="${max}" step="${step}" value="${v}"></label>`).join('')}<div id="graph-result" class="graph-result" aria-live="polite"></div>`;
      board.create('functiongraph', [x => values.a * x * (type === 'work' ? 1 : x) + values.b * (type === 'work' ? 1 : x) + (values.c || 0)], { strokeColor: '#16826a', strokeWidth: 3 });
      if (type === 'work') board.create('polygon', [[0, 0], [0, () => values.b], [4, () => 4 * values.a + values.b], [4, 0]], { fillColor: '#68ba9e', fillOpacity: .18, borders: { strokeOpacity: 0 }, vertices: { visible: false }, hasInnerPoints: false });
      const update = () => {
        const { a, b, c } = values;
        let html;
        if (type === 'work') html = `<strong>功 W = ${(8 * a + 4 * b).toFixed(2)} J</strong><p>W = ∫₀⁴(ax+b) dx = 8a+4b</p><p>横轴上方取正，下方取负；并非总取面积绝对值。</p>`;
        else if (Math.abs(a) < 1e-10) html = `<strong>a=0：已不是二次函数</strong><p>${Math.abs(b) < 1e-10 ? (Math.abs(c) < 1e-10 ? '恒等为0：所有实数都是零点。' : '非零常值函数：没有零点。') : '一次函数，零点 x = ' + (-c / b).toFixed(3)}</p>`;
        else {
          const disc = b * b - 4 * a * c;
          html = `<strong>判别式 Δ = ${disc.toFixed(3)}</strong><p>顶点 (${(-b / (2 * a)).toFixed(3)}, ${(c - b * b / (4 * a)).toFixed(3)})</p><p>${disc < -1e-10 ? '无实根' : Math.abs(disc) < 1e-10 ? '两个相等实根 x = ' + (-b / (2 * a)).toFixed(3) : '实根 ' + ((-b - Math.sqrt(disc)) / (2 * a)).toFixed(3) + '、' + ((-b + Math.sqrt(disc)) / (2 * a)).toFixed(3)}</p>`;
        }
        $('#graph-result').innerHTML = html;
      };
      controls.querySelectorAll('[data-graph-param]').forEach(input => input.addEventListener('input', () => {
        values[input.dataset.graphParam] = Number(input.value);
        $('#out-' + input.dataset.graphParam).textContent = input.value;
        board.update();
        update();
      }));
      update();
      $('#graph-boundary').textContent = type === 'work' ? '位移沿x正向从0到4 m；只计算图示这一个力的功。若要用动能定理，还需合计其他各力的功。a的单位N/m，b的单位N。' : '参数可取a=0以观察降次；实根按判别式分类。图形会裁切到当前视窗，不表示定义域被裁成有限区间。';
    }
  }

  /* ------------------------------------------------------------------------ */
  /* Event Handlers                                                           */
  /* ------------------------------------------------------------------------ */

  document.addEventListener('click', ev => {
    const b = ev.target.closest('[data-a]');
    if (!b) return;
    const a = b.dataset.a;

    if (a === 'tool-tab') {
      selected = b.dataset.tool;
      A.ensure().toolTab = selected;
      save();
      render();
    } else if (a === 'tool-free-context') {
      ctx = null;
      A.ensure().toolContext = null;
      save();
      render();
    } else if (a === 'tool-retry') {
      unmount();
      render();
    } else if (a === 'tool-board-export') {
      flushBoard();
      const scene = S.studyTools.boards[contextId()] || { elements: [], appState: {}, files: {} };
      downloadStudyJSON({ type: 'excalidraw', version: 2, source: 'UEC-2027', ...scene }, 'uec-' + (ctx ? ctx.course + '-' + ctx.section : 'free') + '-draft.excalidraw');
    } else if (a === 'kit-chem-balance') {
      try {
        const res = balanceEquation($('#chem-eq-in').value);
        $('#kit-eq-out').innerHTML = `<p style="font-size:16px">${res.lhs} → ${res.rhs}</p><small class="mu">系数比：${res.coeffs.join(' : ')}</small>`;
      } catch (err) {
        $('#kit-eq-out').innerHTML = `<span class="wa">${esc(err.message)}</span>`;
      }
    } else if (a === 'kit-eq-preset') {
      $('#chem-eq-in').value = b.dataset.eq;
      const res = balanceEquation(b.dataset.eq);
      $('#kit-eq-out').innerHTML = `<p style="font-size:16px">${res.lhs} → ${res.rhs}</p><small class="mu">系数比：${res.coeffs.join(' : ')}</small>`;
    } else if (a === 'kit-mr-calc') {
      try {
        const { mass, breakdown } = calcMolarMass($('#chem-mr-formula').value);
        const g = Number($('#chem-mr-mass').value) || 0;
        const n = g / mass;
        $('#kit-mr-out').innerHTML = `<strong>Mᵣ = ${mass.toFixed(3)} g/mol</strong><p>组成：${esc(breakdown.join(' + '))}</p><p>n = ${n.toFixed(4)} mol · 标况(STP)气体 = ${(n * 22.4).toFixed(3)} L · 室温(RTP) = ${(n * 24.0).toFixed(3)} L</p>`;
      } catch (err) {
        $('#kit-mr-out').innerHTML = `<span class="wa">${esc(err.message)}</span>`;
      }
    } else if (a === 'kit-ph-calc') {
      const mode = $('#ph-mode').value, c = Number($('#ph-c').value), ka = Number($('#ph-ka').value);
      if (!(c > 0)) { $('#kit-ph-out').innerHTML = '<span class="wa">浓度或比值必须大于 0</span>'; return; }
      let h = 1e-7, pH = 7;
      if (mode === 'strong_acid') { h = c; pH = -Math.log10(h); }
      else if (mode === 'strong_base') { const pOH = -Math.log10(c); pH = 14 - pOH; h = Math.pow(10, -pH); }
      else if (mode === 'weak_acid') {
        if (!(ka > 0)) { $('#kit-ph-out').innerHTML = '<span class="wa">Kₐ 必须大于 0</span>'; return; }
        h = (-ka + Math.sqrt(ka * ka + 4 * ka * c)) / 2;
        pH = -Math.log10(h);
      } else {
        pH = ka + Math.log10(c);
        h = Math.pow(10, -pH);
      }
      $('#kit-ph-out').innerHTML = `<strong>pH = ${pH.toFixed(3)}</strong> · pOH = ${(14 - pH).toFixed(3)} · [H⁺] = ${h.toExponential(3)} mol/L`;
    } else if (a === 'kit-pt-pick') {
      selectedElemZ = Number(b.dataset.z) || 6;
      render();
    } else if (a === 'kit-chem-test') {
      chemTestView = b.dataset.mode || 'organic';
      render();
    } else if (a === 'kit-punnett-calc') {
      $('#kit-punnett-out').innerHTML = renderPunnettHtml($('#bio-p1').value, $('#bio-p2').value);
    } else if (a === 'kit-punnett-preset') {
      $('#bio-p1').value = b.dataset.p1;
      $('#bio-p2').value = b.dataset.p2;
      $('#kit-punnett-out').innerHTML = renderPunnettHtml(b.dataset.p1, b.dataset.p2);
    } else if (a === 'kit-matrix-calc') {
      const ma = Number($('#mat-a').value) || 0, mb = Number($('#mat-b').value) || 0, mc = Number($('#mat-c').value) || 0, md = Number($('#mat-d').value) || 0;
      const det = ma * md - mb * mc;
      $('#kit-matrix-out').innerHTML = Math.abs(det) < 1e-10
        ? `<strong>det(A) = 0</strong>（奇异矩阵，无逆矩阵）`
        : `<strong>det(A) = ${det.toFixed(3)}</strong><br>A⁻¹ = [[${(md / det).toFixed(3)}, ${(-mb / det).toFixed(3)}], [${(-mc / det).toFixed(3)}, ${(ma / det).toFixed(3)}]]`;
    } else if (a === 'kit-vec-calc') {
      const u = $('#vec-u').value.split(/[,，\s]+/).map(Number), v = $('#vec-v').value.split(/[,，\s]+/).map(Number);
      if (u.length < 3 || v.length < 3 || u.some(Number.isNaN) || v.some(Number.isNaN)) {
        $('#kit-vec-out').innerHTML = '<span class="wa">请输入三个数字分量，如 1, 2, -1</span>';
        return;
      }
      const dot = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
      const cx = u[1] * v[2] - u[2] * v[1], cy = u[2] * v[0] - u[0] * v[2], cz = u[0] * v[1] - u[1] * v[0];
      const nu = Math.hypot(u[0], u[1], u[2]), nv = Math.hypot(v[0], v[1], v[2]);
      const deg = nu && nv ? (Math.acos(Math.max(-1, Math.min(1, dot / (nu * nv)))) * 180 / Math.PI).toFixed(2) + '°' : '-';
      $('#kit-vec-out').innerHTML = `<b>u·v = ${dot.toFixed(3)}</b> · 夹角 = ${deg}<br>u×v = (${cx.toFixed(3)}, ${cy.toFixed(3)}, ${cz.toFixed(3)})`;
    } else if (a === 'kit-si-calc') {
      const val = Number($('#si-val').value) || 0, kind = $('#si-kind').value;
      const map = {
        ev2j: `${val} eV = ${(val * 1.602176634e-19).toExponential(4)} J`,
        j2ev: `${val} J = ${(val / 1.602176634e-19).toExponential(4)} eV`,
        kmh2ms: `${val} km/h = ${(val / 3.6).toFixed(4)} m/s`,
        ms2kmh: `${val} m/s = ${(val * 3.6).toFixed(4)} km/h`,
        c2k: `${val} °C = ${(val + 273.15).toFixed(2)} K`,
        atm2pa: `${val} atm = ${(val * 101325).toFixed(1)} Pa`
      };
      $('#kit-si-out').textContent = map[kind] || '';
    }
  });

  document.addEventListener('input', ev => {
    if (ev.target.id === 'bio-term-q') {
      bioQuery = ev.target.value;
      const box = $('#kit-bio-terms');
      if (box) {
        const q = bioQuery.trim().toLowerCase();
        const hits = BIO_TERMS.filter(([zh, en, desc]) => !q || zh.toLowerCase().includes(q) || en.toLowerCase().includes(q) || desc.toLowerCase().includes(q));
        box.innerHTML = hits.map(([zh, en, desc]) => `<div style="padding:7px 0;border-bottom:1px solid var(--ed-border)"><b>${esc(zh)}</b> <small class="mu">${esc(en)}</small><p style="margin:2px 0 0;font-size:13px">${esc(desc)}</p></div>`).join('') || '<p class="mu">未找到匹配术语</p>';
      }
    }
  });

  document.addEventListener('change', ev => {
    if (ev.target.id === 'graph-model') mountGraph();
  });

  window.addEventListener('pagehide', flushBoard);
  window.StudyTools = {
    view, mount, unmount,
    setContext(value) { ctx = value; A.ensure().toolContext = value; save(); },
    setTab(value) { selected = VALID_TABS.includes(value) ? value : 'graph'; A.ensure().toolTab = selected; save(); },
    flushBoard, contextId,
    balanceEquation, calcMolarMass
  };
})();
