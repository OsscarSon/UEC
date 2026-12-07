# 数学 第29章：积分法

- **教材出处**：《马来西亚华文独中教科书 · 高级数学（高三上册）》（2025年版）第29章（`sm3-advmaths-2025`）
- **适用大考**：上半年期末考 (sem1_final)、校内预试 (pre_exam)、毕业考 (sem2_final)、UEC 统考 (uec)

## 章节总览
第29章《积分法》是高中微积分计算的集大成章节，将高二学习的幂函数积分与第28章的新增导数结合，系统建立“换元积分 → 部分分式 → 三角积分 → 三角代换 → 分部积分”五大解题引擎。全章严格遵守 2025 年新版课本规范：采用 \(\ln|x|\)、\(\operatorname{cosec} x\) 与 \(\sin^{-1}\frac{x}{a}\) 记号，定积分换元必须显式转换上下限，完全不引入双曲函数（\(\sinh, \cosh\)）及 \(\tan^{-1}\) 基本公式表。

### 核心知识脉络
- **29.1 利用原函数求积分（P52–P60）**：10 条基本积分公式（含 1/x → ln|x|、a^x → a^x/ln a、6 个三角公式）；换元积分法 u = g(x)（定积分务必“换限”）；有理化代换 u = √x；导出常用积分 ∫tan x dx = ln|sec x| + C、∫sec x dx = ln|sec x + tan x| + C 及对称区间代换
- **29.2 部分分式积分法（P60–P66）**：假分式第一铁律：分子次数 ≥ 分母次数时先做多项式长除法；三类真分式拆项：单一次因式、重复一次因式 (ax+b)^k、不可分解二次因式；令根代入法与比较对应项系数求待定常数（二次分式通过 ln 或代换积分）
- **29.3 三角函数的积分法（P67–P78）**：一次乘积型：四条积化和差公式拆成和差逐项积分；sin/cos 幂型：奇次幂留 1 个配 du；全偶次幂用半角公式降幂；tan/sec（及 cot/cosec）幂型：sec 偶留 sec^2 x，tan 奇留 sec x tan x，纯 tan^k 拆 tan^2 x = sec^2 x - 1
- **29.4 三角代换法（P79–P83）**：√(a^2 - x^2) ⇒ x = a sin θ；√(a^2 + x^2) ⇒ x = a tan θ；√(x^2 - a^2) ⇒ x = a sec θ；画直角三角形将 θ 精确还原回 x 的代数、sin^{-1}(x/a) 或 ln 表达式；注意 ∫dx/√(x^2-1) = ln|x + √(x^2-1)| + C（不用双曲函数）
- **29.5 分部积分法（P84–P91）**：核心公式 ∫u dv = uv - ∫v du（目标：让 ∫v du 比原积分更简单）；单步与降幂：含 ln x 必设 u = ln x；x^n e^x / x^n sin x 设 u = x^n；循环型与递推：∫e^x sin x dx、∫sec^3 x dx（移项求解）及 sin^n x / cos^n x 递推公式

### 校内考与 UEC 统考命题重点
- Paper 1 选择题高频考法：① 识别被积函数该用哪种基本方法（如假分式长除法、三角降幂或选分部积分的 \(u\)）；② 快速换元定积分（务必先换限）与对称区间定积分；③ 辨别 \(\int\frac{1}{x}\,dx = \ln|x|+C\) 绝对值与指数积分 \(\int a^x\,dx = \frac{a^x}{\ln a}+C\)。
- Paper 2 作答题高频考法：① 含重因式或需先长除法的部分分式积分；② \(\sin^m x\cos^n x\) 或 \(\tan^m x\sec^n x\) 三角幂积分；③ 含 \(\sqrt{a^2\pm x^2}\) 的三角代换及椭圆/圆面积推导；④ 两次分部、循环移项（\(\int e^{ax}\sin bx\,dx\)、\(\int\sec^3 x\,dx\)）或证明 \(\int\sin^n x\,dx\) 递推公式，常压轴结合面积或旋转体体积。
- 全章四大高频失分点：① 有理分式未检查分子次数是否大于等于分母就直接强拆部分分式；② 定积分换元后直接套用原 \(x\) 的上下限，忘记转换新变量 \(u\)（或 \(\theta\)）的极限；③ 三角代换不定积分算完 \(\theta\) 后忘记画直角三角形还原为 \(x\)；④ 分部积分把 \(x e^x\) 反设成 \(u = e^x, dv = x\,dx\) 导致升次死循环。

### 标准解题流
1. **第1步 · 先代数/三角化简，再看能否直接套 29.1 基本公式**
   - 执行动作：面对积分先检查能否拆分子、约分、乘除共轭或利用 \(\tan^2 x = \sec^2 x - 1\) 化为 29.1 十大基本公式；若分子分母存在明显导数关系 \(f'(x)/f(x)\) 或复合 \(f(g(x))g'(x)\)，优先用换元积分法。
   - 核验检查：若是定积分换元，立刻写明“当 \(x = a\)（下限）时 \(u = \cdots\)；当 \(x = b\)（上限）时 \(u = \cdots\)”，并用方括号 \([F(u)]_{g(a)}^{g(b)}\) 记号。
2. **第2步 · 按结构特征精准分流至 29.2–29.5**
   - 执行动作：有理分式走 29.2（先查假分式长除法，再按一次/重因式/二次因式拆项）；纯三角乘积或幂走 29.3（积化和差或奇偶拆分/降幂）；含二次根号 \(\sqrt{\pm a^2 \pm x^2}\) 走 29.4 三角代换；多项式与 \(e^x, \sin x, \ln x\) 乘积走 29.5 分部积分。
   - 核验检查：遇复合乘积如 \(\int x^3\sin(x^2)\,dx\) 或 \(\int\frac{dx}{\sqrt{x}-\sqrt[3]{x}}\)，先换元简化成标准多项式或有理式，再接分部积分或部分分式。
3. **第3步 · 还原变量与区间检验**
   - 执行动作：不定积分若用了换元或三角代换，必须通过代回或画直角三角形还原成原变量 \(x\) 并补上积分常数 \(+ C\)；部分分式积分对数项务必保留绝对值 \(\ln|\cdots|\)。
   - 核验检查：对求出的不定积分原函数心算求导一次，验证导数是否完全等于原被积函数；定积分检查结果正负号是否符合被积函数在区间上的正负趋势。

---
## 29.1 利用原函数求积分（高三上 P52–P60）

### 01 考纲与教材锚点
- **教材页码**：高三上 P52–P60
- **考频权重**：全章基石（29.2–29.5 全部依赖本节基本公式与换元能力）
- **学习目标**：
  - 熟记 10 条基本积分公式（包含 \(\int\frac{1}{x}\,dx = \ln|x|+C\)、指数与三角导数逆运算）
  - 熟练使用换元积分法 \(u = g(x)\)，并在定积分中严格转换新变量上下限
  - 掌握 \(\int\tan x\,dx\) 与 \(\int\sec x\,dx\) 的推导结果及对称区间代换技巧

### 02 核心概念、实验与对照表
#### [核心定义] 十大基本积分公式与记号规范（高三上 P52–P53）
利用“微分与积分互为逆运算”，由已学导数直接得到 P52 十大基本积分公式。重点注意：\(\int\frac{1}{x}\,dx = \ln|x| + C\) 必须带绝对值，以确保原函数在 \(x>0\) 与 \(x<0\) 两个区间均成立（想一想 1）；余割统一记作 \(\operatorname{cosec} x\)，自然对数写 \(\ln|x|\) 而非 \(\log_e|x|\)。

2025 课本范围说明：本节基本积分公式表仅列上述 10 条（不含 \(\int\frac{dx}{\sqrt{a^2-x^2}}\) 与 \(\int\frac{dx}{a^2+x^2}\)），含二次根号的积分统一归入 29.4 三角代换法处理。

> **核心提炼**：求不定积分最后一步永远检查：对数加绝对值了吗？常数 \(+ C\) 补上了吗？

