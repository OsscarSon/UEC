# 数学 第11章：三角恒等式与三角方程式

- **教材出处**：《马来西亚华文独中教科书 · 高级数学（高一下册）》（2023年11月第1版）第11章 P98–P141（`sm1-advmaths-2023`）
- **考纲编号**：UEC 高级数学（S04/S05纲要）· 🔥 I·II双料必考（高数 I #7 · 高数 II #4）：同角三角恒等式、两角和与差、二倍角与半角公式、辅助角 R-公式、三角方程式的条件解/一般解/图解法
- **适用大考**：上半年期末考 (sem1_final)、校内预试 (pre_exam)、毕业考 (sem2_final)、UEC 统考 (uec)

## 章节总览
第11章《三角恒等式与三角方程式》（P98–P141；注：来源 PDF 目录第2页未显现，节名与页码依正文页眉与起始页核实）是 UEC 统考 🔥 I·II双料必考核心（高数 I #7 · 高数 II #4）。全章依次展开 **11.1 同角基本关系**（P100–P106，官方统一用 \(\operatorname{cosec}\theta\)）、**11.2 两角和与差及辅助角 R-公式**（P107–P118，\(R>0,\ \alpha\) 为锐角 P115–116）、**11.3 倍角公式**（P119–P123）与 **11.4 三角方程式**（P124–P141，默认精确度 \(0.01^\circ\) / \(0.0001\) 弧度 P127）。【教材边界】三倍角与万能代换仅在习题 11.3 作为证明推导题（P122–123）出现，和差化积与积化和差未在本册正文单列公式（属【考场拓展】）。

### 核心知识脉络
- **11.1 同角三角函数的基本关系式（P100–106）**：倒数关系：sin·cosec=1，cos·sec=1，tan·cot=1；商数关系：tan=sin/cos，cot=cos/sin；平方关系：sin²+cos²=1，1+tan²=sec²，1+cot²=cosec²；恒等式证明四法：切割化弦、1的代换、共轭乘除、两头凑中间式
- **11.2 两角之和与差的三角函数（P107–118）**：sin(α±β)、cos(α±β)、tan(α±β) 六大母公式；特殊角拆角求值（15°, 75°, 105°）与直角坐标象限求值；两直线夹角公式：tanα=(m₂-m₁)/(1+m₁m₂)；辅助角合一（R-公式）：a sinθ + b cosθ = R sin(θ±α)
- **11.3 倍角的三角函数（P119–123）**：sin 2α = 2sinαcosα 与 tan 2α = 2tanα/(1-tan²α)；cos 2α 三态：cos²-sin² = 2cos²-1 = 1-2sin²；升角降幂：cos²α=(1+cos2α)/2，sin²α=(1-cos2α)/2；半角求值：先判 α/2 所在象限再取正负号
- **11.4 三角方程式（P124–141）**：条件解：倍角/平移先同步缩放区间，再按 ASTC 取全象限根；防丢根铁律：严禁两边约去 sin x 或 cos x，必须移项因式分解；一般解（弧度制）：sin→nπ+(-1)ⁿα，cos→2nπ±α，tan→nπ+α；图解法：将 f(x)=0 拆成 g(x)=h(x) 看交点个数与近似值

### 校内考与 UEC 统考命题重点
- 🔥 I·II双料必考（高数 I #7 · 高数 II #4）：高数 I 常考同角化简、和差倍角求值（含象限判断）与简单三角方程选择题；高数 II 大题常考恒等式证明、辅助角 R-公式最值以及含 cos 2x 的复合三角方程。
- 恒等式证明题评分只认“从左到右、从右到左或左右同化为第三式”，若在证明起始就把待证等式两边交叉相乘或同时平方，会被直接判零分。
- 三角方程式高频失分三大重灾区：① 随手约去 sin x 或 cos x 导致丢根；② 解 sin 2x = k 时忘记把区间同步倍增导致漏掉后半程的根；③ 一般解忘记用弧度制或漏写 n ∈ Z。

### 标准解题流
1. 第1步 · 看角看名定方向：先扫描式子里的角是否一致（x 与 2x、x+y 与 x-y）、函数名是否过多（含 sec/cosec/cot），决定用“和差倍角统一角名”还是“切割化弦”。
2. 第2步 · 遇 1 或平方做代换：恒等式或化简出现 1±cos 2x 立刻启用 cos 2x 的 2cos²x-1 或 1-2sin²x 消去常数 1；出现 a sin x + b cos x 立刻启用辅助角 R-公式。
3. 第3步 · 解方程先锁区间与禁约元：把所有非零项移至左边因式分解（绝不约去含 x 的三角因式）；遇到 sin(kx+φ)=c 立刻把已知 x 的区间同步乘 k 再加 φ。
4. 第4步 · 象限与定义域双验根：求三角函数值或半角值前先画出终边所在象限确定 ± 号；解含 tan x、sec x 或齐次式化切后的方程时，检验分母 cos x ≠ 0。

### 高频题型
- Paper 1 选择题：给出一象限角的函数值求倍角/半角/和差角的值、求辅助角函数最大值与最小值、判断三角方程在指定区间内的解的个数
- Paper 2 证明题：利用同角关系与和差倍角公式证明分式/高次三角恒等式（如 sec/tan 互化、三倍角或半角恒等式）
- Paper 2 综合计算题：先将 f(x) = a sin x + b cos x 化为 R sin(x±α) 求最值或分式函数值域，再联立解 f(x) = c 在 [0, 2π] 或 [-180°, 180°] 内的所有根

### Paper 2 采分要点与扣分红线
- 证明恒等式务必明确写出“左式 = ... = 右式”或分别化简“左式 = M，右式 = M，故左式 = 右式”。
- 题目未特别要求精确度时，角度制默认准确至 0.01°，弧度制默认准确至 0.0001（教材 P127）；一般解必须使用弧度制并注明 n ∈ Z。
- 若三角方程出现分母或隐含 tan θ，同除 cos²θ 前需先检验 cos θ = 0 是否为原方程的根，并写明“因为 cos θ ≠ 0，两边同除以 cos²θ”。

### 推荐复习检索关键词
- **UEC 高数第11章：三角恒等式证明技巧与倍角降幂全攻略**：`高中数学 三角恒等式 证明技巧 二倍角公式 降幂`
- **三角方程式防丢根、倍角区间倍增与辅助角 R-公式实战**：`三角方程式 解法 一般解 辅助角公式 防丢根`

---
## 11.1 同角三角函数的基本关系式（高一下 第11.1节（P100–106））

### 01 考纲与教材锚点
- **教材页码**：高一下 第11.1节（P100–106）
- **考纲条目**：同角三角函数的倒数、商数与平方关系；三角恒等式的化简与证明
- **适用大考**：上半年期末考 (sem1_final)、校内预试 (pre_exam)、毕业考 (sem2_final)、UEC 统考 (uec)
- **考频权重**：🔥 I·II双料必考基础（P1 化简求值 + P2 恒等式证明起手式）
- **核心术语**：三角恒等式 · 倒数关系 · 商数关系 · 平方关系 · 切割化弦
- **前置基础**：
  - 第9章任意角三角函数的坐标定义与 ASTC 各象限符号
  - 分式通分、平方差公式与完全平方公式
- **学习目标**：
  - 熟记并能互推同角三角函数的三组倒数、两组商数与三组平方恒等式
  - 明确恒等式成立的隐含分母非零限制（定义域前提）
  - 掌握“切割化弦、1的代换、共轭乘除、两头凑”四大恒等式证明策略

### 02 核心概念、实验与对照表
#### [核心定义] 同角三角函数的八大基本关系与成立条件（高一下 P100–101）
在直角坐标系中，设角 \(\theta\) 终边上一点 \(P(x, y)\) 到原点距离 \(r = \sqrt{x^2 + y^2} > 0\)，由勾股定理 \(x^2 + y^2 = r^2\) 及六个三角函数定义，可得倒数关系（\(\sin\theta\operatorname{cosec}\theta = 1\)、\(\cos\theta\sec\theta = 1\)、\(\tan\theta\cot\theta = 1\)）、商数关系（\(\tan\theta = \frac{\sin\theta}{\cos\theta}\)、\(\cot\theta = \frac{\cos\theta}{\sin\theta}\)）与三组平方关系。

等式在两边函数都有意义的条件下才成立，统称为三角恒等式。例如 \(1 + \tan^2\theta = \sec^2\theta\) 要求 \(\cos\theta \ne 0\)（即 \(\theta \ne k\cdot 180^\circ + 90^\circ\)）；\(1 + \cot^2\theta = \operatorname{cosec}^2\theta\) 要求 \(\sin\theta \ne 0\)。

> **核心提炼**：三组平方公式中，后两组只需把 \(\sin^2\theta + \cos^2\theta = 1\) 两边同除以 \(\cos^2\theta\) 或 \(\sin^2\theta\) 即可现场秒推。

#### [strategy] 三角恒等式证明的四步黄金策略（高一下 P103–105）
原则一（由繁到简）：通常从结构更复杂、分母项数更多的一侧出发，逐步合并化简至另一侧；若左右两侧复杂度相当，则可分别化简左式与右式，证得两者都等于同一个中间式。

原则二（切割化弦）：当式子同时出现 \(\sec\)、\(\operatorname{cosec}\)、\(\tan\)、\(\cot\) 时，先全部改写为 \(\sin\) 和 \(\cos\) 的分式再通分约分，几乎能打通 80% 的基础证明题。

原则三（巧用共轭与 1 的代换）：分母出现 \(1 \pm \sin\theta\)、\(1 \pm \cos\theta\) 或 \(\sec\theta - \tan\theta\) 时，上下同乘共轭因式并配合 \(1 - \sin^2\theta = \cos^2\theta\) 或 \(\sec^2\theta - \tan^2\theta = 1\) 消去分母；分子出现常数 \(1\) 时可逆代为 \(\sin^2\theta + \cos^2\theta\)。

> **核心提炼**：证明题绝对不能把待证等号当已知来移项或交叉相乘，只能单向推导或两头向中间式靠拢。

#### [对比速览] 题目特征 → 第一步动作触发器速查表（11.1）（高一下 P102–106）
拿到化简或恒等式证明题时，根据式子的外形特征立刻锁定第一步动作：

| 题目核心特征 | 第一步标准动作 | 核心原理 / 预期效果 |
| --- | --- | --- |
| 混杂 \(\tan, \cot, \sec, \operatorname{cosec}\) 且要求化简 | 切割化弦：全部转为 \(\sin\theta, \cos\theta\) | 把 6 种函数压成 2 种，方便通分约分 |
| 出现 \(\frac{1}{\sec\theta - \tan\theta}\) 或 \(\frac{\cos\theta}{1 - \sin\theta}\) | 分子分母同乘共轭因式（如 \(1 + \sin\theta\)） | 凑出 \(1 - \sin^2\theta = \cos^2\theta\) 或 \(\sec^2\theta - \tan^2\theta = 1\) |
| 出现 \(\sin^4 A + \sin^2 A\cos^2 A + \cos^2 A\) 等高次项 | 提公因式 \(\sin^2 A\) 并凑 \(\sin^2 A + \cos^2 A = 1\) | 高次降为二次再消为常数 \(1\) |
| 分子含 \(1\) 且与 \(\sin^2\theta, \tan^2\theta\) 混算 | 将 \(1\) 代换为 \(\sin^2\theta + \cos^2\theta\)（或 \(\sec^2\theta - \tan^2\theta\)） | 消除多余项，把齐次式拆项化简 |
| 已知 \(\sec A - \tan A = k\) 求 \(\sec A + \tan A\) | 利用平方差 \((\sec A - \tan A)(\sec A + \tan A) = 1\) | 直接求倒数 \(\frac{1}{k}\)，再联立加减得 \(\sec A, \tan A\) |

> **核心提炼**：看清结构再动笔：共轭凑平方差、高次提公因式、杂项全化弦。

### 03 图表说明与必背公式卡
#### 必背公式与方程式
##### 倒数与商数基本关系（高一下 P100）

$$
\operatorname{cosec}\theta = \frac{1}{\sin\theta},\quad \sec\theta = \frac{1}{\cos\theta},\quad \cot\theta = \frac{1}{\tan\theta},\quad \tan\theta = \frac{\sin\theta}{\cos\theta},\quad \cot\theta = \frac{\cos\theta}{\sin\theta}
$$

- **文字表述**：余割、正割、余切分别是正弦、余弦、正切的倒数；正切等于正弦除以余弦，余切等于余弦除以正弦。
- **适用条件与单位**：分母三角函数值不能为零。
- **考场提醒**：课本 P26 注亦可读/记作 csc θ，但正文与习题统一采用 \operatorname{cosec} θ。

##### 同角平方恒等式（勾股恒等式）（高一下 P101）

$$
\sin^2\theta + \cos^2\theta = 1,\qquad 1 + \tan^2\theta = \sec^2\theta,\qquad 1 + \cot^2\theta = \operatorname{cosec}^2\theta
$$

- **文字表述**：同一角的正弦平方加余弦平方恒等于 1；1 加正切平方等于正割平方；1 加余切平方等于余割平方。
- **适用条件与单位**：后两式分别要求 cos θ ≠ 0 与 sin θ ≠ 0。
- **考场提醒**：变形常用：sec²θ - tan²θ = 1，cosec²θ - cot²θ = 1，1 - sin²θ = cos²θ。

### 04 高频陷阱与避坑辨析
#### 误区一：根式化简 \(\sqrt{1 - \sin^2\theta}\) 直接写成 \(\cos\theta\) 忘记绝对值
- **典型错解**：已知 \(\theta\) 为第二象限角，化简 \(\sqrt{1 - \sin^2\theta} = \sqrt{\cos^2\theta} = \cos\theta\)。
- **病因诊断**：忽略偶次方根非负原则 \(\sqrt{a^2} = |a|\)。第二象限角的余弦值 \(\cos\theta < 0\)，直接写 \(\cos\theta\) 会产生符号错误。
- **正解规范**：先写 \(\sqrt{1 - \sin^2\theta} = |\cos\theta|\)，再由第二象限 \(\cos\theta < 0\) 去绝对值，得 \(-\cos\theta\)。
- **自检口诀**：凡是平方开根号，必先套绝对值再查 ASTC 象限符号！

