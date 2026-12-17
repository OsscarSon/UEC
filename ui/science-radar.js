/* 2017–2022 UEC Science Exam Radar (Physics 27ch, Chemistry 35ch, Biology 19ch). */
(() => {
  'use strict';

  const e = v => (window.esc
    ? window.esc(String(v ?? ''))
    : String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));

  const SUBJECT_META = {
    physics: {
      code: 'physics',
      registryId: 'phys',
      legacy: '物理',
      name: '物理',
      totalCh: 27,
      formatNote: '2020新制：卷一 30×1=30分 · 卷二甲部5题必答 + 乙部6选4共70分（基于 2017–2022 六年统考真题与官方答案统计）',
      externalUrl: 'https://uec-physics-answer.netlify.app/',
      externalLabel: '2005–2025 物理外部解析库 ↗'
    },
    chemistry: {
      code: 'chemistry',
      registryId: 'chem',
      legacy: '化学',
      name: '化学',
      totalCh: 35,
      formatNote: '2020新制：卷一 30×1=30分 · 卷二甲部A组4题 + B组探究1题必答 + 乙部三组各2选1共70分（基于 2017–2022 六年统考真题与官方答案统计）'
    },
    biology: {
      code: 'biology',
      registryId: 'bio',
      legacy: '生物',
      name: '生物',
      totalCh: 19,
      formatNote: '2020新制：卷一 30×1=30分 · 卷二甲部A组6题 + B组探究1题必答 + 乙部社会议题2选1共70分（基于 2017–2022 六年统考真题与官方答案统计）'
    }
  };

  const CODE_MAP = {
    phys: 'physics',
    physics: 'physics',
    物理: 'physics',
    chem: 'chemistry',
    chemistry: 'chemistry',
    化学: 'chemistry',
    bio: 'biology',
    biology: 'biology',
    生物: 'biology'
  };

  const TIER_INFO = {
    S: { badge: 'S级 · 必抢大户', tone: 'hot', barPct: 96 },
    A: { badge: 'A级 · 高频稳拿', tone: 'amber', barPct: 74 },
    B: { badge: 'B级 · 中频轮考', tone: 'blue', barPct: 48 },
    C: { badge: 'C级 · 低频防雷', tone: 'muted', barPct: 22 }
  };

  function ch(chNum, tier, years, p1, p2, focus, pitfall) {
    const hasP2 = p2 !== '0题' && !String(p2).includes('(渗透)');
    return { ch: chNum, tier, years, p1, p2, hasP2, focus, pitfall };
  }

  const DATA = {
    physics: {
      chapters: [
        ch(1, 'C', '3/6年', '0–1题', '0–1题(渗透)', '极少独立命题，主要渗透在2020–2022年卷二B组探究题的实验评价与物理模型分析中。', '探究题文字评价未扣紧控制变量或实验原理导致失分。'),
        ch(2, 'B', '4/6年', '0–1题', '0–1题', '卷一考物理量量纲运算；卷二B组探究题或力学实验考坐标轴选取、斜率截距意义及误差分析。', '坐标图未标物理量与单位、斜率未取大跨度、漏答系统误差。'),
        ch(3, 'A', '6/6年', '1–2题', '1–2题(多综合)', '卷一考 s-t 图像判别与竖直上抛；卷二常与牛顿定律捆绑考斜面匀变速运动及汽车制动距离。', '运动分段时初末速度正负号混淆，或漏判减速至零后静止。'),
        ch(4, 'S', '6/6年', '1–2题', '1–2题', '卷一考静/动摩擦力方向与升降机超失重；卷二必考斜面多力平衡、受力图及连接体加速度计算。', '受力图漏画支持力或摩擦力方向画反，静摩擦与滑动摩擦混淆。'),
        ch(5, 'B', '4/6年', '1题', '0–1题', '卷一考三力平衡方向判断与三角支架力矩；卷二考不均匀杆或跳板在双支点上的力矩平衡方程 ∑M=0。', '力臂未取垂直距离，或支点反作用力方向（向上/向下）判断错。'),
        ch(6, 'A', '6/6年', '1–2题', '1–2题', '卷一考平抛、斜抛动能、卫星速度比与天体重力；卷二考竖直圆轨道临界速度、视重及平抛射程。', '圆周最高/最低点向心力 mg 与支持力正负号列反，视重概念错。'),
        ch(7, 'S', '6/6年', '1–2题', '2–3题', '卷一考斜面重力瞬时功率与抛体落地速率；卷二高频考功能原理、弹簧弹性势能及机械能效率。', '漏算摩擦力做的负功 Wf，或误将机械能守恒套用至非弹性碰撞。'),
        ch(8, 'A', '6/6年', '1题', '1–2题', '卷一考动量变化求净力与 p-t 图像；卷二考反冲、子弹冲击摆、火箭推力及弹簧碰撞共速/弹性碰撞。', '碰撞后速度方向未设正方向导致漏负号，弹性碰撞动能检验漏算。'),
        ch(9, 'C', '1/6年', '0题', '0–1题(渗透)', '静力矩归入第5章后，刚体转动在2017–2022年极少独立出题，仅2022年卷二实验误差提及部分势能转转动动能。', '实验误差分析中忽略钢球转动动能占用了重力势能。'),
        ch(10, 'B', '4/6年', '1题', '0–1题', '卷一考弹簧振子最大速度比、最高点回复力及单摆等时性；卷二考简谐振动能量图与振动方程。', '混淆单摆周期与振幅关系，或误把最大位移当平衡位置算速度。'),
        ch(11, 'B', '4/6年', '1题', '0–1题', '卷一考U形管液柱密度比、小孔流速与气球浮力；卷二考水油双层浮力平衡、阿基米德失重及伯努利方程。', '伯努利方程漏计高度或截面连续性方程 A₁v₁ = A₂v₂ 计算错误。'),
        ch(12, 'C', '3/6年', '1题', '0题', '仅在卷一出现，考过利用杠杆测肥皂液表面张力系数、熔沸点表判物态及胡克定律弹簧波速变化。', '测表面张力时漏乘液膜内外两面周长（系数2），导致结果差一倍。'),
        ch(13, 'A', '5/6年', '0–1题', '1题', '卷一考受热 θ-t 图像求熔化热与比热；卷二甲部常考冰熔化潜热测量、热平衡方程及热损失估算。', '混合热平衡漏算量热器铜杯吸放热，或冰融化后升温温差 ΔT 算错。'),
        ch(14, 'C', '2/6年', '1题', '0题', '仅2021与2022年卷一出现，分别考串联复合金属棒稳态热传导求界面温度，及保温金属棒热流率 dQ/dt-x 图像。', '误以为稳态热传导中热流率随距离衰减，实则各截面热流率恒定。'),
        ch(15, 'B', '4/6年', '1–2题', '0–1题', '卷一考U形管水银柱封闭气柱、等容温度计及放气摩尔数；卷二考气压锅等容升温排气压强与温度。', '气体温度未从 °C 换算为开尔文 K，或气压漏加/减大气压强。'),
        ch(16, 'A', '6/6年', '1–2题', '0–1题', '卷一考热力学过程图与分子撞击频率；卷二考理想气体微观假设、方均根速率及 p-T/V-T 图做功与内能。', '单/双原子气体内能系数 3/2 与 5/2 混淆，热力学第一定律正负号错。'),
        ch(17, 'S', '6/6年', '1–2题', '1–2题', '卷一考波形图、波方程与多普勒效应；卷二考质点振动速度、弦驻波与谐音、空气柱共振及光声效应探究。', '波动方程 t 与 x 项正负号判断传播方向错误，弦驻波节点数混淆。'),
        ch(18, 'A', '5/6年', '1–2题', '1题', '卷一考光导管全反射与多层介质光速；卷二考平面镜光路、球体折射全反射、玻璃砖视深偏移及水下全反射。', '视深公式实深/视深颠倒，或全反射临界角公式 sinC=1/n 用错介质。'),
        ch(19, 'S', '6/6年', '1–2题', '1–2题', '卷一考三棱镜最小偏向角、放大镜视角及透镜成像；卷二必考透镜+平面/凹面镜二次成像、三棱镜偏向角及焦距探究。', '组合光具二次成像时虚物/虚像距 u, v 正负号代错，光路图缺箭头。'),
        ch(20, 'B', '5/6年', '1题', '0–1题', '卷一考双缝相干条件、水下条纹与光栅/DVD干涉；卷二考牛顿环及空气楔薄膜干涉求厚度与条纹数。', '漏计半波损失导致亮暗纹条件颠倒，或第 n 条暗纹级数 m 未减 1。'),
        ch(21, 'A', '6/6年', '1–2题', '1–2题', '卷一考等电位线、点电荷合场强与电容串并联；卷二考带电微粒电场平衡、电势能做功、静电平衡及插入电介质。', '场强矢量合成漏判方向，电容串联电荷等而并联电压等的关系混淆。'),
        ch(22, 'A', '5/6年', '1–2题', '0–1题', '卷一考基尔霍夫方程、电桥、滑动变阻器及灯泡烧毁；卷二考多回路方程、惠斯通电桥及含电容混联电路。', '漏算电源内阻 r 压降，或含电容器支路稳态时未作断路处理。'),
        ch(23, 'S', '6/6年', '1–2题', '1–2题', '卷一考安培力、平行导线合力及地磁场偏转；卷二高频考带电粒子先电场加速/偏转再进磁场圆周运动与漂移速度。', '弗林明左手定则中负电荷（电子）电流方向未取反，圆轨迹几何夹角算错。'),
        ch(24, 'S', '6/6年', '1–3题', '1–2题', '卷一考楞次定律、变压器、RC 电路及感应电流图像；卷二考导轨切割磁感线平衡/收尾速度及 RLC 串联交流电。', '交流电峰值与有效值 √2 换算遗漏，或切割磁感线回路等效电阻算错。'),
        ch(25, 'S', '6/6年', '2–3题', '1题', '卷一考光电效应、能级跃迁、布拉格衍射与德布罗意波长；卷二考光电效应 I-V 曲线、量子产率及玻尔氢原子能级。', '电子伏特 eV 未乘 1.6×10⁻¹⁹ 化为焦耳，光电产率百分比方向除反。'),
        ch(26, 'A', '6/6年', '1–2题', '1题', '卷一考核反应分类、半衰期图与 α 散射；卷二考衰变常量/剩余比例、质能亏损 Δmc² 及核反应堆裂变数。', '原子质量单位 u 换算 kg 或 MeV 精度错误，剩余与已衰变比值混淆。'),
        ch(27, 'C', '0–1/6年', '0–1题', '0题', '在2017–2022年真题中，卷二完全未出现本章大题，卷一亦极少出现（属低频边缘章节）。', '若遇质速/质能或时间膨胀概念题，易混淆静质量与动质量公式。')
      ],
      combos: [
        { chapters: [4, 3, 7], title: '斜面/滑道动力学与能量综合大题', pattern: '如 2017 Q3 斜面恒力拉动与撤力减速、2018 Q3 汽车下斜坡制动、2021 Q6/Q7 斜面摩擦与圆弧滑道。', strategy: '先画完整受力图列 ∑F=ma 求加速度或动摩擦系数，再用运动学公式或功能原理 ΔEp = ΔEk + Wf 相互验算返回速度或阻力做功。' },
        { chapters: [6, 7, 8], title: '竖直圆弧、弹簧弹射、冲击摆与平抛综合题', pattern: '如 2019 Q8 荡藤索过河、2020 Q7 子弹冲击摆与 Q8 圆轨道弹簧、2021 Q8 滑块平板车弹性碰撞、2022 Q6 过山车与 Q8 斜面弹簧。', strategy: '区分“瞬间碰撞/弹开”用动量守恒、“摆动/滑行过程”用机械能守恒；竖直圆弧最高点临界速率取 √(Rg)，最低点求视重需列 R - mg = mv²/r。' },
        { chapters: [21, 23, 6], title: '带电粒子在电场加速/偏转与有界磁场圆周运动', pattern: '如 2020 Q10 加速轰击金核、2021 Q9 电场类平抛+磁场圆周打板、2022 Q10 加速后垂直进入有限宽磁场求偏转角。', strategy: '电场加速用动能定理 qV = ½mv²（偏转分 x, y 轴类平抛）；进磁场后由 Bqv = mv²/r 求半径，画圆弧几何三角形求偏离位移 d = r - √(r² - L²) 及偏转角。' },
        { chapters: [24, 22, 4], title: '导轨切割磁感线、电路与牛顿平衡/收尾速度', pattern: '如 2017 Q8 导轨匀速与往复交流、2021 Q10 倾斜导轨下滑、2022 Q11 恒力拉动并联电阻回路。', strategy: '将切割磁感线的金属棒视为内阻 r 的电源，先算等效外电阻 R_T 再用 I = Blv/(R_T + r)；达最大/匀速时受力平衡 mgsinθ = BIL（或 F = BIL），也可用 Fv = I²R_T\' 验算。' },
        { chapters: [18, 19], title: '液体折射视深/全反射与透镜组合二次成像', pattern: '如 2017 Q2 介质球折射+透镜凹面镜、2018 Q1 烧杯注液+凸透镜测焦距、2019 Q7 凹面镜凸透镜重叠成像、2022 Q2b 平面镜辅助测凸透镜焦距。', strategy: '光经液体折射形成虚像作为透镜新物点时，需精确加减液面到透镜的几何距离；二次成像光线反向穿过透镜需严格区分虚物（u<0）与虚像（v<0）正负号。' }
      ],
      rules: [
        { title: '单位换算与常数规范：严禁混用非 SI 单位与自设 g 值', detail: '代入计算前必须将 cm、g、eV、μF、°C 化为国际单位（除非题目另有指定如 10 m·s⁻²，一律取卷首给定的 9.8 m·s⁻²）；最终数值必须带标准单位，矢量结果（速度、加速度、场力）须注明方向。' },
        { title: '矢量正负号与光学符号约定：先定义正方向再代公式', detail: '碰撞动量守恒与电场合成均需先明确正方向再代入带正负号的数值；透镜公式 1/u + 1/v = 1/f 中，虚像像距与虚物物距（如 u₂ = -20 cm、v′ = -10 cm）必须带负号代入。' },
        { title: '作图与实验探究题（B组）：图线要素与物理意义缺一不可', detail: '2020 年改制后卷二必考探究题与图像题：受力图须标明分力符号（mgsinθ、mgcosθ、FN、fk）；光路图须画法线、光线箭头与虚像延长虚线；坐标图求斜率须取跨越大部分图线的两点计算 Δy/Δx 并解释斜率与截距的物理意义。' },
        { title: '高频公式前提与边界条件：警惕“隐含常数”与“级数减1”陷阱', detail: '牛顿环第 50 条暗纹因中心暗纹对应 m=0 故代入 m=49；空气楔上下表面存在半波损失，亮纹公式为 2L = (m - ½)λ 且总条纹数需在间距数上 +1；光电产率百分比、核反应堆效率（总功率 = 输出功率/效率）及碰撞二次方程原速度解取舍均须在步骤中写明。' }
      ]
    },
    chemistry: {
      chapters: [
        ch(1, 'C', '3/6年', '0题', '0–1题(渗透)', '极少独立命题，主要渗透在2020–2022年卷二B组探究题的实验设计、控制变量与分离技术中。', '探究题实验步骤逻辑不严密，或漏写实验现象对比导致失分。'),
        ch(2, 'C', '4/6年', '0–1题', '0–1题(渗透)', '极少独立命题，主要渗透在水的氢键与极性、溶液配制、电解水以及化学定量单位与摩尔体积换算中。', '水的离子积/氢键性质及气体摩尔体积 STP/RTP 数值混淆，单位遗漏。'),
        ch(3, 'C', '4/6年', '1–2题', '0题', '卷一考质量守恒定律、平均相对原子质量计算式、同位素及粒子质子/中子/电子数比较。', '混淆原子质量单位与相对原子质量，自由基电子数算错。'),
        ch(4, 'S', '6/6年', '1–3题', '1–2题', '卷一考过量反应物、质量分数与经验式；卷二高频考多步反应、工业矿石纯度及溶液浓度配制换算。', '矿石或浓酸未除以纯度/质量百分比，化学方程式未配平。'),
        ch(5, 'A', '6/6年', '1–2题', '0–1题', '卷一考电子云几率、轨道/能层电子排布规则；卷二考原子/离子完整电子排布式与轨道表示式。', '过渡金属离子（如 Cu²⁺）先失 4s 电子易写错，3d 轨道未半/全满。'),
        ch(6, 'A', '6/6年', '1–2题', '1题', '卷一考电离能突跃判主族、同周期半径/电负性递变；卷二考短周期元素推断及周期表性质比较。', '离子半径比较忽略电子层数或核电荷数，第二电离能半反应状态错。'),
        ch(7, 'S', '6/6年', '2–3题', '1–2题', '卷一考极性/非极性键、晶体类型导电性；卷二必考路易斯电子式、配位共价键及氢键对沸点影响。', '路易斯结构漏画孤电子对或离子方括号电荷，配位键箭头方向画反。'),
        ch(8, 'S', '6/6年', '1–2题', '1–2题', '卷一考氧化态判断、氧化/还原性微粒及离子方程式配平；卷二渗透在卤素置换、金属与酸及电化学中。', '酸性/碱性介质氧化还原配平漏补 H⁺、OH⁻ 或 H₂O。'),
        ch(9, 'B', '5/6年', '1题', '0–1题', '卷一考 NaHCO₃/Na₂CO₃ 鉴别、NaOH 储存及 Na₂O₂ 用途；卷二考索尔维制碱法与钠氧化物推断。', '混淆 Na₂O 与 Na₂O₂ 化学式及水反应产物，漏写 CO₂ 除杂。'),
        ch(10, 'B', '5/6年', '1题', '0–1题', '卷一考 Mg 与氮/水反应及石灰石循环；卷二考 IIA 族碱土金属递变规律及炼铁助熔剂 CaCO₃ 反应。', 'IIA 族碳酸盐热稳定性与氢氧化物溶解度趋势记反，误把 Mg 当碱金属。'),
        ch(11, 'B', '4/6年', '1题', '0–1题', '卷一考 Al/Al(OH)₃ 两性及镁铝分离；卷二考电解铝土矿加冰晶石作用及 Al(OH)₃ 溶于过量碱。', 'Al(OH)₃ 与过量 NaOH 产物 NaAlO₂ 写错，误用氨水溶解 Al(OH)₃。'),
        ch(12, 'B', '4/6年', '1题', '0–1题', '卷一考 C/CO/CO₂ 转化与 SiO₂ 性质；卷二考 CO₂ 与 SiO₂ 晶体熔点差异、碳酸制硅酸及炼铁转化。', '干冰与二氧化硅晶体类型混淆，SiO₂ 与 NaOH 反应产物写错。'),
        ch(13, 'B', '5/6年', '1–2题', '0–1题', '卷一考浓/稀硝酸与金属还原产物、硝酸盐热分解；卷二考氨水碱理论、NH₃ 转化 HNO₃ 及磷矿计算。', '浓稀硝酸还原产物 NO₂ 与 NO 混淆，硝酸铵受热分解产物错。'),
        ch(14, 'B', '5/6年', '1题', '0–1题', '卷一考 SO₂/SO₃ 性质及 Cl₂ 与 SO₂ 混合漂白减弱；卷二考 SO₂ 氧化还原/漂白探究及硫酸转化链。', '忽略 SO₂ 漂白需有水参与，或忘写浓硫酸反应变稀后改放氢气。'),
        ch(15, 'A', '6/6年', '1题', '1题', '卷一考卤化氢沸点/酸性递变及 Cl⁻ 检验；卷二高频考 Cl₂ 制备除杂、CCl₄ 萃取及卤素氧化性探究。', '卤化氢 HF 因氢键沸点反常漏判，误以为 Cl₂ 通入 KI 会析出固态碘。'),
        ch(16, 'A', '6/6年', '1–2题', '1题', '卷一考 Fe²⁺/Fe³⁺ 除杂检验及催化剂；卷二考铜盐流程转化、Cu²⁺ 配合物形成原因及 Fe/Al 流程推断。', '配离子 [Cu(NH₃)₄]²⁺ 化学式漏写方括号或电荷，KSCN 现象错。'),
        ch(17, 'A', '6/6年', '1–2题', '1题', '卷一考理想气体条件、分压定律及气体摩尔质量密度计算；卷二常考连通器反应后总压及理想气体方程求 Mr。', '温度未换算为开尔文 K，R=8.314 时压强未化为 Pa 或体积未化 m³。'),
        ch(18, 'S', '6/6年', '2题', '1题', '卷一考溶解度、浓度受温度影响及拉乌尔定律；卷二高频考浓溶液稀释、饱和结晶析出与沸点升高计算。', '沸点升高 ΔTb = Kb·m 中质量摩尔浓度分母误代溶液质量而非溶剂质量。'),
        ch(19, 'A', '6/6年', '1–2题', '0–1题', '卷一考盖斯定律、键能算 ΔH 及燃烧热概念；卷二考标准生成热热化学方程式书写及反应热计算。', '键能算焓变正负号颠倒（反应物总键能减生成物），热化学方程式漏标状态。'),
        ch(20, 'A', '6/6年', '1–2题', '1题', '卷一考速率比、活化能与速率方程机理；卷二常考浓度-时间斜率图求消耗速率及实验数据推速率常数 k。', '速率常数 k 单位未随总反应级数变化，不同物质速率换算系数除反。'),
        ch(21, 'A', '6/6年', '1–2题', '1题', '卷一考勒夏特列原理与平衡曲线图；卷二高频考“三段式”求起始浓度或分压平衡常数 Kp 及最佳条件。', 'Kp 漏写单位或分压未用总压乘摩尔分数，固体物质误写入平衡常数。'),
        ch(22, 'S', '6/6年', '2–3题', '1–2题', '卷一考水的离子积 Kw、缓冲溶液及沉淀判断；卷二必考弱酸碱电离度、pH 计算、盐类水解及 Ksp 分步沉淀。', '忽略电离度近似前提，混合稀释后求离子积 Q 未重新计算总体积浓度。'),
        ch(23, 'A', '6/6年', '1题', '1题', '卷一考酸碱滴定与指示剂变色；卷二高频考布朗斯特/阿伦尼乌斯理论解释、滴定曲线选指示剂及等当点计算。', '弱酸强碱滴定误选甲基红，未能解释“指示剂变色时尚未达等当点”。'),
        ch(24, 'S', '6/6年', '1–2题', '1题', '卷一考金属腐蚀快慢及标准还原电位判氧化还原强弱；卷二高频考串联电解池、电镀及法拉第定律定量计算。', '串联电路各电极转移电子数未相等，电极反应式未按离子放电顺序写。'),
        ch(25, 'C', '4/6年', '1题', '0题', '仅在卷一出现，考核反应方程式粒子配平、半衰期剩余比例计算、α/β/γ 射线偏转及核稳定性概念。', '半衰期次数 n 算错（如剩余 1/16 误算为 8 次而非 4 次），忽略物理状态不影响放射性。'),
        ch(26, 'C', '5/6年', '0–1题', '0–1题(渗透)', '极少独立出题，主要渗透在有机大题首问中，考燃烧/质量百分比求实验式、相对密度/沸点法求分子式及同分异构体。', '求同分异构体时漏写顺反异构或重复计数，官能团类别判断不全。'),
        ch(27, 'C', '4/6年', '1题', '0–1题', '卷一考支链烷烃沸点比较与裂解；卷二考烷烃同分异构体结构简式与 IUPAC 系统命名，以及直链/支链沸点解释。', '主链碳数未按题目限制选取，IUPAC 命名取代基位号编号未取最小。'),
        ch(28, 'B', '5/6年', '1题', '0–1题', '卷一考马氏规则加成、制备卤代烃；卷二考顺反异构体绘制、烯烃与溴水褪色现象及高锰酸钾氧化产物。', '顺反异构体双键碳上基团画法不规范，烯烃与卤代烃试剂条件混淆。'),
        ch(29, 'C', '2/6年', '0–1题', '0题', '仅在个别年份卷一出现，考乙炔等碳氢化合物燃烧质量计算或混合烃含碳质量百分比计算。', '乙炔分子式与苯/苯乙烯实验式相同导致混算，炔烃加成比例漏算。'),
        ch(30, 'B', '5/6年', '1题', '0–1题', '卷一考苯环极性/共轭；卷二考苯与卤代烷傅克烷基化、甲苯硝化、侧链光照氯代及对二甲苯一氯代物推断。', '苯环催化卤代（FeCl₃）与侧链光照卤代（UV）条件颠倒。'),
        ch(31, 'B', '4/6年', '1题', '0–1题', '卷一考卤代烃制法及碳链增长；卷二考卤代烃在乙醇碱液（消去）与水溶液（水解）条件对比及格氏试剂反应。', '醇碱共热（消去得烯）与水碱共热（水解得醇）条件与产物写反。'),
        ch(32, 'S', '6/6年', '1–2题', '1–2题', '卷一考乙醇/二甲醚沸点及醇与钠反应；卷二必考一/二/三级醇氧化、碘仿反应、苯酚鉴别（FeCl₃/溴水）及结构推断。', '醇与酚和 NaOH 反应混淆（醇不与 NaOH 反应），碘仿反应基团条件记错。'),
        ch(33, 'A', '6/6年', '1–2题', '1题', '卷一考醛酮鉴别（斐林/托伦）及二糖/三糖分子式；卷二高频考乙醛/甲醛/丙酮鉴别、羟腈加成及沸点比较。', '醛酮与 HCN 加成后水解生成羟基酸漏写，Cu₂O 沉淀颜色或化学式写错。'),
        ch(34, 'S', '6/6年', '2–3题', '1–2题', '卷一考酯酸性水解同位素示踪、饱和 Na₂CO₃ 除杂；卷二高频考甲酸/乙酸鉴别、羧酸双分子缔合及酯/酰胺推断。', '蒸汽态羧酸双分子氢键缔合导致测得 Mr 翻倍未解释，甲酸含醛基漏判。'),
        ch(35, 'B', '4/6年', '1–2题', '0–1题', '卷一考单体与聚合物实验式对比、缩聚反应判断及硫化橡胶性质；卷二考加聚物单体反推及聚合方程式。', '聚合方程式漏写反应条件或端基括号外的聚合度 n，加聚与缩聚混淆。')
      ],
      combos: [
        { chapters: [22, 23, 4], title: '物理化学计算：离子平衡 + 酸碱滴定 + 沉淀平衡', pattern: '弱酸/弱碱电离度与 pH 计算、酸碱中和滴定曲线与指示剂选择、等当点盐类水解 pH 及 Ksp 分步沉淀分离（如 2019 Q1、2020 Q10/Q11、2021 Q10、2022 Q10/Q11）。', strategy: '分步写清电离方程式、等当点“总体积相加稀释”后的盐浓度，再用 Kb = Kw/Ka 求水解 [OH⁻]；指示剂必须对比等当点 pH 是否落在其变色范围内。' },
        { chapters: [32, 33, 34], title: '有机推断与鉴别：醇酚 + 醛酮 + 羧酸酯同分异构体', pattern: '由元素质量百分数或沸点升高推分子式，结合 NaOH、Na、托伦试剂、碘仿反应及 FeCl₃ 显色推断有机结构（如 2017 Q11/Q12、2019 Q5/Q11、2020 Q5/Q7、2022 Q7）。', strategy: '牢记特征试剂“四连击”：FeCl₃（紫，检酚）、托伦/斐林试剂（银镜/砖红，检醛基及甲酸）、I₂+NaOH（黄晶，检乙醇/2-醇/甲基酮）、K₂Cr₂O₇（橙变蓝绿，区分一/二级醇与三级醇）。' },
        { chapters: [6, 7, 12, 32, 34], title: '结构与熔沸点比较解释组合', pattern: '短周期元素推断、离子/原子/分子晶体熔沸点比较、甲醇/乙醇/乙醛/甲酸沸点差距解释（如 2017 Q10、2019 Q2/Q9/Q10、2020 Q1/Q8、2021 Q1、2022 Q3/Q4）。', strategy: '解释沸点必答“晶体类型/分子间作用力类型 + 范德华力/氢键强弱比较 + 破坏所需能量大小”；甲酸沸点高于乙醇源于双分子氢键缔合体。' },
        { chapters: [24, 8, 17, 4], title: '电化学定量、氧化还原与气体/化学计算', pattern: '串联电解池电极反应判断、气体体积与电镀金属质量计算、电解时间与电流计算（如 2017 Q8、2019 Q8、2021 Q2）。', strategy: '串联电路中各电极转移电子的物质的量 n(e⁻) 严格相等；计算气体体积前务必核对题目条件是 STP（22.4 L·mol⁻¹）还是 RTP（24.0 L·mol⁻¹）。' },
        { chapters: [15, 16, 11, 13, 14], title: '无机框图流程与 B 组实验探究组合', pattern: '金属/非金属框图推断（2018 Q4 铜盐、2020 Q9 硫氮酸、2021 Q9 铁盐氯气、2022 Q8 铝铁流程）及卤素萃取氧化性探究（2022 Q5）。', strategy: '熟背无机特征颜色与反应条件（Fe³⁺ + SCN⁻ 血红、Cu(OH)₂ + 过量氨水深蓝、炼铝加冰晶石作助熔剂）；探究题须结合表格数据从分子极性、次氯酸平衡等角度作答。' }
      ],
      rules: [
        { title: '化学方程式与路易斯结构：条件、配平与电荷缺一不可', detail: '有机反应条件（如浓硫酸、AlCl₃、UV、乙醇加热回流）与无机可逆/沉淀/气体符号要求严格；画路易斯结构（如 H₃O⁺、NH₄Cl、NaOH）必须标明外层孤电子对、离子方括号及正负电荷，配位键需用箭头或指定符号圈出。' },
        { title: '定性原因解释题：必须踩中“微观粒子/作用力”关键词', detail: '比较熔沸点须点明“范德华力/氢键/共价键/金属键 + 破坏作用力所需能量”；解释溶解性须点明“分子极性（相似相溶）”或“烃基阻碍氢键”；解释原子半径递变须同时写出“核电荷数增加”与“电子层数相同，对核外电子吸引力增强”。' },
        { title: '定量计算步骤：注意单位统一与反应物纯度/稀释体积', detail: '代入 PV = nRT 时必须将体积化为 m³、压强化为 Pa、温度化为 K；质量摩尔浓度（m）算沸点升高时分母是纯溶剂质量（kg）而非溶液总质量；浓酸或矿石须先乘/除以质量分数再计算。' },
        { title: '近似忽略与开放探究题：写明前提与完整实验三要素', detail: '求弱酸电离或难溶盐溶解度采用近似时，须写明“x（或 s）的值很小，计算时省略”；鉴别与探究题答案须包含“所用试剂 + 操作/分组对象 + 明确现象差异（如无变化 vs 白色沉淀/紫红色）”，缺少对比组现象会扣分。' }
      ]
    },
    biology: {
      chapters: [
        ch(1, 'A', '6/6年', '1–3题', '0–1题(渗透)', '卷一考水分子极性作用、多肽水解/脱水缩合计算及糖类脂质结构；卷二渗透于脂双层磷脂特性或饮食代谢。', '环形肽水解断裂键数算错，氨基酸 R 基原子数漏算主链碳氧。'),
        ch(2, 'S', '6/6年', '1–2题', '1–2题', '卷一考原核真核细胞对比、细胞器功能与跨膜运输；卷二必考细胞膜流动镶嵌模型绘图及细胞器协同分泌蛋白。', '画磷脂双层亲水头部与疏水尾部朝向画反，主被动运输耗能混淆。'),
        ch(3, 'S', '6/6年', '2–4题', '1–3题', '卷一考酶抑制剂类型、呼吸光合产物追踪；卷二高频考酶活性曲线（温度/pH/抑制剂）及光合呼吸过程与变量探究。', '混淆竞争性与非竞争性抑制剂机制，忽略糖酵解仅在细胞质基质进行。'),
        ch(4, 'C', '5/6年', '0–1题', '0–1题(渗透)', '卷一考细胞分化实质（基因选择性表达）与人体基本组织辨识；卷二偶考植物细胞分化对适应及免疫分化的意义。', '误以为细胞分化改变 DNA 序列或基因数目，或人体组织功能配对错。'),
        ch(5, 'B', '5/6年', '0–1题', '0–1题', '卷一考消化酶最适 pH 及胰管结扎影响；卷二考小肠绒毛与微绒毛吸收结构、氨基酸吸收途径及生酮/糖原代谢。', '误将氨基酸吸收途径写成乳糜管，或漏答胃酸与溶菌酶破坏微生物。'),
        ch(6, 'S', '6/6年', '2–6题', '0–1题', '卷一高频考血管血压流速、心脏瓣膜、血浆组织液淋巴流向、维管束及气孔开闭；卷二考根毛渗透吸水与凯氏带。', '淋巴回流血浆单向箭头误作双向，气孔保卫细胞 K⁺ 升高渗透压记反。'),
        ch(7, 'S', '6/6年', '3–6题', '1–2题', '卷一考内分泌负反馈、反射弧损毁、生长素曲线与肌节收缩；卷二必考突触传递、离子通道、激素调节或向光性实验。', '混淆神经纤维“双向传导”与突触“单向传递”，生长素漏答高浓度抑制。'),
        ch(8, 'A', '6/6年', '1–3题', '0–1题', '卷一考肾小管各段滤液成分变化、糖尿病成因与体温调节；卷二考下丘脑渗透压/体温双调节及肾小管主动重吸收探究。', '混淆肾小球滤过与肾小管重吸收作用，抗利尿激素靶细胞漏写肾小管。'),
        ch(9, 'A', '6/6年', '1–3题', '1题', '卷一考人工主被动免疫区分、过敏与排斥反应；卷二高频考体液免疫记忆细胞分化、抗体作用机制及疫苗社会议题。', '混淆免疫血清（被动）与疫苗（主动），二次免疫漏答记忆 B 细胞分化。'),
        ch(10, 'A', '5/6年', '1–4题', '1题', '卷一考种群 J/S 曲线、出生率死亡率与食物链能量/富集；卷二高频考碳氮循环图、能量传递 10% 原因及种群动态预测。', '能量递减漏答“呼吸消耗”或“未被全部摄食”，碳循环无机有机混淆。'),
        ch(11, 'B', '5/6年', '0–1题', '0–1题', '卷一考温室气体与威胁生物多样性的因素；卷二乙部常考塑料微粒生物富集、全球暖化及循环经济/环保议题辩证。', '混淆遗传多样性与物种多样性，社会议题评估未扣紧碳排或生物降解。'),
        ch(12, 'B', '5/6年', '1–3题', '0–1题', '卷一考被子植物双受精（胚与胚乳基因型）、月经周期激素与安全期；卷二偶考妊娠 hCG 激素浓度变化与验孕原理。', '双受精 1 个胚珠需 2 个精子常算错，胚乳核（3n）与合子（2n）混淆。'),
        ch(13, 'B', '4/6年', '1–2题', '0–1题', '卷一考有丝与减数分裂异同、DNA 数量曲线及染色体异常（XYY）成因；卷二偶考真核有丝分裂各期图示找错与改正。', '混淆着丝点分裂与同源染色体分离时期，DNA 数量曲线下降段判错。'),
        ch(14, 'S', '6/6年', '1–3题', '1题', '卷一考碱基互补计算、密码子表翻译与肺炎双球菌转化实验；卷二高频考同位素半保留复制离心实验及转录翻译突变。', '转录 DNA 模板链与 mRNA 配对 U/T 写错，半保留复制轻中重带比例算错。'),
        ch(15, 'S', '6/6年', '1–2题', '1题', '卷一考系谱图遗传方式排除与显隐性判断；卷二连续6年必考遗传图解（含不完全显性、共显性、基因互作或 ABO 血型）。', '遗传图解漏写亲代/配子/比例标注，系谱图排除伴 X/Y 依据不充分。'),
        ch(16, 'B', '4/6年', '0–2题', '0–1题', '卷一考质粒理想载体特性与限制酶识别序列；卷二考 DNA 重组技术操作步骤、PCR 扩增及基因编辑伦理议题。', '限制酶识别序列未找双向互补回文序列，重组漏写 DNA 连接酶或同种酶。'),
        ch(17, 'C', '5/6年', '0–1题', '0–1题', '卷一考双名法属名/种名亲缘判断与六界系统分类依据；卷二偶结合细胞器考二叉树式检索表编写及遗传多样性层次。', '误以为种加词相同即亲缘关系最近，编写检索表时分类特征未做到互斥。'),
        ch(18, 'A', '5/6年', '1–3题', '1题', '卷一考细菌与病毒结构差异、抗病毒/抗菌药物靶点及过滤实验；卷二考噬菌体 ³²P/³⁵S 标记、溶原循环与 HIV 逆转录增殖。', '误以为细菌可进行有丝分裂，混淆 ³²P（标记 DNA）与 ³⁵S（标记蛋白壳）。'),
        ch(19, 'A', '6/6年', '2–3题', '0–1题', '卷一考细胞色素 c 亲缘对比、内共生学说、物种隔离与基因频率计算；卷二常考现代演化论（变异+选择+隔离）解释演化。', '误用拉马克“用进废退”解释适应，漏答基因频率定向改变或生殖隔离。')
      ],
      combos: [
        { chapters: [2, 3, 6], title: '细胞代谢、酶与物质运输综合大题', pattern: '细胞器协同合成与分泌蛋白质（2018 Q6）、植物根部主动运输吸收离子与有氧呼吸供能（2021 Q1）、高温气孔关闭对光合速率影响（2022 Q2）。', strategy: '遇“主动运输速率变化”必答“需消耗 ATP，能量主要来自线粒体的有氧呼吸”；遇“高温光合下降”须同时答出“酶活性降低”与“气孔关闭导致 CO₂ 吸收不足”。' },
        { chapters: [14, 15, 19], title: '分子遗传、遗传定律与现代演化组合', pattern: '杂交推断基因型并结合现代演化概念解释性状淘汰或基因频率变化（2018 Q4/Q5、2019 Q5 野兔毛色、2020 Q6 鹦鹉羽色、2022 Q6 竹节虫基因型频率与演化）。', strategy: '遗传图解务必写全“亲代(P)、配子(G)、子代基因型、子代表现型及比例”；演化解释必踩三步逻辑：遗传变异/突变 → 自然选择存活繁殖 → 有利等位基因频率提高。' },
        { chapters: [7, 8, 3], title: '人体稳态、神经体液负反馈与呼吸供能', pattern: '下丘脑-脑垂体-靶器官负反馈（2017 Q3、2019 Q8）、渗透压与体温双调节（2018 Q3）、突触与离子通道镇痛（2017 Q8、2021 Q2）及 2022 B 组肾小管主动重吸收探究。', strategy: '负反馈须写清“升高时抑制下丘脑和脑垂体分泌；降低时抑制减弱并促进分泌”；突触题须区分“Ca²⁺ 通道关闭 → 突触小泡无法移动融合 → 抑制递质释放”。' },
        { chapters: [9, 18, 16], title: '免疫防线、病毒增殖与基因工程重组', pattern: '噬菌体侵染与基因重组（2018 Q10、2021 Q6）、重组活载体疫苗制作（2021 Q5）、疫苗体液免疫机制与病毒变异（2020 Q9、2022 Q3）。', strategy: '病毒增殖需点明“刺突识别宿主受体 → 包膜融合 → 逆转录酶合成病毒 DNA 整合入宿主”；抗体免疫必答“记忆 B 细胞再次受刺激后迅速增殖分化为浆细胞，产生大量抗体”。' },
        { chapters: [10, 11, 18], title: '生态系统物质循环与环境可持续发展', pattern: '碳氮循环中微生物（固氮菌、硝化细菌、分解者）与植物协同作用（2019 Q10、2021 Q3、2022 Q4）及塑料微粒/循环经济乙部议题（2020 Q4、2021 Q9、2022 Q9）。', strategy: '松土作用必答“促进根系有氧呼吸以利主动吸收矿质元素 + 促进固氮菌与硝化细菌繁殖”；社会议题开放评价须从能量消耗、碳排放、生物降解性与食物链稳定性分点作答。' }
      ],
      rules: [
        { title: '专有名词与结构名称精准：切忌口语化替代', detail: '酶作用机制须写“诱导契合学说”与“降低激活能”；分泌抗体细胞须写“浆细胞”而非笼统写 B 细胞；肾小管尿素排入须写“远曲小管的分泌作用”，葡萄糖回收须写“近曲小管的主动运输重吸收”。' },
        { title: '实验探究题（B组）踩分铁律：变量表述与对照组比较必须明确', detail: '写实验结论必须明确指出“通过比较 X 组与 Y 组结果，得知……”；识别操纵性变数（自变量）、反应性变数（因变量）与固定性变数（控制变量）须带全测量指标与单位，对照组须说明“排除溶剂/空白对照影响”。' },
        { title: '绘图题与遗传图解：标注要素与图例完整方能拿满分', detail: '曲线图、磷脂双分子层与有丝分裂绘图须标明坐标轴物理量、曲线名称与关键朝向/特征（如磷脂头部朝外、高 CO₂ 曲线处于上方且达饱和平台）；遗传图解须列齐 P、G、交叉连线、子代基因型、表现型与比例。' },
        { title: '因果机制题“链式作答”：切忌跳步', detail: '必须严格按“结构/条件 → 生理过程 → 直接结果”链条作答，例如局部麻醉须写“抑制 Na⁺ 通道打开 → Na⁺ 无法内流 → 无法形成动作电位 → 无法产生神经冲动 → 不产生痛觉”；基因突变须写“DNA 核苷酸改变 → mRNA 密码子改变 → 氨基酸序列改变 → 蛋白质结构改变”。' }
      ]
    }
  };

  function normalizeCode(idOrCode) {
    if (!idOrCode) return null;
    const key = String(idOrCode).trim();
    return CODE_MAP[key] || CODE_MAP[key.toLowerCase()] || null;
  }

  function registryIdFor(code) {
    const norm = normalizeCode(code);
    if (norm) return SUBJECT_META[norm].registryId;
    if (String(code || '').startsWith('adv_math_') || code === 'math' || code === '数学') return 'math';
    return null;
  }

  function hasSubject(idOrCode) {
    return Boolean(normalizeCode(idOrCode));
  }

  function chapterTitle(legacy, chNum) {
    const row = (window.D || []).find(x => x[0] === legacy && Number(x[2]) === Number(chNum));
    return row?.[3] || `第${chNum}章`;
  }

  function chapterMeta(idOrCode, chNum) {
    const code = normalizeCode(idOrCode);
    if (!code) return null;
    const meta = SUBJECT_META[code];
    const item = DATA[code]?.chapters?.find(x => x.ch === Number(chNum));
    if (!item) return null;
    const tInfo = TIER_INFO[item.tier] || TIER_INFO.C;
    return {
      ...item,
      code,
      title: chapterTitle(meta.legacy, item.ch),
      badge: tInfo.badge,
      tone: tInfo.tone,
      barPct: tInfo.barPct,
      shortStat: `${item.years} · 卷一${item.p1} / 卷二${item.p2}`
    };
  }

  function tiersFor(idOrCode) {
    const code = normalizeCode(idOrCode);
    if (!code) return null;
    const meta = SUBJECT_META[code];
    const subjectData = DATA[code];
    const S = [];
    const A = [];
    const B = [];
    const C = [];
    for (const row of subjectData.chapters) {
      const full = chapterMeta(code, row.ch);
      if (row.tier === 'S') S.push(full);
      else if (row.tier === 'A') A.push(full);
      else if (row.tier === 'B') B.push(full);
      else C.push(full);
    }
    return { S, A, B, C, meta, combos: subjectData.combos, rules: subjectData.rules };
  }

  const NB_GROUPS = {
    physics: 'Physics UEC Exam',
    chemistry: 'Chemistry UEC Exam',
    biology: 'Biology UEC Exam'
  };

  function buildNotebookPrompt(idOrCode, chNum) {
    const code = normalizeCode(idOrCode);
    const meta = chapterMeta(idOrCode, chNum);
    const subj = SUBJECT_META[code] || { name: '理科', legacy: '' };
    const groupName = NB_GROUPS[code] || `${subj.name}统考 2017–2022`;
    if (!meta) return '';
    return [
      `请只勾选【${groupName}】分组（2017–2022 ${subj.name}统考真题与答案），针对第 ${meta.ch} 章《${meta.title}》（${meta.tier} 级）：`,
      `1. 从 2017–2022 年真题中抽取 2 道试卷一选择题 + 1 道试卷二作答题（优先覆盖常考考法：${meta.focus}）。`,
      `2. 先只出原题与分值，不要立刻给答案，等我作答后再核对官方答案逐点批改。`,
      `3. 批改时请重点排查本题高危扣分点：${meta.pitfall}`
    ].join('\n');
  }

  function chapterHref(code, chNum) {
    const meta = SUBJECT_META[code];
    const key = meta.legacy + chNum;
    const hasNotes = !!window.LS?.(key);
    return hasNotes
      ? (window.StudyApp?.href ? window.StudyApp.href(code, chNum) : `#subject=${code}&chapter=${chNum}`)
      : `#subject=${code}&chapter=${chNum}`;
  }

  function renderTierSection(code, tierKey, title, subtitle, list, collapsed = false) {
    if (!list.length) return '';
    const grid = `<div class="radar-grid">${list.map(item => {
      const st = window.StudyApp?.state?.(code, item.ch) || {};
      const learned = !!st.learned_at;
      const hasNotes = !!window.LS?.(SUBJECT_META[code].legacy + item.ch);
      const p2Pill = item.hasP2
        ? `<span class="radar-2026-pill on">卷二 ${e(item.p2)}</span>`
        : `<span class="radar-2026-pill">卷二${e(item.p2)}</span>`;
      return `<article class="radar-ch-card ${learned ? 'is-learned' : ''}">
        <div class="radar-ch-top">
          <span class="radar-ch-num">Ch ${String(item.ch).padStart(2, '0')}</span>
          <b>${e(item.title)}</b>
          <span class="radar-status-pill ${learned ? 'done' : ''}">${learned ? '✓ 已学' : '待学'}</span>
        </div>
        <div class="radar-ch-stats">
          <span>${e(item.years)} · 卷一 ${e(item.p1)}</span>
          ${p2Pill}
        </div>
        <div class="radar-bar" aria-hidden="true"><span style="width:${item.barPct}%"></span></div>
        <div class="radar-ch-note">
          <p><b>考法：</b>${e(item.focus)}</p>
          <p><b>易错：</b>${e(item.pitfall)}</p>
        </div>
        <div class="radar-ch-actions">
          <a class="radar-btn-note" href="${chapterHref(code, item.ch)}">${hasNotes ? '看精校笔记' : '看本章'}</a>
          <button type="button" class="radar-btn-drill" data-science-nb-prompt="${e(code)}:${item.ch}">复制真题演练指令</button>
        </div>
      </article>`;
    }).join('')}</div>`;

    if (collapsed) {
      return `<details class="panel radar-tier radar-tier-${tierKey}">
        <summary><span><b>${title}</b>（${list.length} 章）</span><small class="muted">${subtitle} · 点击展开</small></summary>
        ${grid}
      </details>`;
    }
    return `<section class="panel radar-tier radar-tier-${tierKey}">
      <div class="panel-heading"><h2>${title} <span class="count-pill">${list.length}章</span></h2><span class="muted">${subtitle}</span></div>
      ${grid}
    </section>`;
  }

  function renderSpecDetails(meta) {
    const profiles = Object.values(window.ExamRegistry?.getSubject?.(meta.registryId)?.assemblyProfiles?.profiles || {});
    if (!profiles.length) return '';
    return `<details class="panel">
      <summary><b>${window.uiIcon?.('book', 15) || ''} 兴华 2027 校内考 &amp; UEC 统考试卷结构规格</b> <small class="muted">点击展开（${profiles.length} 类考试）</small></summary>
      <div style="margin-top:12px">
        ${profiles.map(p => `<div class="review-row"><div><b>${e(p.title)}</b><p class="muted">${e(p.selection_rule)} · 卷一 ${p.mcq_count}题(${p.mcq_marks}分/${p.paper_minutes[0]}分钟) · 卷二 ${p.written_count}题(${p.written_marks}分/${p.paper_minutes[1]}分钟)</p></div></div>`).join('')}
      </div>
    </details>`;
  }

  function render(idOrCode) {
    const tiers = tiersFor(idOrCode);
    if (!tiers) return '<section class="panel"><p class="muted">未找到该学科考情数据。</p></section>';
    const { S, A, B, C, meta, combos, rules } = tiers;
    const coreList = [...S, ...A];
    const coreLearned = coreList.filter(x => window.StudyApp?.state?.(meta.code, x.ch)?.learned_at).length;

    return `<section class="panel radar-hero-panel">
      <div class="radar-budget-strip">
        <div>
          <strong>${e(meta.name)} · 2017–2022 统考 6 年真题考情雷达</strong>
          <p class="muted">${e(meta.formatNote)}</p>
        </div>
        <div class="radar-budget-kpis">
          <div><b>${coreLearned}/${coreList.length}</b><span>S+A级高频已学</span></div>
          <button type="button" class="primary" data-a="nb-open">打开 NotebookLM 真题私教 ↗</button>
          ${meta.externalUrl ? `<a href="${e(meta.externalUrl)}" target="_blank" rel="noopener">${e(meta.externalLabel)}</a>` : ''}
          <a href="#subject=${e(meta.code)}">进入${e(meta.name)}笔记 →</a>
        </div>
      </div>
    </section>
    ${renderTierSection(meta.code, 's', '<span class="radar-dot is-s" aria-hidden="true"></span> S 级 · 必抢大户', '六年几乎年年必考、卷一+卷二权重最高，决定能否冲 A', S)}
    ${renderTierSection(meta.code, 'a', '<span class="radar-dot is-a" aria-hidden="true"></span> A 级 · 高频稳拿', '高频稳定命题与必考大题主力，投入产出比极高', A)}
    ${renderTierSection(meta.code, 'b', '<span class="radar-dot is-b" aria-hidden="true"></span> B 级 · 中频轮考', '每隔 1–2 年轮流上场，掌握核心题型避免意外丢分', B)}
    ${renderTierSection(meta.code, 'c', '<span class="radar-dot is-c" aria-hidden="true"></span> C 级 · 低频防雷 / 渗透考点', '多渗透在选择题或实验探究细节中，考前速览防踩坑', C, true)}
    <section class="panel">
      <div class="panel-heading"><h2>${window.uiIcon?.('layers', 17) || ''} 卷二跨章综合大题 TOP 5</h2><span class="muted">2017–2022 官方真题高频捆绑组合</span></div>
      <div class="radar-combo-grid">
        ${combos.map((c, idx) => `<article class="radar-combo-card">
          <div class="radar-combo-head">
            <span class="radar-ch-num">组合 ${idx + 1}</span>
            <b>${e(c.title)}</b>
          </div>
          <div class="radar-combo-chips">
            ${c.chapters.map(chNum => `<a href="${chapterHref(meta.code, chNum)}">Ch ${String(chNum).padStart(2, '0')} ${e(chapterTitle(meta.legacy, chNum))}</a>`).join('')}
          </div>
          <p><b>典型题型：</b>${e(c.pattern)}</p>
          <p><b>抢分要点：</b>${e(c.strategy)}</p>
        </article>`).join('')}
      </div>
    </section>
    <section class="panel">
      <div class="panel-heading"><h2>${window.uiIcon?.('pen', 17) || ''} 2017–2022 官方答案评分细则与避坑建议</h2><span class="muted">对照官方参考答案提取的采分铁律</span></div>
      <ol class="radar-rules-list">
        ${rules.map(r => `<li><b>${e(r.title)}</b><p class="muted">${e(r.detail)}</p></li>`).join('')}
      </ol>
    </section>
    ${renderSpecDetails(meta)}`;
  }

  function copyText(text) {
    if (navigator.clipboard?.writeText) {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.append(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch {}
    ta.remove();
    return Promise.resolve();
  }

  document.addEventListener('click', ev => {
    const btn = ev.target.closest('[data-science-nb-prompt]');
    if (!btn) return;
    const [code, chRaw] = String(btn.dataset.scienceNbPrompt || '').split(':');
    const chNum = Number(chRaw);
    const promptText = buildNotebookPrompt(code, chNum);
    if (!promptText) return;
    copyText(promptText).then(() => {
      const orig = btn.textContent;
      btn.textContent = '已复制指令 ✓';
      setTimeout(() => { if (btn.isConnected) btn.textContent = orig; }, 2200);
      window.studyToast?.(`已复制第${chNum}章 NotebookLM 真题演练指令，打开 NotebookLM 粘贴即可开刷！`);
    });
  });

  window.ScienceRadar = {
    SUBJECT_META,
    normalizeCode,
    registryIdFor,
    hasSubject,
    chapterMeta,
    tiersFor,
    buildNotebookPrompt,
    render
  };
})();