#### [微观本质] 换元积分法、定积分换限与导出三角公式（高三上 P54–P60）
设 \(u = g(x)\)，算出 \(du = g'(x)\,dx\)，把被积式化为基本公式后积分再还原；若是定积分，课本明确要求把上下限由 \(x\) 换算为 \(u\)（“当 \(x = \cdots\) 时，\(u = \cdots\)”），用方括号 \([F(u)]_a^b\) 求值，无须再换回 \(x\)。

利用换元法由 \(\int\frac{\sin x}{\cos x}\,dx\) 得出 \(\int\tan x\,dx = -\ln|\cos x| + C = \ln|\sec x| + C\)；又由 \(u = \sec x + \tan x\) 推导出 \(\int\sec x\,dx = \ln|\sec x + \tan x| + C\)（习题 29.1 Q18）。另外，例题 10 示范了对称代换 \(\theta = \frac{\pi}{2} - \alpha\) 求定积分的巧解。

> **核心提炼**：熟记两大家族衍生公式：\(\int\tan x\,dx = \ln|\sec x|+C\) 与 \(\int\sec x\,dx = \ln|\sec x+\tan x|+C\)。

#### [对比速览] 题目特征 → 第一步动作触发器速查表（29.1）（高三上 P53–P60）
看到基本或换元积分题，按被积式结构立即触发第一步动作：

| 被积函数特征 | 第一步标准动作 | 常见陷阱 |
| --- | --- | --- |
| \(\tan^2 x\) 或 \(\cot^2 x\) | 用 \(\tan^2 x = \sec^2 x - 1\) 或 \(\cot^2 x = \operatorname{cosec}^2 x - 1\) 改写 | 直接错误积分成 \(\frac{1}{3}\tan^3 x\) |
| \(\frac{f'(x)}{f(x)}\) 或 \(\frac{e^x}{1+e^x}\) | 令 \(u = f(x)\)，直接化为 \(\int\frac{du}{u} = \ln\|f(x)\| + C\) | 忽略分母求导出的内层系数 |
| 含 \(\sqrt{x}\) 或 \(\sqrt{2x}\) 的分式 | 令 \(u = \sqrt{2x}\) 反解 \(x = \frac{1}{2}u^2,\; dx = u\,du\) 消去根号 | 直接强设 \(u = 1 + \sqrt{2x}\) 却忘记把剩余 \(dx\) 换算干净 |
| 定积分 \(\int_a^b f(g(x))g'(x)\,dx\) | 写出 \(u = g(x)\) 同时同步换算上下限 \(g(a)\) 至 \(g(b)\) | 换元后上下限仍写着旧的 \(a\) 与 \(b\) |

> **核心提炼**：遇到 \(\sqrt{ax}\) 有理化换元，先反解 \(x\) 的表达式再微分求 \(dx\)，比硬凑导数稳得多。

### 03 图表说明与必背公式卡
#### 图表说明
- **第29章核心图解（一）：积分方法五大决策路径总览（29.1–29.5）**
  - 图注：第0步总原则演示如何从 29.1 基本公式与换元出发，按被积函数结构分流至部分分式、三角积分、三角代换或分部积分。
  - 图像路径：`assets/fig/v2/math29-integration-method-selector.svg`

#### 必背公式与方程式
##### 29.1 十大基本积分公式核心（含指数与三角）（高三上 P52）

$$
\begin{aligned} \int x^n\,dx &= \frac{x^{n+1}}{n+1}+C\;(n\ne -1), & \int \frac{1}{x}\,dx &= \ln|x|+C, \\ \int e^x\,dx &= e^x+C, & \int a^x\,dx &= \frac{a^x}{\ln a}+C, \\ \int \sec^2 x\,dx &= \tan x+C, & \int \operatorname{cosec}^2 x\,dx &= -\cot x+C \end{aligned}
$$

- **文字表述**：基本幂函数、倒数、指数及三角函数的直接原函数公式。
- **适用条件与单位**：其余四条三角基本公式：\(\int\cos x\,dx = \sin x+C\)、\(\int\sin x\,dx = -\cos x+C\)、\(\int\sec x\tan x\,dx = \sec x+C\)、\(\int\operatorname{cosec} x\cot x\,dx = -\operatorname{cosec} x+C\)。

##### 换元导出关键公式（tan x 与 sec x）（高三上 P56, P60）

$$
\int \tan x\,dx = -\ln|\cos x| + C = \ln|\sec x| + C, \qquad \int \sec x\,dx = \ln|\sec x + \tan x| + C
$$

- **文字表述**：正切与正割的不定积分对数公式。
- **适用条件与单位**：亦常配对使用：\(\int\cot x\,dx = \ln|\sin x| + C\)，\(\int\operatorname{cosec} x\,dx = -\ln|\operatorname{cosec} x + \cot x| + C\)。

### 04 高频陷阱与避坑辨析
#### 误区一：定积分换元忘记同步转换上下限
- **典型错解**：计算 \(\int_0^{\frac{\pi}{2}} e^{\sin x}\cos x\,dx\) 时令 \(u = \sin x\) 却写成 \(\int_0^{\frac{\pi}{2}} e^u\,du = e^{\frac{\pi}{2}} - 1\)。
- **病因诊断**：积分变量从 \(x\) 换为 \(u\) 后，积分区间也必须同步从 \(x\) 的范围换为 \(u\) 的范围。
- **正解规范**：当 \(x = 0\) 时 \(u = 0\)；当 \(x = \frac{\pi}{2}\) 时 \(u = 1\)，故原式 \(= \int_0^1 e^u\,du = [e^u]_0^1 = e - 1\)。
- **自检口诀**：换元定积分写下 \(\int\) 符号的瞬间，先在旁边写出两行“当 \(x=\cdots\) 时，\(u=\cdots\)”。

#### 误区二：把 \(\int x^e\,dx\) 与 \(\int e^x\,dx\) 或 \(\int a^x\,dx\) 混淆
- **典型错解**：把 \(\int a^x\,dx\) 写成 \(a^x\ln a + C\)（把微分公式背成积分），或把 \(\int x^e\,dx\) 写成 \(\frac{x^e}{\ln x} + C\)。
- **病因诊断**：求导是乘 \(\ln a\)，积分是除以 \(\ln a\)；且 \(x^e\) 是底数为变量的幂函数，按 \(n = e\) 套幂积分公式。
- **正解规范**：\(\int a^x\,dx = \frac{a^x}{\ln a} + C\)，\(\int x^e\,dx = \frac{x^{e+1}}{e + 1} + C\)。
- **自检口诀**：算完积分立刻求导验算：\(\left(\frac{a^x}{\ln a}\right)' = \frac{a^x\ln a}{\ln a} = a^x\)，完全吻合！

### 05 阶梯典例精讲
#### 例题 29.1 · 指数对数型换元与根式有理化换元（L2 换元积分 · 换元与根式有理化）
求下列不定积分：(a) \(\int \frac{e^x}{1 + e^x}\,dx\)；(b) \(\int \frac{1}{1 + \sqrt{2x}}\,dx\)。

- **作答引导**：(a) 观察分子正好是分母的导数；(b) 设 \(u = \sqrt{2x}\) 先消去根号，再做假分式拆项。

- **解题思路**：(a) 设 \(u = 1 + e^x\)；(b) 设 \(u = \sqrt{2x}\) 得 \(x = \frac{1}{2}u^2, dx = u\,du\)，化为有理真分式拆项。
- **规范解答步骤**：
  1. (a) 令 \(u = 1 + e^x\)，则 \(du = e^x\,dx\)。
  2. 原式 \(= \int \frac{1}{u}\,du = \ln|u| + C = \ln(1 + e^x) + C\)（因 \(1+e^x > 0\) 可省去绝对值）。
  3. (b) 令 \(u = \sqrt{2x}\)（\(u \ge 0\)），则 \(2x = u^2 \Rightarrow x = \frac{1}{2}u^2\)，故 \(dx = u\,du\)。
  4. 原式 \(= \int \frac{u}{1 + u}\,du = \int \left(1 - \frac{1}{1 + u}\right)\,du = u - \ln|1 + u| + C = \sqrt{2x} - \ln(1 + \sqrt{2x}) + C\)。
- **标准答案**：(a) \(\ln(1 + e^x) + C\)；(b) \(\sqrt{2x} - \ln(1 + \sqrt{2x}) + C\)。
- **核心提炼**：遇到 \(\frac{1}{1+\sqrt{kx}}\) 这类根式分母，把 \(\sqrt{kx}\) 设为 \(u\) 反解出 \(dx = \frac{2u}{k}\,du\) 是最快消根号的方法。

#### 例题 29.2 · 利用对称代换 \(\theta = \frac{\pi}{2} - \alpha\) 求定积分（课本 P58 例题 10）（L3 对称定积分 · 对称区间定积分）
求定积分 \(I = \int_0^{\frac{\pi}{2}} \frac{\sin\theta}{\sin\theta + \cos\theta}\,d\theta\) 的值。

- **作答引导**：被积函数既不能直接拆项也不易硬凑导数，试试用对称替换 \(\theta = \frac{\pi}{2} - \alpha\) 并两式相加！

- **解题思路**：令 \(\theta = \frac{\pi}{2} - \alpha\)，则 \(\sin\theta\) 变成 \(\cos\alpha\)，而分母 \(\sin\theta + \cos\theta\) 保持不变，两积分相加分子分母恰好约成 \(1\)。
- **规范解答步骤**：
  1. 令 \(\theta = \frac{\pi}{2} - \alpha\)，则 \(d\theta = -d\alpha\)。当 \(\theta = 0\) 时 \(\alpha = \frac{\pi}{2}\)；当 \(\theta = \frac{\pi}{2}\) 时 \(\alpha = 0\)。
  2. 代入得 \(I = \int_{\frac{\pi}{2}}^0 \frac{\cos\alpha}{\cos\alpha + \sin\alpha}(-d\alpha) = \int_0^{\frac{\pi}{2}} \frac{\cos\alpha}{\sin\alpha + \cos\alpha}\,d\alpha = \int_0^{\frac{\pi}{2}} \frac{\cos\theta}{\sin\theta + \cos\theta}\,d\theta\)。
  3. 将两个 \(I\) 的表达式相加：\(2I = \int_0^{\frac{\pi}{2}} \frac{\sin\theta + \cos\theta}{\sin\theta + \cos\theta}\,d\theta = \int_0^{\frac{\pi}{2}} 1\,d\theta = \frac{\pi}{2}\)。
  4. 解得 \(I = \frac{\pi}{4}\)。
- **标准答案**：\(\frac{\pi}{4}\)
- **核心提炼**：定积分值与积分变量字母无关，遇到上下限为 \([0, \frac{\pi}{2}]\) 或 \([0, \pi]\) 的对称分式，优先试 \(\frac{\pi}{2} - \alpha\) 或 \(\pi - \alpha\)（习题 29.1 Q19）。

### 06 四阶实战练习题组
#### 第 1 题（`29.1-p1` · L1 · 选择题）
求不定积分 \(\int (e^x + x^e + \sec^2 x)\,dx\) 的结果为（　）

- A. \(e^x + e x^{e-1} + \tan x + C\)
- B. \(e^x + \frac{x^{e+1}}{e+1} + \tan x + C\)
- C. \(e^x + \frac{x^{e+1}}{e+1} + \sec x\tan x + C\)
- D. \(\frac{e^{x+1}}{x+1} + \frac{x^{e+1}}{e+1} + \tan x + C\)

- **正确选项**：B
- **思路提示**：\(e^x\) 积分不变，\(x^e\) 是常数次幂函数，\(\sec^2 x\) 原函数是 \(\tan x\)。
- **规范解答步骤**：
  1. 逐项套用基本积分公式：\(\int e^x\,dx = e^x\)，\(\int x^e\,dx = \frac{x^{e+1}}{e+1}\)，\(\int\sec^2 x\,dx = \tan x\)。
  2. 加上常数 \(+ C\)，选 B。
- **标准答案**：B

#### 第 2 题（`29.1-p2` · L2 · 选择题）
定积分 \(\int_0^{\frac{\pi}{2}} e^{\sin x}\cos x\,dx\) 的值为（　）（课本 P57 例题 9）

- A. \(e - 1\)
- B. \(e\)
- C. \(e^{\frac{\pi}{2}} - 1\)
- D. \(1 - e\)

- **正确选项**：A
- **思路提示**：令 \(u = \sin x\)，注意同步转换积分上下限。
- **规范解答步骤**：
  1. 令 \(u = \sin x\)，则 \(du = \cos x\,dx\)。
  2. 换限：\(x = 0 \Rightarrow u = 0\)；\(x = \frac{\pi}{2} \Rightarrow u = 1\)。
  3. 原式 \(= \int_0^1 e^u\,du = [e^u]_0^1 = e - 1\)，选 A。
- **标准答案**：A

#### 第 3 题（`29.1-p3` · L3 · 证明题）
利用换元 \(u = \sec x + \tan x\)，证明 \(\int \sec x\,dx = \ln|\sec x + \tan x| + C\)（习题 29.1 Q18）。

- **思路提示**：先求 \(du\) 并提取公因式 \(\sec x\)，看看和 \(u\) 有什么关系。
- **规范解答步骤**：
  1. 令 \(u = \sec x + \tan x\)，两边微分得 \(du = (\sec x\tan x + \sec^2 x)\,dx = \sec x(\tan x + \sec x)\,dx = \sec x \cdot u\,dx\)。
  2. 于是 \(\sec x\,dx = \frac{du}{u}\)。
  3. 代入积分得 \(\int \sec x\,dx = \int \frac{du}{u} = \ln|u| + C = \ln|\sec x + \tan x| + C\)。
- **标准答案**：证毕（\(\ln|\sec x + \tan x| + C\)）。

#### 第 4 题（`29.1-p4` · L4 · 解答题）
求曲线 \(y = \sin x\) 与 \(y = \sin 2x\) 在区间 \(\left[0, \frac{\pi}{2}\right]\) 上所围成平面图形的总面积（习题 29.1 Q21 题型）。

- **思路提示**：先解 \(\sin 2x = \sin x\) 找出区间内的交点 \(x = \frac{\pi}{3}\)，再分段判断上下曲线求定积分之和。
- **规范解答步骤**：
  1. 求交点：令 \(\sin 2x = \sin x \Rightarrow 2\sin x\cos x - \sin x = 0 \Rightarrow \sin x(2\cos x - 1) = 0\)。在 \([0, \frac{\pi}{2}]\) 内解得 \(x = 0\) 与 \(x = \frac{\pi}{3}\)。
  2. 判断大小：在 \((0, \frac{\pi}{3})\) 内 \(\sin 2x > \sin x\)；在 \((\frac{\pi}{3}, \frac{\pi}{2})\) 内 \(\sin x > \sin 2x\)。
  3. 列式计算总面积 \(A = \int_0^{\frac{\pi}{3}}(\sin 2x - \sin x)\,dx + \int_{\frac{\pi}{3}}^{\frac{\pi}{2}}(\sin x - \sin 2x)\,dx\)。
  4. 求原函数代值：\(A = \left[-\frac{1}{2}\cos 2x + \cos x\right]_0^{\frac{\pi}{3}} + \left[-\cos x + \frac{1}{2}\cos 2x\right]_{\frac{\pi}{3}}^{\frac{\pi}{2}} = \left(\frac{3}{4} - \frac{1}{2}\right) + \left(-\frac{1}{2} + \frac{3}{4}\right) = \frac{1}{4} + \frac{1}{4} = \frac{1}{2}\)。
- **标准答案**：\(\frac{1}{2}\) 平方单位

### 07 考前 60 秒速记
- \(\int\frac{1}{x}\,dx = \ln|x|+C\)，\(\int a^x\,dx = \frac{a^x}{\ln a}+C\)，\(\int\sec x\,dx = \ln|\sec x+\tan x|+C\)。
- 定积分换元 \(u = g(x)\) 务必转换上下限；对称区间三角分式常试 \(\theta = \frac{\pi}{2} - \alpha\)。
- 2025 课本 29.1 不列反三角积分公式，含 \(\sqrt{a^2-x^2}\) 类积分留待 29.4 三角代换。

### 08 本节通关自检与教材知识库溯源
#### 本节通关快测
求不定积分 \(\int \frac{1}{x\ln x}\,dx\)（\(x > 0, x \ne 1\)）。

- **规范解答步骤**：
  1. 令 \(u = \ln x\)，则 \(du = \frac{1}{x}\,dx\)。
  2. 原式 \(= \int \frac{1}{u}\,du = \ln|u| + C = \ln|\ln x| + C\)。
- **标准答案**：\(\ln|\ln x| + C\)

#### 关联教材知识库条目
- **[高数三 高三上 P52–P60] 利用原函数求积分与换元积分法**（公式 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高三上·下册））
  - 核心内容：巩固 10 条基本积分公式（含 \(\int\frac{1}{x}\,dx = \ln|x|+C\) 与指数、三角导数逆运算），结合换元积分法推导 \(\int\tan x\,dx\) 与 \(\int\sec x\,dx\)，并掌握定积分换元必换限与对称区间代换。
  $$
  \int \frac{1}{x}\,dx = \ln|x| + C, \quad \int \tan x\,dx = \ln|\sec x| + C, \quad \int \sec x\,dx = \ln|\sec x + \tan x| + C
  $$
  - 要点：基本积分公式中 \(\int\frac{1}{x}\,dx = \ln|x|+C\) 的绝对值保证结果在 \(x>0\) 与 \(x<0\) 均成立；\(\int a^x\,dx = \frac{a^x}{\ln a}+C\)。
  - 要点：定积分换元必须显式转换积分上下限（“当 \(x = \cdots\) 时，\(u = \cdots\)”），并用 \([F(u)]_a^b\) 记号求值。
  - 要点：通过 \(u = \sec x + \tan x\) 推导出 \(\int\sec x\,dx = \ln|\sec x + \tan x|+C\)，是后续三角代换（29.4）与分部积分（29.5）的必备工具。
  - 要点：对称定积分技巧：利用 \(\theta = \frac{\pi}{2} - \alpha\) 或 \(\theta = \pi - \alpha\) 转换被积函数。
  - 标签：高三上、第29章、基本积分公式、换元积分法、定积分换限

---
## 29.2 部分分式积分法（高三上 P60–P66）

### 01 考纲与教材锚点
- **教材页码**：高三上 P60–P66
- **考频权重**：🔥 统考必考大题型（Paper 2 常出假分式或重因式拆项积分，约 5–7 分）
- **学习目标**：
  - 识别假分式与真分式，牢记假分式必须先用多项式长除法化为“整式 + 真分式”
  - 掌握单一次因式、重复一次因式 \((ax+b)^k\) 与不可分解二次因式三种部分分式设定法
  - 熟练使用“令根代入”与“比较系数”求解待定常数并完成积分

### 02 核心概念、实验与对照表
#### [微观本质] 部分分式四步拆项法则（假分式先长除法！）（高三上 P61–P65）
将有理函数 \(\frac{P(x)}{Q(x)}\) 积分时，第一步必须比较分子与分母次数：若 \(\deg P \ge \deg Q\)（假分式），务必先用多项式长除法写成“多项式 + 真分式”。

分母因式分解后的三大标准设定：① 单一次因式 \(ax + b \Rightarrow \frac{A}{ax+b}\)；② 重复一次因式 \((ax+b)^k \Rightarrow \frac{A_1}{ax+b} + \frac{A_2}{(ax+b)^2} + \dots + \frac{A_k}{(ax+b)^k}\)；③ 不可分解二次因式 \(ax^2+bx+c \Rightarrow \frac{Ax+B}{ax^2+bx+c}\)（分子必设一次式）。

> **核心提炼**：2025 课本中所有不可分解二次因式最终均可拆解或配成 \(\ln\) 形式与换元积分，不考配方法配出 \(\tan^{-1}\)。

#### [comparison] 求待定系数的两大技巧：令根代入 vs 比较系数（高三上 P62–P65）
去分母化成多项式恒等式后，遇到一次因式（如 \(x-1, 2x+1\)），最快的办法是直接令 \(x\) 等于各因式的根，瞬间消去其他未知数直接算出端项系数（例如例题 12、14）。

遇到重因式不够根或含二次因式时，可再取 \(x = 0\) 等简单测试值，或直接比较等式两边 \(x^2, x, 1\) 的对应系数联立求解（例题 13 解法一）。若分母仅为一个纯幂次 \((x-1)^3\)，直接换元 \(u = x - 1\) 往往更快（例题 13 解法二）。

> **核心提炼**：先“令根代入”拿走最容易算的系数，剩下的再用“比较最高次项或常数项系数”收尾。

#### [对比速览] 题目特征 → 第一步动作触发器速查表（29.2）（高三上 P61–P66）
拿到有理函数积分题，按分母与分子结构快速选择第一步：

| 有理函数特征 | 第一步标准动作 | 常见陷阱 |
| --- | --- | --- |
| 分子次数 \(\ge\) 分母次数，如 \(\frac{3x^3-x^2-x+1}{x-1}\) | 立刻作多项式长除法化为整式 + 真分式 | 直接按分母设部分分式，漏掉前面的多项式商 |
| 分母含重因式 \((2x+1)^2\) | 拆成两项：\(\frac{B}{2x+1} + \frac{C}{(2x+1)^2}\) | 漏写一次幂项 \(\frac{B}{2x+1}\)，只写平方项 |
| 分母含不可分解二次式 \(x^2+1\) | 分子设一次式 \(\frac{Ax+B}{x^2+1}\) 再去分母 | 分子误设成单一常数 \(\frac{A}{x^2+1}\) 导致无解 |
| 分母含 \(\sqrt{x} - \sqrt[3]{x}\) 等分数次根式 | 先令 \(u = \sqrt[6]{x}\)（取分母最小公倍数次根）有理化 | 不懂换元直接硬积 |

> **核心提炼**：重因式 \((ax+b)^k\) 的次数是多少，部分分式就必须从 1 次排到 \(k\) 次共 \(k\) 项！

### 03 图表说明与必背公式卡
#### 必背公式与方程式
##### 部分分式三大标准展开格式（高三上 P61–P65）

$$
(ax+b)^k \Rightarrow \sum_{i=1}^{k}\frac{A_i}{(ax+b)^i}, \qquad (ax^2+bx+c) \Rightarrow \frac{Ax+B}{ax^2+bx+c}
$$

- **文字表述**：k 重一次因式需拆出 1 到 k 次共 k 项；不可分解二次因式分子须设为一次式 Ax + B。
- **适用条件与单位**：必须先确认被积函数为真分式（分子次数严格小于分母次数），否则须先进行多项式长除法。

##### 一次与负幂部分分式基本积分结果（高三上 P62–P64）

$$
\int\frac{1}{ax+b}\,dx = \frac{1}{a}\ln|ax+b| + C, \qquad \int\frac{1}{(ax+b)^2}\,dx = -\frac{1}{a(ax+b)} + C
$$

- **文字表述**：一次分式积分为自然对数（注意除以系数 a）；二次及以上重复分式按幂函数规则积分（非对数！）。
- **适用条件与单位**：\(a \ne 0\)；积分 \(\frac{1}{(ax+b)^2}\) 严禁写成 \(\ln|(ax+b)^2|\)。

### 04 高频陷阱与避坑辨析
#### 误区一：假分式不先做长除法就直接拆部分分式
- **典型错解**：看到 \(\int\frac{x^2}{x^2 - 1}\,dx\) 直接写成 \(\frac{A}{x-1} + \frac{B}{x+1}\) 求解。
- **病因诊断**：分子与分母同为二次（假分式），真分式的部分分式之和次数永远低于分母，绝对不可能凑出常数商 \(1\)。
- **正解规范**：先长除（或拆项）得 \(\frac{x^2}{x^2-1} = 1 + \frac{1}{x^2-1}\)，再拆后项为 \(\frac{1}{2}\left(\frac{1}{x-1} - \frac{1}{x+1}\right)\)。
- **自检口诀**：每次做部分分式之前，先在题号旁核对“分子最高次 < 分母最高次”是否成立。

#### 误区二：把 \(\int\frac{1}{(2x+1)^2}\,dx\) 误积成对数，或忘记除以一次项系数 \(2\)
- **典型错解**：写成 \(\ln|(2x+1)^2| + C\) 或 \(\frac{3}{2}\ln|2x+1| - \frac{4}{2x+1} + C\)（正负号和内层系数 \(2\) 出错）。
- **病因诊断**：只有一次方 \((ax+b)^{-1}\) 才积出 \(\ln\)；平方项 \((2x+1)^{-2}\) 按幂次加 1 得 \(-(2x+1)^{-1}\div 2\)。
- **正解规范**：\(\int\frac{-4}{(2x+1)^2}\,dx = -4 \cdot \frac{(2x+1)^{-1}}{(-1)\cdot 2} + C = \frac{2}{2x+1} + C\)。
- **自检口诀**：对 \(\frac{1}{ax+b}\) 或 \((ax+b)^{-k}\) 积分完毕，必检查分母里 \(x\) 的系数 \(a\) 有没有除进去！

### 05 阶梯典例精讲
#### 例题 29.3 · 单一次因式拆项求定积分（课本 P62 例题 12）（L2 单因式部分分式 · 单一次因式定积分）
求定积分 \(\int_2^3 \frac{x - 5}{x^2 - 1}\,dx\) 的值。

- **作答引导**：分子一次、分母二次为真分式，先分解分母 \(x^2 - 1 = (x-1)(x+1)\) 再拆项。

- **解题思路**：设 \(\frac{x-5}{(x-1)(x+1)} = \frac{A}{x-1} + \frac{B}{x+1}\)，通分后分别令 \(x=1\) 与 \(x=-1\) 求出 \(A, B\)。
- **规范解答步骤**：
  1. 设 \(\frac{x - 5}{(x - 1)(x + 1)} = \frac{A}{x - 1} + \frac{B}{x + 1}\)，两边同乘 \((x-1)(x+1)\) 得 \(x - 5 = A(x + 1) + B(x - 1)\)。
  2. 令 \(x = 1\)：\(-4 = 2A \Rightarrow A = -2\)；令 \(x = -1\)：\(-6 = -2B \Rightarrow B = 3\)。
  3. 积分：\(\int_2^3 \left(\frac{-2}{x - 1} + \frac{3}{x + 1}\right)\,dx = [-2\ln|x - 1| + 3\ln|x + 1|]_2^3\)。
  4. 代入上下限：\((-2\ln 2 + 3\ln 4) - (-2\ln 1 + 3\ln 3) = -2\ln 2 + 6\ln 2 - 3\ln 3 = 4\ln 2 - 3\ln 3\)。
- **标准答案**：\(4\ln 2 - 3\ln 3\)
- **核心提炼**：利用 \(\ln 4 = 2\ln 2\) 与 \(\ln 1 = 0\) 合并同类对数项，是化简定积分结果的标准收尾动作。

#### 例题 29.4 · 假分式长除法与不可分解二次因式拆项（课本 P61 例题 11 & P65 例题 15）（L3 假分式与二次式 · 长除法与二次因式）
求下列不定积分：(a) \(\int \frac{3x^3 - x^2 - x + 1}{x - 1}\,dx\)；(b) \(\int \frac{x^2 - 2x - 1}{(x^2 + 1)(x - 1)}\,dx\)。

- **作答引导**：(a) 分子三次大于分母一次，先做长除法；(b) 分母含不可分解二次式 \(x^2 + 1\)，分子须设一次式 \(Ax + B\)。

- **解题思路**：(a) 长除得商 \(3x^2 + 2x + 1\) 与余数 \(2\)；(b) 设 \(\frac{Ax+B}{x^2+1} + \frac{C}{x-1}\)，用 \(x=1\)、\(x=0\) 与 \(x^2\) 系数求得 \(A, B, C\)。
- **规范解答步骤**：
  1. (a) 多项式长除法得 \(3x^3 - x^2 - x + 1 = (x - 1)(3x^2 + 2x + 1) + 2\)。
  2. 原式 \(= \int\left(3x^2 + 2x + 1 + \frac{2}{x - 1}\right)\,dx = x^3 + x^2 + x + 2\ln|x - 1| + C\)。
  3. (b) 设 \(\frac{x^2 - 2x - 1}{(x^2 + 1)(x - 1)} = \frac{Ax + B}{x^2 + 1} + \frac{C}{x - 1}\)，通分得 \(x^2 - 2x - 1 = (Ax + B)(x - 1) + C(x^2 + 1)\)。
  4. 令 \(x = 1\) 得 \(-2 = 2C \Rightarrow C = -1\)；令 \(x = 0\) 得 \(-1 = -B + C \Rightarrow B = 0\)；比较 \(x^2\) 系数得 \(1 = A + C \Rightarrow A = 2\)。
  5. 原式 \(= \int\left(\frac{2x}{x^2 + 1} - \frac{1}{x - 1}\right)\,dx = \ln(x^2 + 1) - \ln|x - 1| + C = \ln\left|\frac{x^2 + 1}{x - 1}\right| + C\)。
- **标准答案**：(a) \(x^3 + x^2 + x + 2\ln|x - 1| + C\)；(b) \(\ln\left|\frac{x^2 + 1}{x - 1}\right| + C\)。
- **核心提炼**：不可分解二次分式一旦求出 \(B = 0\)，就化为 \(\frac{Ax}{x^2+1}\)，直接凑分子为分母导数积分成对数。

### 06 四阶实战练习题组
#### 第 1 题（`29.2-p1` · L1 · 选择题）
将真分式 \(\frac{5x + 1}{(x + 2)(x - 1)^2}\) 拆解为部分分式时，正确的待定系数设定形式为（　）

- A. \(\frac{A}{x+2} + \frac{B}{(x-1)^2}\)
- B. \(\frac{A}{x+2} + \frac{Bx + C}{(x-1)^2}\)
- C. \(\frac{A}{x+2} + \frac{B}{x-1} + \frac{C}{(x-1)^2}\)
- D. \(\frac{Ax + B}{x+2} + \frac{C}{x-1}\)

- **正确选项**：C
- **思路提示**：重因式 \((x-1)^2\) 必须拆成一次项与平方项两项之和。
- **规范解答步骤**：
  1. \(x + 2\) 为单一次因式，对应 \(\frac{A}{x+2}\)。
  2. \((x - 1)^2\) 为二重一次因式，对应 \(\frac{B}{x-1} + \frac{C}{(x-1)^2}\)，选 C。
- **标准答案**：C

#### 第 2 题（`29.2-p2` · L2 · 选择题）
求定积分 \(\int_0^1 \frac{1}{x^2 + 3x + 2}\,dx\) 的值为（　）（习题 29.2 Q14 面积计算）

- A. \(\ln\frac{4}{3}\)
- B. \(\ln\frac{3}{4}\)
- C. \(\ln\frac{2}{3}\)
- D. \(\ln 2\)

- **正确选项**：A
- **思路提示**：先因式分解 \(x^2 + 3x + 2 = (x + 1)(x + 2)\)，再裂项为 \(\frac{1}{x+1} - \frac{1}{x+2}\)。
- **规范解答步骤**：
  1. \(\frac{1}{(x+1)(x+2)} = \frac{1}{x+1} - \frac{1}{x+2}\)。
  2. \(\int_0^1 \left(\frac{1}{x+1} - \frac{1}{x+2}\right)\,dx = \left[\ln\left|\frac{x+1}{x+2}\right|\right]_0^1 = \ln\frac{2}{3} - \ln\frac{1}{2} = \ln\frac{4}{3}\)，选 A。
- **标准答案**：A

#### 第 3 题（`29.2-p3` · L3 · 计算题）
求不定积分 \(\int \frac{10x^2 + 3x + 1}{x(2x + 1)^2}\,dx\)（课本 P64 例题 14）。

- **思路提示**：设 \(\frac{A}{x} + \frac{B}{2x+1} + \frac{C}{(2x+1)^2}\)，先令 \(x=0\) 与 \(x=-\frac{1}{2}\) 求 \(A, C\)，再比较 \(x^2\) 系数求 \(B\)。
- **规范解答步骤**：
  1. 设 \(\frac{10x^2 + 3x + 1}{x(2x + 1)^2} = \frac{A}{x} + \frac{B}{2x + 1} + \frac{C}{(2x + 1)^2}\)，通分得 \(10x^2 + 3x + 1 = A(2x + 1)^2 + Bx(2x + 1) + Cx\)。
  2. 令 \(x = 0\) 得 \(A = 1\)；令 \(x = -\frac{1}{2}\) 得 \(\frac{10}{4} - \frac{3}{2} + 1 = -\frac{1}{2}C \Rightarrow 2 = -\frac{1}{2}C \Rightarrow C = -4\)；比较 \(x^2\) 系数得 \(10 = 4A + 2B \Rightarrow B = 3\)。
  3. 积分：\(\int\left(\frac{1}{x} + \frac{3}{2x + 1} - \frac{4}{(2x + 1)^2}\right)\,dx = \ln|x| + \frac{3}{2}\ln|2x + 1| + \frac{2}{2x + 1} + C\)。
- **标准答案**：\(\ln|x| + \frac{3}{2}\ln|2x + 1| + \frac{2}{2x + 1} + C\)

#### 第 4 题（`29.2-p4` · L4 · 计算题）
求不定积分 \(\int \frac{1}{\sqrt{x} - \sqrt[3]{x}}\,dx\)（习题 29.2 Q13）。

- **思路提示**：同时出现二次根号与三次根号，取 2 与 3 的最小公倍数 6，令 \(u = \sqrt[6]{x}\)（即 \(x = u^6\)）先有理化，再作长除法。
- **规范解答步骤**：
  1. 令 \(u = x^{\frac{1}{6}}\)，则 \(x = u^6\)，\(dx = 6u^5\,du\)，且 \(\sqrt{x} = u^3\)，\(\sqrt[3]{x} = u^2\)。
  2. 代入得原式 \(= \int \frac{6u^5}{u^3 - u^2}\,du = 6\int \frac{u^3}{u - 1}\,du\)。
  3. 长除法（或立方差分解）：\(u^3 = (u - 1)(u^2 + u + 1) + 1\)，故原式 \(= 6\int\left(u^2 + u + 1 + \frac{1}{u - 1}\right)\,du\)。
  4. 逐项积分并还原 \(u = \sqrt[6]{x}\)：\(6\left(\frac{u^3}{3} + \frac{u^2}{2} + u + \ln|u - 1|\right) + C = 2\sqrt{x} + 3\sqrt[3]{x} + 6\sqrt[6]{x} + 6\ln|\sqrt[6]{x} - 1| + C\)。
- **标准答案**：\(2\sqrt{x} + 3\sqrt[3]{x} + 6\sqrt[6]{x} + 6\ln|\sqrt[6]{x} - 1| + C\)

### 07 考前 60 秒速记
- 假分式（分子次数 \(\ge\) 分母次数）务必先做长除法再拆部分分式。
- 重因式 \((ax+b)^k\) 拆 \(k\) 项；不可分解二次因式分子设 \(Ax + B\)。
- 对 \(\frac{1}{ax+b}\) 积分得 \(\frac{1}{a}\ln|ax+b|\)；对 \(\frac{1}{(ax+b)^2}\) 积分得 \(-\frac{1}{a(ax+b)}\)。

### 08 本节通关自检与教材知识库溯源
#### 本节通关快测
求不定积分 \(\int \frac{2x^2 + 4}{x(x^2 + 4)}\,dx\)（随堂练习 29.2b Q1）。

- **规范解答步骤**：
  1. 设 \(\frac{2x^2 + 4}{x(x^2 + 4)} = \frac{A}{x} + \frac{Bx + C}{x^2 + 4}\)，通分得 \(2x^2 + 4 = A(x^2 + 4) + (Bx + C)x\)。
  2. 令 \(x = 0\) 得 \(A = 1\)；比较系数得 \(A + B = 2 \Rightarrow B = 1\)，\(C = 0\)。
  3. 原式 \(= \int\left(\frac{1}{x} + \frac{x}{x^2 + 4}\right)\,dx = \ln|x| + \frac{1}{2}\ln(x^2 + 4) + C\)。
- **标准答案**：\(\ln|x| + \frac{1}{2}\ln(x^2 + 4) + C\)

#### 关联教材知识库条目
- **[高数三 高三上 P60–P66] 部分分式积分法**（公式 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高三上·下册））
  - 核心内容：将有理函数拆解为简单部分分式再逐项积分：假分式务必先作多项式长除法，真分式按单一次因式、重复一次因式及不可分解二次因式三种情形设待定系数。
  $$
  \frac{P(x)}{(ax+b)^k} = \sum_{i=1}^{k}\frac{A_i}{(ax+b)^i}, \qquad \text{irreducible } ax^2+bx+c \Rightarrow \frac{Ax+B}{ax^2+bx+c}
  $$
  - 要点：首要检查分子次数：若分子次数大于或等于分母次数（假分式），必须先用长除法化为“多项式 + 真分式”。
  - 要点：重因式 \((ax+b)^k\) 必须拆成从 1 次到 \(k\) 次的 \(k\) 项之和，不可漏项；纯高次幂如 \((x-1)^3\) 也可直接令 \(u=x-1\) 求解。
  - 要点：不可分解二次因式 \(ax^2+bx+c\) 分子设为一次式 \(Ax+B\)；2025 课本例题与练习的二次部分分式均通过 \(\ln\) 或代换积分，无需 \(\tan^{-1}\) 公式。
  - 要点：求待定系数可用“令根代入法”（最快求端项）结合“比较对应项系数法”。
  - 标签：高三上、第29章、部分分式、长除法、有理函数积分

---
## 29.3 三角函数的积分法（高三上 P67–P78）

### 01 考纲与教材锚点
- **教材页码**：高三上 P67–P78
- **考频权重**：🔥 统考高分大题（Paper 2 常考三角幂积分与旋转体体积综合题，约 5–8 分）
- **学习目标**：
  - 掌握四条积化和差公式，并用于求解 \(\sin mx\cos nx\) 等一次三角乘积积分
  - 熟练掌握 \(\sin^m x\cos^n x\) 按奇次拆一配元或全偶次半角降幂的积分法
  - 掌握 \(\tan^m x\sec^n x\) 与 \(\cot^m x\operatorname{cosec}^n x\) 按奇偶性配 \(\sec^2 x\) 或 \(\sec x\tan x\) 的方法

### 02 核心概念、实验与对照表
#### [微观本质] 积化和差与 \(\sin x, \cos x\) 高次幂积分策略（高三上 P67–P74）
遇不同角的一次乘积（如 \(\sin 3x\sin 2x\) 或 \(\cos x\cos 3x\cos 6x\)），应用积化和差公式拆成和差后直接积分。

遇 \(\sin^m x\cos^n x\)（\(m, n\) 为非负整数）：① 若 \(m\) 或 \(n\) 中至少有一个为奇数，把奇数次拆出一个 \(\sin x\,dx\)（或 \(\cos x\,dx\)）留作微分项，其余偶次方用 \(\sin^2 x + \cos^2 x = 1\) 全部转为另一种函数后换元；② 若 \(m, n\) 全为偶数（如 \(\sin^4 x\) 或 \(\sin^2 x\cos^2 x\)），必须使用半角降幂公式 \(\sin^2 x = \frac{1-\cos 2x}{2}\) 与 \(\cos^2 x = \frac{1+\cos 2x}{2}\)（或 \(\sin 2x = 2\sin x\cos x\)）逐层降幂。

> **核心提炼**：记口诀：\(\sin/\cos\) 乘积“见奇拆一换元，全偶半角降幂”。

#### [微观本质] \(\tan x, \sec x\)（及 \(\cot x, \operatorname{cosec} x\)）幂的积分法（高三上 P74–P78）
利用恒等式 \(\tan^2 x + 1 = \sec^2 x\) 与 \(\cot^2 x + 1 = \operatorname{cosec}^2 x\)：① 当 \(\sec x\) 为正偶数次幂时，留出 \(\sec^2 x\,dx\)，其余 \(\sec^2 x\) 换成 \(1 + \tan^2 x\)，令 \(u = \tan x\)；② 当 \(\tan x\) 为正奇数次幂且含 \(\sec x\) 时，留出 \(\sec x\tan x\,dx\)，其余 \(\tan^2 x\) 换成 \(\sec^2 x - 1\)，令 \(u = \sec x\)；③ 纯高次 \(\tan^k x\) 拆出 \(\tan^2 x = \sec^2 x - 1\) 递降。

想一想 3 & 4 重要提示：同一道三角积分采用不同换元（如 \(\int\tan^3 x\sec^2 x\,dx\) 分别用 \(u=\tan x\) 与 \(u=\sec x\)），得到的表达式看似不同，实则因为 \(\sec^2 x - \tan^2 x = 1\)，两者仅相差一个积分常数！

> **核心提炼**：\(\tan/\sec\) 记口诀：“\(\sec\) 偶留 \(\sec^2 x\)，\(\tan\) 奇留 \(\sec x\tan x\)”。

#### [对比速览] 题目特征 → 第一步动作触发器速查表（29.3）（高三上 P67–P78）
面对各种三角被积结构，快速匹配第一步变换：

| 三角积分结构特征 | 第一步标准动作 | 常见陷阱 |
| --- | --- | --- |
| \(\sin ax\cos bx\)、\(\sin ax\sin bx\)、\(\cos ax\cos bx\) | 套用积化和差公式拆成正弦/余弦之和差 | 把 \(\sin\alpha\sin\beta\) 漏掉公式前的负号 \(-\frac{1}{2}\) |
| \(\sin^m x\cos^n x\) 含奇数次幂 | 拆出 1 个奇数次函数贴近 \(dx\)，其余用 \(1-\cos^2 x\)（或 \(1-\sin^2 x\)） | 忘记 \(d(\cos x) = -\sin x\,dx\) 的负号 |
| \(\sin^m x\cos^n x\) 全为偶数次幂 | 套半角公式 \(\frac{1\mp\cos 2x}{2}\) 或 \(\sin x\cos x = \frac{1}{2}\sin 2x\) | 错把 \(\sin^2 x\) 降幂写成 \(\frac{1+\cos 2x}{2}\) |
| \(\tan^m x\sec^n x\)（\(n\) 偶 / \(m\) 奇） | \(n\) 偶留 \(\sec^2 x\,dx\) 设 \(u=\tan x\)；\(m\) 奇留 \(\sec x\tan x\,dx\) 设 \(u=\sec x\) | 在 \(\tan^4 x\) 里误以为可以留 \(\sec^2 x\) |

> **核心提炼**：记住 \(\sin\) 半角用减号（\(\frac{1-\cos 2x}{2}\)），\(\cos\) 半角用加号（\(\frac{1+\cos 2x}{2}\)），两者只差中间正负号！

### 03 图表说明与必背公式卡
#### 必背公式与方程式
##### 积化和差四条公式（高三上 P67）

$$
\begin{aligned} \sin\alpha\cos\beta &= \frac{1}{2}[\sin(\alpha+\beta) + \sin(\alpha-\beta)], & \cos\alpha\sin\beta &= \frac{1}{2}[\sin(\alpha+\beta) - \sin(\alpha-\beta)], \\ \cos\alpha\cos\beta &= \frac{1}{2}[\cos(\alpha+\beta) + \cos(\alpha-\beta)], & \sin\alpha\sin\beta &= -\frac{1}{2}[\cos(\alpha+\beta) - \cos(\alpha-\beta)] \end{aligned}
$$

- **文字表述**：将两个不同角的正弦或余弦一次乘积转化为和差形式。
- **适用条件与单位**：三个因子相乘（如 \(\cos x\cos 3x\cos 6x\)）可分两步套用积化和差。

##### 降幂与平方恒等式汇总（高三上 P68, P74, P77）

$$
\sin^2 x = \frac{1 - \cos 2x}{2}, \quad \cos^2 x = \frac{1 + \cos 2x}{2}, \quad \tan^2 x + 1 = \sec^2 x, \quad \cot^2 x + 1 = \operatorname{cosec}^2 x
$$

- **文字表述**：用于偶数次降幂以及 tan/sec、cot/cosec 互换的核心恒等式。
- **适用条件与单位**：遇到 \(\sin^2(kx)\) 时，降幂后右边变为 \(\frac{1 - \cos(2kx)}{2}\)，角度务必加倍。

### 04 高频陷阱与避坑辨析
#### 误区一：使用 \(\sin\alpha\sin\beta\) 或半角降幂公式时符号写反
- **典型错解**：将 \(\sin 3x\sin 2x\) 错写成 \(\frac{1}{2}(\cos 5x - \cos x)\)，或将 \(\sin^2 2x\) 错降幂为 \(\frac{1 - \cos 2x}{2}\)。
- **病因诊断**：\(\sin\alpha\sin\beta = -\frac{1}{2}[\cos(\alpha+\beta) - \cos(\alpha-\beta)] = \frac{1}{2}[\cos(\alpha-\beta) - \cos(\alpha+\beta)]\)；且半角降幂时右边角度必须翻倍（\(2x \to 4x\)）。
- **正解规范**：\(\sin 3x\sin 2x = \frac{1}{2}(\cos x - \cos 5x)\)；\(\sin^2 2x = \frac{1 - \cos 4x}{2}\)。
- **自检口诀**：用和差角展开心算核对：\(\cos(A-B) - \cos(A+B) = 2\sin A\sin B\)（\(\cos\) 展开是负负得正！）。

#### 误区二：\(\cot x\) 与 \(\operatorname{cosec} x\) 求导或积分漏负号
- **典型错解**：在 \(\int\cot^3 x\,dx\) 中令 \(u = \cot x\) 却写成 \(du = \operatorname{cosec}^2 x\,dx\)。
- **病因诊断**：\(\frac{d}{dx}(\cot x) = -\operatorname{cosec}^2 x\)，\(\frac{d}{dx}(\operatorname{cosec} x) = -\operatorname{cosec} x\cot x\)，两者都带负号！
- **正解规范**：\(\int\cot x(\operatorname{cosec}^2 x - 1)\,dx = -\frac{1}{2}\cot^2 x - \ln|\sin x| + C\)。
- **自检口诀**：c 开头的三角函数微分永远带负号，所以反向凑微分时负号必须配对。

### 05 阶梯典例精讲
#### 例题 29.5 · 积化和差与 \(\sin^3 x\cos^2 x\) 积分（课本 P68–P70 例题 16, 19）（L2 积化和差与拆奇 · 积化和差与奇次幂）
求下列不定积分：(a) \(\int \sin 3x\sin 2x\,dx\)；(b) \(\int \sin^3 x\cos^2 x\,dx\)。

- **作答引导**：(a) 应用积化和差公式；(b) 正弦为奇数次，拆出一个 \(\sin x\) 配 \(dx\) 凑 \(d(\cos x)\)。

- **解题思路**：(a) \(\sin 3x\sin 2x = \frac{1}{2}(\cos x - \cos 5x)\)；(b) 把 \(\sin^2 x\) 换成 \(1 - \cos^2 x\)，再令 \(u = \cos x\)。
- **规范解答步骤**：
  1. (a) 原式 \(= \frac{1}{2}\int (\cos x - \cos 5x)\,dx = \frac{1}{2}\sin x - \frac{1}{10}\sin 5x + C\)。
  2. (b) 原式 \(= \int (1 - \cos^2 x)\cos^2 x \sin x\,dx\)。
  3. 令 \(u = \cos x\)，则 \(du = -\sin x\,dx\)，即 \(\sin x\,dx = -du\)。
  4. 代入得 \(-\int (u^2 - u^4)\,du = -\frac{1}{3}u^3 + \frac{1}{5}u^5 + C = \frac{1}{5}\cos^5 x - \frac{1}{3}\cos^3 x + C\)。
- **标准答案**：(a) \(\frac{1}{2}\sin x - \frac{1}{10}\sin 5x + C\)；(b) \(\frac{1}{5}\cos^5 x - \frac{1}{3}\cos^3 x + C\)。
- **核心提炼**：遇到 \(\sin^m x\cos^n x\) 只要有一个奇数次，永远把奇数次拆出一个去贴近 \(dx\)，另一边统一转成同一种三角函数。

#### 例题 29.6 · 偶次降幂 \(\int\sin^4 x\,dx\) 与 \(\int\tan^2 x\sec^4 x\,dx\)（课本 P72 例题 22 & P74 例题 24）（L3 降幂与正切正割 · 全偶次降幂与 tan/sec）
求下列不定积分：(a) \(\int \sin^4 x\,dx\)；(b) \(\int \tan^2 x\sec^4 x\,dx\)。

- **作答引导**：(a) 连续使用两次半角降幂公式；(b) \(\sec x\) 为偶数 4 次幂，留出 \(\sec^2 x\,dx\) 后设 \(u = \tan x\)。

- **解题思路**：(a) \(\sin^4 x = (\sin^2 x)^2 = \left(\frac{1-\cos 2x}{2}\right)^2\)，展开后再对 \(\cos^2 2x\) 降幂一次；(b) 将剩下的 \(\sec^2 x\) 写成 \(1 + \tan^2 x\)。
- **规范解答步骤**：
  1. (a) \(\sin^4 x = \left(\frac{1 - \cos 2x}{2}\right)^2 = \frac{1}{4}(1 - 2\cos 2x + \cos^2 2x)\)。
  2. 对 \(\cos^2 2x\) 再次降幂：\(= \frac{1}{4}\left(1 - 2\cos 2x + \frac{1 + \cos 4x}{2}\right) = \frac{3}{8} - \frac{1}{2}\cos 2x + \frac{1}{8}\cos 4x\)。
  3. 积分得：\(\frac{3}{8}x - \frac{1}{4}\sin 2x + \frac{1}{32}\sin 4x + C\)。
  4. (b) 原式 \(= \int \tan^2 x (1 + \tan^2 x)\sec^2 x\,dx\)。令 \(u = \tan x\)，则 \(du = \sec^2 x\,dx\)。
  5. 原式 \(= \int (u^2 + u^4)\,du = \frac{1}{3}u^3 + \frac{1}{5}u^5 + C = \frac{1}{3}\tan^3 x + \frac{1}{5}\tan^5 x + C\)。
- **标准答案**：(a) \(\frac{3}{8}x - \frac{1}{4}\sin 2x + \frac{1}{32}\sin 4x + C\)；(b) \(\frac{1}{3}\tan^3 x + \frac{1}{5}\tan^5 x + C\)。
- **核心提炼**：\(\int\sin^4 x\,dx\) 降幂二次时 \(\frac{1}{4} + \frac{1}{8} = \frac{3}{8}\) 的常数项切莫算漏；\(\tan/\sec\) 先看 \(\sec\) 是否为偶数幂。

### 06 四阶实战练习题组
#### 第 1 题（`29.3-p1` · L1 · 选择题）
求不定积分 \(\int \sin 5x\cos 3x\,dx\) 的结果为（　）

- A. \(-\frac{1}{16}\cos 8x - \frac{1}{4}\cos 2x + C\)
- B. \(\frac{1}{16}\cos 8x + \frac{1}{4}\cos 2x + C\)
- C. \(-\frac{1}{8}\cos 8x - \frac{1}{2}\cos 2x + C\)
- D. \(-\frac{1}{16}\cos 8x + \frac{1}{4}\cos 2x + C\)

- **正确选项**：A
- **思路提示**：\(\sin\alpha\cos\beta = \frac{1}{2}[\sin(\alpha+\beta) + \sin(\alpha-\beta)]\)，对正弦积分变负余弦。
- **规范解答步骤**：
  1. \(\sin 5x\cos 3x = \frac{1}{2}(\sin 8x + \sin 2x)\)。
  2. 积分得 \(\frac{1}{2}\left(-\frac{1}{8}\cos 8x - \frac{1}{2}\cos 2x\right) + C = -\frac{1}{16}\cos 8x - \frac{1}{4}\cos 2x + C\)，选 A。
- **标准答案**：A

#### 第 2 题（`29.3-p2` · L2 · 选择题）
求不定积分 \(\int \tan x\sec^3 x\,dx\) 的结果为（　）（课本 P75 例题 25）

- A. \(\frac{1}{4}\sec^4 x + C\)
- B. \(\frac{1}{3}\sec^3 x + C\)
- C. \(\frac{1}{2}\tan^2 x\sec^2 x + C\)
- D. \(-\frac{1}{3}\sec^3 x + C\)

- **正确选项**：B
- **思路提示**：\(\tan x\) 为奇数次，拆出 \(\sec x\tan x\,dx\) 令 \(u = \sec x\)。
- **规范解答步骤**：
  1. 原式 \(= \int \sec^2 x (\sec x\tan x\,dx)\)。
  2. 令 \(u = \sec x\)，\(du = \sec x\tan x\,dx\)，得 \(\int u^2\,du = \frac{1}{3}u^3 + C = \frac{1}{3}\sec^3 x + C\)，选 B。
- **标准答案**：B

#### 第 3 题（`29.3-p3` · L3 · 计算题）
求定积分 \(\int_0^{\frac{\pi}{4}} \tan^4 x\,dx\) 的值（课本 P76 例题 27）。

- **思路提示**：拆出 \(\tan^2 x = \sec^2 x - 1\)，分成 \(\int \tan^2 x\sec^2 x\,dx - \int (\sec^2 x - 1)\,dx\)。
- **规范解答步骤**：
  1. 变形：\(\tan^4 x = \tan^2 x(\sec^2 x - 1) = \tan^2 x\sec^2 x - \tan^2 x = \tan^2 x\sec^2 x - (\sec^2 x - 1)\)。
  2. 求原函数：\(\int \tan^4 x\,dx = \frac{1}{3}\tan^3 x - \tan x + x + C\)。
  3. 代入上下限 \(0\) 至 \(\frac{\pi}{4}\)：\(\left[\frac{1}{3}\tan^3 x - \tan x + x\right]_0^{\frac{\pi}{4}} = \left(\frac{1}{3}(1) - 1 + \frac{\pi}{4}\right) - 0 = \frac{\pi}{4} - \frac{2}{3}\)。
- **标准答案**：\(\frac{\pi}{4} - \frac{2}{3}\)

#### 第 4 题（`29.3-p4` · L4 · 计算题）
求定积分 \(\int_0^{\frac{\pi}{2}} \sin^4 x\cos^2 x\,dx\) 的值（随堂练习 29.3a 进阶型）。

- **思路提示**：先凑出 \(\sin^2 x\cos^2 x = \frac{1}{4}\sin^2 2x\)，再把剩下的 \(\sin^2 x\) 降幂为 \(\frac{1 - \cos 2x}{2}\)。
- **规范解答步骤**：
  1. 改写被积函数：\(\sin^4 x\cos^2 x = (\sin x\cos x)^2 \sin^2 x = \frac{1}{4}\sin^2 2x \cdot \frac{1 - \cos 2x}{2} = \frac{1}{8}(\sin^2 2x - \sin^2 2x\cos 2x)\)。
  2. 对 \(\sin^2 2x\) 再次降幂：\(\sin^2 2x = \frac{1 - \cos 4x}{2}\)。
  3. 积分得：\(\frac{1}{8}\int_0^{\frac{\pi}{2}} \left(\frac{1 - \cos 4x}{2} - \sin^2 2x\cos 2x\right)\,dx = \frac{1}{8}\left[\frac{x}{2} - \frac{\sin 4x}{8} - \frac{\sin^3 2x}{6}\right]_0^{\frac{\pi}{2}}\)。
  4. 代入上下限，所有正弦项在 \(0\) 与 \(\frac{\pi}{2}\) 处均为 \(0\)，故结果为 \(\frac{1}{8}\cdot\frac{\pi}{4} = \frac{\pi}{32}\)。
- **标准答案**：\(\frac{\pi}{32}\)

### 07 考前 60 秒速记
- 积化和差处理 \(\sin mx\cos nx\) 等一次乘积；记准 \(\sin\alpha\sin\beta = \frac{1}{2}[\cos(\alpha-\beta)-\cos(\alpha+\beta)]\)。
- \(\sin^m x\cos^n x\)：有奇拆一换元，全偶半角降幂。
- \(\tan^m x\sec^n x\)：\(n\) 偶留 \(\sec^2 x\) 设 \(u=\tan x\)；\(m\) 奇留 \(\sec x\tan x\) 设 \(u=\sec x\)。

### 08 本节通关自检与教材知识库溯源
#### 本节通关快测
求不定积分 \(\int \cot^3 x\,dx\)（课本 P77 例题 29）。

- **规范解答步骤**：
  1. 利用 \(\cot^2 x = \operatorname{cosec}^2 x - 1\) 拆项：\(\int \cot x(\operatorname{cosec}^2 x - 1)\,dx = \int \cot x\operatorname{cosec}^2 x\,dx - \int \cot x\,dx\)。
  2. 前项令 \(u = \cot x\)（\(du = -\operatorname{cosec}^2 x\,dx\)）得 \(-\frac{1}{2}\cot^2 x\)；后项 \(\int\frac{\cos x}{\sin x}\,dx = \ln|\sin x|\)。
  3. 合并得 \(-\frac{1}{2}\cot^2 x - \ln|\sin x| + C\)。
- **标准答案**：\(-\frac{1}{2}\cot^2 x - \ln|\sin x| + C\)

#### 关联教材知识库条目
- **[高数三 高三上 P67–P78] 三角函数的积分法**（公式 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高三上·下册））
  - 核心内容：按被积三角式结构分为三类：一次乘积用积化和差公式；\(\sin x, \cos x\) 高次幂按奇偶性拆分或半角降幂；\(\tan x, \sec x\)（及 \(\cot x, \operatorname{cosec} x\)）幂组合按奇偶性凑 \(\sec^2 x\) 或 \(\sec x\tan x\)。
  $$
  \sin^2 x = \frac{1-\cos 2x}{2}, \quad \cos^2 x = \frac{1+\cos 2x}{2}, \quad \tan^2 x + 1 = \sec^2 x, \quad \cot^2 x + 1 = \operatorname{cosec}^2 x
  $$
  - 要点：积化和差：针对 \(\sin\alpha\cos\beta\)、\(\cos\alpha\cos\beta\)、\(\sin\alpha\sin\beta\) 等一次乘积，化为和差后直接积分。
  - 要点：\(\sin^m x\cos^n x\)：若其中至少一个为奇数次，拆出 1 个配合 \(dx\)，其余用 \(\sin^2 x+\cos^2 x=1\) 换元；若全为偶数次，使用半角公式降幂。
  - 要点：\(\tan^m x\sec^n x\)：\(n\) 为偶数时保留 \(\sec^2 x\,dx\) 令 \(u=\tan x\)；\(m\) 为奇数时保留 \(\sec x\tan x\,dx\) 令 \(u=\sec x\)；纯 \(\tan^k x\) 拆出 \(\tan^2 x = \sec^2 x - 1\) 递降。
  - 要点：不同解法得到的原函数形式可能不同（如 \(-\frac{1}{2}\cos x\) 与 \(\sin^2\frac{x}{2}\)），但彼此仅相差一个积分常数 \(C\)。
  - 标签：高三上、第29章、三角积分、积化和差、降幂公式

---
## 29.4 三角代换法（高三上 P79–P83）

### 01 考纲与教材锚点
- **教材页码**：高三上 P79–P83
- **考频权重**：🔥 统考常考大题（Paper 2 常考含根号不定/定积分或圆、椭圆面积证明，约 5–7 分）
- **学习目标**：
  - 牢记 \(\sqrt{a^2-x^2}\)、\(\sqrt{a^2+x^2}\) 与 \(\sqrt{x^2-a^2}\) 对应的三种标准三角代换
  - 熟练画出直角三角形，将积分结果中的 \(\theta\) 表达式精确还原为含 \(x\) 的代数、\(\sin^{-1}\) 或 \(\ln\) 形式
  - 能应用三角代换法证明圆与椭圆的面积公式，并处理混合型二次根号积分

### 02 核心概念、实验与对照表
#### [微观本质] 三大三角代换配对与去根号原理（高三上 P79–P80）
课本从圆面积 \(4\int_0^a\sqrt{a^2-x^2}\,dx\) 引入三角代换，核心是利用平方恒等式把根号内的加减法化成单一平方项：

① 含 \(\sqrt{a^2 - x^2}\)（\(a > 0\)）：令 \(x = a\sin\theta\)，\(\theta\in[-\frac{\pi}{2}, \frac{\pi}{2}]\)，利用 \(1 - \sin^2\theta = \cos^2\theta\) 得 \(\sqrt{a^2 - x^2} = a\cos\theta\)；② 含 \(\sqrt{a^2 + x^2}\)：令 \(x = a\tan\theta\)，利用 \(1 + \tan^2\theta = \sec^2\theta\)；③ 含 \(\sqrt{x^2 - a^2}\)：令 \(x = a\sec\theta\)，利用 \(\sec^2\theta - 1 = \tan^2\theta\)。

> **核心提炼**：若被积式是 \(\sqrt{a^2 - b^2 x^2}\)（如 \(\sqrt{1 - 4x^2}\)），只要设 \(bx = a\sin\theta\)（即 \(2x = \sin\theta\)）即可套用同一套方法。

#### [微观本质] 直角三角形还原法与 2025 课本记号规范（高三上 P80–P82）
求出关于 \(\theta\) 的不定积分后，必须根据初始代换式（例如 \(\sin\theta = \frac{x}{a}\)）画一个锐角为 \(\theta\) 的直角三角形，利用毕氏定理标出第三边（即原根式），从而将结果中的 \(\cos\theta, \tan\theta, \sec\theta\) 等全部还原回 \(x\)。

2025 课本记号规范：反三角一律写成 \(\sin^{-1}\frac{x}{a}\)（不使用 \(\arcsin\)）；对于 \(\int\frac{dx}{\sqrt{x^2 - 1}}\)（例题 32），经 \(x = \sec\theta\) 化为 \(\int\sec\theta\,d\theta\) 后写成自然对数形式 \(\ln\left|x + \sqrt{x^2 - 1}\right| + C\)，完全不使用双曲函数。

> **核心提炼**：不定积分做完三角代换，最后一行答卷中绝对不能再留有任何 \(\theta\) 符号！

#### [对比速览] 题目特征 → 第一步动作触发器速查表（29.4）（高三上 P79–P83）
看到根号内含二次平方式，立即对号入座触发对应三角代换：

| 根式结构特征 | 第一步标准代换 | 常见陷阱 |
| --- | --- | --- |
| \(\sqrt{a^2 - x^2}\) 或 \((a^2 - x^2)^{3/2}\) | 令 \(x = a\sin\theta\)，\(dx = a\cos\theta\,d\theta\) | 忘记把 \(dx\) 乘上 \(a\cos\theta\)，只替换根号 |
| \(\sqrt{a^2 + x^2}\) 或 \(\frac{1}{(a^2 + x^2)^{3/2}}\) | 令 \(x = a\tan\theta\)，\(dx = a\sec^2\theta\,d\theta\) | 在 \(a^2+x^2\) 误代成 \(a\sin\theta\) 导致无法去根号 |
| \(\sqrt{x^2 - a^2}\) 或 \(\sqrt{25x^2 - 4}\) | 令 \(x = a\sec\theta\)（或 \(5x = 2\sec\theta\)） | 把 \(\frac{d}{d\theta}(\sec\theta)\) 漏掉 \(\tan\theta\) 因子 |
| 分子含 \(x\) 的 \(\int\frac{x}{\sqrt{a^2\pm x^2}}\,dx\) | 直接设 \(u = a^2\pm x^2\) 换元即可，不必绕三角代换 | 大题小题一概用三角代换，白白多算三倍步骤 |

> **核心提炼**：先扫一眼分子有没有 \(x\)：若分子恰好是 \(x\)，用 29.1 普通换元 \(u = a^2 \pm x^2\) 两行秒杀；分子是常数或 \(x^2\) 在分母才请出三角代换！

### 03 图表说明与必背公式卡
#### 图表说明
- **第29章核心图解（二）：三角代换直角三角形还原（29.4）与分部积分模板（29.5）**
  - 图注：上排系统对比三大三角代换的对边、邻边与斜边直角三角形还原关系，杜绝回代出错；下排展示分部积分选 u 技巧与循环模板。
  - 图像路径：`assets/fig/v2/math29-trig-sub-triangles-ibp.svg`

#### 必背公式与方程式
##### 三大三角代换标准对应表（高三上 P79）

$$
\begin{aligned} \sqrt{a^2 - x^2} &: x = a\sin\theta,\; dx = a\cos\theta\,d\theta, \\ \sqrt{a^2 + x^2} &: x = a\tan\theta,\; dx = a\sec^2\theta\,d\theta, \\ \sqrt{x^2 - a^2} &: x = a\sec\theta,\; dx = a\sec\theta\tan\theta\,d\theta \end{aligned}
$$

- **文字表述**：根据根号内两项平方的符号分别选用正弦、正切、正割代换消去根号。
- **适用条件与单位**：\(a > 0\)；定积分可直接将上下限转换到 \(\theta\) 的主值区间求值。

##### 课本重点推导结果（例题 30 & 例题 32）（高三上 P80, P82）

$$
\int\sqrt{a^2-x^2}\,dx = \frac{a^2}{2}\sin^{-1}\frac{x}{a} + \frac{1}{2}x\sqrt{a^2-x^2} + C, \qquad \int\frac{dx}{\sqrt{x^2-1}} = \ln\left|x + \sqrt{x^2-1}\right| + C
$$

- **文字表述**：半圆被积函数与双曲型根号倒数在 2025 课本中的标准积分结果。
- **适用条件与单位**：注意反三角记作 \(\sin^{-1}\frac{x}{a}\)（\(a>0\)）；考试中通常需写出三角代换与三角形还原的完整过程。

### 04 高频陷阱与避坑辨析
#### 误区一：忘记把 \(dx\) 一起换成 \(d\theta\)
- **典型错解**：计算 \(\int\sqrt{a^2 - x^2}\,dx\) 时令 \(x = a\sin\theta\) 后直接写成 \(\int a\cos\theta\,d\theta = a\sin\theta + C\)。
- **病因诊断**：微分元 \(dx\) 随变量改变而同步变换为 \(a\cos\theta\,d\theta\)，绝不能直接把 \(dx\) 写成 \(d\theta\)。
- **正解规范**：\(\int (a\cos\theta)(a\cos\theta\,d\theta) = a^2\int\cos^2\theta\,d\theta\)，再用半角公式降幂积分。
- **自检口诀**：每次写下代换式 \(x = \dots\) 的同一行，紧接着写出 \(dx = \dots d\theta\) 并用方框框起来！

#### 误区二：直角三角形还原时错把 \(\sin 2\theta\) 直接代入 \(x/a\)
- **典型错解**：算到 \(\frac{a^2}{2}\left(\theta + \frac{1}{2}\sin 2\theta\right)\) 后，把 \(\sin 2\theta\) 错写成 \(\frac{2x}{a}\)。
- **病因诊断**：直角三角形标出的是单角 \(\theta\) 的三角比值，还原前必须先用二倍角公式把 \(\sin 2\theta\) 拆成 \(2\sin\theta\cos\theta\)！
- **正解规范**：\(\frac{1}{2}\sin 2\theta = \sin\theta\cos\theta = \frac{x}{a}\cdot\frac{\sqrt{a^2-x^2}}{a}\), 乘以 \(\frac{a^2}{2}\) 即得 \(\frac{1}{2}x\sqrt{a^2-x^2}\)。
- **自检口诀**：凡结果出现 \(2\theta\) 的三角函数，务必先用二倍角公式拆回单角 \(\theta\)，再查直角三角形！

### 05 阶梯典例精讲
#### 例题 29.7 · 推导 \(\int\sqrt{a^2-x^2}\,dx\) 公式（课本 P80 例题 30）（L2 正弦代换 · 半圆型三角代换）
已知 \(a > 0\)，用三角代换法求不定积分 \(\int\sqrt{a^2 - x^2}\,dx\)。

- **作答引导**：设 \(x = a\sin\theta\)（\(-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}\)），注意降幂后用 \(\sin 2\theta = 2\sin\theta\cos\theta\) 及直角三角形还原。

- **解题思路**：因 \(\theta\in[-\frac{\pi}{2}, \frac{\pi}{2}]\)，故 \(\cos\theta \ge 0\)，\(\sqrt{a^2-x^2} = a\cos\theta\)。化成 \(a^2\int\cos^2\theta\,d\theta\) 后按 29.3 半角降幂。
- **规范解答步骤**：
  1. 令 \(x = a\sin\theta\)（\(-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}\)），则 \(dx = a\cos\theta\,d\theta\)，且 \(\sqrt{a^2 - x^2} = a\cos\theta\)。
  2. 原式 \(= \int a^2\cos^2\theta\,d\theta = \frac{a^2}{2}\int(1 + \cos 2\theta)\,d\theta = \frac{a^2}{2}\left(\theta + \frac{1}{2}\sin 2\theta\right) + C\)。
  3. 拆倍角：\(= \frac{a^2}{2}\theta + \frac{a^2}{2}\sin\theta\cos\theta + C\)。
  4. 由直角三角形（对边 \(x\)、斜边 \(a\)、邻边 \(\sqrt{a^2-x^2}\)）得 \(\theta = \sin^{-1}\frac{x}{a}\)、\(\sin\theta = \frac{x}{a}\)、\(\cos\theta = \frac{\sqrt{a^2-x^2}}{a}\)。
  5. 还原得：\(\frac{a^2}{2}\sin^{-1}\frac{x}{a} + \frac{1}{2}x\sqrt{a^2 - x^2} + C\)。
- **标准答案**：\(\frac{a^2}{2}\sin^{-1}\frac{x}{a} + \frac{1}{2}x\sqrt{a^2 - x^2} + C\)
- **核心提炼**：这是求圆与椭圆面积的核心母公式，务必熟练掌握 \(\cos^2\theta\) 降幂与 \(\sin 2\theta\) 拆角还原。

#### 例题 29.8 · 分母含 \(\sqrt{1+x^2}\) 与 \(\sqrt{x^2-1}\) 的三角代换（课本 P81–P82 例题 31, 32）（L3 正切与正割代换 · 正切与正割代换）
求下列不定积分：(a) \(\int \frac{1}{x^2\sqrt{1 + x^2}}\,dx\)；(b) \(\int \frac{dx}{\sqrt{x^2 - 1}}\)（\(x > 1\)）。

- **作答引导**：(a) 设 \(x = \tan\theta\)，化成 \(\sin\theta, \cos\theta\) 后积分；(b) 设 \(x = \sec\theta\)，将化为 29.1 的 \(\int\sec\theta\,d\theta\)。

- **解题思路**：(a) 化为 \(\int\frac{\cos\theta}{\sin^2\theta}\,d\theta = -\frac{1}{\sin\theta}+C\)；(b) 化为 \(\int\sec\theta\,d\theta = \ln|\sec\theta+\tan\theta|+C\)，再用直角三角形还原。
- **规范解答步骤**：
  1. (a) 令 \(x = \tan\theta\)（\(-\frac{\pi}{2} < \theta < \frac{\pi}{2}\)），则 \(dx = \sec^2\theta\,d\theta\)，\(\sqrt{1+x^2} = \sec\theta\)。
  2. 原式 \(= \int\frac{\sec^2\theta}{\tan^2\theta\sec\theta}\,d\theta = \int\frac{\sec\theta}{\tan^2\theta}\,d\theta = \int\frac{\cos\theta}{\sin^2\theta}\,d\theta = -\frac{1}{\sin\theta} + C\)。
  3. 画直角三角形（对边 \(x\)、邻边 \(1\)、斜边 \(\sqrt{1+x^2}\)），得 \(\sin\theta = \frac{x}{\sqrt{1+x^2}}\)，故原式 \(= -\frac{\sqrt{1+x^2}}{x} + C\)。
  4. (b) 令 \(x = \sec\theta\)（\(0 < \theta < \frac{\pi}{2}\)），则 \(dx = \sec\theta\tan\theta\,d\theta\)，\(\sqrt{x^2-1} = \tan\theta\)。
  5. 原式 \(= \int\frac{\sec\theta\tan\theta}{\tan\theta}\,d\theta = \int\sec\theta\,d\theta = \ln|\sec\theta + \tan\theta| + C = \ln\left|x + \sqrt{x^2 - 1}\right| + C\)。
- **标准答案**：(a) \(-\frac{\sqrt{1+x^2}}{x} + C\)；(b) \(\ln\left|x + \sqrt{x^2 - 1}\right| + C\)。
- **核心提炼**：在 (a) 中把 \(\frac{\sec\theta}{\tan^2\theta}\) 统一改写成 \(\sin\theta, \cos\theta\) 是最直观的破局手段；(b) 则直接联动了 29.1 习题推得的 \(\int\sec\theta\,d\theta\) 公式。

### 06 四阶实战练习题组
#### 第 1 题（`29.4-p1` · L1 · 选择题）
用三角代换法求 \(\int \frac{dx}{\sqrt{9 + 4x^2}}\) 时，最恰当的代换是（　）

- A. \(x = \frac{3}{2}\sin\theta\)
- B. \(x = \frac{3}{2}\tan\theta\)
- C. \(x = \frac{3}{2}\sec\theta\)
- D. \(x = \frac{2}{3}\tan\theta\)

- **正确选项**：B
- **思路提示**：把 \(9 + 4x^2\) 写成 \(3^2 + (2x)^2\)，令 \(2x = 3\tan\theta\)。
- **规范解答步骤**：
  1. 根号内为平方和 \(3^2 + (2x)^2\)，对应正切代换 \(2x = 3\tan\theta\)。
  2. 即 \(x = \frac{3}{2}\tan\theta\)，选 B。
- **标准答案**：B

#### 第 2 题（`29.4-p2` · L2 · 选择题）
求定积分 \(\int_0^3 \frac{dx}{\sqrt{36 - x^2}}\) 的值为（　）

- A. \(\frac{\pi}{6}\)
- B. \(\frac{\pi}{3}\)
- C. \(\frac{\pi}{2}\)
- D. \(6\)

- **正确选项**：A
- **思路提示**：令 \(x = 6\sin\theta\)，注意同步转换 \(x = 0\) 与 \(x = 3\) 对应的 \(\theta\) 上下限。
- **规范解答步骤**：
  1. 令 \(x = 6\sin\theta\)，则 \(dx = 6\cos\theta\,d\theta\)，\(\sqrt{36-x^2} = 6\cos\theta\)。
  2. 换限：\(x = 0 \Rightarrow \theta = 0\)；\(x = 3 \Rightarrow \sin\theta = \frac{1}{2} \Rightarrow \theta = \frac{\pi}{6}\)。
  3. 原式 \(= \int_0^{\frac{\pi}{6}} 1\,d\theta = \frac{\pi}{6}\)，选 A。
- **标准答案**：A

#### 第 3 题（`29.4-p3` · L3 · 计算题）
求定积分 \(\int_5^6 \frac{dt}{t^2\sqrt{t^2 - 16}}\) 的精确值（随堂练习 29.4 Q4）。

- **思路提示**：令 \(t = 4\sec\theta\)，积分化为 \(\frac{1}{16}\cos\theta\,d\theta\) 后利用直角三角形与边界值求解。
- **规范解答步骤**：
  1. 令 \(t = 4\sec\theta\)（\(0 < \theta < \frac{\pi}{2}\)），则 \(dt = 4\sec\theta\tan\theta\,d\theta\)，\(\sqrt{t^2 - 16} = 4\tan\theta\)。
  2. 被积函数化为 \(\frac{4\sec\theta\tan\theta}{16\sec^2\theta \cdot 4\tan\theta}\,d\theta = \frac{1}{16}\cos\theta\,d\theta\)，原函数为 \(\frac{1}{16}\sin\theta\)。
  3. 由直角三角形（邻边 \(4\)、斜边 \(t\)、对边 \(\sqrt{t^2-16}\)）得 \(\sin\theta = \frac{\sqrt{t^2-16}}{t}\)。
  4. 代入上下限 \(t=5\) 至 \(t=6\)：\(\frac{1}{16}\left[\frac{\sqrt{t^2 - 16}}{t}\right]_5^6 = \frac{1}{16}\left(\frac{\sqrt{20}}{6} - \frac{3}{5}\right) = \frac{\sqrt{5}}{48} - \frac{3}{80}\)。
- **标准答案**：\(\frac{\sqrt{5}}{48} - \frac{3}{80}\)

#### 第 4 题（`29.4-p4` · L4 · 证明题）
利用定积分与三角代换法，证明椭圆 \(\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1\)（\(a, b > 0\)）所围成的面积为 \(\pi ab\) 平方单位（习题 29.4 Q14）。

- **思路提示**：利用椭圆关于两坐标轴对称，总面积等于第一象限面积的 4 倍：\(A = 4\int_0^a \frac{b}{a}\sqrt{a^2 - x^2}\,dx\)。
- **规范解答步骤**：
  1. 由椭圆方程解出第一象限曲线 \(y = \frac{b}{a}\sqrt{a^2 - x^2}\)（\(0 \le x \le a\)）。
  2. 利用对称性，总面积 \(A = 4\int_0^a \frac{b}{a}\sqrt{a^2 - x^2}\,dx\)。
  3. 令 \(x = a\sin\theta\)，则 \(dx = a\cos\theta\,d\theta\)；当 \(x=0\) 时 \(\theta=0\)，当 \(x=a\) 时 \(\theta=\frac{\pi}{2}\)。
  4. 代入计算：\(A = \frac{4b}{a}\int_0^{\frac{\pi}{2}} a^2\cos^2\theta\,d\theta = 4ab\int_0^{\frac{\pi}{2}}\frac{1 + \cos 2\theta}{2}\,d\theta = 2ab\left[\theta + \frac{1}{2}\sin 2\theta\right]_0^{\frac{\pi}{2}} = 2ab\cdot\frac{\pi}{2} = \pi ab\)。
- **标准答案**：证毕（面积为 \(\pi ab\) 平方单位）。

### 07 考前 60 秒速记
- \(\sqrt{a^2-x^2} \Rightarrow a\sin\theta\)；\(\sqrt{a^2+x^2} \Rightarrow a\tan\theta\)；\(\sqrt{x^2-a^2} \Rightarrow a\sec\theta\)。
- 变换时务必连 \(dx\) 一起换，且在不定积分最后画直角三角形将 \(\theta\) 彻底还原为 \(x\)。
- 2025 课本反三角写作 \(\sin^{-1}\frac{x}{a}\)，\(\int\frac{dx}{\sqrt{x^2-1}}\) 写作 \(\ln|x + \sqrt{x^2-1}| + C\)（无双曲函数）。

### 08 本节通关自检与教材知识库溯源
#### 本节通关快测
求不定积分 \(\int \frac{dx}{(x^2 + 1)^{\frac{3}{2}}}\)（随堂练习 29.4 Q3）。

- **规范解答步骤**：
  1. 令 \(x = \tan\theta\)（\(-\frac{\pi}{2} < \theta < \frac{\pi}{2}\)），则 \(dx = \sec^2\theta\,d\theta\)，\((x^2 + 1)^{\frac{3}{2}} = \sec^3\theta\)。
  2. 原式 \(= \int \frac{\sec^2\theta}{\sec^3\theta}\,d\theta = \int \cos\theta\,d\theta = \sin\theta + C\)。
  3. 由直角三角形（对边 \(x\)、邻边 \(1\)、斜边 \(\sqrt{x^2+1}\)）还原得 \(\frac{x}{\sqrt{x^2 + 1}} + C\)。
- **标准答案**：\(\frac{x}{\sqrt{x^2 + 1}} + C\)

#### 关联教材知识库条目
- **[高数三 高三上 P79–P83] 三角代换法**（公式 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高三上·下册））
  - 核心内容：针对含有 \(\sqrt{a^2-x^2}\)、\(\sqrt{a^2+x^2}\) 或 \(\sqrt{x^2-a^2}\) 的被积函数，分别作正弦、正切、正割代换消除根号，积分后借助直角三角形将结果还原为 \(x\) 的代数或 \(\sin^{-1}\)、\(\ln\) 表达式。
  $$
  \int \sqrt{a^2-x^2}\,dx = \frac{a^2}{2}\sin^{-1}\frac{x}{a} + \frac{1}{2}x\sqrt{a^2-x^2} + C, \qquad \int \frac{dx}{\sqrt{x^2-1}} = \ln\left|x + \sqrt{x^2-1}\right| + C
  $$
  - 要点：三大配对：\(\sqrt{a^2-x^2} \Rightarrow x=a\sin\theta\)；\(\sqrt{a^2+x^2} \Rightarrow x=a\tan\theta\)；\(\sqrt{x^2-a^2} \Rightarrow x=a\sec\theta\)。
  - 要点：若被积函数为 \(\sqrt{a^2 - b^2 x^2}\) 等形式，可设 \(bx = a\sin\theta\) 或先提出系数 \(b\)。
  - 要点：不定积分必须画直角三角形标出对边、邻边与斜边，把结果中的三角函数精确还原回 \(x\)；定积分则可直接换限求值。
  - 要点：2025课本约定：反三角写为 \(\sin^{-1}\frac{x}{a}\)（不用 \(\arcsin\)），\(\int\frac{dx}{\sqrt{x^2-1}}\) 用对数形式表示，不用双曲函数。
  - 标签：高三上、第29章、三角代换、直角三角形还原、去根号

---
## 29.5 分部积分法（高三上 P84–P91）

### 01 考纲与教材锚点
- **教材页码**：高三上 P84–P91
- **考频权重**：🔥 统考压轴重镇（Paper 2 几乎必考：含 \(\ln x\)、循环积分、\(\sec^3 x\) 或递推公式证明）
- **学习目标**：
  - 理解由乘积求导法则导出的分部积分公式 \(\int u\,dv = uv - \int v\,du\) 及合理选取 \(u, dv\) 的原则
  - 熟练掌握单次分部（含 \(\ln x\)）、多次降幂分部（\(x^2 e^x, x^2\sin x\)）与先行换元再分部
  - 掌握循环移项型（\(\int e^x\sin x\,dx\)、\(\int\sec^3 x\,dx\)）与三角高次幂递推公式的推导及应用

### 02 核心概念、实验与对照表
#### [微观本质] 分部积分公式与选取 \(u, dv\) 的核心判断（高三上 P84–P87）
由乘积求导 \(\frac{d}{dx}(uv) = v\frac{du}{dx} + u\frac{dv}{dx}\) 两边积分即得 \(\int u\,dv = uv - \int v\,du\)。选好 \(u\) 与 \(dv\) 的唯一检验标准是：新积分 \(\int v\,du\) 必须比原积分更容易算！

三大选 \(u\) 黄金规律（2025 课本例题 33–38 逐一示范，且不含超纲反三角函数分部）：① 含 \(\ln x\) 时（如 \(x^2\ln x\) 或 \(\int\ln x\,dx\)），必须设 \(u = \ln x\)，求导变成 \(\frac{1}{x}\) 彻底消灭对数；② 多项式 \(x^n\) 乘以 \(e^{ax}\) 或 \(\sin ax / \cos ax\) 时，必须设 \(u = x^n\) 逐次降幂（想一想 5 明确反例：若设 \(u = e^x, dv = x\,dx\) 会升次成 \(x^2 e^x\) 越算越难）；③ 遇 \(x^3\sin(x^2)\) 先设 \(t = x^2\) 换元后再分部。

> **核心提炼**：分部积分选 \(u\) 核心：看见 \(\ln x\) 就让 \(\ln x\) 当 \(u\)；没有 \(\ln x\) 就让多项式 \(x^n\) 当 \(u\) 降次。

#### [微观本质] 两大循环移项型与三角幂递推公式（高三上 P88–P90）
循环移项型（例题 39–40）：① 求解 \(\int e^{ax}\sin bx\,dx\)（或 \(\cos bx\)）时，连续做两次分部积分（切记两次必须把同一类函数设为 \(u\)，不能第一次设 \(e^x\) 第二次反设 \(\cos x\) 否则会抵消成 \(0=0\)！），出现原积分 \(I\) 后移项合并求出 \(I\)；② \(\int\sec^3 x\,dx\) 设 \(u = \sec x, dv = \sec^2 x\,dx\)，再用 \(\tan^2 x = \sec^2 x - 1\) 拆分并移项。

递推公式（例题 41）：对 \(n \ge 2\) 的整数，设 \(u = \sin^{n-1}x, dv = \sin x\,dx\) 导出 \(\int\sin^n x\,dx = -\frac{1}{n}\sin^{n-1}x\cos x + \frac{n-1}{n}\int\sin^{n-2}x\,dx\)（同理可推 \(\cos^n x\)）。注：万能代换 \(t = \tan\frac{x}{2}\) 仅作为总复习题 29 Q20（P92）的引导探究题出现，正文中不作独立必备公式。

> **核心提炼**：循环积分两次分部必须“选 \(u\) 立场始终如一”，一旦反选就会绕回 \(I = I\) 原地踏步！

#### [对比速览] 题目特征 → 第一步动作触发器速查表（29.5）（高三上 P85–P91）
看到乘积或特殊单函数积分，立即确定 \(u\) 与 \(dv\)：

| 被积函数特征 | 第一步标准选择 | 常见陷阱 |
| --- | --- | --- |
| \(x^n \ln x\) 或单独 \(\ln x\) | 设 \(u = \ln x\)，\(dv = x^n\,dx\)（或 \(dx\)） | 把 \(\ln x\) 放进 \(dv\) 却不知道怎么积分 |
| \(x^n e^{ax}\)、\(x^n \sin ax\) | 设 \(u = x^n\)，其余作 \(dv\)（连续用 \(n\) 次） | 第二次分部时粗心展开正负号错乱 |
| \(e^{ax}\sin bx\) 或 \(e^{ax}\cos bx\) | 两次始终设 \(u = e^{ax}\)（或始终设三角），再移项 | 第一次设 \(u=e^x\)，第二次改设 \(u=\cos x\) 导致恒等抵消 |
| \(\sec^3 x\)（或 \(\sec^3(kx)\)） | 拆为 \(u = \sec x\)，\(dv = \sec^2 x\,dx\) | 试图直接换元而漏掉 \(\tan^2 x = \sec^2 x - 1\) 循环技巧 |

> **核心提炼**：算循环积分前先写 \(I = \int\cdots\)，移项解出 \(2I\)（或 \((a^2+b^2)I\)）后再别忘补回 \(+ C\)！

### 03 图表说明与必背公式卡
#### 图表说明
- **第29章核心图解（二）：三角代换直角三角形还原（29.4）与分部积分模板（29.5）**
  - 图注：下排总览分部积分选 u 准则、循环移项模板（e^x sin x 与 sec^3 x）及正弦 n 次幂递推公式。
  - 图像路径：`assets/fig/v2/math29-trig-sub-triangles-ibp.svg`

#### 必背公式与方程式
##### 分部积分核心公式（高三上 P84）

$$
\int u\,dv = uv - \int v\,du, \qquad \int_a^b u\,dv = [uv]_a^b - \int_a^b v\,du
$$

- **文字表述**：分部积分的不定积分与定积分公式。
- **适用条件与单位**：定积分也可先求不定积分 \(F(x)\) 再代限 \([F(x)]_a^b\)，或每步直接保留定积分限（例题 39）。

##### 课本两大经典高阶结果（例题 40 & 例题 41）（高三上 P89）

$$
\begin{aligned} \int\sec^3 x\,dx &= \frac{1}{2}\sec x\tan x + \frac{1}{2}\ln|\sec x + \tan x| + C, \\ \int\sin^n x\,dx &= -\frac{1}{n}\sin^{n-1}x\cos x + \frac{n-1}{n}\int\sin^{n-2}x\,dx \quad (n\ge 2,\; n\in\mathbf{Z}) \end{aligned}
$$

- **文字表述**：正割三次方不定积分与正弦 n 次幂递推公式。
- **适用条件与单位**：同理可得 \(\int\cos^n x\,dx = \frac{1}{n}\cos^{n-1}x\sin x + \frac{n-1}{n}\int\cos^{n-2}x\,dx\)。

### 04 高频陷阱与避坑辨析
#### 误区一：多次分部积分大括号前漏掉负号分配
- **典型错解**：算 \(\int x^2 e^x\,dx = x^2 e^x - 2\int x e^x\,dx\) 时接着写成 \(x^2 e^x - 2x e^x - 2e^x + C\)。
- **病因诊断**：减去 \(2\int x e^x\,dx\) 时，后项 \(\int x e^x\,dx = x e^x - e^x\) 整体在括号内，乘以 \(-2\) 后末项负负得正为 \(+2e^x\)！
- **正解规范**：\(x^2 e^x - 2(x e^x - e^x) + C = (x^2 - 2x + 2)e^x + C\)。
- **自检口诀**：凡写下“\(- \int v\,du\)”后面若需再次分部，必须立刻加上一对方括号 \(- [ \cdots ]\)！

#### 误区二：\(\int\ln x\,dx\) 与 \(\int\frac{1}{x}\,dx\) 混为一谈，或循环积分忘记移项
- **典型错解**：把 \(\int\ln x\,dx\) 写成 \(\frac{1}{x} + C\)，或解循环积分算到 \(I = \cdots - I\) 时直接把 \(-I\) 丢掉。
- **病因诊断**：\((\ln x)' = \frac{1}{x}\)，所以 \(\int\frac{1}{x}\,dx = \ln|x|+C\)，而 \(\int\ln x\,dx\) 必须设 \(u=\ln x, dv=dx\) 算分部积分。
- **正解规范**：\(\int\ln x\,dx = x\ln x - \int x\cdot\frac{1}{x}\,dx = x\ln x - x + C\)。
- **自检口诀**：记住：\(\frac{1}{x}\) 积出 \(\ln|x|\)，而 \(\ln x\) 积分结果是 \(x\ln x - x + C\)。

### 05 阶梯典例精讲
#### 例题 29.9 · 含 \(\ln x\) 单次分部与 \(x^2 e^x\) 两次降次分部（课本 P86–P87 例题 35, 38）（L2 单次与多次分部 · 对数与两次降次）
求下列不定积分：(a) \(\int x^2\ln x\,dx\)；(b) \(\int x^2 e^x\,dx\)。

- **作答引导**：(a) 设 \(u = \ln x\) 消去对数；(b) 连续设多项式为 \(u\) 降次两次，务必注意减号括号。

- **解题思路**：(a) \(u = \ln x, dv = x^2\,dx\) 一次搞定；(b) 第一次降为 \(x e^x\)，第二次再对 \(\int x e^x\,dx\) 分部。
- **规范解答步骤**：
  1. (a) 令 \(u = \ln x,\; dv = x^2\,dx\)，则 \(du = \frac{1}{x}\,dx,\; v = \frac{1}{3}x^3\)。
  2. 原式 \(= \frac{1}{3}x^3\ln x - \int \frac{1}{3}x^3 \cdot \frac{1}{x}\,dx = \frac{1}{3}x^3\ln x - \frac{1}{9}x^3 + C\)。
  3. (b) 令 \(u = x^2,\; dv = e^x\,dx\)，则 \(du = 2x\,dx,\; v = e^x\)，得 \(\int x^2 e^x\,dx = x^2 e^x - 2\int x e^x\,dx\)。
  4. 对 \(\int x e^x\,dx\) 令 \(u = x,\; dv = e^x\,dx\) 得 \(x e^x - \int e^x\,dx = x e^x - e^x\)。
  5. 代回原式（注意括号）：\(x^2 e^x - 2(x e^x - e^x) + C = (x^2 - 2x + 2)e^x + C\)。
- **标准答案**：(a) \(\frac{1}{3}x^3\ln x - \frac{1}{9}x^3 + C\)；(b) \((x^2 - 2x + 2)e^x + C\)。
- **核心提炼**：多项式降次分部只要在第二层套上括号，符号就不会出错。

#### 例题 29.10 · 循环移项 \(\int_0^\pi e^x\sin x\,dx\) 与 \(\int\sec^3 x\,dx\)（课本 P88–P89 例题 39, 40）（L3 循环移项分部 · 两大循环分部）
求解：(a) \(\int_0^\pi e^x\sin x\,dx\)；(b) \(\int \sec^3 x\,dx\)。

- **作答引导**：(a) 先求不定积分 \(I = \int e^x\sin x\,dx\)，连续两次设 \(u = e^x\)；(b) 拆出 \(\sec^2 x\,dx\) 后利用 \(\tan^2 x = \sec^2 x - 1\)。

- **解题思路**：两次分部都会重新出现“\(- I\)”，把 \(-I\) 移到等号左边得 \(2I\)，除以 \(2\) 即可。
- **规范解答步骤**：
  1. (a) 设 \(I = \int e^x\sin x\,dx\)。第一次令 \(u = e^x, dv = \sin x\,dx\)，得 \(I = -e^x\cos x + \int e^x\cos x\,dx\)。
  2. 第二次仍令 \(u = e^x, dv = \cos x\,dx\)，得 \(I = -e^x\cos x + e^x\sin x - \int e^x\sin x\,dx = e^x(\sin x - \cos x) - I\)。
  3. 移项得 \(2I = e^x(\sin x - \cos x) \Rightarrow I = \frac{1}{2}e^x(\sin x - \cos x) + C\)。
  4. 代入上下限 \(0\) 至 \(\pi\)：\(\frac{1}{2}[e^x(\sin x - \cos x)]_0^\pi = \frac{1}{2}[e^\pi(0 + 1) - 1(0 - 1)] = \frac{1}{2}(e^\pi + 1)\)。
  5. (b) 设 \(J = \int \sec^3 x\,dx\)，令 \(u = \sec x, dv = \sec^2 x\,dx\)（\(du = \sec x\tan x\,dx, v = \tan x\)），得 \(J = \sec x\tan x - \int\sec x\tan^2 x\,dx\)。
  6. 代入 \(\tan^2 x = \sec^2 x - 1\)：\(J = \sec x\tan x - \int\sec^3 x\,dx + \int\sec x\,dx = \sec x\tan x - J + \ln|\sec x + \tan x|\)。
  7. 移项除以 \(2\) 得 \(J = \frac{1}{2}\sec x\tan x + \frac{1}{2}\ln|\sec x + \tan x| + C\)。
- **标准答案**：(a) \(\frac{1}{2}(e^\pi + 1)\)；(b) \(\frac{1}{2}\sec x\tan x + \frac{1}{2}\ln|\sec x + \tan x| + C\)。
- **核心提炼**：\(\int\sec^3 x\,dx\) 不仅本身是分部积分必考题，也常在 29.4 三角代换 \(\sqrt{a^2+x^2}\) 过程中突然冒出来，建议熟记结构！

### 06 四阶实战练习题组
#### 第 1 题（`29.5-p1` · L1 · 选择题）
用分部积分法求 \(\int x\cos 2x\,dx\) 时，最合理的 \(u\) 与 \(dv\) 选取方式为（　）

- A. \(u = x,\; dv = \cos 2x\,dx\)
- B. \(u = \cos 2x,\; dv = x\,dx\)
- C. \(u = x\cos 2x,\; dv = dx\)
- D. \(u = 1,\; dv = x\cos 2x\,dx\)

- **正确选项**：A
- **思路提示**：选 \(u = x\) 求导后降为 \(1\)，使新积分 \(\int v\,du\) 消去变量 \(x\)。
- **规范解答步骤**：
  1. 令 \(u = x,\; dv = \cos 2x\,dx\)，则 \(du = dx,\; v = \frac{1}{2}\sin 2x\)。
  2. \(\int v\,du = \frac{1}{2}\int\sin 2x\,dx\) 立即可积，选 A。
- **标准答案**：A

#### 第 2 题（`29.5-p2` · L2 · 选择题）
求定积分 \(\int_1^e \ln x\,dx\) 的值为（　）（课本 P86 例题 36 定积分形式）

- A. \(e - 1\)
- B. \(1\)
- C. \(e\)
- D. \(0\)

- **正确选项**：B
- **思路提示**：先求不定积分 \(\int\ln x\,dx = x\ln x - x + C\)，再代 \(1\) 到 \(e\)。
- **规范解答步骤**：
  1. 令 \(u = \ln x, dv = dx\)，得 \(\int\ln x\,dx = x\ln x - x + C\)。
  2. 代入上下限：\([x\ln x - x]_1^e = (e\cdot 1 - e) - (1\cdot 0 - 1) = 0 - (-1) = 1\)，选 B。
- **标准答案**：B

#### 第 3 题（`29.5-p3` · L3 · 计算题）
求不定积分 \(\int x^3\sin(x^2)\,dx\)（习题 29.5 换元与分部联动题）。

- **思路提示**：先设 \(t = x^2\) 将复合角 \(x^2\) 化为一次角 \(t\)，再套用一次分部积分。
- **规范解答步骤**：
  1. 令 \(t = x^2\)，则 \(dt = 2x\,dx\)，故 \(x^3\,dx = x^2 \cdot x\,dx = \frac{1}{2}t\,dt\)。
  2. 原式 \(= \frac{1}{2}\int t\sin t\,dt\)。令 \(u = t,\; dv = \sin t\,dt\)，则 \(du = dt,\; v = -\cos t\)。
  3. 分部计算：\(\frac{1}{2}\left(-t\cos t + \int\cos t\,dt\right) = \frac{1}{2}(-t\cos t + \sin t) + C\)。
  4. 还原 \(t = x^2\) 得：\(-\frac{1}{2}x^2\cos(x^2) + \frac{1}{2}\sin(x^2) + C\)。
- **标准答案**：\(-\frac{1}{2}x^2\cos(x^2) + \frac{1}{2}\sin(x^2) + C\)

#### 第 4 题（`29.5-p4` · L4 · 解答题）
已知整数 \(n \ge 2\)，设 \(I_n = \int\sin^n x\,dx\)，证明递推公式 \(I_n = -\frac{1}{n}\sin^{n-1}x\cos x + \frac{n-1}{n}I_{n-2}\)，并据此计算 \(\int_0^{\frac{\pi}{2}} \sin^4 x\,dx\)（课本 P89 例题 41）。

- **思路提示**：将 \(\sin^n x\) 拆成 \(\sin^{n-1}x \cdot \sin x\)，令 \(u = \sin^{n-1}x, dv = \sin x\,dx\)，展开后再用 \(\cos^2 x = 1 - \sin^2 x\)。
- **规范解答步骤**：
  1. 令 \(u = \sin^{n-1}x,\; dv = \sin x\,dx\)，则 \(du = (n-1)\sin^{n-2}x\cos x\,dx,\; v = -\cos x\)。
  2. 代入分部公式：\(I_n = -\sin^{n-1}x\cos x + (n-1)\int \sin^{n-2}x\cos^2 x\,dx\)。
  3. 将 \(\cos^2 x = 1 - \sin^2 x\) 代入：\(I_n = -\sin^{n-1}x\cos x + (n-1)\int\sin^{n-2}x\,dx - (n-1)\int\sin^n x\,dx\)。
  4. 即 \(I_n = -\sin^{n-1}x\cos x + (n-1)I_{n-2} - (n-1)I_n\)，移项合并得 \(n I_n = -\sin^{n-1}x\cos x + (n-1)I_{n-2}\)，两边除以 \(n\) 即证。
  5. 设 \(J_n = \int_0^{\frac{\pi}{2}}\sin^n x\,dx\)，因 \([\sin^{n-1}x\cos x]_0^{\frac{\pi}{2}} = 0\)，故 \(J_4 = \frac{3}{4}J_2 = \frac{3}{4}\cdot\frac{1}{2}J_0 = \frac{3}{8}\int_0^{\frac{\pi}{2}}1\,dx = \frac{3\pi}{16}\)。
- **标准答案**：递推公式证毕；\(\int_0^{\frac{\pi}{2}}\sin^4 x\,dx = \frac{3\pi}{16}\)

### 07 考前 60 秒速记
- \(\int u\,dv = uv - \int v\,du\)：含 \(\ln x\) 必设 \(u = \ln x\)；多项式乘指数或三角必设 \(u = x^n\) 降幂。
- 循环积分（\(\int e^{ax}\sin bx\,dx\) 与 \(\int\sec^3 x\,dx\)）两次分部选 \(u\) 必须同一标准，最后移项求解。
- 复合式如 \(\int x^3\sin(x^2)\,dx\) 先换元 \(t = x^2\) 再分部；多阶递推用 \(I_n\) 移项。

### 08 本节通关自检与教材知识库溯源
#### 本节通关快测
求定积分 \(\int_0^{\frac{\pi}{4}} x\sec^2 x\,dx\) 的值（随堂练习 29.5a Q4）。

- **规范解答步骤**：
  1. 令 \(u = x,\; dv = \sec^2 x\,dx\)，则 \(du = dx,\; v = \tan x\)。
  2. 原式 \(= [x\tan x]_0^{\frac{\pi}{4}} - \int_0^{\frac{\pi}{4}}\tan x\,dx = \frac{\pi}{4} - [\ln|\sec x|]_0^{\frac{\pi}{4}}\)。
  3. 计算得 \(\frac{\pi}{4} - \ln\sqrt{2} = \frac{\pi}{4} - \frac{1}{2}\ln 2\)。
- **标准答案**：\(\frac{\pi}{4} - \frac{1}{2}\ln 2\)

#### 关联教材知识库条目
- **[高数三 高三上 P84–P91] 分部积分法**（公式 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高三上·下册））
  - 核心内容：由乘积求导法则导出 \(\int u\,dv = uv - \int v\,du\)，覆盖单次分部（含 \(\ln x\)）、多次降幂、循环移项（\(\int e^x\sin x\,dx\) 与 \(\int\sec^3 x\,dx\)）以及三角幂的递推公式。
  $$
  \int u\,dv = uv - \int v\,du, \qquad \int \sec^3 x\,dx = \frac{1}{2}\sec x\tan x + \frac{1}{2}\ln|\sec x + \tan x| + C
  $$
  - 要点：选取 \(u\) 与 \(dv\) 的核心目标：使 \(\int v\,du\) 比原积分更简单。遇 \(\ln x\) 必设 \(u=\ln x\)；遇 \(x^n e^x\) 或 \(x^n\sin x\) 应设 \(u=x^n\) 逐次降幂。
  - 要点：循环型积分 \(\int e^{ax}\sin bx\,dx\)：连续使用两次分部积分（保持同一类函数作 \(u\)），出现原积分后移项求解。
  - 要点：\(\int\sec^3 x\,dx\) 经典技巧：令 \(u=\sec x, dv=\sec^2 x\,dx\)，利用 \(\tan^2 x = \sec^2 x - 1\) 拆分并移项。
  - 要点：递推公式（\(n \ge 2, n\in\mathbf{Z}\)）：\(\int\sin^n x\,dx = -\frac{1}{n}\sin^{n-1}x\cos x + \frac{n-1}{n}\int\sin^{n-2}x\,dx\)（\(\cos^n x\) 同理）。
  - 标签：高三上、第29章、分部积分法、循环积分、递推公式、sec^3 x