#### 误区二：证明恒等式时把待证等式当作已知条件两边交叉相乘
- **典型错解**：要证 \(\frac{1-\sin A}{\cos A} = \frac{\cos A}{1+\sin A}\)，第一步就写交叉相乘 \(1 - \sin^2 A = \cos^2 A\)，因此成立。
- **病因诊断**：逻辑循环论证（用结论推结论）。UEC 阅卷规范明确禁止从未知成立的等式两边同时运算。
- **正解规范**：仅从左式出发：左式 \(= \frac{(1-\sin A)(1+\sin A)}{\cos A(1+\sin A)} = \frac{1-\sin^2 A}{\cos A(1+\sin A)} = \frac{\cos^2 A}{\cos A(1+\sin A)} = \frac{\cos A}{1+\sin A} =\) 右式。
- **自检口诀**：证明过程中绝不能出现贯穿原始左右两边的等号，必须写“左式 = ... = 右式”。

### 05 阶梯典例精讲
#### 例题 11.1 · 倒数与同分母合并证明（课本例题 2）（L1 基础恒等）
证明恒等式：\(\frac{1}{1+\sin^2\theta} + \frac{1}{1+\operatorname{cosec}^2\theta} = 1\)。

- **已知条件**：左式 \(\frac{1}{1+\sin^2\theta} + \frac{1}{1+\operatorname{cosec}^2\theta}\)，其中 \(\sin\theta \ne 0\)。
- **审题线索**：
  - 式子出现 \(\sin\theta\) 与其倒数 \(\operatorname{cosec}\theta\)
  - 利用 \(\operatorname{cosec}^2\theta = \frac{1}{\sin^2\theta}\) 统一成正弦后观察分母
- **解题策略**：用倒数关系把 \(\operatorname{cosec}^2\theta\) 化为 \(\frac{1}{\sin^2\theta}\)，繁分式上下同乘 \(\sin^2\theta\) 即可产生同分母。
- **原理依据**：倒数关系 \(\operatorname{cosec}\theta = \frac{1}{\sin\theta}\)。
- **规范解答步骤**：
  1. 从左式出发，代入 \(\operatorname{cosec}^2\theta = \frac{1}{\sin^2\theta}\)：
  2. 左式 \(= \frac{1}{1+\sin^2\theta} + \frac{1}{1 + \frac{1}{\sin^2\theta}}\)。
  3. 第二项分子分母同乘 \(\sin^2\theta\)，得 \(\frac{\sin^2\theta}{\sin^2\theta + 1}\)。
  4. 同分母相加：\(\frac{1}{1+\sin^2\theta} + \frac{\sin^2\theta}{1+\sin^2\theta} = \frac{1+\sin^2\theta}{1+\sin^2\theta} = 1 =\) 右式。
- **标准答案**：左式化简后恒等于 \(1\)，原恒等式得证。
- **采分点**：
  - 正确代换 \(\operatorname{cosec}^2\theta = \frac{1}{\sin^2\theta}\) 并化出 \(\frac{\sin^2\theta}{1+\sin^2\theta}\)（1分）
  - 同分母相加约分为 \(1\) 并严谨从左式推到右式（1分）
- **验算核对**：取特值 \(\theta = 30^\circ\) 验算：\(\frac{1}{1+0.25} + \frac{1}{1+4} = \frac{4}{5} + \frac{1}{5} = 1\)。
- **易错提醒**：切勿死板通分把分母乘开成 \((1+\sin^2\theta)(1+\operatorname{cosec}^2\theta)\)，先化弦可瞬间同分母。

#### 例题 11.2 · 平方差恒等式联立求值（课本总复习题 11 第 5 题拓展）（L2 联立变形）
化简 \((\sec A - \tan A)(\sec A + \tan A)\)；若已知 \(\sec A - \tan A = 3\)，求 \(\sec A + \tan A\) 及 \(\sin A\) 的值。

- **已知条件**：\(\sec A - \tan A = 3\)。
- **审题线索**：
  - \((\sec A - \tan A)(\sec A + \tan A)\) 是平方差结构
  - 利用 \(\sec^2 A - \tan^2 A = 1\) 建立第二个关于 \(\sec A\) 与 \(\tan A\) 的一次方程
- **解题策略**：先由平方差化简出乘积为 1，求出和式；再将两式相加减分别解出 \(\sec A\) 与 \(\tan A\)，最后用 \(\sin A = \tan A \cos A\) 求正弦。
- **原理依据**：\(1 + \tan^2 A = \sec^2 A \implies \sec^2 A - \tan^2 A = 1\)。
- **规范解答步骤**：
  1. 展开化简：\((\sec A - \tan A)(\sec A + \tan A) = \sec^2 A - \tan^2 A = 1\)。
  2. 代入 \(\sec A - \tan A = 3\)，得 \(\sec A + \tan A = \frac{1}{3}\)。
  3. 两式相加：\(2\sec A = 3 + \frac{1}{3} = \frac{10}{3} \implies \sec A = \frac{5}{3}\)，故 \(\cos A = \frac{3}{5}\)。
  4. 两式相减：\(2\tan A = \frac{1}{3} - 3 = -\frac{8}{3} \implies \tan A = -\frac{4}{3}\)。
  5. 由商数关系得 \(\sin A = \tan A \cdot \cos A = \left(-\frac{4}{3}\right)\left(\frac{3}{5}\right) = -\frac{4}{5}\)。
- **标准答案**：乘积化简为 \(1\)；\(\sec A + \tan A = \frac{1}{3}\)，\(\sin A = -\frac{4}{5}\)。
- **采分点**：
  - 利用 \(\sec^2 A - \tan^2 A = 1\) 得出 \(\sec A + \tan A = \frac{1}{3}\)（1分）
  - 联立解出 \(\sec A = \frac{5}{3}\) 与 \(\tan A = -\frac{4}{3}\)（1分）
  - 准确求出 \(\sin A = -\frac{4}{5}\)（1分）
- **验算核对**：检验 \(\sin^2 A + \cos^2 A = \left(-\frac{4}{5}\right)^2 + \left(\frac{3}{5}\right)^2 = 1\)，且 \(\frac{1}{3/5} - \frac{-4/5}{3/5} = \frac{5+4}{3} = 3\)，完全吻合。
- **易错提醒**：算完 \(\cos A = \frac{3}{5}\) 后不要只靠 \(\sin^2 A = 1 - \cos^2 A\) 开根号，那样会丢掉 \(\tan A < 0\) 决定的负号；用 \(\sin A = \tan A\cos A\) 可自动定号。

### 06 四阶实战练习题组
#### 第 1 题（`11.1-p1` · L1 基础化简 · Paper 1 基础计算）
化简 \((1 + \tan^2\theta)\cos^2\theta\)（其中 \(\cos\theta \ne 0\)）。

- **已知条件**：\(\cos\theta \ne 0\)。
- **审题线索**：括号内是 \(1 + \tan^2\theta\)，直接对应平方恒等式。
- **解题策略**：将 \(1 + \tan^2\theta\) 代换为 \(\sec^2\theta\)，再化为 \(\frac{1}{\cos^2\theta}\)。
- **原理依据**：\(1 + \tan^2\theta = \sec^2\theta\) 且 \(\sec\theta = \frac{1}{\cos\theta}\)。
- **规范解答步骤**：
  1. \((1 + \tan^2\theta)\cos^2\theta = \sec^2\theta \cdot \cos^2\theta\)。
  2. 代入 \(\sec\theta = \frac{1}{\cos\theta}\)，得 \(\frac{1}{\cos^2\theta} \cdot \cos^2\theta = 1\)。
- **标准答案**：\(1\)
- **采分点参考**：
  - 正确使用 \(1+\tan^2\theta=\sec^2\theta\)（1分）
  - 约分得出 \(1\)（1分）
- **验算校核**：令 \(\theta = 45^\circ\)，\((1+1)\times(\frac{\sqrt{2}}{2})^2 = 2 \times \frac{1}{2} = 1\)。
- **失分警示**：若把括号硬展开再用商数关系也可，但不如直接代换 \(\sec^2\theta\) 快捷。

#### 第 2 题（`11.1-p2` · L2 象限符号 · Paper 1 选择题）
若 \(\frac{\pi}{2} < \theta < \pi\) 且 \(\tan\theta = -\frac{4}{3}\)，则 \(\sqrt{1 - \cos^2\theta} + \sec\theta\) 的值为（　）

- A. \(-\frac{13}{15}\)
- B. \(-\frac{37}{15}\)
- C. \(\frac{13}{15}\)
- D. \(\frac{37}{15}\)

- **正确选项**：A
- **已知条件**：\(\theta \in \left(\frac{\pi}{2}, \pi\right)\)，\(\tan\theta = -\frac{4}{3}\)。
- **审题线索**：先确定 \(\theta\) 在第二象限，\(\sin\theta > 0\) 而 \(\cos\theta < 0\)；注意 \(\sqrt{1 - \cos^2\theta} = |\sin\theta|\)。
- **解题策略**：作第二象限直角三角形 \(x = -3, y = 4, r = 5\)，求出 \(\sin\theta, \sec\theta\) 后代入。
- **原理依据**：\(\sqrt{\sin^2\theta} = |\sin\theta|\)，第二象限 \(\sin\theta > 0, \cos\theta < 0\)。
- **规范解答步骤**：
  1. 因 \(\theta\) 为第二象限角且 \(\tan\theta = \frac{4}{-3}\)，取 \(x = -3, y = 4\)，得 \(r = \sqrt{(-3)^2 + 4^2} = 5\)。
  2. 故 \(\sin\theta = \frac{4}{5} > 0\)，\(\cos\theta = -\frac{3}{5} < 0\)，从而 \(\sec\theta = -\frac{5}{3}\)。
  3. \(\sqrt{1 - \cos^2\theta} = |\sin\theta| = \frac{4}{5}\)。
  4. 原式 \(= \frac{4}{5} + \left(-\frac{5}{3}\right) = \frac{12 - 25}{15} = -\frac{13}{15}\)，选 A。
- **标准答案**：A
- **采分点参考**：
  - 准确判断第二象限 \(\sin\theta > 0, \sec\theta < 0\)（1分）
  - 算出 \(\frac{4}{5} - \frac{5}{3} = -\frac{13}{15}\)（1分）
- **验算校核**：检查 \(\sqrt{1-(-3/5)^2} = \sqrt{16/25} = 4/5\)，加上 \(-5/3\) 得 \(-13/15\)。
- **失分警示**：若把 \(\sec\theta\) 误取正号 \(\frac{5}{3}\) 会误选 D；若把 \(\sqrt{1-\cos^2\theta}\) 误取负号会误选 B。

#### 第 3 题（`11.1-p3` · L3 恒等证明 · Paper 2 证明题）
证明恒等式：\(\frac{1 - \sin A}{1 + \sin A} = (\sec A - \tan A)^2\)。

- **已知条件**：\(\cos A \ne 0\) 且 \(1 + \sin A \ne 0\)。
- **审题线索**：右式括号内化弦后即为 \(\frac{1 - \sin A}{\cos A}\)，平方后分母出现 \(\cos^2 A = 1 - \sin^2 A\)。
- **解题策略**：从右式出发“切割化弦”，利用 \(\cos^2 A = 1 - \sin^2 A = (1-\sin A)(1+\sin A)\) 约分。
- **原理依据**：\(\sec A = \frac{1}{\cos A}\)，\(\tan A = \frac{\sin A}{\cos A}\)，\(\cos^2 A = 1 - \sin^2 A\)。
- **规范解答步骤**：
  1. 右式 \(= \left(\frac{1}{\cos A} - \frac{\sin A}{\cos A}\right)^2 = \frac{(1 - \sin A)^2}{\cos^2 A}\)。
  2. 利用 \(\cos^2 A = 1 - \sin^2 A = (1 - \sin A)(1 + \sin A)\)，代入分母：
  3. 右式 \(= \frac{(1 - \sin A)^2}{(1 - \sin A)(1 + \sin A)} = \frac{1 - \sin A}{1 + \sin A} =\) 左式。
- **标准答案**：从右式化弦并利用平方差约分后等于左式，原恒等式得证。
- **采分点参考**：
  - 将 \(\sec A - \tan A\) 化为 \(\frac{1-\sin A}{\cos A}\)（1分）
  - 用 \(\cos^2 A = (1-\sin A)(1+\sin A)\) 约去公因式（2分）
- **验算校核**：取 \(A = 30^\circ\)：左式 \(= \frac{0.5}{1.5} = \frac{1}{3}\)；右式 \(= (\frac{2}{\sqrt{3}} - \frac{1}{\sqrt{3}})^2 = (\frac{1}{\sqrt{3}})^2 = \frac{1}{3}\)。
- **失分警示**：从左式做时需上下同乘 \((1 - \sin A)\)，若乘 \((1 + \sin A)\) 则会把分子凑成 \(\cos^2 A\) 导致与右式相反。

#### 第 4 题（`11.1-p4` · L4 巧代1消项 · Paper 2 综合证明（课本习题 11.1 #15））
证明恒等式：\(\frac{2\sin A\cos A - \cos A}{1 - \sin A + \sin^2 A - \cos^2 A} = \cot A\)。

- **已知条件**：分母不为零且 \(\sin A \ne 0\)。
- **审题线索**：观察分母中的 \(1 - \cos^2 A\) 恰好等于 \(\sin^2 A\)，可消去常数 1 并合并同类项！
- **解题策略**：分子提取 \(\cos A\)，分母把 \(1 - \cos^2 A\) 替换为 \(\sin^2 A\) 后提取 \(\sin A\)，约去公因式 \((2\sin A - 1)\)。
- **原理依据**：\(1 - \cos^2 A = \sin^2 A\) 与 \(\cot A = \frac{\cos A}{\sin A}\)。
- **规范解答步骤**：
  1. 从左式出发，分子提取公因式 \(\cos A\)：分子 \(= \cos A(2\sin A - 1)\)。
  2. 处理分母：利用 \(1 - \cos^2 A = \sin^2 A\)，得分母 \(= (1 - \cos^2 A) - \sin A + \sin^2 A = 2\sin^2 A - \sin A = \sin A(2\sin A - 1)\)。
  3. 约去非零公因式 \((2\sin A - 1)\)：左式 \(= \frac{\cos A(2\sin A - 1)}{\sin A(2\sin A - 1)} = \frac{\cos A}{\sin A} = \cot A =\) 右式。
- **标准答案**：分母用 \(1 - \cos^2 A = \sin^2 A\) 化出公因式 \((2\sin A - 1)\) 并约去，证得左式等于 \(\cot A\)。
- **采分点参考**：
  - 分母成功将 \(1 - \cos^2 A\) 合并为 \(2\sin^2 A - \sin A\)（1分）
  - 分子分母因式分解出 \((2\sin A - 1)\)（1分）
  - 约分得出 \(\frac{\cos A}{\sin A} = \cot A\)（1分）
- **验算校核**：令 \(A = 45^\circ\)：分子 \(= 1 - \frac{\sqrt{2}}{2}\)，分母 \(= 1 - \frac{\sqrt{2}}{2} + 0 = 1 - \frac{\sqrt{2}}{2}\)，比值为 \(1 = \cot 45^\circ\)。
- **失分警示**：若误把分母中的 \(\sin^2 A\) 也替换成 \(1 - \cos^2 A\)，会产生多余的 \(\cos^2 A\) 而找不到公因式。

### 07 考前 60 秒速记
- 同角三平方：\(\sin^2\theta + \cos^2\theta = 1\)、\(1 + \tan^2\theta = \sec^2\theta\)、\(1 + \cot^2\theta = \operatorname{cosec}^2\theta\)。
- 化简证明口诀：杂项全化弦，分母有 \(1\pm\sin\) 乘共轭，有 \(1\) 换 \(\sin^2+\cos^2\)，严禁交叉相乘。
- 平方开根号先写绝对值，再查 ASTC 象限决定正负号。

### 08 本节通关自检与教材知识库溯源
#### 本节通关快测
已知 \(\sin\theta + \cos\theta = \frac{1}{5}\) 且 \(0^\circ < \theta < 180^\circ\)，求 \(\sin\theta\cos\theta\) 与 \(\sin\theta - \cos\theta\) 的值。

- **规范解答步骤**：
  1. 两边平方：\((\sin\theta + \cos\theta)^2 = \sin^2\theta + 2\sin\theta\cos\theta + \cos^2\theta = 1 + 2\sin\theta\cos\theta = \frac{1}{25}\)。
  2. 解得 \(\sin\theta\cos\theta = -\frac{12}{25}\)。
  3. 因 \(0^\circ < \theta < 180^\circ\)，故 \(\sin\theta > 0\)；又 \(\sin\theta\cos\theta < 0\)，因此 \(\cos\theta < 0\)，从而 \(\sin\theta - \cos\theta > 0\)。
  4. 计算 \((\sin\theta - \cos\theta)^2 = 1 - 2\sin\theta\cos\theta = 1 - 2\left(-\frac{12}{25}\right) = \frac{49}{25}\)，取正得 \(\sin\theta - \cos\theta = \frac{7}{5}\)。
- **标准答案**：\(\sin\theta\cos\theta = -\frac{12}{25}\)；\(\sin\theta - \cos\theta = \frac{7}{5}\)。
- **采分点参考**：
  - 算出 \(\sin\theta\cos\theta = -\frac{12}{25}\)（1分）
  - 判定 \(\sin\theta - \cos\theta > 0\) 并算得 \(\frac{7}{5}\)（1分）

#### 关联教材知识库条目
- **[高数一 高一下 P100–P106] 同角三角函数的基本关系式（倒数、商数与平方关系）**（定律/定理 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高一上·下册））
  - 核心内容：同一角 \(\theta\) 的六个三角函数（官方采用 \(\operatorname{cosec}\theta\)，亦可读/记 \(\csc\theta\)）满足三组倒数关系、两组商数关系及三组平方恒等式；证明恒等式时常遵循“切割化弦、遇 1 代换、由繁到简或两边同化中间式”原则。
  $$
  \sin^2\theta + \cos^2\theta = 1,\quad 1 + \tan^2\theta = \sec^2\theta,\quad 1 + \cot^2\theta = \operatorname{cosec}^2\theta
  $$
  - 标签：同角三角关系、平方恒等式、切割化弦、三角恒等式证明

---
## 11.2 两角之和与差的三角函数（高一下 第11.2节（P107–118））

### 01 考纲与教材锚点
- **教材页码**：高一下 第11.2节（P107–118）
- **考纲条目**：和差角公式（sin, cos, tan）、两直线夹角公式、辅助角 R-公式及函数值域
- **适用大考**：上半年期末考 (sem1_final)、校内预试 (pre_exam)、毕业考 (sem2_final)、UEC 统考 (uec)
- **考频权重**：🔥 I·II双料高频核心（直接出求值、夹角与 R-公式最值大题，也是 11.3 倍角公式母体）
- **核心术语**：两角和与差公式 · 辅助角公式 · R-公式 · 两直线夹角 · 值域
- **前置基础**：
  - 11.1 同角基本关系与第9章相伴锐角
  - 特殊角（30°, 45°, 60°）三角函数值与直线斜率 m = tan θ
- **学习目标**：
  - 准确写出并正逆双向运用 sin(α±β)、cos(α±β)、tan(α±β) 六大公式
  - 结合象限直角三角形求出已知三角函数值条件下的 α±β 函数值或角度
  - 熟练使用辅助角合一公式将 a sinθ + b cosθ 化为 R sin(θ±α) 或 R cos(θ±α) 求值域与极值

### 02 核心概念、实验与对照表
#### [核心定义] 两角和与差公式家族与记忆铁律（高一下 P107–112）
利用单位圆中旋转全等三角形的距离公式可先推得 \(\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta\)，再以 \(-\beta\) 代 \(\beta\) 及利用余角关系推得全套六个和差角公式。

记忆特征：正弦展开是“正余加减余正，符号与括号一致”；余弦展开是“余余加减正正，符号与括号相反”；正切展开是“分子同号相加减，分母 \(1\) 异号乘积”。

> **核心提炼**：余弦和差最易错的就是符号：\(\cos(\alpha+\beta)\) 中间是减号，\(\cos(\alpha-\beta)\) 中间是加号！

#### [微观本质] 辅助角公式（R-公式）：如何把两个不同名三角函数合二为一（高一下 P115–117）
对形如 \(a\sin\theta + b\cos\theta\) 的线性组合，直接用 \(-1 \le \sin\theta \le 1\) 和 \(-1 \le \cos\theta \le 1\) 分别放缩会得到错误的值域（因为 \(\sin\theta\) 与 \(\cos\theta\) 不能同时取到 1！）。

正确做法是令 \(a\sin\theta + b\cos\theta = R\sin(\theta + \alpha)\)（或 \(R\cos(\theta - \alpha)\) 等形式，其中 \(R > 0\)，\(\alpha\) 为锐角），按和差公式展开后比较系数，得 \(R = \sqrt{a^2 + b^2}\) 与锐角 \(\alpha\)，从而立刻得出该式真实值域为 \([-R, R]\)。

> **核心提炼**：永远不要分别放缩 \(\sin\theta\) 和 \(\cos\theta\)！求 \(a\sin\theta + b\cos\theta\) 的最值或解方程必须先用 R-公式合一。

#### [对比速览] 题目特征 → 第一步动作触发器速查表（11.2）（高一下 P109–118）
在考场看到下列四类信号时，按对应第一步动作秒速切入：

| 题目核心特征 | 第一步标准动作 | 关键注意点 |
| --- | --- | --- |
| 不用计算器求 \(15^\circ, 75^\circ, 105^\circ\) 或 \(\frac{7\pi}{12}\) | 拆角为 \(45^\circ \pm 30^\circ\) 或 \(60^\circ + 45^\circ\) 套和差公式 | \(\tan 105^\circ\) 分母需有理化得 \(-2-\sqrt{3}\) |
| 出现 \(\cos 70^\circ\cos 20^\circ - \sin 70^\circ\sin 20^\circ\) | 逆用和差公式合并为 \(\cos(70^\circ+20^\circ)\) | 先核对“余余正正/正余余正”与符号 |
| 已知 \(\sin\alpha, \cos\beta\) 及各自象限，求 \(\sin(\alpha+\beta)\) | 按各自象限画直角三角形补齐另一函数（带正负号） | 先全写好 \(\sin\alpha, \cos\alpha, \sin\beta, \cos\beta\) 再代公式 |
| 出现 \(a\sin x + b\cos x\) 求值域、极值或解方程 | 设 \(R\sin(x\pm\alpha)\) 或 \(R\cos(x\pm\alpha)\) 展开比系数 | 直接写展开式比较系数，零失误定出 \(R\) 与锐角 \(\alpha\) |

> **核心提炼**：遇到 \(\tan\alpha + \tan\beta\) 与 \(\tan\alpha\tan\beta\) 共现时，立刻联想 \(\tan(\alpha+\beta)(1 - \tan\alpha\tan\beta) = \tan\alpha + \tan\beta\)。

### 03 图表说明与必背公式卡
#### 图表说明
- **第11章三角恒等式转化关系总图：同角关系、两角和差、二倍角与降幂及辅助角 R-公式**（高一下 P100–123）
  - 图注：图 11.1 同角、和差、二倍角/降幂与辅助角 R-公式互化枢纽图
  - 图像路径：`assets/fig/v2/math11-trig-identities-map.svg`

#### 必背公式与方程式
##### 两角和与差的正弦、余弦与正切公式（高一下 P108, P111, P115）

$$
\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta,\qquad \cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta,\qquad \tan(\alpha \pm \beta) = \frac{\tan\alpha \pm \tan\beta}{1 \mp \tan\alpha\tan\beta}
$$

- **文字表述**：正弦和差展开同名异角同号；余弦和差展开同角异名异号；正切和差分子加减同号、分母 1 减加乘积。
- **适用条件与单位**：正切公式要求 α, β, α±β 均不为 kπ + π/2 且 1 ∓ tan α tan β ≠ 0。
- **考场提醒**：两直线斜率为 m₁, m₂ 时，由 θ = θ₂ - θ₁ 得夹角公式 tan α = (m₂ - m₁)/(1 + m₁ m₂)（课本例 17 P115）。

##### 辅助角合一公式（R-公式）（高一下 P115–116）

$$
a\sin\theta \pm b\cos\theta = R\sin(\theta \pm \alpha),\qquad R = \sqrt{a^2 + b^2} > 0,\qquad \tan\alpha = \frac{b}{a}\ (a>0,\ b>0)
$$

- **文字表述**：任意同角正弦与余弦的线性组合都可合并为单一正弦或余弦函数，振幅为 R = √(a² + b²)，值域为 [-R, R]。
- **适用条件与单位**：a, b 为实数且不同时为零；通常取 R > 0 且 α 为第一象限锐角。
- **考场提醒**：若要化成 R cos(θ ± α)，建议每次按题意设出目标式并展开对比系数，避免背错加减号。

### 04 高频陷阱与避坑辨析
#### 误区一：自创“分配律”写成 \(\cos(\alpha - \beta) = \cos\alpha - \cos\beta\)
- **典型错解**：计算 \(\cos 15^\circ = \cos(45^\circ - 30^\circ) = \cos 45^\circ - \cos 30^\circ = \frac{\sqrt{2} - \sqrt{3}}{2}\)。
- **病因诊断**：把三角函数当作线性运算展开。明显 \(\frac{\sqrt{2}-\sqrt{3}}{2} < 0\)，而 \(15^\circ\) 在第一象限余弦必为正！
- **正解规范**：\(\cos(45^\circ - 30^\circ) = \cos 45^\circ\cos 30^\circ + \sin 45^\circ\sin 30^\circ = \frac{\sqrt{6} + \sqrt{2}}{4}\)。
- **自检口诀**：每次展开和差角前，默念“sin cos ± cos sin”、“cos cos ∓ sin sin”。

#### 误区二：已知 \(\tan\alpha, \tan\beta\) 求角度 \(\alpha+\beta\) 时未收缩 \(\alpha+\beta\) 范围
- **典型错解**：已知 \(\tan\alpha = \frac{1}{3}\)，\(\tan\beta = -2\)（\(0^\circ < \alpha < 90^\circ, 90^\circ < \beta < 180^\circ\)），算出 \(\tan(\alpha+\beta) = -1\) 后直接写成 \(\alpha+\beta = 315^\circ\)。
- **病因诊断**：只看 \(\tan = -1\) 对应的第四象限，忘记两角区间叠加后 \(90^\circ < \alpha + \beta < 270^\circ\)，第四象限角根本不在此范围内！
- **正解规范**：先求范围 \(90^\circ < \alpha + \beta < 270^\circ\)，在此范围内正切为 \(-1\) 的唯一角是第二象限的 \(135^\circ\)，故 \(\alpha + \beta = 135^\circ\)。
- **自检口诀**：求角题目（尤其已知 \(\tan\alpha, \tan\beta\) 证 \(\alpha+\beta = 45^\circ\) 或 \(135^\circ\)）必须显式写出 \(\alpha+\beta\) 的不等式范围！

### 05 阶梯典例精讲
#### 例题 11.3 · 象限三角函数值与和差角联算（课本例题 15）（L2 象限求值）
已知 \(\sin\alpha = \frac{3}{5}\)，\(\cos\beta = \frac{5}{13}\)，且 \(90^\circ < \alpha < 180^\circ\)，\(270^\circ < \beta < 360^\circ\)，求 \(\sin(\alpha + \beta)\) 与 \(\sec(\alpha - \beta)\) 的值。

- **已知条件**：\(\sin\alpha = \frac{3}{5}\ (90^\circ < \alpha < 180^\circ)\)；\(\cos\beta = \frac{5}{13}\ (270^\circ < \beta < 360^\circ)\)。
- **审题线索**：
  - \(\alpha\) 在第二象限（\(\cos\alpha < 0\)），\(\beta\) 在第四象限（\(\sin\beta < 0\)）
  - 利用勾股数 \((3,4,5)\) 与 \((5,12,13)\) 先定出齐备的 \(\cos\alpha, \sin\beta\)
- **解题策略**：由象限符号求得 \(\cos\alpha\) 与 \(\sin\beta\)，再代入 \(\sin(\alpha+\beta)\) 与 \(\cos(\alpha-\beta)\) 公式，最后取倒数得 \(\sec(\alpha-\beta)\)。
- **原理依据**：和差角公式与 ASTC 象限符号法则。
- **规范解答步骤**：
  1. 因 \(90^\circ < \alpha < 180^\circ\)（第二象限），\(\cos\alpha = -\sqrt{1 - \left(\frac{3}{5}\right)^2} = -\frac{4}{5}\)。
  2. 因 \(270^\circ < \beta < 360^\circ\)（第四象限），\(\sin\beta = -\sqrt{1 - \left(\frac{5}{13}\right)^2} = -\frac{12}{13}\)。
  3. \(\sin(\alpha+\beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta = \frac{3}{5}\cdot\frac{5}{13} + \left(-\frac{4}{5}\right)\left(-\frac{12}{13}\right) = \frac{15 + 48}{65} = \frac{63}{65}\)。
  4. \(\cos(\alpha-\beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta = \left(-\frac{4}{5}\right)\left(\frac{5}{13}\right) + \frac{3}{5}\left(-\frac{12}{13}\right) = -\frac{56}{65}\)。
  5. 取倒数得 \(\sec(\alpha-\beta) = \frac{1}{\cos(\alpha-\beta)} = -\frac{65}{56}\)。
- **标准答案**：\(\sin(\alpha + \beta) = \frac{63}{65}\)；\(\sec(\alpha - \beta) = -\frac{65}{56}\)。
- **采分点**：
  - 正确算出 \(\cos\alpha = -\frac{4}{5}\) 与 \(\sin\beta = -\frac{12}{13}\)（1分）
  - 正确代公式算得 \(\sin(\alpha+\beta) = \frac{63}{65}\)（1分）
  - 算得 \(\cos(\alpha-\beta) = -\frac{56}{65}\) 并取倒数得 \(-\frac{65}{56}\)（1分）
- **验算核对**：注意 \(\cos(\alpha-\beta) = -\frac{56}{65}\)，且题目给的角度 \(90^\circ<\alpha<180^\circ, 270^\circ<\beta<360^\circ\) 使 \(-270^\circ<\alpha-\beta<-90^\circ\) 确在第二/三象限（余弦为负），符号合理。
- **易错提醒**：切忌把 \(\cos\alpha\) 或 \(\sin\beta\) 漏加负号，只要错一个符号最终分子就会变成 \(15-48=-33\)。

#### 例题 11.4 · 辅助角 R-公式合一与值域求法（课本例题 18 变式）（L3 R-公式极值）
将函数 \(f(\theta) = 8\sin\theta - 15\cos\theta\) 表示成 \(R\sin(\theta - \alpha)\)（其中 \(R > 0\)，\(\alpha\) 为锐角）的形式，并求 \(f(\theta)\) 的值域及最大值。

- **已知条件**：\(f(\theta) = 8\sin\theta - 15\cos\theta\)，\(R > 0\)，\(0^\circ < \alpha < 90^\circ\)。
- **审题线索**：
  - 形式为 \(a\sin\theta - b\cos\theta\)，可匹配 \(R\sin(\theta - \alpha) = R\cos\alpha\sin\theta - R\sin\alpha\cos\theta\)
  - 勾股数 \((8, 15, 17)\) 可快速算出 \(R = 17\)
- **解题策略**：设出 \(R\sin(\theta - \alpha)\) 后用正弦差角公式展开，比较 \(\sin\theta\) 与 \(\cos\theta\) 系数联立求 \(R\) 与 \(\alpha\)，再由正弦函数有界性写值域。
- **原理依据**：辅助角合一原理与 \(-1 \le \sin(\theta - \alpha) \le 1\)。
- **规范解答步骤**：
  1. 令 \(8\sin\theta - 15\cos\theta = R\sin(\theta - \alpha) = (R\cos\alpha)\sin\theta - (R\sin\alpha)\cos\theta\)。
  2. 比较系数得：(1) \(R\cos\alpha = 8\)，(2) \(R\sin\alpha = 15\)。
  3. \((1)^2 + (2)^2\) 得 \(R^2 = 8^2 + 15^2 = 289\)，因 \(R > 0\)，故 \(R = 17\)。
  4. \((2) \div (1)\) 得 \(\tan\alpha = \frac{15}{8}\)，因 \(\alpha\) 为锐角，\(\alpha \approx 61.93^\circ\)（即 \(\tan^{-1}\frac{15}{8}\)）。
  5. 故 \(f(\theta) = 17\sin(\theta - 61.93^\circ)\)。因 \(-1 \le \sin(\theta - 61.93^\circ) \le 1\)，值域为 \([-17, 17]\)，最大值为 \(17\)。
- **标准答案**：\(f(\theta) = 17\sin(\theta - 61.93^\circ)\)，值域为 \(\{y \mid -17 \le y \le 17\}\)，最大值为 \(17\)。
- **采分点**：
  - 正确展开比系数得 \(R\cos\alpha = 8, R\sin\alpha = 15\)（1分）
  - 算出 \(R = 17\) 与锐角 \(\alpha \approx 61.93^\circ\)（1分）
  - 正确写出值域 \([-17, 17]\)（1分）
- **验算核对**：检验展开：\(17\cos(61.93^\circ)\sin\theta - 17\sin(61.93^\circ)\cos\theta = 17(\frac{8}{17})\sin\theta - 17(\frac{15}{17})\cos\theta = 8\sin\theta - 15\cos\theta\)。
- **易错提醒**：算 \(\tan\alpha\) 时常把分母分子颠倒成 \(\frac{8}{15}\)；务必每次写清 \(R\cos\alpha\) 与 \(R\sin\alpha\) 再用 \(\frac{R\sin\alpha}{R\cos\alpha}\)。

### 06 四阶实战练习题组
#### 第 1 题（`11.2-p1` · L1 拆角求值 · Paper 1 基础计算）
不用计算器，求 \(\cos 75^\circ\) 的精确值。

- **已知条件**：\(75^\circ = 45^\circ + 30^\circ\)。
- **审题线索**：将 \(75^\circ\) 写成两个特殊角 \(45^\circ + 30^\circ\) 之和。
- **解题策略**：套用余弦和角公式 \(\cos(\alpha+\beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta\)。
- **原理依据**：两角和的余弦公式。
- **规范解答步骤**：
  1. \(\cos 75^\circ = \cos(45^\circ + 30^\circ) = \cos 45^\circ\cos 30^\circ - \sin 45^\circ\sin 30^\circ\)。
  2. 代入特殊角函数值：\(\frac{\sqrt{2}}{2}\cdot\frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2}\cdot\frac{1}{2} = \frac{\sqrt{6} - \sqrt{2}}{4}\)。
- **标准答案**：\(\frac{\sqrt{6} - \sqrt{2}}{4}\)
- **采分点参考**：
  - 正确拆角并写对余弦和角减号（1分）
  - 算出 \(\frac{\sqrt{6}-\sqrt{2}}{4}\)（1分）
- **验算校核**：\(\cos 75^\circ = \sin 15^\circ \approx 0.2588\)，而 \(\frac{2.4495 - 1.4142}{4} \approx 0.2588\)。
- **失分警示**：若中间符号误用加号会算出 \(\frac{\sqrt{6}+\sqrt{2}}{4} = \cos 15^\circ\)。

#### 第 2 题（`11.2-p2` · L2 正切定角 · Paper 1 选择题）
已知 \(\tan\alpha = \frac{1}{2}\)，\(\tan\beta = \frac{1}{3}\)，且 \(\alpha, \beta\) 都是锐角，则 \(\alpha + \beta =\)（　）

- A. \(30^\circ\)
- B. \(45^\circ\)
- C. \(60^\circ\)
- D. \(135^\circ\)

- **正确选项**：B
- **已知条件**：\(\tan\alpha = \frac{1}{2},\ \tan\beta = \frac{1}{3}\)，\(\alpha, \beta \in (0^\circ, 90^\circ)\)。
- **审题线索**：利用 \(\tan(\alpha+\beta)\) 公式求正切值，再结合 \(0^\circ < \alpha+\beta < 180^\circ\) 定出唯一角。
- **解题策略**：代入 \(\tan(\alpha+\beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta}\)，再用正负与区间判角。
- **原理依据**：两角和的正切公式与锐角范围约束。
- **规范解答步骤**：
  1. 计算 \(\tan(\alpha + \beta) = \frac{\frac{1}{2} + \frac{1}{3}}{1 - \frac{1}{2}\cdot\frac{1}{3}} = \frac{\frac{5}{6}}{\frac{5}{6}} = 1\)。
  2. 因为 \(\alpha, \beta\) 均为锐角，所以 \(0^\circ < \alpha + \beta < 180^\circ\)。
  3. 在 \((0^\circ, 180^\circ)\) 内正切值为 \(1\) 的角仅有 \(45^\circ\)，故 \(\alpha + \beta = 45^\circ\)，选 B。
- **标准答案**：B
- **采分点参考**：
  - 算得 \(\tan(\alpha+\beta) = 1\)（1分）
  - 由区间 \((0^\circ, 180^\circ)\) 确定 \(45^\circ\)（1分）
- **验算校核**：实际上因为 \(0 < \tan\alpha < 1\) 且 \(0 < \tan\beta < 1\)，必有 \(\alpha, \beta < 45^\circ\)，所以 \(\alpha + \beta < 90^\circ\)。
- **失分警示**：若考题改为 \(\tan\alpha = 2, \tan\beta = 3\)（均锐角），则 \(\tan(\alpha+\beta) = -1\)，由于 \(90^\circ < \alpha+\beta < 180^\circ\)，答案会变成 \(135^\circ\)。

#### 第 3 题（`11.2-p3` · L3 逆用和角 · Paper 2 技巧求值（课本习题 11.2 #1））
不用计算器，求 \(\tan 32^\circ\tan 13^\circ + \tan 32^\circ + \tan 13^\circ\) 的值。

- **已知条件**：角度 \(32^\circ\) 与 \(13^\circ\) 之和为特殊角 \(45^\circ\)。
- **审题线索**：注意 \(32^\circ + 13^\circ = 45^\circ\)，而 \(\tan 45^\circ = 1\)！
- **解题策略**：写出 \(\tan(32^\circ + 13^\circ) = \frac{\tan 32^\circ + \tan 13^\circ}{1 - \tan 32^\circ\tan 13^\circ} = 1\)，去分母移项即可。
- **原理依据**：两角和正切公式的变形应用：\(\tan\alpha + \tan\beta = \tan(\alpha+\beta)(1 - \tan\alpha\tan\beta)\)。
- **规范解答步骤**：
  1. 利用 \(32^\circ + 13^\circ = 45^\circ\)，有 \(\tan(32^\circ + 13^\circ) = \tan 45^\circ = 1\)。
  2. 由和角正切公式：\(\frac{\tan 32^\circ + \tan 13^\circ}{1 - \tan 32^\circ\tan 13^\circ} = 1\)。
  3. 两边同乘分母得：\(\tan 32^\circ + \tan 13^\circ = 1 - \tan 32^\circ\tan 13^\circ\)。
  4. 移项即得：\(\tan 32^\circ\tan 13^\circ + \tan 32^\circ + \tan 13^\circ = 1\)。
- **标准答案**：\(1\)
- **采分点参考**：
  - 敏锐发现 \(32^\circ + 13^\circ = 45^\circ\) 并列出 \(\tan(32^\circ+13^\circ)=1\)（1分）
  - 变形移项得出结果 \(1\)（1分）
- **验算校核**：一般结论：只要 \(\alpha + \beta = 45^\circ\)，恒有 \((1+\tan\alpha)(1+\tan\beta) = 2\)，即 \(\tan\alpha + \tan\beta + \tan\alpha\tan\beta = 1\)。
- **失分警示**：看到非特殊角 \(32^\circ, 13^\circ\) 不要慌张去按计算器，先检查两角和或差是否为 \(45^\circ, 60^\circ, 90^\circ\)。

#### 第 4 题（`11.2-p4` · L4 分式值域 · Paper 2 综合题（课本总复习题 11 #16））
将 \(5\cos\theta + 12\sin\theta\) 写成 \(R\cos(\theta - \alpha)\) 的形式（其中 \(R > 0\)，\(\alpha\) 为锐角），并据此求函数 \(g(\theta) = \frac{14}{5\cos\theta + 12\sin\theta - 15}\) 的最大值与最小值。

- **已知条件**：\(g(\theta) = \frac{14}{5\cos\theta + 12\sin\theta - 15}\)。
- **审题线索**：展开 \(R\cos(\theta - \alpha) = R\cos\theta\cos\alpha + R\sin\theta\sin\alpha\)；再看分母是否永远不变号！
- **解题策略**：先化为 \(13\cos(\theta - \alpha)\)，求出分子不变时分母的范围 \([-28, -2]\)，取倒数时注意分母恒负。
- **原理依据**：R-公式与倒数函数单调性（同号区间取倒数大小反转）。
- **规范解答步骤**：
  1. 令 \(5\cos\theta + 12\sin\theta = R\cos(\theta - \alpha) = (R\cos\alpha)\cos\theta + (R\sin\alpha)\sin\theta\)。
  2. 得 \(R\cos\alpha = 5\)，\(R\sin\alpha = 12\)，故 \(R = \sqrt{5^2 + 12^2} = 13\)，\(\tan\alpha = \frac{12}{5}\)（\(\alpha \approx 67.38^\circ\)）。
  3. 因此 \(5\cos\theta + 12\sin\theta = 13\cos(\theta - 67.38^\circ) \in [-13, 13]\)。
  4. 分母 \(D(\theta) = 13\cos(\theta - 67.38^\circ) - 15\) 满足 \(-28 \le D(\theta) \le -2 < 0\)（恒负且永不为零）。
  5. 当 \(D(\theta) = -28\)（分母绝对值最大）时，\(g(\theta)_{\max} = \frac{14}{-28} = -\frac{1}{2}\)；当 \(D(\theta) = -2\) 时，\(g(\theta)_{\min} = \frac{14}{-2} = -7\)。
- **标准答案**：\(13\cos(\theta - 67.38^\circ)\)；最大值为 \(-\frac{1}{2}\)，最小值为 \(-7\)。
- **采分点参考**：
  - 准确化出 \(13\cos(\theta - 67.38^\circ)\)（1分）
  - 得出分母范围 \([-28, -2]\)（1分）
  - 正确辨别负值大小，得最大值 \(-\frac{1}{2}\)、最小值 \(-7\)（1分）
- **验算校核**：分母范围为 \([-28, -2]\) 全部为负数，所以 \(-\frac{1}{2} > -7\)，最大与最小值完全没有搞反。
- **失分警示**：负分数比大小极易错把 \(-7\) 当成最大值、\(-\frac{1}{2}\) 当成最小值！记住负数越靠近 0 越大。

### 07 考前 60 秒速记
- 正弦展开异名同号，余弦展开同名异号，正切展开“分子加减同号、分母 1 异号”。
- 求角 \(\alpha\pm\beta\) 必先由已知范围叠加出 \(\alpha\pm\beta\) 的新区间，再由三角函数值唯一定角。
- 遇到 \(a\sin\theta + b\cos\theta\) 立刻用 R-公式合一，振幅 \(R = \sqrt{a^2+b^2}\)，切勿分别放缩。

### 08 本节通关自检与教材知识库溯源
#### 本节通关快测
已知三角形 \(ABC\) 中两直线边 \(AB\) 与 \(AC\) 的斜率分别为 \(m_1 = \frac{1}{2}\) 与 \(m_2 = 3\)，求这两条直线所夹的锐角。

- **规范解答步骤**：
  1. 代入两直线夹角公式：\(\tan\alpha = \left|\frac{m_2 - m_1}{1 + m_1 m_2}\right|\)。
  2. 计算 \(\left|\frac{3 - \frac{1}{2}}{1 + 3 \cdot \frac{1}{2}}\right| = \frac{\frac{5}{2}}{\frac{5}{2}} = 1\)。
  3. 因所求为锐角，故夹角 \(\alpha = 45^\circ\)。
- **标准答案**：\(45^\circ\)
- **采分点参考**：
  - 正确代入斜率夹角公式并取绝对值（1分）
  - 算得 \(\tan\alpha = 1 \implies 45^\circ\)（1分）

#### 关联教材知识库条目
- **[高数一 高一下 P107–P115] 两角之和与差的正弦、余弦与正切公式**（公式 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高一上·下册））
  - 核心内容：由单位圆旋转与两点距离推导cos(α-β)，再推出全部六条和差公式；余弦和差展开后中间符号与括号内相反，正切公式可用于推导两直线夹角公式。
  $$
  \sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta,\quad \cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta,\quad \tan(\alpha \pm \beta) = \frac{\tan\alpha \pm \tan\beta}{1 \mp \tan\alpha\tan\beta}
  $$
  - 标签：和差角公式、两角和与差、直线夹角、特殊角拆角
- **[高数一 高一下 P115–P118] 辅助角合一公式（R-公式）与极值求法**（公式 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高一上·下册））
  - 核心内容：利用和差角公式可将 \(a\sin\theta + b\cos\theta\) 化为 \(R\sin(\theta \pm \alpha)\) 或 \(R\cos(\theta \pm \alpha)\)，课本 P115–116 约定 \(R = \sqrt{a^2+b^2} > 0\) 且 \(\alpha\) 为锐角，从而一步求出函数值域 \([-R, R]\) 或解三角方程。
  $$
  a\sin\theta + b\cos\theta = R\sin(\theta + \alpha),\quad R = \sqrt{a^2 + b^2} > 0,\quad \tan\alpha = \frac{b}{a}\ (a > 0,\ b > 0)
  $$
  - 标签：辅助角公式、R公式、三角函数值域、合一变形

---
## 11.3 倍角的三角函数（高一下 第11.3节（P119–123））

### 01 考纲与教材锚点
- **教材页码**：高一下 第11.3节（P119–123）
- **考纲条目**：二倍角公式（sin 2α, cos 2α, tan 2α）、降幂变形与半角三角函数求值
- **适用大考**：上半年期末考 (sem1_final)、校内预试 (pre_exam)、毕业考 (sem2_final)、UEC 统考 (uec)
- **考频权重**：🔥 I·II双料高频必考（P1 半角/倍角求值必考；P2 证明与微积分降幂基石）
- **核心术语**：二倍角公式 · 升角降幂 · 半角公式 · 三倍角展开
- **前置基础**：
  - 11.2 两角之和的正弦、余弦、正切公式
  - 象限角区间折半后的象限判定
- **学习目标**：
  - 熟练掌握 sin 2α、cos 2α（三种表达形式）与 tan 2α 的正逆向运用
  - 能根据表达式中的常数“+1”或“-1”选择最恰当的 cos 2α 形式进行消元降幂
  - 在给定角 α 范围时，准确判定半角 α/2 所在象限并求出半角三角函数精确值

### 02 核心概念、实验与对照表
#### [核心定义] 二倍角公式的推导与 \(\cos 2\alpha\) 的“三副面孔”（高一下 P119）
在两角和公式中令 \(\beta = \alpha\)，立刻得到二倍角公式：\(\sin 2\alpha = 2\sin\alpha\cos\alpha\)、\(\cos 2\alpha = \cos^2\alpha - \sin^2\alpha\)、\(\tan 2\alpha = \frac{2\tan\alpha}{1 - \tan^2\alpha}\)。

将 \(\sin^2\alpha + \cos^2\alpha = 1\) 代入 \(\cos 2\alpha\)，得到另外两个极重要的纯函数形式：\(\cos 2\alpha = 2\cos^2\alpha - 1\) 与 \(\cos 2\alpha = 1 - 2\sin^2\alpha\)。正因为有三种面孔，\(\cos 2\alpha\) 成为化简证明与解方程中出场率最高的公式。

> **核心提炼**：把“\(2\alpha\)”看作“大角”、把“\(\alpha\)”看作“半角”，则 \(4x\) 与 \(2x\)、\(x\) 与 \(\frac{x}{2}\) 全都适用倍角关系！【教材边界】三倍角公式与万能代换仅在习题 11.3（P122–123）作为证明推导题，正文未单列公式；和差化积与积化和差未在本册正文单列（作【考场拓展】）。

#### [微观本质] 降幂公式与半角求值：为什么半角正负号必须单独重判（高一下 P120–122）
把 \(\cos 2\alpha\) 的两种形式反解平方项，就得到降幂公式：\(\cos^2\alpha = \frac{1 + \cos 2\alpha}{2}\)，\(\sin^2\alpha = \frac{1 - \cos 2\alpha}{2}\)。用 \(\frac{A}{2}\) 代替 \(\alpha\) 即得半角平方公式，开方时正负号完全取决于 \(\frac{A}{2}\) 的象限，而不是 \(A\) 的象限。

例如：当 \(270^\circ < A < 360^\circ\)（第四象限）时，\(A\) 本身余弦为正、正弦为负；但除以 \(2\) 后 \(135^\circ < \frac{A}{2} < 180^\circ\)（第二象限），此时 \(\sin\frac{A}{2} > 0\) 而 \(\cos\frac{A}{2} < 0\)，与 \(A\) 恰恰相反！

> **核心提炼**：求半角函数值永远只有两步走：先将已知角区间除以 2 锁定 \(\frac{A}{2}\) 象限，再代半角公式开方取号。

#### [对比速览] 题目特征 → 第一步动作触发器速查表（11.3）（高一下 P119–123）
识别倍角与半角信号，选对公式一步破局：

| 题目核心特征 | 第一步标准动作 | 原理与常见避坑 |
| --- | --- | --- |
| 出现 \(1 + \cos 2\alpha\)（或 \(1 + \cos A\)） | 代入 \(\cos 2\alpha = 2\cos^2\alpha - 1\)，化为 \(2\cos^2\alpha\) | 瞬间消去常数 \(1\)，再与分子约分 |
| 出现 \(1 - \cos 2\alpha\)（或 \(1 - \cos A\)） | 代入 \(\cos 2\alpha = 1 - 2\sin^2\alpha\)，化为 \(2\sin^2\alpha\) | 注意负号括号：\(1 - (1 - 2\sin^2\alpha) = 2\sin^2\alpha\) |
| 出现 \(\sin\alpha\cos\alpha\) 乘积求值 | 逆用倍角公式改写为 \(\frac{1}{2}\sin 2\alpha\) | 把两个函数压成一个函数并折半系数 |
| 已知 \(\cos\theta\) 与 \(\theta\) 区间，求 \(\sin\frac{\theta}{2}, \cos\frac{\theta}{2}, \tan\frac{\theta}{2}\) | 先把 \(\theta\) 区间同除以 2 定 \(\frac{\theta}{2}\) 象限，再用降幂/半角公式 | 严禁直接套 \(\theta\) 的象限符号！ |

> **核心提炼**：口诀：加余弦配余弦平方（\(1+\cos = 2\cos^2\)），减余弦配正弦平方（\(1-\cos = 2\sin^2\)）。

### 03 图表说明与必背公式卡
#### 图表说明
- **第11章三角恒等式转化关系总图：同角关系、两角和差、二倍角与降幂及辅助角 R-公式**（高一下 P119–123）
  - 图注：图 11.2 二倍角与降幂公式在整个三角恒等变形体系中的核心衔接
  - 图像路径：`assets/fig/v2/math11-trig-identities-map.svg`

#### 必背公式与方程式
##### 二倍角核心公式（高一下 P119, P123）

$$
\sin 2\alpha = 2\sin\alpha\cos\alpha,\qquad \cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 2\cos^2\alpha - 1 = 1 - 2\sin^2\alpha,\qquad \tan 2\alpha = \frac{2\tan\alpha}{1 - \tan^2\alpha}
$$

- **文字表述**：两倍角的正弦、余弦与正切可用单角三角函数表示。
- **适用条件与单位**：tan 2α 要求 α ≠ kπ + π/2 且 tan α ≠ ±1。
- **考场提醒**：【教材边界】三倍角公式与万能代换（如课本习题 11.3 #11 P122–123：cos 2A = (1 - tan²A)/(1 + tan²A)）仅在习题作为证明推导题出现，正文未单列公式；和差化积/积化和差亦未在本册正文单列（作【考场拓展】）。

##### 降幂公式与半角公式（高一下 P121–123）

$$
\sin^2\frac{\theta}{2} = \frac{1 - \cos\theta}{2},\qquad \cos^2\frac{\theta}{2} = \frac{1 + \cos\theta}{2},\qquad \tan\frac{\theta}{2} = \frac{1 - \cos\theta}{\sin\theta} = \frac{\sin\theta}{1 + \cos\theta}
$$

- **文字表述**：正弦、余弦平方项可降次为含 cos θ 的一次式；半角正切的无根号有理式无需再额外讨论正负号。
- **适用条件与单位**：开方求 sin(θ/2) 与 cos(θ/2) 必须先确定 θ/2 所在象限；tan(θ/2) 有理式要求分母非零。
- **考场提醒**：若题干出现 1 ± sin A，可利用 1 = sin²(A/2)+cos²(A/2) 配成 (sin(A/2) ± cos(A/2))²。

### 04 高频陷阱与避坑辨析
#### 误区一：求半角三角函数值时直接套用原角的象限正负号
- **典型错解**：已知 \(270^\circ < A < 360^\circ\) 且 \(\cos A = \frac{8}{17}\)，认为 \(A\) 在第四象限，故 \(\sin\frac{A}{2} < 0\) 且 \(\cos\frac{A}{2} > 0\)。
- **病因诊断**：混淆了 \(A\) 的象限与 \(\frac{A}{2}\) 的象限。将区间整体除以 2 后，\(135^\circ < \frac{A}{2} < 180^\circ\)，实际位于第二象限！
- **正解规范**：先写 \(270^\circ < A < 360^\circ \implies 135^\circ < \frac{A}{2} < 180^\circ\)（第二象限），因此 \(\sin\frac{A}{2} = +\frac{3\sqrt{34}}{34} > 0\)，\(\cos\frac{A}{2} = -\frac{5\sqrt{34}}{34} < 0\)。
- **自检口诀**：遇到任何半角题目，草稿纸第一行必须先写出 \(\frac{A}{2}\) 的不等式区间并标明第几象限。

#### 误区二：遇 \(1 - \cos 2\alpha\) 选错 \(\cos 2\alpha\) 变形或忘记加括号
- **典型错解**：化简 \(1 - \cos 2\alpha\) 写成 \(1 - 1 - 2\sin^2\alpha = -2\sin^2\alpha\)。
- **病因诊断**：代入 \(\cos 2\alpha = 1 - 2\sin^2\alpha\) 时前面有负号却忘记加括号，导致把 \(+2\sin^2\alpha\) 算成 \(-2\sin^2\alpha\)。
- **正解规范**：规范加括号：\(1 - \cos 2\alpha = 1 - (1 - 2\sin^2\alpha) = 2\sin^2\alpha\)。
- **自检口诀**：凡是减号后面代公式，一律先打一对大括号再拆开变号！

### 05 阶梯典例精讲
#### 例题 11.5 · 半角精确值求法（课本例题 20）（L1 半角降幂）
不用计算器，求 \(\sin 22.5^\circ\) 的精确值。

- **已知条件**：\(\theta = 22.5^\circ\)，属于第一象限角。
- **审题线索**：
  - \(2 \times 22.5^\circ = 45^\circ\) 是特殊角
  - 利用 \(\cos 45^\circ = 1 - 2\sin^2 22.5^\circ\) 反解
- **解题策略**：由 \(\cos 2\alpha = 1 - 2\sin^2\alpha\) 解出 \(\sin^2 22.5^\circ\)，再根据第一象限正弦为正开方。
- **原理依据**：二倍角余弦公式的降幂变形。
- **规范解答步骤**：
  1. 由二倍角公式：\(\cos 45^\circ = \cos(2 \times 22.5^\circ) = 1 - 2\sin^2 22.5^\circ\)。
  2. 移项反解：\(\sin^2 22.5^\circ = \frac{1 - \cos 45^\circ}{2} = \frac{1 - \frac{\sqrt{2}}{2}}{2} = \frac{2 - \sqrt{2}}{4}\)。
  3. 开方：\(\sin 22.5^\circ = \pm\frac{\sqrt{2 - \sqrt{2}}}{2}\)。
  4. 因 \(22.5^\circ\) 为第一象限角，\(\sin 22.5^\circ > 0\)，故 \(\sin 22.5^\circ = \frac{\sqrt{2 - \sqrt{2}}}{2}\)。
- **标准答案**：\(\frac{\sqrt{2 - \sqrt{2}}}{2}\)
- **采分点**：
  - 写出 \(\sin^2 22.5^\circ = \frac{1 - \cos 45^\circ}{2}\)（1分）
  - 算得 \(\frac{\sqrt{2 - \sqrt{2}}}{2}\) 并说明 \(\sin 22.5^\circ > 0\)（1分）
- **验算核对**：估算 \(\sqrt{2-1.4142}/2 = \sqrt{0.5858}/2 \approx 0.7654/2 = 0.3827\)，与 \(\sin 22.5^\circ\) 一致。
- **易错提醒**：分母开方后是 \(2\) 而不是 \(4\)，且双重根号外不要漏写。

#### 例题 11.6 · 已知余弦求半角双值（课本习题 11.3 #2）（L2 半角定象限）
已知 \(\cos A = \frac{8}{17}\)，且 \(270^\circ < A < 360^\circ\)，不用计算器，求 \(\sin\frac{A}{2}\) 与 \(\cos\frac{A}{2}\) 的精确值。

- **已知条件**：\(\cos A = \frac{8}{17}\)，\(270^\circ < A < 360^\circ\)。
- **审题线索**：
  - 先将 \(270^\circ < A < 360^\circ\) 两边同除以 2，判断 \(\frac{A}{2}\) 所在象限
  - 再分别代入 \(\sin^2\frac{A}{2} = \frac{1-\cos A}{2}\) 与 \(\cos^2\frac{A}{2} = \frac{1+\cos A}{2}\)
- **解题策略**：象限折半判定符号后，利用半角公式求出平方并有理化分母。
- **原理依据**：半角公式与 ASTC 象限符号。
- **规范解答步骤**：
  1. 由 \(270^\circ < A < 360^\circ\)，两边同除以 2 得 \(135^\circ < \frac{A}{2} < 180^\circ\)，故 \(\frac{A}{2}\) 是第二象限角。
  2. 在第二象限中，\(\sin\frac{A}{2} > 0\)，\(\cos\frac{A}{2} < 0\)。
  3. \(\sin^2\frac{A}{2} = \frac{1 - \cos A}{2} = \frac{1 - \frac{8}{17}}{2} = \frac{9}{34}\)，取正值并有理化：\(\sin\frac{A}{2} = \frac{3}{\sqrt{34}} = \frac{3\sqrt{34}}{34}\)。
  4. \(\cos^2\frac{A}{2} = \frac{1 + \cos A}{2} = \frac{1 + \frac{8}{17}}{2} = \frac{25}{34}\)，取负值并有理化：\(\cos\frac{A}{2} = -\frac{5}{\sqrt{34}} = -\frac{5\sqrt{34}}{34}\)。
- **标准答案**：\(\sin\frac{A}{2} = \frac{3\sqrt{34}}{34}\)，\(\cos\frac{A}{2} = -\frac{5\sqrt{34}}{34}\)。
- **采分点**：
  - 正确推出 \(135^\circ < \frac{A}{2} < 180^\circ\) 并判出正负号（1分）
  - 算出 \(\sin\frac{A}{2} = \frac{3\sqrt{34}}{34}\)（1分）
  - 算出 \(\cos\frac{A}{2} = -\frac{5\sqrt{34}}{34}\)（1分）
- **验算核对**：验证平方和：\(\frac{9}{34} + \frac{25}{34} = 1\)；验证二倍角：\(\cos A = 1 - 2\sin^2\frac{A}{2} = 1 - \frac{18}{34} = \frac{16}{34} = \frac{8}{17}\)。
- **易错提醒**：若忘记有理化分母写成 \(\frac{3}{\sqrt{34}}\)，在统考选择题或标准作答中可能扣结果规范分；同时绝对不能漏掉 \(\cos\frac{A}{2}\) 的负号。

### 06 四阶实战练习题组
#### 第 1 题（`11.3-p1` · L1 逆用倍角 · Paper 1 基础计算）
不用计算器，求 \(2\sin\frac{\pi}{12}\cos\frac{\pi}{12} + (2\cos^2 15^\circ - 1)\) 的精确值。

- **已知条件**：角度为 \(\frac{\pi}{12}\) 与 \(15^\circ\)。
- **审题线索**：两项分别是 \(\sin 2\alpha\) 与 \(\cos 2\beta\) 的展开形式。
- **解题策略**：分别逆用 \(\sin 2\alpha\) 与 \(\cos 2\beta\) 化为特殊角。
- **原理依据**：二倍角正弦与余弦公式。
- **规范解答步骤**：
  1. \(2\sin\frac{\pi}{12}\cos\frac{\pi}{12} = \sin\left(2\cdot\frac{\pi}{12}\right) = \sin\frac{\pi}{6} = \frac{1}{2}\)。
  2. \(2\cos^2 15^\circ - 1 = \cos(2 \times 15^\circ) = \cos 30^\circ = \frac{\sqrt{3}}{2}\)。
  3. 相加得 \(\frac{1}{2} + \frac{\sqrt{3}}{2} = \frac{1 + \sqrt{3}}{2}\)。
- **标准答案**：\(\frac{1 + \sqrt{3}}{2}\)
- **采分点参考**：
  - 逆用得 \(\sin\frac{\pi}{6} = \frac{1}{2}\)（1分）
  - 逆用得 \(\cos 30^\circ = \frac{\sqrt{3}}{2}\) 并相加（1分）
- **验算校核**：因 \(\frac{\pi}{12} = 15^\circ\)，两项分别为 \(\sin 30^\circ\) 与 \(\cos 30^\circ\)，和为 \(\frac{1+\sqrt{3}}{2}\)。
- **失分警示**：注意不要把 \(2\cos^2 15^\circ - 1\) 错记成 \(\sin 30^\circ\)。

#### 第 2 题（`11.3-p2` · L2 半角正切 · Paper 1 选择题（课本随堂练习 11.3a #3））
已知 \(\cos\theta = -\frac{4}{5}\)，且 \(180^\circ < \theta < 270^\circ\)，则 \(\tan\frac{\theta}{2} =\)（　）

- A. \(-3\)
- B. \(3\)
- C. \(-\frac{1}{3}\)
- D. \(\frac{1}{3}\)

- **正确选项**：A
- **已知条件**：\(\cos\theta = -\frac{4}{5}\)，\(180^\circ < \theta < 270^\circ\)。
- **审题线索**：区间除以 2 得 \(90^\circ < \frac{\theta}{2} < 135^\circ\)（第二象限），因此 \(\tan\frac{\theta}{2}\) 必为负值！
- **解题策略**：方法一：用 \(\tan^2\frac{\theta}{2} = \frac{1-\cos\theta}{1+\cos\theta}\) 开方并判第二象限取负；方法二：先定 \(\sin\theta = -\frac{3}{5}\) 再代入 \(\tan\frac{\theta}{2} = \frac{1-\cos\theta}{\sin\theta}\)。
- **原理依据**：半角正切公式与象限符号判定。
- **规范解答步骤**：
  1. 由 \(180^\circ < \theta < 270^\circ\)，得 \(90^\circ < \frac{\theta}{2} < 135^\circ\)（第二象限），故 \(\tan\frac{\theta}{2} < 0\)。
  2. \(\tan^2\frac{\theta}{2} = \frac{1 - \cos\theta}{1 + \cos\theta} = \frac{1 - (-\frac{4}{5})}{1 + (-\frac{4}{5})} = \frac{\frac{9}{5}}{\frac{1}{5}} = 9\)。
  3. 因 \(\tan\frac{\theta}{2} < 0\)，开方取负得 \(\tan\frac{\theta}{2} = -3\)，选 A。
- **标准答案**：A
- **采分点参考**：
  - 推出 \(90^\circ < \frac{\theta}{2} < 135^\circ\) 从而 \(\tan\frac{\theta}{2} < 0\)（1分）
  - 算出 \(\tan^2\frac{\theta}{2} = 9\) 并取负得 \(-3\)（1分）
- **验算校核**：用有理式核对：第三象限 \(\sin\theta = -\frac{3}{5}\)，\(\tan\frac{\theta}{2} = \frac{1 - (-4/5)}{-3/5} = \frac{9/5}{-3/5} = -3\)，完全一致。
- **失分警示**：第三象限角 \(\theta\) 的 \(\tan\theta > 0\)，很容易误导学生把 \(\tan\frac{\theta}{2}\) 也选成正数 B（+3）。

#### 第 3 题（`11.3-p3` · L3 倍角证明 · Paper 2 证明题（课本习题 11.3 #16））
证明恒等式：\(\frac{\sin 2A}{1 + \cos 2A} \cdot \frac{\cos A}{1 + \cos A} = \tan\frac{A}{2}\)。

- **已知条件**：各分母均非零。
- **审题线索**：左边先用二倍角把 \(\sin 2A\) 与 \(1 + \cos 2A\) 降角成 \(A\)，再把留下的 \(A\) 视作 \(\frac{A}{2}\) 的二倍角！
- **解题策略**：连续两轮应用“\(\sin 2x = 2\sin x\cos x\) 与 \(1+\cos 2x = 2\cos^2 x\)”。
- **原理依据**：二倍角公式的级联消元。
- **规范解答步骤**：
  1. 先处理第一部分：\(\frac{\sin 2A}{1 + \cos 2A} = \frac{2\sin A\cos A}{2\cos^2 A} = \frac{\sin A}{\cos A}\)。
  2. 乘以第二部分：左式 \(= \frac{\sin A}{\cos A} \cdot \frac{\cos A}{1 + \cos A} = \frac{\sin A}{1 + \cos A}\)。
  3. 再把 \(A\) 看作 \(2\left(\frac{A}{2}\right)\)：\(\frac{\sin A}{1 + \cos A} = \frac{2\sin\frac{A}{2}\cos\frac{A}{2}}{2\cos^2\frac{A}{2}} = \frac{\sin\frac{A}{2}}{\cos\frac{A}{2}} = \tan\frac{A}{2} =\) 右式。
- **标准答案**：连续两次套用 \(\sin 2x = 2\sin x\cos x\) 与 \(1+\cos 2x = 2\cos^2 x\) 约分，证得左式等于 \(\tan\frac{A}{2}\)。
- **采分点参考**：
  - 第一步将 \(\frac{\sin 2A}{1+\cos 2A}\) 化简为 \(\tan A\) 并消去 \(\cos A\)（1分）
  - 第二步将 \(\frac{\sin A}{1+\cos A}\) 化为 \(\tan\frac{A}{2}\)（2分）
- **验算校核**：记忆捷径：\(\frac{\sin 2x}{1 + \cos 2x} = \tan x\) 是一条极其有用的二级结论。
- **失分警示**：在第二步不要把 \(1 + \cos A\) 误代成 \(1 + 2\cos^2\frac{A}{2} - 1\) 外加忘记把分子 \(\sin A\) 也跟着折半成 \(\frac{A}{2}\)。

#### 第 4 题（`11.3-p4` · L4 根式与特值 · Paper 2 综合题（课本总复习题 11 #6））
若 \(\frac{\pi}{2} < A < \pi\)，证明 \(\sqrt{\frac{1 - \cos 2A}{1 + \cos 2A}} = -\tan A\)；据此不用计算器，求 \(\tan\frac{7\pi}{12}\) 的精确值。

- **已知条件**：\(\frac{\pi}{2} < A < \pi\)。
- **审题线索**：根号内恰为 \(\tan^2 A\)，结合第二象限 \(\tan A < 0\) 开方得 \(-\tan A\)；第二问直接令 \(A = \frac{7\pi}{12}\)！
- **解题策略**：先化简根式证明第一问；再取 \(A = \frac{7\pi}{12}\)（恰好在 \(\left(\frac{\pi}{2}, \pi\right)\) 内），求 \(2A = \frac{7\pi}{6}\) 的余弦值代入。
- **原理依据**：\(\sqrt{\tan^2 A} = |\tan A|\) 与降幂公式。
- **规范解答步骤**：
  1. 化简根号内：\(\frac{1 - \cos 2A}{1 + \cos 2A} = \frac{2\sin^2 A}{2\cos^2 A} = \tan^2 A\)。
  2. 开方：\(\sqrt{\tan^2 A} = |\tan A|\)。因 \(\frac{\pi}{2} < A < \pi\)（第二象限），\(\tan A < 0\)，故 \(|\tan A| = -\tan A\)，即原式得证。
  3. 第二问：因 \(\frac{\pi}{2} < \frac{7\pi}{12} < \pi\)，令 \(A = \frac{7\pi}{12}\)，则 \(2A = \frac{7\pi}{6}\)，且 \(\cos\frac{7\pi}{6} = -\cos\frac{\pi}{6} = -\frac{\sqrt{3}}{2}\)。
  4. 由上式得 \(\tan\frac{7\pi}{12} = -\sqrt{\frac{1 - \cos\frac{7\pi}{6}}{1 + \cos\frac{7\pi}{6}}} = -\sqrt{\frac{1 + \frac{\sqrt{3}}{2}}{1 - \frac{\sqrt{3}}{2}}} = -\sqrt{\frac{2 + \sqrt{3}}{2 - \sqrt{3}}} = -\sqrt{(2 + \sqrt{3})^2} = -(2 + \sqrt{3})\)。
- **标准答案**：证得等式；\(\tan\frac{7\pi}{12} = -2 - \sqrt{3}\)（或 \(-\sqrt{7 + 4\sqrt{3}}\)）。
- **采分点参考**：
  - 化简根号内为 \(\tan^2 A\) 并根据第二象限 \(\tan A < 0\) 说明负号（1分）
  - 正确令 \(A = \frac{7\pi}{12}\) 算出 \(\cos\frac{7\pi}{6} = -\frac{\sqrt{3}}{2}\)（1分）
  - 有理化化简得出 \(-2 - \sqrt{3}\)（1分）
- **验算校核**：验证 \(\tan\frac{7\pi}{12} = \tan 105^\circ = \tan(60^\circ + 45^\circ) = \frac{\sqrt{3}+1}{1-\sqrt{3}} = -2 - \sqrt{3}\)，两者完全一致！
- **失分警示**：开方 \(\sqrt{(2+\sqrt{3})^2}\) 可以继续化简成 \(2+\sqrt{3}\)，不要停在 \(-\sqrt{7+4\sqrt{3}}\) 忘了分母有理化。

### 07 考前 60 秒速记
- \(\cos 2\alpha\) 三姐妹：\(\cos^2\alpha - \sin^2\alpha = 2\cos^2\alpha - 1 = 1 - 2\sin^2\alpha\)。
- 消 1 降幂口诀：\(1 + \cos 2\alpha = 2\cos^2\alpha\)，\(1 - \cos 2\alpha = 2\sin^2\alpha\)。
- 求半角函数值前先把已知角范围除以 2 确定 \(\frac{\theta}{2}\) 象限，切忌照抄原角正负号。

### 08 本节通关自检与教材知识库溯源
#### 本节通关快测
【考场拓展 / 教材习题 11.3 推导 P122–123】试把 \(\cos 3A\) 表示成仅含 \(\cos A\) 的多项式（三倍角余弦公式）。

- **规范解答步骤**：
  1. 拆角：\(\cos 3A = \cos(2A + A) = \cos 2A\cos A - \sin 2A\sin A\)。
  2. 代入倍角公式：\((2\cos^2 A - 1)\cos A - (2\sin A\cos A)\sin A = 2\cos^3 A - \cos A - 2\cos A(1 - \cos^2 A)\)。
  3. 展开合并同类项：\(2\cos^3 A - \cos A - 2\cos A + 2\cos^3 A = 4\cos^3 A - 3\cos A\)。
- **标准答案**：\(\cos 3A = 4\cos^3 A - 3\cos A\)
- **采分点参考**：
  - 正确拆成 \(\cos(2A+A)\) 并代二倍角（1分）
  - 用 \(\sin^2 A = 1 - \cos^2 A\) 合并得 \(4\cos^3 A - 3\cos A\)（1分）

#### 关联教材知识库条目
- **[高数一 高一下 P119–P123] 二倍角公式与降幂半角变形**（公式 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高一上·下册））
  - 核心内容：在和角公式中令β=α可得sin 2α、cos 2α（三种等价形式）与tan 2α；其中cos 2α变形是高数降幂与消去常数1的核心工具，求半角三角函数值时必须先判定半角所在象限。
  $$
  \sin 2\alpha = 2\sin\alpha\cos\alpha,\quad \cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 2\cos^2\alpha - 1 = 1 - 2\sin^2\alpha,\quad \tan 2\alpha = \frac{2\tan\alpha}{1 - \tan^2\alpha}
  $$
  - 标签：倍角公式、半角公式、降幂公式、象限符号

---
## 11.4 三角方程式（高一下 第11.4节（P124–141））

### 01 考纲与教材锚点
- **教材页码**：高一下 第11.4节（P124–141）
- **考纲条目**：三角方程式的有条件解、一般解（弧度制）与图解法
- **适用大考**：上半年期末考 (sem1_final)、校内预试 (pre_exam)、毕业考 (sem2_final)、UEC 统考 (uec)
- **考频权重**：🔥 I·II双料压轴核心（选择考区间解/解的个数，作答考倍角/齐次/R-公式综合方程）
- **核心术语**：三角方程式 · 有条件的解 · 一般解 · 增根与丢根 · 图解法
- **前置基础**：
  - 9.4 反三角函数与相伴锐角
  - 11.1–11.3 同角、和差、倍角与辅助角公式
- **学习目标**：
  - 熟练求解给定区间内的三角方程式（含倍角 kx 与平移 x+φ 时的区间同步缩放）
  - 杜绝两边约去含未知数的三角因式，规范使用移项因式分解与齐次式同除 cos²θ
  - 准确写出正弦、余弦、正切方程的一般解（弧度制），并会用图解法判断实根个数

### 02 核心概念、实验与对照表
#### [微观本质] 有条件解的标准四步法（尤其含 \(kx\) 与 \(x+\varphi\) 的区间变换）（高一下 P124–129）
基本思路：先用恒等式把原方程化为一个或多个基本方程（\(\sin u = a\)、\(\cos u = a\)、\(\tan u = a\)），再在目标区间内找尽全部满足符号的象限角。

关键一环：当未知角不是单纯的 \(x\)，而是 \(2x\)、\(3x\) 或 \(x + \frac{\pi}{6}\) 时，必须在求解前先对已知区间作完全相同的代数缩放或平移！例如 \(0^\circ \le x \le 360^\circ\) 时解 \(\tan 2x = -\sqrt{3}\)，必须先写出 \(0^\circ \le 2x \le 720^\circ\)（转两整圈，共得 4 个 \(2x\) 值），再除以 2 才不会漏掉 \(180^\circ\) 之后的那一半根。

> **核心提炼**：复合角解方程的第一步永远不是找角，而是先把 \(u = kx + \varphi\) 的新区间不等式写出来！默认精确度（P127）：角度 \(0.01^\circ\)，弧度 \(0.0001\)。

#### [核心定义] 三角方程式的一般解与图解法（高一下 P130–138）
因为三角函数具有周期性，不限区间时方程有无穷多个解，须用含整数参数 \(n \in \mathbb{Z}\) 的一般解公式表示（UEC 要求用弧度制）。口诀：正弦交错用 \(n\pi + (-1)^n\alpha\)，余弦对称用 \(2n\pi \pm \alpha\)，正切周期减半用 \(n\pi + \alpha\)。

当方程混合了三角函数与多项式（如 \(2\cos x = x + 1\)）无法用代数解析求解时，可改写成 \(g(x) = h(x)\)，在同一坐标系中作出两个函数在指定区间内的图像，交点的横坐标就是方程的近似解，交点个数即方程解的个数。

> **核心提炼**：一般解写完必须加上“\(n \in \mathbb{Z}\)”；图解法先拆出容易作图的两边（如把直线与标准三角波分开）。

#### [对比速览] 题目特征 → 第一步动作触发器速查表（11.4）（高一下 P124–141）
UEC 考场五大常见三角方程类型与第一步对应处理：

| 方程式典型外形 | 第一步标准动作 | 常见陷阱 |
| --- | --- | --- |
| \(\tan 2x = k\) 或 \(\cos(x + \frac{\pi}{6}) = k\) | 先同步缩放或平移区间（如 \(0 \le 2x \le 720^\circ\)） | 忘记转第二圈漏掉一半解 |
| \(4\sin^2 x = 3\sin x\) 或 \(\sin 2x = \cos x\) | 全部移到左边提取公因式：\(\sin x(4\sin x - 3) = 0\) | 两边直接约去 \(\sin x\) 丢失 \(\sin x = 0\) 的根 |
| \(a\sin^2\theta + b\sin\theta\cos\theta + c\cos^2\theta = 0\) | 先检验 \(\cos\theta = 0\) 不成立后，同除 \(\cos^2\theta\) 化为 \(\tan\theta\) 二次方程 | 忘了检查 \(\cos\theta = 0\) 或 \(\tan\theta\) 的第二/四象限根 |
| \(\cos 2x + 3\cos x + 2 = 0\) | 用 \(\cos 2x = 2\cos^2 x - 1\) 统一为 \(\cos x\) 的二次方程 | 选错成 \(\cos^2 x - \sin^2 x\) 导致仍含两种函数 |
| \(\sqrt{3}\cos x - \sin x = 1\)（一次齐次式） | 先用 R-公式合一为 \(2\cos(x + \frac{\pi}{6}) = 1\)，再平移区间 | 用两边平方去根号法会平白制造出需要验根舍去的增根 |

> **核心提炼**：含 \(a\sin x + b\cos x = c\) 优先用 R-公式合一，不建议两边平方（平方易产生增根）。

### 03 图表说明与必背公式卡
#### 图表说明
- **11.4 三角方程式 ASTC 象限多解、倍角区间倍增与防丢根对照图**（高一下 P124–136）
  - 图注：图 11.3 三角方程式象限多解、倍角区间同步缩放与防丢根法则
  - 图像路径：`assets/fig/v2/math11-trig-equation-quadrants.svg`

#### 必背公式与方程式
##### 基本三角方程式的一般解公式（弧度制）（高一下 P130–136）

$$
\sin x = \sin\alpha \implies x = n\pi + (-1)^n\alpha;\qquad \cos x = \cos\alpha \implies x = 2n\pi \pm \alpha;\qquad \tan x = \tan\alpha \implies x = n\pi + \alpha\quad (n \in \mathbb{Z})
$$

- **文字表述**：若 α 为基本角，则正弦一般解为 nπ + (-1)ⁿα，余弦一般解为 2nπ ± α，正切一般解为 nπ + α（n 为任意整数）。
- **适用条件与单位**：n ∈ Z；其中 tan x = tan α 需保证 α ≠ kπ + π/2；一般角 α 通常取主值区间内的解。
- **考场提醒**：特殊值可直接合并简化：如 sin x = 0 ⇔ x = nπ；cos x = 0 ⇔ x = (2n+1)π/2；sin x = ±1 与 0 合并为 x = nπ/2。

##### 三角方程式的图解交点原理（高一下 P137–138）

$$
f(x) = g(x) - h(x) = 0 \iff g(x) = h(x)
$$

- **文字表述**：原方程在给定区间内解的个数等于两个分解函数图像在该区间内的交点个数。
- **适用条件与单位**：作图前需先将两函数都化为已知波幅、周期与平移的易画曲线或直线。
- **考场提醒**：求“解的个数”时务必精确画出区间端点处的 y 值（例如 x = 0 与 x = 2π 处的函数高低对比）。

### 04 高频陷阱与避坑辨析
#### 误区一：方程两边随手约去 \(\sin x\) 或 \(\cos x\) 造成致命丢根
- **典型错解**：解 \(4\sin^2 x = 3\sin x\ (0^\circ \le x \le 180^\circ)\) 时，两边同除以 \(\sin x\) 得 \(\sin x = \frac{3}{4}\)，只答 \(48.59^\circ, 131.41^\circ\)。
- **病因诊断**：当 \(\sin x = 0\) 时除数为零，直接约去公因式相当于强行删掉了所有使 \(\sin x = 0\) 的解（即 \(0^\circ\) 与 \(180^\circ\)）！
- **正解规范**：移项因式分解：\(\sin x(4\sin x - 3) = 0 \implies \sin x = 0\) 或 \(\sin x = \frac{3}{4}\)，完整解集为 \(0^\circ, 48.59^\circ, 131.41^\circ, 180^\circ\)。
- **自检口诀**：解任何方程永远牢记：能移项提取公因式的，绝对不许两边同除含未知数的式子！

#### 误区二：解 \(\tan 2x = -\sqrt{3}\) 或 \(\sin 2x = k\) 忘记将角度区间倍增
- **典型错解**：解 \(\tan 2x = -\sqrt{3}\)（\(0^\circ \le x \le 360^\circ\)），只找一圈内正切为负的角 \(2x = 120^\circ, 300^\circ\)，得 \(x = 60^\circ, 150^\circ\)。
- **病因诊断**：\(x\) 的范围是 \([0^\circ, 360^\circ]\)，意味着 \(2x\) 的合法范围是 \([0^\circ, 720^\circ]\)（整整两圈）。只找一圈会正好漏掉一半的根！
- **正解规范**：先写区间倍增：\(0^\circ \le 2x \le 720^\circ\)，列出全部两圈解 \(2x = 120^\circ, 300^\circ, 480^\circ, 660^\circ\)，再除以 2 得 \(x = 60^\circ, 150^\circ, 240^\circ, 330^\circ\)。
- **自检口诀**：看到 \(\sin kx, \cos kx, \tan kx\)，第一行立刻把区间乘以 \(k\)！

#### 误区三：忘记检验 \(|\sin x| \le 1, |\cos x| \le 1\) 或区间外无解情形
- **典型错解**：由 \(2\sin^2 x + 3\cos x = 0\) 因式分解得 \((2\cos x + 1)(\cos x - 2) = 0\)，写下 \(\cos x = 2\) 却不会舍去；或解 \(\cos\frac{x}{2} = -\frac{\sqrt{2}}{2}\)（\(-180^\circ \le x \le 180^\circ\)）硬凑负角。
- **病因诊断**：未检查值域与缩放后区间的符号可行性。当 \(-180^\circ \le x \le 180^\circ\) 时 \(-90^\circ \le \frac{x}{2} \le 90^\circ\)，此时 \(\cos\frac{x}{2} \ge 0\) 恒非负，不可能等于负数。
- **正解规范**：遇 \(\cos x = 2 > 1\) 明确标注“无解（因 \(-1 \le \cos x \le 1\)）”；遇缩放区间与函数符号冲突时直接下结论“此方程式无解”。
- **自检口诀**：求出基本三角函数值后，先扫一眼绝对值是否不超过 1（针对 sin/cos）及在缩放区间内符号是否可行。

### 05 阶梯典例精讲
#### 例题 11.7 · 倍角条件解的区间倍增法（课本例题 23）（L2 倍角区间）
解方程式 \(\tan 2x = -\sqrt{3}\)，其中 \(0^\circ \le x \le 360^\circ\)。

- **已知条件**：\(\tan 2x = -\sqrt{3}\)，\(0^\circ \le x \le 360^\circ\)。
- **审题线索**：
  - 未知角为 \(2x\)，先把 \(0^\circ \le x \le 360^\circ\) 同步乘 2
  - \(\tan 2x < 0\) 说明 \(2x\) 落在第二或第四象限，相伴锐角为 \(60^\circ\)
- **解题策略**：倍增区间至 \([0^\circ, 720^\circ]\)，在两圈内依次求尽所有第二、四象限角，最后同除 2。
- **原理依据**：正切函数周期性（\(180^\circ\)）与区间同步缩放。
- **规范解答步骤**：
  1. 区间倍增：由 \(0^\circ \le x \le 360^\circ\)，得 \(0^\circ \le 2x \le 720^\circ\)。
  2. 找相伴锐角：\(\tan^{-1}(\sqrt{3}) = 60^\circ\)。因 \(\tan 2x = -\sqrt{3} < 0\)，\(2x\) 属第二或第四象限角。
  3. 第一圈（\(0^\circ \sim 360^\circ\)）：\(2x = 180^\circ - 60^\circ = 120^\circ\)，\(360^\circ - 60^\circ = 300^\circ\)。
  4. 第二圈（加 \(360^\circ\)）：\(2x = 120^\circ + 360^\circ = 480^\circ\)，\(300^\circ + 360^\circ = 660^\circ\)。
  5. 同除以 2：\(x = 60^\circ, 150^\circ, 240^\circ, 330^\circ\)。
- **标准答案**：\(x = 60^\circ,\ 150^\circ,\ 240^\circ,\ 330^\circ\)
- **采分点**：
  - 显式写出 \(0^\circ \le 2x \le 720^\circ\) 并确定第二、四象限（1分）
  - 完整求得四个 \(x\) 值 \(60^\circ, 150^\circ, 240^\circ, 330^\circ\)（2分）
- **验算核对**：把四根代回 \(2x\)：\(120^\circ, 300^\circ, 480^\circ, 660^\circ\)，正切值全为 \(-\sqrt{3}\)，且全在 \([0^\circ, 360^\circ]\) 内。
- **易错提醒**：若漏写第二圈 \(480^\circ, 660^\circ\) 会直接丢掉一半分数。

#### 例题 11.8 · 含 \(\cos 2x\) 与 \(\cos x\) 的二次三角方程（课本例题 28）（L3 倍角化同角）
解方程式 \(\cos 2x + 3\cos x + 2 = 0\)，其中 \(0 \le x \le 2\pi\)。

- **已知条件**：\(\cos 2x + 3\cos x + 2 = 0\)，\(0 \le x \le 2\pi\)。
- **审题线索**：
  - 一次项是 \(\cos x\)，因此把 \(\cos 2x\) 换成纯余弦形式 \(2\cos^2 x - 1\)
  - 转化为关于 \(\cos x\) 的一元二次方程因式分解
- **解题策略**：统一角与函数名为 \(\cos x\) 后因式分解，分别在 \([0, 2\pi]\) 内求出全部满足条件的弧度解。
- **原理依据**：\(\cos 2x = 2\cos^2 x - 1\) 与因式分解求根。
- **规范解答步骤**：
  1. 代入 \(\cos 2x = 2\cos^2 x - 1\)：\((2\cos^2 x - 1) + 3\cos x + 2 = 0\)。
  2. 整理得 \(2\cos^2 x + 3\cos x + 1 = 0\)。
  3. 因式分解：\((2\cos x + 1)(\cos x + 1) = 0\)，得 \(\cos x = -\frac{1}{2}\) 或 \(\cos x = -1\)。
  4. 若 \(\cos x = -\frac{1}{2}\)（第二、三象限，相伴锐角 \(\frac{\pi}{3}\)），得 \(x = \frac{2\pi}{3},\ \frac{4\pi}{3}\)。
  5. 若 \(\cos x = -1\)，得 \(x = \pi\)。综上，\(x = \frac{2\pi}{3},\ \pi,\ \frac{4\pi}{3}\)。
- **标准答案**：\(x = \frac{2\pi}{3},\ \pi,\ \frac{4\pi}{3}\)
- **采分点**：
  - 正确选用 \(\cos 2x = 2\cos^2 x - 1\) 整理得 \(2\cos^2 x + 3\cos x + 1 = 0\)（1分）
  - 因式分解得 \(\cos x = -\frac{1}{2}\) 与 \(\cos x = -1\)（1分）
  - 求全三个弧度解 \(\frac{2\pi}{3}, \pi, \frac{4\pi}{3}\)（1分）
- **验算核对**：代入 \(x = \pi\)：\(\cos 2\pi + 3\cos\pi + 2 = 1 - 3 + 2 = 0\)；代入 \(x = \frac{2\pi}{3}\)：\(\cos\frac{4\pi}{3} + 3(-\frac{1}{2}) + 2 = -\frac{1}{2} - \frac{3}{2} + 2 = 0\)。
- **易错提醒**：注意题目给的是弧度区间 \(0 \le x \le 2\pi\)，答案必须写弧度 \(\frac{2\pi}{3}, \pi, \frac{4\pi}{3}\) 而非角度。

### 06 四阶实战练习题组
#### 第 1 题（`11.4-p1` · L1 基本方程 · Paper 1 基础计算）
解方程式 \(2\sin x + 1 = 0\)，其中 \(0^\circ \le x \le 360^\circ\)。

- **已知条件**：\(0^\circ \le x \le 360^\circ\)。
- **审题线索**：化为 \(\sin x = -\frac{1}{2}\)，正弦为负在第三、四象限，相伴锐角 \(30^\circ\)。
- **解题策略**：直接移项求 \(\sin x\)，按第三、四象限写出两解。
- **原理依据**：基本三角方程的条件解与 ASTC 符号。
- **规范解答步骤**：
  1. \(2\sin x + 1 = 0 \implies \sin x = -\frac{1}{2}\)。
  2. 相伴锐角 \(\alpha = 30^\circ\)，因 \(\sin x < 0\)，\(x\) 属于第三或第四象限。
  3. 第三象限：\(180^\circ + 30^\circ = 210^\circ\)；第四象限：\(360^\circ - 30^\circ = 330^\circ\)。
- **标准答案**：\(x = 210^\circ,\ 330^\circ\)
- **采分点参考**：
  - 解得 \(\sin x = -\frac{1}{2}\)（1分）
  - 正确写出 \(210^\circ, 330^\circ\)（1分）
- **验算校核**：\(2\sin 210^\circ + 1 = 2(-0.5)+1 = 0\)。
- **失分警示**：勿把第四象限角写成 \(-30^\circ\)（不在 \([0^\circ, 360^\circ]\) 内）。

#### 第 2 题（`11.4-p2` · L2 防丢根判别 · Paper 1 选择题（课本例题 25 改编））
在区间 \(0^\circ \le x \le 180^\circ\) 内，方程式 \(4\sin^2 x = 3\sin x\) 共有多少个实数解？（　）

- A. 1 个
- B. 2 个
- C. 3 个
- D. 4 个

- **正确选项**：D
- **已知条件**：\(4\sin^2 x = 3\sin x\)，\(0^\circ \le x \le 180^\circ\)。
- **审题线索**：严禁两边约去 \(\sin x\)！移项提公因式后分别解 \(\sin x = 0\) 与 \(\sin x = \frac{3}{4}\)。
- **解题策略**：移项因式分解为 \(\sin x(4\sin x - 3) = 0\)，逐支数出 \([0^\circ, 180^\circ]\) 内的解。
- **原理依据**：零乘积性质与正弦函数在 \([0^\circ, 180^\circ]\) 上的图像特征。
- **规范解答步骤**：
  1. 移项提取公因式：\(4\sin^2 x - 3\sin x = 0 \implies \sin x(4\sin x - 3) = 0\)。
  2. 第一支 \(\sin x = 0\)：在闭区间 \([0^\circ, 180^\circ]\) 内有 \(x = 0^\circ\) 和 \(x = 180^\circ\) 共 2 个解。
  3. 第二支 \(\sin x = \frac{3}{4}\in (0, 1)\)：在第一、二象限各有 1 个解（约 \(48.59^\circ\) 与 \(131.41^\circ\)），共 2 个解。
  4. 合计 \(2 + 2 = 4\) 个解，选 D。
- **标准答案**：D
- **采分点参考**：
  - 正确移项提取 \(\sin x\) 未丢根（1分）
  - 数全四个解包括端点 \(0^\circ, 180^\circ\)，选 D（1分）
- **验算校核**：检查端点：\(x=0^\circ\) 与 \(x=180^\circ\) 均在闭区间 \(0^\circ \le x \le 180^\circ\) 内，代入原式两边都是 0。
- **失分警示**：若约去 \(\sin x\) 会错选 B（2 个）；若忽略闭区间端点 \(0^\circ\) 或 \(180^\circ\) 会错选 C（3 个）。

#### 第 3 题（`11.4-p3` · L3 辅助角解方程 · Paper 2 综合求解（课本例题 30））
解方程式 \(\sqrt{3}\cos x - \sin x = 1\)，其中 \(0 \le x \le 2\pi\)。

- **已知条件**：\(\sqrt{3}\cos x - \sin x = 1\)，\(0 \le x \le 2\pi\)。
- **审题线索**：利用 R-公式把左边化成 \(2\cos\left(x + \frac{\pi}{6}\right)\)，再同步把区间 \([0, 2\pi]\) 平移 \(+\frac{\pi}{6}\)！
- **解题策略**：设 \(\sqrt{3}\cos x - \sin x = R\cos(x + \alpha)\) 求出 \(R=2, \alpha=\frac{\pi}{6}\)，再在平移区间 \([\frac{\pi}{6}, \frac{13\pi}{6}]\) 内求解。
- **原理依据**：辅助角 R-公式与区间同步平移。
- **规范解答步骤**：
  1. 令 \(\sqrt{3}\cos x - \sin x = R\cos(x + \alpha) = R\cos\alpha\cos x - R\sin\alpha\sin x\)。
  2. 比较系数：\(R\cos\alpha = \sqrt{3}\)，\(R\sin\alpha = 1\)，解得 \(R = 2\)，\(\tan\alpha = \frac{1}{\sqrt{3}} \implies \alpha = \frac{\pi}{6}\)。
  3. 原方程化为 \(2\cos\left(x + \frac{\pi}{6}\right) = 1 \implies \cos\left(x + \frac{\pi}{6}\right) = \frac{1}{2}\)。
  4. 平移区间：由 \(0 \le x \le 2\pi\)，得 \(\frac{\pi}{6} \le x + \frac{\pi}{6} \le \frac{13\pi}{6}\)。
  5. 在该区间内余弦为 \(\frac{1}{2}\) 的角有 \(x + \frac{\pi}{6} = \frac{\pi}{3}\) 及 \(2\pi - \frac{\pi}{3} = \frac{5\pi}{3}\)（注意 \(2\pi + \frac{\pi}{3} = \frac{7\pi}{3} > \frac{13\pi}{6}\) 超出区间）。
  6. 减去 \(\frac{\pi}{6}\) 得 \(x = \frac{\pi}{6}\) 或 \(x = \frac{3\pi}{2}\)。
- **标准答案**：\(x = \frac{\pi}{6},\ \frac{3\pi}{2}\)
- **采分点参考**：
  - 准确用 R-公式化为 \(2\cos(x+\frac{\pi}{6})=1\)（1分）
  - 写出平移区间并解得 \(x+\frac{\pi}{6} = \frac{\pi}{3}, \frac{5\pi}{3}\)（1分）
  - 得出 \(x = \frac{\pi}{6}, \frac{3\pi}{2}\)（1分）
- **验算校核**：代回原方程：\(x = \frac{\pi}{6}\) 时 \(\sqrt{3}(\frac{\sqrt{3}}{2}) - \frac{1}{2} = \frac{3-1}{2} = 1\)；\(x = \frac{3\pi}{2}\) 时 \(0 - (-1) = 1\)。
- **失分警示**：如果不先平移区间而直接算 \(x + \frac{\pi}{6} = \frac{\pi}{3}, \frac{5\pi}{3}\)，在 \(\sin(x - \frac{\pi}{3})\) 等减角情形极易漏掉一个周期边缘解。

#### 第 4 题（`11.4-p4` · L4 一般解与图解 · Paper 2 压轴双问（课本习题 11.4b #5 + 例题 40））
(a) 求方程式 \(3\sin\theta + \cos 2\theta = 2\) 的一般解；(b) 用图解法说明方程式 \(2\cos x = x + 1\) 在区间 \(0 \le x \le 2\pi\) 内解的个数。

- **已知条件**：(a) \(3\sin\theta + \cos 2\theta = 2\)；(b) \(2\cos x = x + 1,\ x \in [0, 2\pi]\)。
- **审题线索**：(a) 用 \(\cos 2\theta = 1 - 2\sin^2\theta\) 化为 \(\sin\theta\) 二次方程后再用一般解公式；(b) 分别分析 \(g(x)=2\cos x\) 与直线 \(h(x)=x+1\) 在 \([0, \frac{\pi}{2}]\) 和 \([\frac{\pi}{2}, 2\pi]\) 上的高低位置。
- **解题策略**：(a) 降角因式分解并写两条一般解；(b) 画出或分段比较 \(g(x)=2\cos x\) 与 \(h(x)=x+1\) 端点值。
- **原理依据**：二倍角化同角、三角方程一般解公式与图解交点法。
- **规范解答步骤**：
  1. 解 (a)：代入 \(\cos 2\theta = 1 - 2\sin^2\theta\)，得 \(3\sin\theta + 1 - 2\sin^2\theta = 2\)，即 \(2\sin^2\theta - 3\sin\theta + 1 = 0\)。
  2. 因式分解：\((2\sin\theta - 1)(\sin\theta - 1) = 0\)，得 \(\sin\theta = \frac{1}{2}\) 或 \(\sin\theta = 1\)。
  3. 故一般解为 \(\theta = n\pi + (-1)^n\frac{\pi}{6}\) 或 \(\theta = 2n\pi + \frac{\pi}{2}\)（\(n \in \mathbb{Z}\)）。
  4. 解 (b)：令 \(g(x) = 2\cos x\)，\(h(x) = x + 1\)。在 \(x = 0\) 处，\(g(0) = 2 > h(0) = 1\)；在 \(x = \frac{\pi}{2}\) 处，\(g\left(\frac{\pi}{2}\right) = 0 < h\left(\frac{\pi}{2}\right) = \frac{\pi}{2} + 1 \approx 2.57\)。
  5. 因在 \([0, \frac{\pi}{2}]\) 上 \(g(x)\) 严格递减而 \(h(x)\) 严格递增，两图像恰有 1 个交点；在 \([\frac{\pi}{2}, 2\pi]\) 上恒有 \(g(x) \le 2 < 2.57 \le h(x)\)，无其他交点。故共有 1 个解。
- **标准答案**：(a) \(\theta = n\pi + (-1)^n\frac{\pi}{6}\) 或 \(\theta = 2n\pi + \frac{\pi}{2}\ (n \in \mathbb{Z})\)；(b) 共有 \(1\) 个解。
- **采分点参考**：
  - (a) 化简因式分解得 \(\sin\theta = \frac{1}{2}\) 或 \(1\)（1分）
  - (a) 准确写出两条一般解并注明 \(n \in \mathbb{Z}\)（1分）
  - (b) 通过端点对比与值域界定说明共有 1 个交点（2分）
- **验算校核**：注意 \(\sin\theta = 1\) 用 \(n\pi + (-1)^n\frac{\pi}{2}\) 也可，当 \(n\) 为偶数 \(2k\) 时为 \(2k\pi + \frac{\pi}{2}\)，当 \(n\) 为奇数 \(2k+1\) 时为 \((2k+1)\pi - \frac{\pi}{2} = 2k\pi + \frac{\pi}{2}\)，两者完全等价！
- **失分警示**：在 (b) 中若草图画不准，易误以为在 \(2\pi\) 附近 \(g(2\pi)=2\) 会与直线再次相交——其实 \(h(2\pi)=2\pi+1 \approx 7.28\) 远高于 2。

### 07 考前 60 秒速记
- 条件解遇倍角 \(kx\) 或平移 \(x+\varphi\)，第一步先把已知区间同步缩放或平移。
- 方程严禁两边约去 \(\sin x\) 或 \(\cos x\)，必须移项因式分解；齐次式同除 \(\cos^2 x\) 前先验 \(\cos x \ne 0\)。
- 一般解用弧度制并写 \(n\in\mathbb{Z}\)：\(\sin\) 用 \(n\pi + (-1)^n\alpha\)，\(\cos\) 用 \(2n\pi \pm \alpha\)，\(\tan\) 用 \(n\pi + \alpha\)。

### 08 本节通关自检与教材知识库溯源
#### 本节通关快测
求方程式 \(\cos^3 x - \cos x = 0\) 的一般解（课本例题 36）。

- **规范解答步骤**：
  1. 提公因式并分解：\(\cos x(\cos^2 x - 1) = \cos x(\cos x - 1)(\cos x + 1) = 0\)。
  2. 分别写出三支一般解：\(\cos x = 0 \implies x = (2n+1)\frac{\pi}{2}\)；\(\cos x = 1 \implies x = 2n\pi\)；\(\cos x = -1 \implies x = (2n+1)\pi\)。
  3. 合并发现这三组恰好取遍 \(\frac{\pi}{2}\) 的所有整数倍，故最简一般解为 \(x = \frac{n\pi}{2}\ (n \in \mathbb{Z})\)。
- **标准答案**：\(x = \frac{n\pi}{2}\ (n \in \mathbb{Z})\)
- **采分点参考**：
  - 正确因式分解出三支无丢根（1分）
  - 合并得出最简形式 \(x = \frac{n\pi}{2}\ (n \in \mathbb{Z})\)（1分）

#### 关联教材知识库条目
- **[高数一 高一下 P124–P141] 三角方程式的条件解、一般解与图解法**（定律/定理 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高一上·下册））
  - 核心内容：解条件三角方程若含 \(kx\) 或 \(x+\varphi\) 必须先同步缩放或平移区间，且严禁两边随手约去 \(\sin x\) 或 \(\cos x\) 以防丢根；一般解须用弧度表示，课本 P127 默认精确度为角度 \(0.01^\circ\)、弧度 \(0.0001\)。图解法通过交点个数确定解的个数（P137–138）。
  $$
  \sin x = \sin\alpha \implies x = n\pi + (-1)^n\alpha;\quad \cos x = \cos\alpha \implies x = 2n\pi \pm \alpha;\quad \tan x = \tan\alpha \implies x = n\pi + \alpha\ (n \in \mathbb{Z})
  $$
  - 标签：三角方程式、一般解、条件解、区间倍增、防丢根
