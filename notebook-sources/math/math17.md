# 数学 第17章：平面向量

- **教材出处**：《马来西亚华文独中教科书 · 高级数学（高二上册）》（2024年版）第17章（`sm2-advmaths-2024`）
- **考纲编号**：UEC 高级数学（S04/S05纲要）· 几何代数化枢纽 & 高三 Ch 35 空间向量底座 — 有向线段与自由向量、加减数乘、平面直角坐标系分解 (x,y) / xi + yj、数量积（内积）、定比分点与共线/垂直判定、平面几何与物理简单应用
- **适用大考**：上半年期末考 (sem1_final)、校内预试 (pre_exam)、毕业考 (sem2_final)、UEC 统考 (uec)

## 章节总览
第17章“平面向量”是把几何图形彻底代数化与运算化的核心枢纽，也是高三第35章“空间向量”的直接底座。全章分为三大板块：17.1 建立自由向量的加减（三角形/平行四边形法则）、数乘共线定理与定比分点交叉相乘公式；17.2 引入正交单位基向量 \(\mathbf{i}, \mathbf{j}\)，将向量坐标化为 \((x, y)\)，并建立兼具几何夹角与代数点乘双含义的数量积（内积）\(\vec{a}\cdot\vec{b} = |\vec{a}||\vec{b}|\cos\theta = x_1 x_2 + y_1 y_2\)；17.3 将向量用于证明平行、共线、垂直及解决物理中力/速度合成与恒力做功问题。

### 核心知识脉络
- **17.1 向量**：有向线段与自由向量：零向量、单位向量、相等与相反向量；加法（首尾相连）与减法（共起点，指向被减向量：OA - OB = BA）；数乘共线定理（b = λa）、基底分解唯一性与定比分点公式 (n·OA + m·OB)/(m+n)
- **17.2 直角坐标系中的向量**：基向量展开 xi + yj 与坐标表示 (x, y)，两点向量 AB = (x₂-x₁, y₂-y₁)；平行判定 x₁y₂ - x₂y₁ = 0 vs 垂直判定 x₁x₂ + y₁y₂ = 0；数量积（内积）a·b = |a||b|cosθ = x₁x₂ + y₁y₂、夹角余弦与正投影 |a|cosθ
- **17.3 平面向量的简单应用**：几何证明四步曲（基底法 vs 坐标建系法）；共线/平行/垂直/长度/夹角向量翻译与证明；物理应用：共点力与速度的正交分解合成、恒力做功 W = F · s

### 校内考与 UEC 统考命题重点
- UEC 统考高频几何运算与证明工具：Paper 1 选择题常考平行/垂直坐标参数、定比分点表达、数量积求夹角/投影及三角形内角钝锐判别；Paper 2 作答题常考基底法求线段交点比（三点共线待定系数）与建系法求解图形内积最值。
- 高三第35章空间向量的前置底座：本章平面坐标的“点减点得向量”“点乘判垂直”“夹角余弦公式”将原封不动地扩充到三维 \((x, y, z)\) 空间中。
- 全章五大失分重灾区：① 向量减法指向搞反（把 \(\overrightarrow{OA} - \overrightarrow{OB}\) 错写成 \(\overrightarrow{AB}\)）；② 平行 \(x_1 y_2 - x_2 y_1 = 0\) 与垂直 \(x_1 x_2 + y_1 y_2 = 0\) 公式背混；③ 定比分点交叉乘错或把 \(AP : AB\) 当成 \(AP : PB\)；④ 夹角为锐角只算 \(\vec{a}\cdot\vec{b} > 0\) 漏掉剔除同向共线（\(\theta = 0^\circ\)）；⑤ 在 \(\triangle ABC\) 中求 \(\overrightarrow{AB} \cdot \overrightarrow{BC}\) 忘记先平移共起点，直接拿内角 \(B\) 而不是外角 \(180^\circ - B\) 代入 \(\cos\theta\)！

### 标准解题流
1. 第1步 · 判断选用“基底法”还是“坐标法”：无直角或无明确坐标系但给边长比例的三角形/平行四边形题，用基底法（17.1）；出现矩形、正方形、直角梯形或直接给出坐标的题，立刻建直角坐标系（17.2）降维打击！
2. 第2步 · 严守方向与共起点规则：作向量减法默念“指向被减向量”；套用数量积夹角公式 \(\vec{a}\cdot\vec{b} = |\vec{a}||\vec{b}|\cos\theta\) 前，必须先把两向量平移到“同一起点”，再读夹角 \(\theta\)。
3. 第3步 · 遇模长和差先平方：只要看到求 \(|\vec{a} + 2\vec{b}|\) 或 \(|\vec{a} - \vec{b}|\)，立刻先算平方，利用 \(|\vec{u}|^2 = \vec{u}\cdot\vec{u}\) 展开成已知的模长平方与数量积。
4. 第4步 · 检验共线与范围边界：解出“夹角为锐角/钝角”的参数不等式后，必须检查是否混入了同向共线（\(\theta = 0^\circ\)）或反向共线（\(\theta = 180^\circ\)）的假解。

### 高频题型
- Paper 1 选择题：向量线性表示、定比分点比例陷阱、坐标平行/垂直参数、数量积投影与夹角、三角形内积正负判形状
- Paper 2 基础计算（4–6分）：利用基底表示几何图形中的线段、由三点共线求比例参数、求两向量夹角与垂直参数
- Paper 2 综合应用（6–10分）：双三点共线交点（塞瓦/梅涅劳斯等效）方程求解、建系求动点数量积最值、向量证明几何定理与力/速度合成

### Paper 2 采分要点与扣分红线
- 证明三点共线时，必须写明两向量具有公共点（如 \(\overrightarrow{AB} = \lambda\overrightarrow{AC}\) 且有公共起点 \(A\)），才能得出 \(A, B, C\) 三点共线。
- 用基底唯一性列出系数方程时，需写明“因为 \(\vec{p}, \vec{q}\) 不共线（是非零基底）”，方可由 \(\alpha\vec{p} + \beta\vec{q} = \vec{0}\) 推出 \(\alpha = \beta = 0\)。
- 数量积 \(\vec{a}\cdot\vec{b}\) 的结果是一个实数（标量）而不是向量，答案中绝不能写成带有 \(\mathbf{i}, \mathbf{j}\) 或括号坐标的形式。

### 推荐复习检索关键词
- **UEC 高数第17章：向量加减、定比分点与双三点共线交点秒杀**：`高中数学 平面向量 定比分点 三点共线`
- **向量数量积（内积）、坐标平行垂直判别与几何物理综合应用**：`平面向量 数量积 夹角 投影 几何应用`

---
## 17.1 向量（高二上 第17.1节）

### 01 考纲与教材锚点
- **教材页码**：高二上 第17.1节
- **考纲条目**：向量基本概念、加减法与数乘、共线定理、基底唯一性及定比分点公式
- **适用大考**：上半年期末考 (sem1_final)、校内预试 (pre_exam)、毕业考 (sem2_final)、UEC 统考 (uec)
- **考频权重**：🔥 章节基础与几何推理核心（三点共线待定系数与定比分点为必考题型）
- **核心术语**：平面向量 · 零向量 · 单位向量 · 三角形法则 · 共线定理 · 定比分点
- **前置基础**：
  - 熟悉平面几何三角形、平行四边形及中位线、重心基本性质
  - 掌握二元一次联立方程组求解
- **学习目标**：
  - 区分自由向量与有向线段，熟练运用三角形法则与“共起点、指向被减”减法法则化简向量式
  - 运用数乘共线定理 \(\vec{b} = \lambda\vec{a}\) 与不共线基底唯一性证明三点共线并求解比例参数
  - 熟练使用定比分点交叉相乘公式 \(\overrightarrow{OP} = \frac{n\overrightarrow{OA} + m\overrightarrow{OB}}{m + n}\) 求中点、分点与交点向量

### 02 核心概念、实验与对照表
#### [核心定义] 向量的概念、加减法则与“指向被减”铁律（高二上 第17.1节）
既有大小（模长，记作 \(|\vec{a}|\)）又有方向的量称为向量（vector）。教材中的自由向量只由大小与方向决定，与起点位置无关；模长为 \(0\)、方向任意的称为零向量 \(\vec{0}\)；模长为 \(1\) 的称为单位向量。

加法遵循三角形法则（首尾相连：\(\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}\)）或平行四边形法则；减法可记口诀“共起点，连终点，指向被减向量”：\(\overrightarrow{OA} - \overrightarrow{OB} = \overrightarrow{BA}\)（指向被减向量 \(A\)）。

> **核心提炼**：向量加法“首尾相消”看中间字母（\(\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}\)）；减法“共起点”指向前一个终点（\(\overrightarrow{OA}-\overrightarrow{OB}=\overrightarrow{BA}\)）。

#### [微观本质] 共线定理、基底唯一分解与“交叉相乘”定比分点（高二上 第17.1节）
共线与基底定理：非零向量 \(\vec{a}\) 与 \(\vec{b}\) 共线（平行）\(\iff\) 存在唯一实数 \(\lambda\) 使 \(\vec{b} = \lambda\vec{a}\)。若 \(\vec{p}, \vec{q}\) 是同一平面内两个不共线的向量（基底），则平面内任意向量都可唯一分解为 \(\alpha\vec{p} + \beta\vec{q}\)；特别地，若 \(\alpha\vec{p} + \beta\vec{q} = \vec{0}\)，必有 \(\alpha = \beta = 0\)。

定比分点公式：若点 \(P\) 内分线段 \(AB\) 使 \(AP : PB = m : n\)，则对任意参考原点 \(O\) 均有 \(\overrightarrow{OP} = \frac{n\overrightarrow{OA} + m\overrightarrow{OB}}{m + n}\)（交叉相乘！）。推论：若 \(\overrightarrow{OP} = \alpha\overrightarrow{OA} + \beta\overrightarrow{OB}\) 且 \(\alpha + \beta = 1\)，则 \(P, A, B\) 三点共线。

> **核心提炼**：三点共线两把利剑：一是 \(\overrightarrow{AB} = \lambda\overrightarrow{AC}\)；二是共起点系 \(\overrightarrow{OP} = \alpha\overrightarrow{OA} + \beta\overrightarrow{OB}\) 满足 \(\alpha + \beta = 1\)！

#### [对比速览] 题目特征 → 第一步动作触发器速查表（17.1）（高二上 第17.1节）
看到几何图形或向量线性表达式时，立刻执行以下对应动作：

| 题目核心特征 | 第一步标准动作 | 常见陷阱 |
| --- | --- | --- |
| 加减混合式化简（如 \(\overrightarrow{AB} - \overrightarrow{AC} + \overrightarrow{BC}\)） | 把所有减法改写为“加相反向量”或用 \(\overrightarrow{OA} - \overrightarrow{OB} = \overrightarrow{BA}\) | 减法指向搞反（把 \(\overrightarrow{AB}-\overrightarrow{AC}\) 写成 \(\overrightarrow{BC}\)） |
| 已知 \(AP : PB = m : n\) 求 \(\overrightarrow{OP}\) | 立即写交叉相乘公式 \(\frac{n\overrightarrow{OA} + m\overrightarrow{OB}}{m + n}\) | 给 \(AP : AB\) 时忘记先扣掉算出 \(AP : PB\)；或 \(m, n\) 乘错端 |
| 证明 \(A, B, C\) 三点共线或求共线参数 | 算 \(\overrightarrow{AB}\) 与 \(\overrightarrow{AC}\)，令 \(\overrightarrow{AB} = \lambda\overrightarrow{AC}\) 按基底对应系数相等 | 忘记交代 \(\vec{p}, \vec{q}\) 不共线就直接比较系数 |
| 求两条交叉线段（如中线与分线）交点 \(P\) | 分别用两条直线上的共线系数参数表示 \(\overrightarrow{OP}\)，联立系数方程 | 只设了一个参数导致少一条约束解不出交点 |

> **核心提炼**：遇到两条线段相交于点 \(P\)，直接分别利用两边的三点共线写出 \(\overrightarrow{OP}\) 再对比基底系数！

### 03 图表说明与必背公式卡
#### 图表说明
- **向量加减法则与定比分点公式**
  - 图注：左图对比平行四边形加法 a+b 与减法口诀 OA-OB=BA；右图展示定比分点交叉相乘公式 OP=(n·OA+m·OB)/(m+n) 与中点/重心特例。
  - 图像路径：`assets/fig/v2/math17-vector-addition-ratio.svg`

#### 必背公式与方程式
##### 向量加减法则、三角不等式与共线基本定理（高二上 第17.1节）

$$
\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}, \qquad \overrightarrow{OA} - \overrightarrow{OB} = \overrightarrow{BA}, \qquad ||\vec{a}| - |\vec{b}|| \le |\vec{a} + \vec{b}| \le |\vec{a}| + |\vec{b}|
$$

- **文字表述**：向量相加首尾相连，向量相减共起点指向被减向量；向量和的模长介于两模之差绝对值与两模之和之间。
- **适用条件与单位**：若 b // a 且 a ≠ 0，则存在唯一实数 λ 使 b = λa；等号分别在反向共线与同向共线时取到。
- **考场提醒**：任何封闭多边形一圈首尾相连的有向边向量之和恒为零向量 0。

##### 定比分点向量公式、中点与三角形重心公式（高二上 第17.1节）

$$
\overrightarrow{OP} = \frac{n\overrightarrow{OA} + m\overrightarrow{OB}}{m + n}, \qquad \overrightarrow{OM} = \frac{1}{2}(\overrightarrow{OA} + \overrightarrow{OB}), \qquad \overrightarrow{OG} = \frac{1}{3}(\overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC})
$$

- **文字表述**：当 AP : PB = m : n 时，OP 等于交叉加权平均 (n·OA + m·OB)/(m+n)；m=n=1 时为中点；三角形重心等于三顶点位置向量算术平均。
- **适用条件与单位**：内分点 m, n > 0；外分点可将分比之一取负（m + n ≠ 0）。
- **考场提醒**：三角形重心 G 满足 GA + GB + GC = 0。

### 04 高频陷阱与避坑辨析
#### 误区一：向量减法箭头指向弄反
- **典型错解**：化简 \(\overrightarrow{OA} - \overrightarrow{OB}\) 时，随手写成 \(\overrightarrow{AB}\)。
- **病因诊断**：\(\overrightarrow{OB} + \overrightarrow{BA} = \overrightarrow{OA}\)，所以 \(\overrightarrow{OA} - \overrightarrow{OB} = \overrightarrow{BA}\)！方向永远从减数终点 \(B\) 指向被减数终点 \(A\)。
- **正解规范**：\(\overrightarrow{OA} - \overrightarrow{OB} = \overrightarrow{BA}\)（如想写成 \(\overrightarrow{AB}\)，前面必须加负号 \(-\overrightarrow{AB}\)）。
- **自检口诀**：不放心时把减法倒过来加一次：\(\overrightarrow{OB} + \overrightarrow{BA}\) 首尾相消确实等于 \(\overrightarrow{OA}\)！

#### 误区二：定比分点未换算 \(AP : PB\) 或交叉相乘写反
- **典型错解**：已知点 \(P\) 在线段 \(AB\) 上且 \(3AP = 2AB\)，直接把 \(m=2, n=3\) 代入得 \(\overrightarrow{OP} = \frac{3\vec{a} + 2\vec{b}}{5}\)。
- **病因诊断**：错把“部分与全长之比”当成“两段分比”！由 \(AP = \frac{2}{3}AB\) 得剩余 \(PB = \frac{1}{3}AB\)，故 \(AP : PB = 2 : 1\)（不是 \(2 : 3\)！）。
- **正解规范**：先求得 \(AP : PB = 2 : 1\)，再交叉相乘得 \(\overrightarrow{OP} = \frac{1\vec{a} + 2\vec{b}}{2 + 1} = \frac{1}{3}\vec{a} + \frac{2}{3}\vec{b}\)。
- **自检口诀**：检查极限位置：当 \(P\) 靠近 \(B\) 时，\(\vec{b}\) 的权重一定比 \(\vec{a}\) 大！

### 05 阶梯典例精讲
#### 例题 17.1 · 用基底向量表示三角形中的中线与定比分点线段（L1 基底表示）
在 \(\triangle ABC\) 中，设 \(\overrightarrow{AB} = \vec{p}\)，\(\overrightarrow{AC} = \vec{q}\)。点 \(M\) 为 \(BC\) 的中点，点 \(P\) 在 \(AM\) 上且 \(AP : PM = 2 : 1\)，点 \(D\) 在 \(BC\) 上且 \(BD : DC = 1 : 3\)。试用 \(\vec{p}\) 与 \(\vec{q}\) 表示 \(\overrightarrow{BC}\)、\(\overrightarrow{AM}\)、\(\overrightarrow{AD}\) 与 \(\overrightarrow{PD}\)。

- **已知条件**：\(\overrightarrow{AB} = \vec{p},\ \overrightarrow{AC} = \vec{q}\)，\(M\) 为 \(BC\) 中点，\(AP:PM=2:1\)，\(BD:DC=1:3\)。
- **审题线索**：
  - 减法法则得 \(\overrightarrow{BC} = \overrightarrow{AC} - \overrightarrow{AB}\)
  - 利用中点公式求 \(\overrightarrow{AM}\)，定比分点公式求 \(\overrightarrow{AD}\)
- **解题策略**：逐一以 \(A\) 为起点套用三角形法则、中点及定比分点公式表示各点位置向量。
- **原理依据**：向量减法、中点公式与定比分点公式。
- **规范解答步骤**：
  1. \(\overrightarrow{BC} = \overrightarrow{AC} - \overrightarrow{AB} = \vec{q} - \vec{p}\)。
  2. 因 \(M\) 为 \(BC\) 中点，故 \(\overrightarrow{AM} = \frac{1}{2}(\overrightarrow{AB} + \overrightarrow{AC}) = \frac{1}{2}\vec{p} + \frac{1}{2}\vec{q}\)。
  3. 因 \(BD : DC = 1 : 3\)，由交叉相乘定比分点公式得 \(\overrightarrow{AD} = \frac{3\overrightarrow{AB} + 1\overrightarrow{AC}}{1 + 3} = \frac{3}{4}\vec{p} + \frac{1}{4}\vec{q}\)。
  4. 因 \(AP : PM = 2 : 1\)，故 \(\overrightarrow{AP} = \frac{2}{3}\overrightarrow{AM} = \frac{1}{3}\vec{p} + \frac{1}{3}\vec{q}\)。
  5. 从而 \(\overrightarrow{PD} = \overrightarrow{AD} - \overrightarrow{AP} = \left(\frac{3}{4} - \frac{1}{3}\right)\vec{p} + \left(\frac{1}{4} - \frac{1}{3}\right)\vec{q} = \frac{5}{12}\vec{p} - \frac{1}{12}\vec{q}\)。
- **标准答案**：\(\overrightarrow{BC} = \vec{q} - \vec{p}\)，\(\overrightarrow{AM} = \frac{1}{2}\vec{p} + \frac{1}{2}\vec{q}\)，\(\overrightarrow{AD} = \frac{3}{4}\vec{p} + \frac{1}{4}\vec{q}\)，\(\overrightarrow{PD} = \frac{5}{12}\vec{p} - \frac{1}{12}\vec{q}\)。
- **采分点**：
  - 正确求得 \(\overrightarrow{BC}\) 与 \(\overrightarrow{AM}\)（2分）
  - 正确求得 \(\overrightarrow{AD}\) 与 \(\overrightarrow{PD}\)（2分）
- **验算核对**：检验 \(\overrightarrow{AP} + \overrightarrow{PD} = (\frac{1}{3}+\frac{5}{12})\vec{p} + (\frac{1}{3}-\frac{1}{12})\vec{q} = \frac{3}{4}\vec{p} + \frac{1}{4}\vec{q} = \overrightarrow{AD}\)，完全一致。
- **易错提醒**：在算 \(\overrightarrow{AD}\) 时，点 \(D\) 更靠近 \(B\)，故 \(\vec{p}\) 的系数 \(\frac{3}{4}\) 应大于 \(\vec{q}\) 的系数 \(\frac{1}{4}\)。

#### 例题 17.2 · 利用基底唯一性与共线定理求三点共线参数（L3 三点共线参数）
已知 \(\vec{p}, \vec{q}\) 是两个不共线的非零向量，若 \(\overrightarrow{OA} = \vec{p} + 2\vec{q}\)，\(\overrightarrow{OB} = 3\vec{p} - \vec{q}\)，\(\overrightarrow{OC} = 7\vec{p} + k\vec{q}\)，且 \(A, B, C\) 三点共线，求实数 \(k\) 的值及线段比 \(AB : BC\)。

- **已知条件**：\(\vec{p}, \vec{q}\) 不共线，\(\overrightarrow{OA},\ \overrightarrow{OB},\ \overrightarrow{OC}\) 表达式，\(A, B, C\) 共线。
- **审题线索**：
  - 先用减法求 \(\overrightarrow{AB}\) 与 \(\overrightarrow{AC}\)
  - 因为 \(A, B, C\) 共线，必存在 \(\lambda\) 使 \(\overrightarrow{AC} = \lambda\overrightarrow{AB}\)
- **解题策略**：构造共起点向量 \(\overrightarrow{AB},\ \overrightarrow{AC}\)，令其成比例并按基底唯一性解 \(\lambda\) 与 \(k\)。
- **原理依据**：向量共线基本定理与基底分解唯一性。
- **规范解答步骤**：
  1. \(\overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA} = (3\vec{p} - \vec{q}) - (\vec{p} + 2\vec{q}) = 2\vec{p} - 3\vec{q}\)。
  2. \(\overrightarrow{AC} = \overrightarrow{OC} - \overrightarrow{OA} = (7\vec{p} + k\vec{q}) - (\vec{p} + 2\vec{q}) = 6\vec{p} + (k - 2)\vec{q}\)。
  3. 因为 \(A, B, C\) 三点共线，必存在实数 \(\lambda\) 使得 \(\overrightarrow{AC} = \lambda\overrightarrow{AB}\)，即 \(6\vec{p} + (k - 2)\vec{q} = 2\lambda\vec{p} - 3\lambda\vec{q}\)。
  4. 因 \(\vec{p}, \vec{q}\) 不共线，比较系数得 \(\begin{cases} 2\lambda = 6 \\ k - 2 = -3\lambda \end{cases}\)。
  5. 解得 \(\lambda = 3\)，从而 \(k - 2 = -9 \implies k = -7\)。此时 \(\overrightarrow{AC} = 3\overrightarrow{AB}\)，故 \(\overrightarrow{BC} = 2\overrightarrow{AB}\)，即 \(AB : BC = 1 : 2\)。
- **标准答案**：\(k = -7\)，\(AB : BC = 1 : 2\)。
- **采分点**：
  - 求出 \(\overrightarrow{AB}\) 与 \(\overrightarrow{AC}\)（1分）
  - 列 \(\overrightarrow{AC} = \lambda\overrightarrow{AB}\) 解得 \(k = -7\)（2分）
  - 正确推得 \(AB : BC = 1 : 2\)（1分）
- **验算核对**：另用共起点共线推论：设 \(\overrightarrow{OC} = \alpha\overrightarrow{OA} + \beta\overrightarrow{OB}\) 且 \(\alpha + \beta = 1\)，由 \(\alpha + 3\beta = 7\) 得 \(\beta = 3,\ \alpha = -2\)，故 \(k = 2(-2) - 1(3) = -7\)，完全一致。
- **易错提醒**：在列 \(AB : BC\) 时，注意 \(\lambda = 3\) 是 \(AC : AB = 3 : 1\)，不是 \(BC : AB = 3 : 1\)！

### 06 四阶实战练习题组
#### 第 1 题（`17.1-p1` · L1 平行四边形减法 · Paper 1 选择题）
在平行四边形 \(ABCD\) 中，设 \(\overrightarrow{AB} = \vec{a}\)，\(\overrightarrow{AD} = \vec{b}\)，点 \(M\) 是两条对角线 \(AC\) 与 \(BD\) 的交点，则 \(\overrightarrow{BM}\) 等于（　）

- A. \(\frac{1}{2}\vec{a} + \frac{1}{2}\vec{b}\)
- B. \(\frac{1}{2}\vec{b} - \frac{1}{2}\vec{a}\)
- C. \(\frac{1}{2}\vec{a} - \frac{1}{2}\vec{b}\)
- D. \(-\frac{1}{2}\vec{a} - \frac{1}{2}\vec{b}\)

- **正确选项**：B
- **已知条件**：平行四边形 \(ABCD\)，\(\overrightarrow{AB} = \vec{a},\ \overrightarrow{AD} = \vec{b}\)，\(M\) 为对角线交点。
- **审题线索**：对角线互相平分，先用减法口诀求 \(\overrightarrow{BD} = \overrightarrow{AD} - \overrightarrow{AB}\)，再取一半。
- **解题策略**：对角线中点性质 + 向量减法。
- **原理依据**：\(\overrightarrow{BD} = \overrightarrow{AD} - \overrightarrow{AB}\)。
- **规范解答步骤**：
  1. \(\overrightarrow{BD} = \overrightarrow{AD} - \overrightarrow{AB} = \vec{b} - \vec{a}\)。
  2. 因为平行四边形对角线互相平分，\(M\) 为 \(BD\) 中点，故 \(\overrightarrow{BM} = \frac{1}{2}\overrightarrow{BD} = \frac{1}{2}\vec{b} - \frac{1}{2}\vec{a}\)，选 B。
- **标准答案**：B
- **采分点参考**：
  - 写出 \(\overrightarrow{BD} = \vec{b} - \vec{a}\)（1分）
  - 取一半选 B（1分）
- **验算校核**：验证 \(\overrightarrow{AB} + \overrightarrow{BM} = \vec{a} + \frac{1}{2}(\vec{b} - \vec{a}) = \frac{1}{2}(\vec{a} + \vec{b}) = \overrightarrow{AM}\)，完全正确。
- **失分警示**：C 选项把 \(\overrightarrow{BD}\) 的方向算成了 \(\overrightarrow{DB}\)。

#### 第 2 题（`17.1-p2` · L2 定比分点转化 · Paper 1 选择题）
已知点 \(P\) 在线段 \(AB\) 上，且 \(3AP = 2AB\)，设 \(\overrightarrow{OA} = \vec{a}\)，\(\overrightarrow{OB} = \vec{b}\)，则 \(\overrightarrow{OP}\) 等于（　）

- A. \(\frac{2}{3}\vec{a} + \frac{1}{3}\vec{b}\)
- B. \(\frac{1}{3}\vec{a} + \frac{2}{3}\vec{b}\)
- C. \(\frac{3}{5}\vec{a} + \frac{2}{5}\vec{b}\)
- D. \(\frac{2}{5}\vec{a} + \frac{3}{5}\vec{b}\)

- **正确选项**：B
- **已知条件**：\(P\) 在线段 \(AB\) 上，\(AP = \frac{2}{3}AB\)，\(\overrightarrow{OA} = \vec{a},\ \overrightarrow{OB} = \vec{b}\)。
- **审题线索**：先把 \(3AP = 2AB\) 改写成相邻段比例 \(AP : PB = 2 : 1\)，再套交叉相乘公式！
- **解题策略**：比例转化后代定比分点公式。
- **原理依据**：定比分点向量公式 \(\overrightarrow{OP} = \frac{n\vec{a} + m\vec{b}}{m + n}\)。
- **规范解答步骤**：
  1. 由 \(AP = \frac{2}{3}AB\) 得 \(PB = AB - AP = \frac{1}{3}AB\)，故 \(AP : PB = 2 : 1\)。
  2. 代入交叉相乘公式：\(\overrightarrow{OP} = \frac{1\vec{a} + 2\vec{b}}{2 + 1} = \frac{1}{3}\vec{a} + \frac{2}{3}\vec{b}\)，选 B。
- **标准答案**：B
- **采分点参考**：
  - 算得 \(AP : PB = 2 : 1\)（1分）
  - 交叉相乘选 B（1分）
- **验算校核**：点 \(P\) 更靠近 \(B\)，故 \(\vec{b}\) 的系数 \(\frac{2}{3}\) 大于 \(\vec{a}\) 的系数 \(\frac{1}{3}\)。
- **失分警示**：D 选项错把 \(2 : 3\) 直接当 \(AP : PB\)；A 选项则把交叉权重写反了。

#### 第 3 题（`17.1-p3` · L3 基底系数与共线 · Paper 2 典型计算）
已知 \(\vec{p}, \vec{q}\) 为两个不共线的非零向量：(a) 若 \((2x - y)\vec{p} + (x + 3y - 7)\vec{q} = \vec{0}\)，求实数 \(x, y\) 的值；(b) 若向量 \(\vec{u} = 3\vec{p} - 2\vec{q}\) 与 \(\vec{v} = (k + 1)\vec{p} + 4\vec{q}\) 共线，求实数 \(k\) 的值。

- **已知条件**：\(\vec{p}, \vec{q}\) 不共线。
- **审题线索**：(a) 由不共线基底系数均为零列联立方程；(b) 设 \(\vec{v} = \lambda\vec{u}\) 比较对应系数。
- **解题策略**：平面向量基本定理列方程求解。
- **原理依据**：基底分解唯一性与共线向量比例性质。
- **规范解答步骤**：
  1. 解 (a)：因 \(\vec{p}, \vec{q}\) 不共线，必有 \(\begin{cases} 2x - y = 0 \\ x + 3y - 7 = 0 \end{cases}\)。
  2. 由第一式得 \(y = 2x\)，代入第二式得 \(x + 6x = 7 \implies x = 1,\ y = 2\)。
  3. 解 (b)：由 \(\vec{v} \parallel \vec{u}\) 设 \((k + 1)\vec{p} + 4\vec{q} = \lambda(3\vec{p} - 2\vec{q})\)。
  4. 比较系数：\(-2\lambda = 4 \implies \lambda = -2\)，且 \(k + 1 = 3\lambda = -6 \implies k = -7\)。
- **标准答案**：(a) \(x = 1,\ y = 2\)；(b) \(k = -7\)。
- **采分点参考**：
  - (a) 列出系数为零方程组并解得 \(x=1, y=2\)（2分）
  - (b) 设共线比例解得 \(k = -7\)（2分）
- **验算校核**：代入 \(k = -7\) 得 \(\vec{v} = -6\vec{p} + 4\vec{q} = -2(3\vec{p} - 2\vec{q}) = -2\vec{u}\)，确共线。
- **失分警示**：在 (b) 中勿把比例颠倒写成 \(\frac{k+1}{3} = \frac{-2}{4}\)。

#### 第 4 题（`17.1-p4` · L4 双共线交点向量 · Paper 2 压轴推理）
在 \(\triangle OAB\) 中，设 \(\overrightarrow{OA} = \vec{a}\)，\(\overrightarrow{OB} = \vec{b}\)。点 \(M\) 是 \(OA\) 的中点，点 \(N\) 在线段 \(OB\) 上且 \(ON : NB = 1 : 2\)，线段 \(AN\) 与 \(BM\) 相交于点 \(P\)。试用 \(\vec{a}\) 与 \(\vec{b}\) 表示向量 \(\overrightarrow{OP}\)。

- **已知条件**：\(\overrightarrow{OM} = \frac{1}{2}\vec{a}\)，\(\overrightarrow{ON} = \frac{1}{3}\vec{b}\)，\(P = AN \cap BM\)。
- **审题线索**：点 \(P\) 既在直线 \(AN\) 上（令 \(\overrightarrow{OP} = (1-t)\overrightarrow{OA} + t\overrightarrow{ON}\)），又在直线 \(BM\) 上（令 \(\overrightarrow{OP} = (1-s)\overrightarrow{OB} + s\overrightarrow{OM}\)），把两式按 \(\vec{a}, \vec{b}\) 对应系数相等联立即可秒杀！
- **解题策略**：双三点共线参数法 + 基底系数对比。
- **原理依据**：三点共线充要条件（权重和为 1）与基底唯一性。
- **规范解答步骤**：
  1. 依题意 \(\overrightarrow{OM} = \frac{1}{2}\vec{a}\)，\(\overrightarrow{ON} = \frac{1}{3}\vec{b}\)。
  2. 因 \(A, P, N\) 共线，设 \(\overrightarrow{OP} = (1 - t)\overrightarrow{OA} + t\overrightarrow{ON} = (1 - t)\vec{a} + \frac{t}{3}\vec{b}\)。
  3. 因 \(B, P, M\) 共线，设 \(\overrightarrow{OP} = (1 - s)\overrightarrow{OB} + s\overrightarrow{OM} = \frac{s}{2}\vec{a} + (1 - s)\vec{b}\)。
  4. 因 \(\vec{a}, \vec{b}\) 不共线，由分解唯一性得 \(\begin{cases} 1 - t = \frac{s}{2} \\ \frac{t}{3} = 1 - s \end{cases}\)。
  5. 由第一式 \(s = 2 - 2t\) 代入第二式：\(\frac{t}{3} = 1 - (2 - 2t) = 2t - 1 \implies t = 6t - 3 \implies t = \frac{3}{5}\)。
  6. 代回得 \(\overrightarrow{OP} = \left(1 - \frac{3}{5}\right)\vec{a} + \frac{3/5}{3}\vec{b} = \frac{2}{5}\vec{a} + \frac{1}{5}\vec{b}\)。
- **标准答案**：\(\overrightarrow{OP} = \frac{2}{5}\vec{a} + \frac{1}{5}\vec{b}\)。
- **采分点参考**：
  - 分别利用 \(A, P, N\) 与 \(B, P, M\) 共线列出 \(\overrightarrow{OP}\) 的两种表达（2分）
  - 对比系数联立解得 \(t = \frac{3}{5}\) 并写出 \(\overrightarrow{OP} = \frac{2}{5}\vec{a} + \frac{1}{5}\vec{b}\)（2分）
- **验算校核**：检查另一条路：\(s = 2 - 2(\frac{3}{5}) = \frac{4}{5}\)，代入 \(\frac{s}{2}\vec{a} + (1-s)\vec{b}\) 同样得 \(\frac{2}{5}\vec{a} + \frac{1}{5}\vec{b}\)；且注意到 \(\overrightarrow{OP} = \frac{2}{5}\vec{a} + \frac{3}{5}(\frac{1}{3}\vec{b})\)（系数和为 1）与 \(\frac{4}{5}(\frac{1}{2}\vec{a}) + \frac{1}{5}\vec{b}\)（系数和为 1）均成立！
- **失分警示**：若改用 \(\overrightarrow{AP} = \lambda\overrightarrow{AN}\) 设法同样正确，但切勿忘记利用“三角形 \(\overrightarrow{OA} + \overrightarrow{AP} = \overrightarrow{OB} + \overrightarrow{BP}\)”先转成同一组基底 \(\vec{a}, \vec{b}\) 再对比系数。

### 07 考前 60 秒速记
- 向量减法口诀：\(\overrightarrow{OA} - \overrightarrow{OB} = \overrightarrow{BA}\)（共起点，指向被减向量）。
- 定比分点交叉乘：若 \(AP : PB = m : n\)，则 \(\overrightarrow{OP} = \frac{n\overrightarrow{OA} + m\overrightarrow{OB}}{m + n}\)；权重之和为 1 必共线。
- 两条线段求交点向量：两边分别列三点共线表达式，对比不共线基底系数联立求解。

### 08 本节通关自检与教材知识库溯源
#### 本节通关快测
已知点 \(P\) 在线段 \(AB\) 的延长线上，且 \(AP : PB = 3 : 1\)，设 \(\overrightarrow{OA} = \vec{a},\ \overrightarrow{OB} = \vec{b}\)，用 \(\vec{a}, \vec{b}\) 表示 \(\overrightarrow{OP}\)。

- **规范解答步骤**：
  1. 因 \(P\) 在 \(AB\) 延长线上（\(B\) 在 \(A, P\) 之间）且 \(AP : PB = 3 : 1\)，故 \(\overrightarrow{AP} = 3\overrightarrow{BP}\)。
  2. 转化为位置向量：\(\overrightarrow{OP} - \vec{a} = 3(\overrightarrow{OP} - \vec{b}) \implies 2\overrightarrow{OP} = 3\vec{b} - \vec{a}\)。
  3. 解得 \(\overrightarrow{OP} = -\frac{1}{2}\vec{a} + \frac{3}{2}\vec{b}\)。
- **标准答案**：\(\overrightarrow{OP} = -\frac{1}{2}\vec{a} + \frac{3}{2}\vec{b}\)。
- **采分点参考**：
  - 正确列出外分向量关系 \(\overrightarrow{AP} = 3\overrightarrow{BP}\)（1分）
  - 解得 \(-\frac{1}{2}\vec{a} + \frac{3}{2}\vec{b}\)（1分）

#### 关联教材知识库条目
- **[高数二 高二上 第17.1节] 向量的基本概念、加减法与共线基本定理**（定义 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高二上·下册））
  - 核心内容：向量既有大小（模）又有方向，自由向量与起点无关；加法遵循三角形（首尾相连）或平行四边形法则，减法口诀为“共起点，指向被减向量”。
  $$
  \overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}, \qquad \overrightarrow{OA} - \overrightarrow{OB} = \overrightarrow{BA}, \qquad \vec{b} \parallel \vec{a} \iff \vec{b} = \lambda \vec{a}\ (\vec{a} \ne \vec{0})
  $$
  - 要点：零向量 0 模为 0、方向任意，与任意向量平行；单位向量模为 1（与非零向量 a 同向的单位向量为 a / |a|）
  - 要点：三角不等式：||a| - |b|| ≤ |a + b| ≤ |a| + |b|
  - 要点：共线定理与三点共线：若 AB = λ AC，则 A, B, C 共线；若 OP = α OA + β OB 且 α + β = 1，则 P, A, B 三点共线
  - 要点：平面向量分解唯一性：若 p, q 不共线且 αp + βq = 0，则必有 α = β = 0
  - 标签：向量加减法、共线定理、单位向量、基底唯一性
- **[高数二 高二上 第17.1节] 定比分点向量公式、中点与三角形重心公式**（公式 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高二上·下册））
  - 核心内容：若点 P 分线段 AB 的比例为 AP : PB = m : n，则位置向量 OP 由交叉相乘加权平均给出；当 m = n = 1 时退化为中点公式。
  $$
  \overrightarrow{OP} = \frac{n\overrightarrow{OA} + m\overrightarrow{OB}}{m + n}, \qquad \overrightarrow{OM} = \frac{1}{2}(\overrightarrow{OA} + \overrightarrow{OB}), \qquad \overrightarrow{OG} = \frac{1}{3}(\overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC})
  $$
  - 要点：记忆口诀“交叉相乘”：m 对应线段 AP，要乘以远端向量 OB；n 对应线段 PB，要乘以远端向量 OA
  - 要点：若 P 为线段 AB 的外分点，需结合方向将比例写成有向比或令其中一个分比取负号（如 AP : PB = m : (-n) 且 m ≠ n）
  - 要点：三角形重心 G 满足 GA + GB + GC = 0，等价于 OG = (OA + OB + OC) / 3
  - 标签：定比分点、中点向量、三角形重心

---
## 17.2 直角坐标系中的向量（高二上 第17.2节）

### 01 考纲与教材锚点
- **教材页码**：高二上 第17.2节
- **考纲条目**：正交单位基向量 i, j、坐标运算、模长与单位向量、平行垂直判别、数量积（内积）与投影
- **适用大考**：上半年期末考 (sem1_final)、校内预试 (pre_exam)、毕业考 (sem2_final)、UEC 统考 (uec)
- **考频权重**：🔥 全章绝对计算核心（坐标平行/垂直与数量积求夹角/模长几乎每年必考）
- **核心术语**：坐标表示 · 单位正交基 · 数量积 · 内积 · 正投影 · 向量夹角
- **前置基础**：
  - 掌握 17.1 向量加减数乘基本概念
  - 熟悉特殊角三角比（\(0^\circ, 30^\circ, 45^\circ, 60^\circ, 90^\circ, 120^\circ, 180^\circ\)）
- **学习目标**：
  - 熟练进行 \(x\mathbf{i} + y\mathbf{j}\) 与坐标 \((x, y)\) 互化、求 \(\overrightarrow{AB} = (x_2 - x_1, y_2 - y_1)\)、模长及同向单位向量
  - 牢记并区分两向量平行（\(x_1 y_2 - x_2 y_1 = 0\)）与垂直（\(x_1 x_2 + y_1 y_2 = 0\)）的坐标充要条件
  - 熟练运用数量积双定义 \(\vec{a}\cdot\vec{b} = |\vec{a}||\vec{b}|\cos\theta = x_1 x_2 + y_1 y_2\) 求向量夹角、正投影及和差向量的模长

### 02 核心概念、实验与对照表
#### [核心定义] 单位正交基 \(\mathbf{i}, \mathbf{j}\) 与坐标运算规则（高二上 第17.2节）
分别取与 \(x\) 轴、\(y\) 轴正方向同向的单位向量作为基向量 \(\mathbf{i} = (1, 0)\) 与 \(\mathbf{j} = (0, 1)\)，则平面内任意向量均可唯一表示为 \(\vec{a} = x\mathbf{i} + y\mathbf{j} = (x, y)\)。

已知起点 \(A(x_1, y_1)\) 与终点 \(B(x_2, y_2)\)，有向向量坐标为“终点减起点”：\(\overrightarrow{AB} = (x_2 - x_1,\ y_2 - y_1)\)。向量模长 \(|\vec{a}| = \sqrt{x^2 + y^2}\)，与非零向量 \(\vec{a}\) 同方向的单位向量为 \(\hat{a} = \frac{\vec{a}}{|\vec{a}|}\left(= \left(\frac{x}{|\vec{a}|}, \frac{y}{|\vec{a}|}\right)\right)\)。

> **核心提炼**：求 \(\overrightarrow{AB}\) 坐标永远是“终点 \(B\) 减起点 \(A\)”；同向单位向量只需把向量除以它自己的模长！

#### [微观本质] 数量积（内积）双定义、正投影及平行与垂直判定（高二上 第17.2节）
数量积（dot product / 内积）有两种等价计算法：① 几何式：\(\vec{a}\cdot\vec{b} = |\vec{a}||\vec{b}|\cos\theta\)（其中 \(0^\circ \le \theta \le 180^\circ\) 为两向量共起点后的夹角）；② 坐标式：\(\vec{a}\cdot\vec{b} = x_1 x_2 + y_1 y_2\)。特别强调：数量积的结果是实数（标量）而非向量！

由坐标式可得：\(\vec{a} \perp \vec{b} \iff x_1 x_2 + y_1 y_2 = 0\)；而 \(\vec{a} \parallel \vec{b} \iff x_1 y_2 - x_2 y_1 = 0\)（交叉相乘相等）。另外，\(\vec{a}\) 在 \(\vec{b}\) 方向上的数量投影为 \(|\vec{a}|\cos\theta = \frac{\vec{a}\cdot\vec{b}}{|\vec{b}|}\)，而求 \(|\vec{a} \pm \vec{b}|\) 必先平方：\(|\vec{a} \pm \vec{b}|^2 = |\vec{a}|^2 \pm 2\vec{a}\cdot\vec{b} + |\vec{b}|^2\)。

> **核心提炼**：记住坐标判别顺口溜：“垂直点乘和为零（\(x_1x_2+y_1y_2=0\)），平行交叉差为零（\(x_1y_2-x_2y_1=0\)）”！

#### [对比速览] 题目特征 → 第一步动作触发器速查表（17.2）（高二上 第17.2节）
坐标向量与数量积高频设问，按信号立刻触发公式：

| 题目核心特征 | 第一步标准动作 | 常见陷阱 |
| --- | --- | --- |
| 已知坐标判平行或垂直 | 平行列 \(x_1 y_2 - x_2 y_1 = 0\)；垂直列 \(x_1 x_2 + y_1 y_2 = 0\) | 两个公式记混（垂直用了交叉减，或平行用了加） |
| 求 \(\|\vec{a} + k\vec{b}\|\) 等组合模长 | 先算平方 \(\|\vec{a} + k\vec{b}\|^2 = \|\vec{a}\|^2 + 2k\vec{a}\cdot\vec{b} + k^2\|\vec{b}\|^2\) 再开方 | 直接拆成 \(\|\vec{a}\| + k\|\vec{b}\|\)（三角不等式一般不取等！） |
| 求 \(\vec{a}\) 在 \(\vec{b}\) 方向上的投影 | 直接算 \(\frac{\vec{a}\cdot\vec{b}}{\|\vec{b}\|}\)（分母是“被投影方向”的模 \(\|\vec{b}\|\)） | 分母误写成 \(\|\vec{a}\|\) 或忘带正负号 |
| 已知向量夹角为锐角（或钝角）求参数 | 锐角列 \(\vec{a}\cdot\vec{b} > 0\) 且排除同向共线；钝角列 \(< 0\) 且排除反向共线 | 漏掉剔除 \(\theta = 0^\circ\) 或 \(\theta = 180^\circ\) 的共线增根 |

> **核心提炼**：看到“求 \(|\vec{a} + \vec{b}|\)”，第一行笔算永远是“先写平方再展开”！

### 03 图表说明与必背公式卡
#### 图表说明
- **直角坐标分解、数量积（内积）与正投影**
  - 图注：左图汇总正交基向量 i, j、模长、平行与垂直坐标公式；右图展示数量积几何意义、夹角公式与正投影长度 |a|cosθ。
  - 图像路径：`assets/fig/v2/math17-dot-product-projection.svg`

#### 必背公式与方程式
##### 向量坐标、模长、平行与垂直判定公式（高二上 第17.2节）

$$
\overrightarrow{AB} = (x_2 - x_1,\, y_2 - y_1), \quad |\vec{a}| = \sqrt{x_1^2 + y_1^2}, \quad \vec{a} \parallel \vec{b} \iff x_1 y_2 - x_2 y_1 = 0, \quad \vec{a} \perp \vec{b} \iff x_1 x_2 + y_1 y_2 = 0
$$

- **文字表述**：两点向量等于终点减起点坐标；平行时交叉相乘相等，垂直时对应分量乘积之和为零。
- **适用条件与单位**：向量坐标形式 a = (x1, y1), b = (x2, y2)；注意零向量与任何向量平行且垂直。
- **考场提醒**：同向单位向量公式：a_hat = a / |a|（反方向则前面加负号）。

##### 向量数量积（内积）、夹角与投影公式（高二上 第17.2节）

$$
\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}|\cos\theta = x_1 x_2 + y_1 y_2, \qquad \cos\theta = \frac{\vec{a} \cdot \vec{b}}{|\vec{a}||\vec{b}|}, \qquad \operatorname{proj}_{\vec{b}}\vec{a} = \frac{\vec{a} \cdot \vec{b}}{|\vec{b}|}
$$

- **文字表述**：数量积等于两模乘积再乘夹角余弦，坐标下等于对应乘积之和；夹角余弦等于内积除以模乘积；a 在 b 上的数量投影等于内积除以 |b|。
- **适用条件与单位**：a, b 均非零向量，夹角 0° ≤ θ ≤ 180°。
- **考场提醒**：特别注意 |a|² = a·a，且不满足消去律（a·b = a·c 不能推出 b = c）与结合律。

### 04 高频陷阱与避坑辨析
#### 误区一：认为“\(\vec{a} \cdot \vec{b} > 0\)”就等价于“夹角为锐角”
- **典型错解**：已知 \(\vec{a} = (2, 1)\) 与 \(\vec{b} = (m, 3)\) 夹角为锐角，直接由 \(2m + 3 > 0\) 得出 \(m > -\frac{3}{2}\)。
- **病因诊断**：\(\cos\theta > 0\) 包含 \(0^\circ \le \theta < 90^\circ\)，而 \(\theta = 0^\circ\) 是同向共线而不是锐角！当 \(m = 6\) 时，\(\vec{b} = (6, 3) = 3\vec{a}\)，夹角是 \(0^\circ\)！
- **正解规范**：必须在 \(m > -\frac{3}{2}\) 的基础上再排除同向共线解 \(m = 6\)，答 \(m > -\frac{3}{2}\) 且 \(m \ne 6\)。
- **自检口诀**：凡是题目问“锐角”或“钝角”，写完 \(>0\) 或 \(<0\) 后立刻补算一次交叉相乘 \(x_1 y_2 - x_2 y_1 = 0\) 看有没有需要挖掉的点！

#### 误区二：平行与垂直公式混用，或对向量的模直接拆括号
- **典型错解**：看到垂直就列 \(x_1 y_2 - x_2 y_1 = 0\)；或者算出 \(|\vec{a}| = 2,\ |\vec{b}| = 3\) 后直接认为 \(|\vec{a} + 2\vec{b}| = 2 + 6 = 8\)。
- **病因诊断**：垂直对应点积为零（\(x_1 x_2 + y_1 y_2 = 0\)）；而向量的和模长一般不等于模长之和，必须借助平方 \(|\vec{a} + 2\vec{b}|^2\) 计入夹角余弦交叉项 \(4\vec{a}\cdot\vec{b}\)。
- **正解规范**：记住垂直是点乘 \(x_1x_2 + y_1y_2 = 0\)；求模长和差一律先平方再开方。
- **自检口诀**：拿正交单位基 \(\mathbf{i}=(1,0)\) 与 \(\mathbf{j}=(0,1)\) 测试：\(1(0)+0(1)=0\)，立刻确认垂直是“乘加为零”！

### 05 阶梯典例精讲
#### 例题 17.3 · 坐标加减、单位向量及平行与垂直参数求解（L1 坐标运算）
已知 \(\vec{a} = 3\mathbf{i} - 4\mathbf{j}\)，\(\vec{b} = \mathbf{i} + 4\mathbf{j}\)，求：<br>(a) \(2\vec{a} - \vec{b}\) 的坐标表示及其模长；<br>(b) 与 \(\vec{a}\) 同方向的单位向量 \(\hat{a}\)；<br>(c) 若 \(\vec{c} = (k, 6)\)，分别求 \(\vec{c} \perp \vec{a}\) 与 \(\vec{c} \parallel \vec{b}\) 时的实数 \(k\) 值。

- **已知条件**：\(\vec{a} = (3, -4),\ \vec{b} = (1, 4),\ \vec{c} = (k, 6)\)。
- **审题线索**：
  - 先写出坐标 \(\vec{a} = (3, -4),\ \vec{b} = (1, 4)\)
  - (c) 注意区分垂直用“乘积之和为零”，平行用“交叉相乘之差为零”
- **解题策略**：分分量加减、模长除以自身得单位向量、分别套垂直与平行坐标判别式。
- **原理依据**：向量坐标运算、单位向量、平行与垂直判别。
- **规范解答步骤**：
  1. 解 (a)：\(2\vec{a} - \vec{b} = 2(3, -4) - (1, 4) = (6 - 1,\ -8 - 4) = (5, -12)\)（即 \(5\mathbf{i} - 12\mathbf{j}\)）。模长为 \(\sqrt{5^2 + (-12)^2} = \sqrt{25 + 144} = 13\)。
  2. 解 (b)：因 \(|\vec{a}| = \sqrt{3^2 + (-4)^2} = 5\)，故同向单位向量 \(\hat{a} = \frac{\vec{a}}{|\vec{a}|} = \left(\frac{3}{5},\ -\frac{4}{5}\right) = \frac{3}{5}\mathbf{i} - \frac{4}{5}\mathbf{j}\)。
  3. 解 (c)：若 \(\vec{c} \perp \vec{a}\)，则 \(3k + (-4)(6) = 0 \implies 3k = 24 \implies k = 8\)。
  4. 若 \(\vec{c} \parallel \vec{b}\)，则 \(k(4) - 1(6) = 0 \implies 4k = 6 \implies k = \frac{3}{2}\)。
- **标准答案**：(a) \((5, -12)\)，模长 \(13\)；(b) \((\frac{3}{5}, -\frac{4}{5})\)；(c) 垂直时 \(k = 8\)，平行时 \(k = \frac{3}{2}\)。
- **采分点**：
  - (a) 算得坐标 \((5, -12)\) 与模长 \(13\)（2分）
  - (b) 求得单位向量 \((\frac{3}{5}, -\frac{4}{5})\)（1分）
  - (c) 分别算出 \(k = 8\) 与 \(k = \frac{3}{2}\)（2分）
- **验算核对**：验证 \(|\hat{a}| = \sqrt{(3/5)^2 + (-4/5)^2} = 1\)；验证 \((8, 6)\cdot(3, -4) = 24 - 24 = 0\)；验证 \((\frac{3}{2}, 6) = \frac{3}{2}(1, 4)\)。
- **易错提醒**：若题干写“平行于 \(\vec{a}\) 的单位向量”而非“同向单位向量”，则有 \(\pm \hat{a}\) 两个解！

#### 例题 17.4 · 由模长与夹角求数量积、投影及线性组合的模长（L2 数量积与平方求模）
已知 \(|\vec{a}| = 2\)，\(|\vec{b}| = 3\)，且 \(\vec{a}\) 与 \(\vec{b}\) 的夹角为 \(60^\circ\)。求：<br>(a) \(\vec{a} \cdot \vec{b}\) 及 \(\vec{a}\) 在 \(\vec{b}\) 方向上的数量投影；<br>(b) \(|\vec{a} + 2\vec{b}|\) 的值。

- **已知条件**：\(|\vec{a}| = 2,\ |\vec{b}| = 3,\ \theta = 60^\circ\)。
- **审题线索**：
  - (a) 用几何定义 \(|\vec{a}||\vec{b}|\cos\theta\) 与投影 \(|\vec{a}|\cos\theta\)
  - (b) 绝对不能直接加模长！必须先算 \(|\vec{a} + 2\vec{b}|^2\) 再开根号
- **解题策略**：套用数量积定义求内积与投影，再通过平方法展开求组合向量的模。
- **原理依据**：数量积定义与 \(|\vec{u}|^2 = \vec{u}\cdot\vec{u}\)。
- **规范解答步骤**：
  1. 解 (a)：\(\vec{a}\cdot\vec{b} = |\vec{a}||\vec{b}|\cos 60^\circ = 2 \times 3 \times \frac{1}{2} = 3\)。
  2. \(\vec{a}\) 在 \(\vec{b}\) 方向上的投影为 \(|\vec{a}|\cos 60^\circ = 2 \times \frac{1}{2} = 1\)（或由 \(\frac{\vec{a}\cdot\vec{b}}{|\vec{b}|} = \frac{3}{3} = 1\)）。
  3. 解 (b)：先求平方：\(|\vec{a} + 2\vec{b}|^2 = (\vec{a} + 2\vec{b})\cdot(\vec{a} + 2\vec{b}) = |\vec{a}|^2 + 4\vec{a}\cdot\vec{b} + 4|\vec{b}|^2\)。
  4. 代入数值：\(= 2^2 + 4(3) + 4(3^2) = 4 + 12 + 36 = 52\)。
  5. 开方得 \(|\vec{a} + 2\vec{b}| = \sqrt{52} = 2\sqrt{13}\)。
- **标准答案**：(a) \(\vec{a}\cdot\vec{b} = 3\)，投影为 \(1\)；(b) \(|\vec{a} + 2\vec{b}| = 2\sqrt{13}\)。
- **采分点**：
  - (a) 算得内积 \(3\) 与投影 \(1\)（2分）
  - (b) 正确平方展开并开方得 \(2\sqrt{13}\)（2分）
- **验算核对**：用余弦定理作图验证：边长为 \(2\) 与 \(6\) 夹外角 \(60^\circ\)（内角 \(120^\circ\)），第三边平方为 \(4 + 36 - 2(2)(6)\cos 120^\circ = 40 + 12 = 52\)，完全吻合！
- **易错提醒**：第 (b) 问展开时中间交叉项是 \(4\vec{a}\cdot\vec{b}\)，不要漏掉系数 \(2 \times 2 = 4\) 也不要把 \((2\vec{b})^2\) 算成 \(2|\vec{b}|^2\)。

### 06 四阶实战练习题组
#### 第 1 题（`17.2-p1` · L1 两点向量平行 · Paper 1 选择题）
已知点 \(A(2, -1)\)、\(B(-1, 3)\) 与向量 \(\vec{c} = (6, k)\)，若 \(\overrightarrow{AB} \parallel \vec{c}\)，则实数 \(k\) 等于（　）

- A. \(-8\)
- B. \(8\)
- C. \(\frac{9}{2}\)
- D. \(-\frac{9}{2}\)

- **正确选项**：A
- **已知条件**：\(A(2, -1),\ B(-1, 3),\ \vec{c} = (6, k),\ \overrightarrow{AB} \parallel \vec{c}\)。
- **审题线索**：先用终点减起点求出 \(\overrightarrow{AB}\)，再用平行条件 \(x_1 y_2 - x_2 y_1 = 0\)。
- **解题策略**：求两点向量坐标后代平行公式。
- **原理依据**：两点向量公式与共线坐标条件。
- **规范解答步骤**：
  1. \(\overrightarrow{AB} = (-1 - 2,\ 3 - (-1)) = (-3, 4)\)。
  2. 由 \(\overrightarrow{AB} \parallel \vec{c}\) 得 \((-3)k - 4(6) = 0 \implies -3k = 24 \implies k = -8\)，选 A。
- **标准答案**：A
- **采分点参考**：
  - 算得 \(\overrightarrow{AB} = (-3, 4)\)（1分）
  - 用平行公式解得 \(k = -8\)，选 A（1分）
- **验算校核**：\(\vec{c} = (6, -8) = -2(-3, 4) = -2\overrightarrow{AB}\)，确平行。
- **失分警示**：若错用了垂直公式 \((-3)(6) + 4k = 0\) 会错选 C 项 \(\frac{9}{2}\)。

#### 第 2 题（`17.2-p2` · L2 坐标求夹角与投影 · Paper 1 选择题）
已知 \(\vec{a} = (1, 2)\)，\(\vec{b} = (-3, 1)\)，则 \(\vec{a}\) 与 \(\vec{b}\) 夹角的余弦值 \(\cos\theta\) 及 \(\vec{a}\) 在 \(\vec{b}\) 方向上的数量投影分别为（　）

- A. \(-\frac{\sqrt{2}}{10}\) 与 \(-\frac{\sqrt{10}}{10}\)
- B. \(\frac{\sqrt{2}}{10}\) 与 \(\frac{\sqrt{10}}{10}\)
- C. \(-\frac{\sqrt{2}}{10}\) 与 \(-\frac{\sqrt{5}}{5}\)
- D. \(-\frac{1}{5}\) 与 \(-\frac{1}{10}\)

- **正确选项**：A
- **已知条件**：\(\vec{a} = (1, 2),\ \vec{b} = (-3, 1)\)。
- **审题线索**：先算 \(\vec{a}\cdot\vec{b}\)、\(|\vec{a}|\) 与 \(|\vec{b}|\)，夹角余弦分母是 \(|\vec{a}||\vec{b}|\)，投影分母是 \(|\vec{b}|\)。
- **解题策略**：坐标内积公式求夹角与投影。
- **原理依据**：\(\cos\theta = \frac{\vec{a}\cdot\vec{b}}{|\vec{a}||\vec{b}|}\)，投影 \(= \frac{\vec{a}\cdot\vec{b}}{|\vec{b}|}\)。
- **规范解答步骤**：
  1. \(\vec{a}\cdot\vec{b} = 1(-3) + 2(1) = -1\)。
  2. \(|\vec{a}| = \sqrt{1^2 + 2^2} = \sqrt{5}\)，\(|\vec{b}| = \sqrt{(-3)^2 + 1^2} = \sqrt{10}\)。
  3. \(\cos\theta = \frac{-1}{\sqrt{5}\sqrt{10}} = \frac{-1}{5\sqrt{2}} = -\frac{\sqrt{2}}{10}\)。
  4. 投影 \(= \frac{\vec{a}\cdot\vec{b}}{|\vec{b}|} = \frac{-1}{\sqrt{10}} = -\frac{\sqrt{10}}{10}\)，选 A。
- **标准答案**：A
- **采分点参考**：
  - 算出内积 \(-1\) 与两模长（1分）
  - 正确有理化选 A（1分）
- **验算校核**：内积为负说明夹角为钝角，余弦值与数量投影均为负数。
- **失分警示**：C 选项把投影分母错当成 \(|\vec{a}| = \sqrt{5}\)。

#### 第 3 题（`17.2-p3` · L3 组合向量垂直 · Paper 2 基础解答）
已知 \(\vec{a} = (1, 2)\)，\(\vec{b} = (2, -3)\)，若向量 \(\vec{a} + k\vec{b}\) 与 \(2\vec{a} - \vec{b}\) 互相垂直，求实数 \(k\) 的值。

- **已知条件**：\(\vec{a} = (1, 2),\ \vec{b} = (2, -3)\)，\((\vec{a} + k\vec{b}) \perp (2\vec{a} - \vec{b})\)。
- **审题线索**：先用坐标分别算出 \(\vec{a} + k\vec{b}\) 与 \(2\vec{a} - \vec{b}\) 的坐标，再令两者的数量积等于 \(0\)。
- **解题策略**：坐标线性组合 + 点积为零。
- **原理依据**：\(\vec{u} \perp \vec{v} \iff \vec{u} \cdot \vec{v} = 0\)。
- **规范解答步骤**：
  1. 计算两向量坐标：\(\vec{a} + k\vec{b} = (1 + 2k,\ 2 - 3k)\)；\(2\vec{a} - \vec{b} = (2 - 2,\ 4 - (-3)) = (0, 7)\)。
  2. 因为两向量垂直，所以 \((\vec{a} + k\vec{b}) \cdot (2\vec{a} - \vec{b}) = 0\)。
  3. 代入点积：\((1 + 2k)(0) + (2 - 3k)(7) = 0 \implies 7(2 - 3k) = 0 \implies k = \frac{2}{3}\)。
- **标准答案**：\(k = \frac{2}{3}\)。
- **采分点参考**：
  - 正确写出 \(\vec{a}+k\vec{b}\) 与 \(2\vec{a}-\vec{b}\) 坐标（2分）
  - 令内积为零解得 \(k = \frac{2}{3}\)（1分）
- **验算校核**：当 \(k = \frac{2}{3}\) 时，\(\vec{a} + k\vec{b} = (\frac{7}{3}, 0)\) 沿 \(x\) 轴，而 \(2\vec{a} - \vec{b} = (0, 7)\) 沿 \(y\) 轴，确垂直。
- **失分警示**：算 \(2\vec{a} - \vec{b}\) 的纵坐标时注意 \(4 - (-3) = 7\)，勿漏负负得正。

#### 第 4 题（`17.2-p4` · L4 锐角防同向陷阱 · Paper 2 综合防坑）
已知向量 \(\vec{a} = (2, 1)\)，\(\vec{b} = (m, 3)\)，若 \(\vec{a}\) 与 \(\vec{b}\) 的夹角为锐角，求实数 \(m\) 的取值范围。

- **已知条件**：\(\vec{a} = (2, 1),\ \vec{b} = (m, 3)\)，夹角 \(\theta\) 为锐角（\(0^\circ < \theta < 90^\circ\)）。
- **审题线索**：夹角为锐角包含两层要求：① \(\vec{a}\cdot\vec{b} > 0\)；② 必须排除 \(\vec{a}\) 与 \(\vec{b}\) 同向共线（\(\theta = 0^\circ\)）的情形！
- **解题策略**：内积大于零 + 剔除共线增根。
- **原理依据**：锐角条件 \(0 < \cos\theta < 1\)。
- **规范解答步骤**：
  1. 由夹角 \(\theta \in (0^\circ, 90^\circ)\) 知 \(\cos\theta > 0\)，故 \(\vec{a}\cdot\vec{b} > 0\)。
  2. 代入坐标：\(2m + 1(3) > 0 \implies m > -\frac{3}{2}\)。
  3. 检查是否可能同向共线（\(\theta = 0^\circ\)）：若 \(\vec{a} \parallel \vec{b}\)，则 \(2(3) - 1(m) = 0 \implies m = 6\)。此时 \(\vec{b} = (6, 3) = 3\vec{a}\)，夹角为 \(0^\circ\) 而非锐角，必须剔除！
  4. 综上，\(m > -\frac{3}{2}\) 且 \(m \ne 6\)。
- **标准答案**：\(m > -\frac{3}{2}\) 且 \(m \ne 6\)（即 \((-\frac{3}{2}, 6) \cup (6, +\infty)\)）。
- **采分点参考**：
  - 列 \(\vec{a}\cdot\vec{b} > 0\) 解得 \(m > -\frac{3}{2}\)（1分）
  - 检查并剔除同向共线解 \(m = 6\)（2分）
- **验算校核**：当 \(m = 6\) 时，\(\cos\theta = \frac{12 + 3}{\sqrt{5}\sqrt{45}} = \frac{15}{15} = 1 \implies \theta = 0^\circ\)，确非锐角。
- **失分警示**：直接答 \(m > -\frac{3}{2}\) 是全国考卷高频掉坑点，同理若题问“钝角”须在 \(\vec{a}\cdot\vec{b} < 0\) 中剔除反向共线。

### 07 考前 60 秒速记
- \(\overrightarrow{AB} = (x_2-x_1, y_2-y_1)\)；平行 \(x_1 y_2 - x_2 y_1 = 0\)；垂直 \(x_1 x_2 + y_1 y_2 = 0\)。
- 数量积 \(\vec{a}\cdot\vec{b} = |\vec{a}||\vec{b}|\cos\theta = x_1 x_2 + y_1 y_2\)；\(\vec{a}\) 在 \(\vec{b}\) 上投影 \(= \frac{\vec{a}\cdot\vec{b}}{|\vec{b}|}\)。
- 夹角为锐角：\(\vec{a}\cdot\vec{b} > 0\) 且剔除同向共线；求模长和差一律先平方。

### 08 本节通关自检与教材知识库溯源
#### 本节通关快测
已知 \(\vec{a} = (3, -1)\)，\(\vec{b} = (1, 2)\)，求 \((\vec{a} + \vec{b}) \cdot (\vec{a} - 2\vec{b})\) 的值。

- **规范解答步骤**：
  1. \(\vec{a} + \vec{b} = (3 + 1,\ -1 + 2) = (4, 1)\)。
  2. \(\vec{a} - 2\vec{b} = (3 - 2,\ -1 - 4) = (1, -5)\)。
  3. 数量积 \(= 4(1) + 1(-5) = 4 - 5 = -1\)。
- **标准答案**：\(-1\)。
- **采分点参考**：
  - 算得两向量坐标 \((4, 1)\) 与 \((1, -5)\)（1分）
  - 内积算得 \(-1\)（1分）

#### 关联教材知识库条目
- **[高数二 高二上 第17.2节] 平面向量的直角坐标表示与数量积（内积）**（公式 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高二上·下册））
  - 核心内容：利用正交单位基向量 i, j 将平面向量坐标化为 (x, y) = xi + yj；数量积（内积）兼具几何夹角与代数坐标双表达，是判定垂直与求夹角的核心工具。
  $$
  \vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}|\cos\theta = x_1 x_2 + y_1 y_2, \qquad \cos\theta = \frac{\vec{a} \cdot \vec{b}}{|\vec{a}||\vec{b}|}
  $$
  - 要点：两点向量坐标：若 A(x₁, y₁), B(x₂, y₂)，则 AB = (x₂ - x₁, y₂ - y₁)（终点减起点），模长 |AB| = √[(x₂-x₁)² + (y₂-y₁)²]
  - 要点：平行与垂直坐标判定（记牢勿混）：a ∥ b ⇔ x₁y₂ - x₂y₁ = 0；a ⊥ b ⇔ x₁x₂ + y₁y₂ = 0
  - 要点：数量积运算律：a · a = |a|²；|a ± b|² = |a|² ± 2(a · b) + |b|²（求模长和差必先平方）
  - 要点：投影公式：a 在 b 方向上的数量投影为 |a|cosθ = (a · b) / |b|
  - 标签：向量坐标、数量积、夹角公式、平行与垂直判定

---
## 17.3 平面向量的简单应用（高二上 第17.3节）

### 01 考纲与教材锚点
- **教材页码**：高二上 第17.3节
- **考纲条目**：向量法证明平面几何性质（平行、垂直、中位线、圆周角）、力学/速度正交合成与恒力做功
- **适用大考**：上半年期末考 (sem1_final)、校内预试 (pre_exam)、毕业考 (sem2_final)、UEC 统考 (uec)
- **考频权重**：几何证明与跨学科物理建模双线考法（基底证垂直/平行 + 建系最值 + 渡河/合力做功）
- **核心术语**：向量几何证明 · 建系法 · 正交分解 · 合力 · 恒力做功
- **前置基础**：
  - 熟练掌握 17.1 基底表达与 17.2 坐标数量积计算
  - 了解物理中力、速度合成及功的定义
- **学习目标**：
  - 掌握向量法解决几何问题的“四步曲”，灵活选择基底法或坐标建系法证明线段平行、垂直与求夹角
  - 警惕几何向量共起点读取夹角陷阱（如 \(\overrightarrow{AB} \cdot \overrightarrow{BC}\) 对应角 \(B\) 的外角）
  - 运用向量正交分解求解多个共点力的合力大小与方向，并利用 \(W = \vec{F} \cdot \vec{s}\) 计算恒力所做的功

### 02 核心概念、实验与对照表
#### [核心定义] 向量法解决平面几何问题的“四步曲”与双路线选择（高二上 第17.3节）
向量法处理几何问题遵循四步曲：① 几何问题向量化（选不共线基底或建直角坐标系）；② 用已知向量表达目标线段或角；③ 进行向量加法、数乘与数量积运算；④ 将代数结果回译为几何结论（长度、夹角、平行、垂直）。

双路线选择策略：对于一般三角形或任意四边形的纯粹性质证明（如中位线定理、直径圆周角为直角），选基底法最为简洁；对于含直角的矩形、正方形、直角三角形中涉及具体线段动点最值或夹角计算，直接建直角坐标系转化为坐标运算最稳妥。

> **核心提炼**：见“任意图形证性质”用基底法；见“直角图形算数值/最值”果断建坐标系！

#### [微观本质] 几何夹角防错与物理力/速度合成、恒力做功建模（高二上 第17.3节）
几何读角铁律：在 \(\triangle ABC\) 中计算 \(\overrightarrow{AB} \cdot \overrightarrow{BC}\) 时，两向量并不是共起点，必须平移使起点重合后才能读角，此时夹角是内角 \(B\) 的外角 \(180^\circ - B\)！因此 \(\overrightarrow{AB} \cdot \overrightarrow{BC} = -|\overrightarrow{AB}||\overrightarrow{BC}|\cos B\)。

物理建模：多个力（或速度）同时作用时，合力 \(\vec{F}_{\text{net}} = \sum \vec{F}_i\) 可利用正交分解分别计算水平分量 \(\sum F_i\cos\alpha_i\) 与竖直分量 \(\sum F_i\sin\alpha_i\)（其中 \(\alpha_i\) 为与 \(+x\) 轴正方向的夹角），再求模长与方向角；恒力 \(\vec{F}\) 在位移 \(\vec{s}\) 上做的功为标量 \(W = \vec{F}\cdot\vec{s} = |\vec{F}||\vec{s}|\cos\theta\)。

> **核心提炼**：三角形内积先查起点！首尾相接的两边（如 \(\overrightarrow{AB}\) 与 \(\overrightarrow{BC}\)）点乘会多出一个负号！

#### [对比速览] 题目特征 → 第一步动作触发器速查表（17.3）（高二上 第17.3节）
把几何证明或物理建模题干特征直接翻译为向量运算：

| 题目核心特征 | 第一步标准动作 | 常见陷阱 |
| --- | --- | --- |
| 证明两线段平行且成比例（如中位线、梯形） | 选两不共线边为基底，算目标向量证 \(\overrightarrow{EF} = k\overrightarrow{GH}\) | 未说明两直线不重合就直接下结论平行 |
| 证明两条线段互相垂直（如直径圆周角、菱形对角线） | 选基底展开内积 \(\overrightarrow{PA}\cdot\overrightarrow{PB}\)，化简证其等于 \(0\) | 忘记利用已知条件中相等模长（如 \(\|\vec{a}\| = \|\vec{b}\|\)）化简平方差 |
| 正方形/矩形内含动点的数量积或夹角计算 | 以直角顶点为原点建直角坐标系，设动点坐标 \((t, c)\) | 坐标轴方向选反或动点参数范围未标明 |
| 多力平衡/合力或河船渡河速度合成 | 将各矢量投影到 \(x\) 轴与 \(y\) 轴正交相加，再算合力模与方向角 | 把与 \(y\) 轴的夹角误代进 \(\cos\alpha\) 当成 \(x\) 分量 |

> **核心提炼**：正方形或矩形题不要硬凑几何辅助线，30 秒建系写坐标，内积和最值直接化为一次函数！

### 03 图表说明与必背公式卡
#### 必背公式与方程式
##### 平面几何性质的向量判定表达式（高二上 第17.3节）

$$
\overrightarrow{AB} = \lambda\overrightarrow{CD}\ (\lambda \ne 0) \implies AB \parallel CD \text{ or collinear}, \qquad \overrightarrow{AB} \cdot \overrightarrow{CD} = 0 \iff AB \perp CD
$$

- **文字表述**：两非零向量满足数乘倍数则所在直线平行或共线；两非零向量内积为零等价于对应线段互相垂直。
- **适用条件与单位**：证明两直线平行时需额外确认两向量所在直线无公共点（不重合）。
- **考场提醒**：求线段长优先用 |AB|² = AB·AB 展开运算。

##### 物理共点力正交合成与恒力做功公式（高二上 第17.3节）

$$
\vec{F}_{\text{net}} = \left(\sum F_i \cos\alpha_i,\; \sum F_i \sin\alpha_i\right), \qquad W = \vec{F} \cdot \vec{s} = |\vec{F}||\vec{s}|\cos\theta
$$

- **文字表述**：合力坐标等于各分力在 x, y 轴正交投影之和；恒力做功等于力向量与位移向量的数量积。
- **适用条件与单位**：αi 为各分力与 +x 轴正方向的逆时针夹角；θ 为力与位移同起点后的夹角。
- **考场提醒**：功 W 是标量：锐角做正功，直角不做功（W=0），钝角做负功。

### 04 高频陷阱与避坑辨析
#### 误区一：在 \(\triangle ABC\) 中直接拿内角 \(B\) 算 \(\overrightarrow{AB} \cdot \overrightarrow{BC}\)
- **典型错解**：看到 \(\overrightarrow{AB} \cdot \overrightarrow{BC} > 0\)，误以为 \(|\overrightarrow{AB}||\overrightarrow{BC}|\cos B > 0\)，推出 \(\angle B\) 是锐角！
- **病因诊断**：\(\overrightarrow{AB}\) 指向 \(B\)，而 \(\overrightarrow{BC}\) 从 \(B\) 出发，两者不是同一起点！把 \(\overrightarrow{AB}\) 平移后与 \(\overrightarrow{BC}\) 的夹角是 \(180^\circ - B\)（外角），所以 \(\overrightarrow{AB} \cdot \overrightarrow{BC} = -|\overrightarrow{AB}||\overrightarrow{BC}|\cos B > 0 \implies \cos B < 0\)，\(\angle B\) 其实是钝角！
- **正解规范**：先改写成同起点 \((-\overrightarrow{BA}) \cdot \overrightarrow{BC} > 0\)，得 \(\cos B < 0\)，故 \(\triangle ABC\) 必为钝角三角形。
- **自检口诀**：凡是字母“首尾相接”的内积（如 \(\overrightarrow{AB}\cdot\overrightarrow{BC}\)），先把前一个向量颠倒成同起点（加负号）再看角！

#### 误区二：物理正交分解把与 \(y\) 轴的夹角直接套 \(\cos\alpha\)
- **典型错解**：看到某力大小为 \(10\) N 且方向为“北偏东 \(30^\circ\)”，直接把 \(x\) 分量写成 \(10\cos 30^\circ\)。
- **病因诊断**：“北偏东 \(30^\circ\)”是与正北（\(+y\) 轴）成 \(30^\circ\)，等价于与正东（\(+x\) 轴）成 \(60^\circ\)！\(x\) 分量应该是 \(10\sin 30^\circ = 10\cos 60^\circ = 5\) N。
- **正解规范**：画十字坐标轴，先统一换算成与 \(+x\) 轴的逆时针夹角 \(\alpha\)，再套 \((F\cos\alpha,\ F\sin\alpha)\)。
- **自检口诀**：贴近哪条轴，哪条轴的分量就是 \(\cos\)，远离的那条轴才是 \(\sin\)！

### 05 阶梯典例精讲
#### 例题 17.5 · 向量法证明：直径所对的圆周角为直角（L2 向量几何证明）
已知 \(AB\) 是圆 \(O\) 的一条直径，\(P\) 是圆周上任意一点（异于 \(A, B\)）。试用向量法证明：\(PA \perp PB\)。

- **已知条件**：\(O\) 为 \(AB\) 中点，\(|\overrightarrow{OA}| = |\overrightarrow{OB}| = |\overrightarrow{OP}| = R\)，\(P \ne A, B\)。
- **审题线索**：
  - 以圆心 \(O\) 为起点，设 \(\overrightarrow{OA} = \vec{r}\)，则 \(\overrightarrow{OB} = -\vec{r}\)，且 \(|\overrightarrow{OP}| = |\vec{r}|\)
  - 分别表示出 \(\overrightarrow{PA}\) 与 \(\overrightarrow{PB}\)，计算数量积是否为 \(0\)
- **解题策略**：以圆心 \(O\) 为参照点展开 \(\overrightarrow{PA} \cdot \overrightarrow{PB}\) 并利用半径相等化简。
- **原理依据**：向量垂直充要条件（内积为零）与平方差运算。
- **规范解答步骤**：
  1. 设圆半径为 \(R\)，令 \(\overrightarrow{OA} = \vec{r}\)。因 \(AB\) 为直径，\(O\) 是 \(AB\) 中点，故 \(\overrightarrow{OB} = -\vec{r}\)，且 \(|\vec{r}| = |\overrightarrow{OP}| = R\)。
  2. 用减法表示两弦向量：\(\overrightarrow{PA} = \overrightarrow{OA} - \overrightarrow{OP} = \vec{r} - \overrightarrow{OP}\)，\(\overrightarrow{PB} = \overrightarrow{OB} - \overrightarrow{OP} = -\vec{r} - \overrightarrow{OP}\)。
  3. 计算数量积：\(\overrightarrow{PA} \cdot \overrightarrow{PB} = (\vec{r} - \overrightarrow{OP}) \cdot (-\vec{r} - \overrightarrow{OP}) = |\overrightarrow{OP}|^2 - |\vec{r}|^2\)。
  4. 因 \(|\overrightarrow{OP}| = |\vec{r}| = R\)，故 \(\overrightarrow{PA} \cdot \overrightarrow{PB} = R^2 - R^2 = 0\)。
  5. 又 \(P\) 异于 \(A, B\)，两向量均非零向量，因此 \(PA \perp PB\)（即 \(\angle APB = 90^\circ\)）。
- **标准答案**：证毕（\(\overrightarrow{PA}\cdot\overrightarrow{PB} = 0 \implies PA \perp PB\)）。
- **采分点**：
  - 设 \(\overrightarrow{OA} = \vec{r},\ \overrightarrow{OB} = -\vec{r}\) 并写出 \(\overrightarrow{PA}, \overrightarrow{PB}\)（2分）
  - 算得内积为 \(|\overrightarrow{OP}|^2 - |\vec{r}|^2 = 0\) 并下结论 \(PA \perp PB\)（2分）
- **验算核对**：本证明不依赖直角坐标系，仅用两向量垂直等价于内积为零即可三行完成。
- **易错提醒**：最后一步别忘说明“因为 \(P\) 异于 \(A, B\)，故 \(\overrightarrow{PA}, \overrightarrow{PB}\) 均非零向量”，推理才严谨。

#### 例题 17.6 · 共点力的正交分解合成与恒力做功（L3 合力与做功）
在同一平面内，有三个共点力作用于质点 \(O\)：\(\vec{F}_1\) 大小为 \(4\) N（沿 \(+x\) 轴方向，\(0^\circ\)）；\(\vec{F}_2\) 大小为 \(4\) N（与 \(+x\) 轴成 \(60^\circ\) 角）；\(\vec{F}_3\) 大小为 \(4\) N（与 \(+x\) 轴成 \(120^\circ\) 角）。<br>(a) 求合力 \(\vec{F}_{\text{net}}\) 的大小与方向角；<br>(b) 若质点在合力作用下产生位移 \(\vec{s} = (3, \sqrt{3})\) m，求合力所做的功 \(W\)。

- **已知条件**：\(\vec{F}_1 = (4, 0)\)，\(|\vec{F}_2| = 4\)（\(60^\circ\)），\(|\vec{F}_3| = 4\)（\(120^\circ\)），\(\vec{s} = (3, \sqrt{3})\)。
- **审题线索**：
  - 分别将三个力写成坐标 \((F\cos\alpha, F\sin\alpha)\) 再相加得 \(\vec{F}_{\text{net}}\)
  - 恒力做功直接用数量积 \(W = \vec{F}_{\text{net}} \cdot \vec{s}\)
- **解题策略**：正交分解求合力坐标与模长，再用点积算功。
- **原理依据**：力的矢量合成与恒力做功数量积公式。
- **规范解答步骤**：
  1. 解 (a)：写出各分力坐标：
  2. \(\vec{F}_1 = (4\cos 0^\circ,\ 4\sin 0^\circ) = (4, 0)\)；
  3. \(\vec{F}_2 = (4\cos 60^\circ,\ 4\sin 60^\circ) = (2, 2\sqrt{3})\)；
  4. \(\vec{F}_3 = (4\cos 120^\circ,\ 4\sin 120^\circ) = (-2, 2\sqrt{3})\)。
  5. 合力坐标 \(\vec{F}_{\text{net}} = \vec{F}_1 + \vec{F}_2 + \vec{F}_3 = (4 + 2 - 2,\ 0 + 2\sqrt{3} + 2\sqrt{3}) = (4, 4\sqrt{3})\) N。
  6. 合力大小 \(|\vec{F}_{\text{net}}| = \sqrt{4^2 + (4\sqrt{3})^2} = \sqrt{16 + 48} = 8\) N；由 \(\tan\alpha = \frac{4\sqrt{3}}{4} = \sqrt{3}\)（在第一象限），方向角为 \(60^\circ\)。
  7. 解 (b)：合力做功 \(W = \vec{F}_{\text{net}} \cdot \vec{s} = 4(3) + (4\sqrt{3})(\sqrt{3}) = 12 + 12 = 24\) J。
- **标准答案**：(a) 合力大小为 \(8\) N，方向与 \(+x\) 轴成 \(60^\circ\) 角；(b) 合力做功为 \(24\) J。
- **采分点**：
  - (a) 正确正交分解求和得 \((4, 4\sqrt{3})\) 并算出大小 \(8\) N 与方向 \(60^\circ\)（3分）
  - (b) 算得功 \(W = 24\) J（1分）
- **验算核对**：事实上 \(\vec{F}_1\) 与 \(\vec{F}_3\) 夹角 \(120^\circ\) 且模相等，合力恰为沿 \(60^\circ\) 方向的 \(4\) N，与 \(\vec{F}_2\) 同向相加得 \(8\) N！而 \(|\vec{s}| = 2\sqrt{3}\) m（方向角 \(30^\circ\)），夹角 \(30^\circ\)，\(W = 8 \times 2\sqrt{3} \cos 30^\circ = 24\) J，完全吻合。
- **易错提醒**：\(\cos 120^\circ = -\frac{1}{2}\) 符号不要算正；功的单位是焦耳（J），结果是标量。

### 06 四阶实战练习题组
#### 第 1 题（`17.3-p1` · L1 三角形内积判形 · Paper 1 选择题）
在 \(\triangle ABC\) 中，若 \(\overrightarrow{AB} \cdot \overrightarrow{BC} > 0\)，则 \(\triangle ABC\) 一定是（　）

- A. 锐角三角形
- B. 直角三角形
- C. 钝角三角形
- D. 等腰三角形

- **正确选项**：C
- **已知条件**：\(\triangle ABC\) 中 \(\overrightarrow{AB} \cdot \overrightarrow{BC} > 0\)。
- **审题线索**：注意 \(\overrightarrow{AB}\) 与 \(\overrightarrow{BC}\) 不是共起点！先把 \(\overrightarrow{AB}\) 写成 \(-\overrightarrow{BA}\) 再读角！
- **解题策略**：共起点变换读取内角余弦符号。
- **原理依据**：向量夹角必须共起点读取。
- **规范解答步骤**：
  1. 将 \(\overrightarrow{AB}\) 改写为 \(-\overrightarrow{BA}\)，则原不等式等价于 \(-\overrightarrow{BA} \cdot \overrightarrow{BC} > 0\)，即 \(\overrightarrow{BA} \cdot \overrightarrow{BC} < 0\)。
  2. 因为 \(\overrightarrow{BA}\) 与 \(\overrightarrow{BC}\) 共起点 \(B\)，夹角即为内角 \(B\)，所以 \(|\overrightarrow{BA}||\overrightarrow{BC}|\cos B < 0 \implies \cos B < 0\)。
  3. 从而 \(90^\circ < B < 180^\circ\)，\(\triangle ABC\) 一定是钝角三角形，选 C。
- **标准答案**：C
- **采分点参考**：
  - 改写为 \(-\overrightarrow{BA}\cdot\overrightarrow{BC} > 0\)（1分）
  - 推得 \(\cos B < 0\) 选 C（1分）
- **验算校核**：另法：两向量夹角为 \(180^\circ - B\)，由 \(\cos(180^\circ - B) > 0\) 知外角为锐角，故内角 \(B\) 必为钝角。
- **失分警示**：A 选项是最经典的未共起点掉坑选项，千万别误选！

#### 第 2 题（`17.3-p2` · L2 河船合速度 · Paper 1 选择题）
一艘船在静水中的航速为 \(4\) km/h，船头正对正北方向横渡一条水流速度为 \(3\) km/h（向正东）的河流，则船实际航行的合速度大小 \(v\) 及航向与正北方向夹角 \(\theta\) 的正切值分别为（　）

- A. \(5\) km/h，\(\tan\theta = \frac{3}{4}\)
- B. \(5\) km/h，\(\tan\theta = \frac{4}{3}\)
- C. \(7\) km/h，\(\tan\theta = \frac{3}{4}\)
- D. \(\sqrt{7}\) km/h，\(\tan\theta = \frac{4}{3}\)

- **正确选项**：A
- **已知条件**：\(\vec{v}_{\text{water}} = (3, 0)\)，\(\vec{v}_{\text{boat}} = (0, 4)\)。
- **审题线索**：以正东为 \(+x\) 轴、正北为 \(+y\) 轴，水速为 \((3, 0)\)，船速为 \((0, 4)\)。
- **解题策略**：正交速度向量相加。
- **原理依据**：速度矢量合成法则。
- **规范解答步骤**：
  1. 合速度 \(\vec{v} = (3, 0) + (0, 4) = (3, 4)\)。
  2. 合速度大小 \(|\vec{v}| = \sqrt{3^2 + 4^2} = 5\) km/h。
  3. 航向与正北（\(+y\) 轴）夹角 \(\theta\) 满足 \(\tan\theta = \frac{\text{East}}{\text{North}} = \frac{3}{4}\)，选 A。
- **标准答案**：A
- **采分点参考**：
  - 算得合速度大小 \(5\) km/h（1分）
  - 判出与正北夹角正切 \(\frac{3}{4}\)，选 A（1分）
- **验算校核**：因东向速度 \(3\) 为对边、北向速度 \(4\) 为邻边，故 \(\tan\theta = \frac{3}{4}\)。
- **失分警示**：看清题目问的是与“正北方向”还是与“河岸（正东方向）”的夹角，勿选 B。

#### 第 3 题（`17.3-p3` · L3 中点四边形证明 · Paper 2 几何证明）
已知任意平面四边形 \(ABCD\)（顶点不共线），点 \(E, F, G, H\) 依次为边 \(AB, BC, CD, DA\) 的中点。试用向量法证明：四边形 \(EFGH\) 是平行四边形。

- **已知条件**：\(E, F, G, H\) 分别为 \(AB, BC, CD, DA\) 中点。
- **审题线索**：连接对角线 \(AC\)，用向量加法把 \(\overrightarrow{EF}\) 与 \(\overrightarrow{HG}\) 均表示成 \(\frac{1}{2}\overrightarrow{AC}\)。
- **解题策略**：基底加法表示对边向量相等。
- **原理依据**：向量相等 \(\overrightarrow{EF} = \overrightarrow{HG}\)（且不共线）等价于对边平行且相等。
- **规范解答步骤**：
  1. 因为 \(E, F\) 分别为 \(AB, BC\) 的中点，所以 \(\overrightarrow{EB} = \frac{1}{2}\overrightarrow{AB}\)，\(\overrightarrow{BF} = \frac{1}{2}\overrightarrow{BC}\)。
  2. 由三角形加法法则：\(\overrightarrow{EF} = \overrightarrow{EB} + \overrightarrow{BF} = \frac{1}{2}(\overrightarrow{AB} + \overrightarrow{BC}) = \frac{1}{2}\overrightarrow{AC}\)。
  3. 同理，因 \(H, G\) 分别为 \(DA, DC\) 的中点，有 \(\overrightarrow{HD} = \frac{1}{2}\overrightarrow{AD}\)，\(\overrightarrow{DG} = \frac{1}{2}\overrightarrow{DC}\)，故 \(\overrightarrow{HG} = \overrightarrow{HD} + \overrightarrow{DG} = \frac{1}{2}(\overrightarrow{AD} + \overrightarrow{DC}) = \frac{1}{2}\overrightarrow{AC}\)。
  4. 因此 \(\overrightarrow{EF} = \overrightarrow{HG}\)（又因四边形顶点不共线，\(EF\) 与 \(HG\) 不重合），故 \(EF \parallel HG\) 且 \(EF = HG\)，从而四边形 \(EFGH\) 是平行四边形。
- **标准答案**：证毕（\(\overrightarrow{EF} = \overrightarrow{HG} = \frac{1}{2}\overrightarrow{AC}\)，故 \(EFGH\) 为平行四边形）。
- **采分点参考**：
  - 证明 \(\overrightarrow{EF} = \frac{1}{2}\overrightarrow{AC}\)（1分）
  - 证明 \(\overrightarrow{HG} = \frac{1}{2}\overrightarrow{AC}\)（1分）
  - 得出 \(\overrightarrow{EF} = \overrightarrow{HG}\) 且不重合，证出平行四边形（1分）
- **验算校核**：此即著名的瓦里尼翁（Varignon）中点平行四边形定理，向量证明只需三行。
- **失分警示**：注意字母顺序要写成 \(\overrightarrow{EF}\) 与 \(\overrightarrow{HG}\)（同向相等），若写成 \(\overrightarrow{GH}\) 则差一个负号。

#### 第 4 题（`17.3-p4` · L4 建系法求内积最值 · Paper 2 压轴综合）
已知正方形 \(ABCD\) 的边长为 \(2\)，点 \(E\) 是边 \(BC\) 的中点，点 \(F\) 是边 \(CD\) 上的动点（含端点）。<br>(a) 以 \(A\) 为原点、边 \(AB\) 为 \(x\) 轴正方向、边 \(AD\) 为 \(y\) 轴正方向建立直角坐标系，求 \(\overrightarrow{AE} \cdot \overrightarrow{AF}\) 的最小值与最大值；<br>(b) 当 \(F\) 恰好是 \(CD\) 的中点时，求 \(\cos(\angle EAF)\) 的值。

- **已知条件**：正方形边长 \(2\)，\(A(0,0), B(2,0), C(2,2), D(0,2)\)，\(E(2,1)\)，\(F(t,2)\ (0 \le t \le 2)\)。
- **审题线索**：(a) 写出各顶点坐标，设动点 \(F(t, 2)\)（其中 \(0 \le t \le 2\)），直接算数量积成一次函数；(b) 令 \(t = 1\) 代入夹角余弦公式。
- **解题策略**：直角坐标系建模 + 区间一次函数最值 + 夹角余弦。
- **原理依据**：正方形建系转化向量坐标运算。
- **规范解答步骤**：
  1. 解 (a)：由题意得 \(A(0, 0),\ B(2, 0),\ C(2, 2),\ D(0, 2)\)，中点 \(E(2, 1)\)，设动点 \(F(t, 2)\)（\(0 \le t \le 2\)）。
  2. 向量坐标：\(\overrightarrow{AE} = (2, 1)\)，\(\overrightarrow{AF} = (t, 2)\)。
  3. 数量积 \(\overrightarrow{AE} \cdot \overrightarrow{AF} = 2t + 1(2) = 2t + 2\)。
  4. 因为 \(0 \le t \le 2\)，当 \(t = 0\)（\(F\) 在 \(D\) 处）时取最小值 \(2\)；当 \(t = 2\)（\(F\) 在 \(C\) 处）时取最大值 \(6\)。
  5. 解 (b)：当 \(F\) 为 \(CD\) 中点时，\(t = 1\)，\(\overrightarrow{AF} = (1, 2)\)。此时 \(\overrightarrow{AE}\cdot\overrightarrow{AF} = 2(1) + 2 = 4\)，且 \(|\overrightarrow{AE}| = \sqrt{5},\ |\overrightarrow{AF}| = \sqrt{5}\)。
  6. 故 \(\cos(\angle EAF) = \frac{4}{\sqrt{5}\sqrt{5}} = \frac{4}{5}\)。
- **标准答案**：(a) 最小值为 \(2\)，最大值为 \(6\)；(b) \(\cos(\angle EAF) = \frac{4}{5}\)。
- **采分点参考**：
  - (a) 建系写对 \(E(2, 1),\ F(t, 2)\)（\(0 \le t \le 2\)）并得 \(2t + 2\)（2分）
  - (a) 求得最小值 \(2\) 与最大值 \(6\)（1分）
  - (b) 算出 \(\cos(\angle EAF) = \frac{4}{5}\)（1分）
- **验算校核**：在 (b) 中设 \(\angle EAB = \alpha\)，则 \(\tan\alpha = \frac{1}{2}\)，且 \(\angle EAF = 90^\circ - 2\alpha\)，故 \(\cos(\angle EAF) = \sin 2\alpha = \frac{2\tan\alpha}{1+\tan^2\alpha} = \frac{1}{5/4} = \frac{4}{5}\)，完全一致！
- **失分警示**：建系设动点 \(F(t, 2)\) 时，一定要写清参数范围 \(0 \le t \le 2\)，否则求最值没有依据。

### 07 考前 60 秒速记
- 几何证明四步曲：选基底或建系 → 向量表示 → 内积/数乘运算 → 回译结论（矩形/正方形首选建系）。
- 三角形中首尾相接向量的点乘（如 \(\overrightarrow{AB}\cdot\overrightarrow{BC}\)）夹角是外角，算内角前必先改写为共起点！
- 多力合成先按与 \(+x\) 轴夹角正交分解相加；恒力做功 \(W = \vec{F}\cdot\vec{s}\)（标量）。

### 08 本节通关自检与教材知识库溯源
#### 本节通关快测
已知在 \(\triangle ABC\) 中，\(\overrightarrow{AB} = (2, 3)\)，\(\overrightarrow{AC} = (4, k)\)，若 \(\angle A = 90^\circ\)，求实数 \(k\) 的值及 \(\triangle ABC\) 的面积。

- **规范解答步骤**：
  1. 因 \(\angle A = 90^\circ\)，故 \(\overrightarrow{AB} \cdot \overrightarrow{AC} = 2(4) + 3k = 0 \implies k = -\frac{8}{3}\)。
  2. 算两直角边长：\(|\overrightarrow{AB}| = \sqrt{2^2 + 3^2} = \sqrt{13}\)，\(|\overrightarrow{AC}| = \sqrt{4^2 + (-8/3)^2} = \sqrt{\frac{208}{9}} = \frac{4\sqrt{13}}{3}\)。
  3. 面积 \(= \frac{1}{2}|\overrightarrow{AB}||\overrightarrow{AC}| = \frac{1}{2}(\sqrt{13})\left(\frac{4\sqrt{13}}{3}\right) = \frac{26}{3}\)。
- **标准答案**：\(k = -\frac{8}{3}\)，面积为 \(\frac{26}{3}\)。
- **采分点参考**：
  - 由 \(\overrightarrow{AB}\cdot\overrightarrow{AC}=0\) 解得 \(k = -\frac{8}{3}\)（1分）
  - 算出面积 \(\frac{26}{3}\)（1分）

#### 关联教材知识库条目
- **[高数二 高二上 第17.3节] 平面向量在平面几何与力学合成中的简单应用**（定律/定理 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高二上·下册））
  - 核心内容：用向量法处理平面几何证明（平行、三点共线、垂直、面积与长度）及物理中的位移/速度/力合成与功计算，核心是“选基底或建坐标系 → 向量翻译 → 运算回译”。
  $$
  \vec{F}_{\text{net}} = \vec{F}_1 + \vec{F}_2, \qquad W = \vec{F} \cdot \vec{s} = |\vec{F}||\vec{s}|\cos\theta
  $$
  - 要点：几何证明四步曲：选定两个不共线基底向量（或建立直角坐标系）→ 用基底表示待证线段 → 利用数乘共线或内积为零证明平行、共线、垂直 → 回译为几何结论
  - 要点：经典向量几何结论：直径所对圆周角为直角（PA · PB = 0）、三角形垂心/重心/外心向量关系、三角形中位线定理
  - 要点：物理应用：合力 F_net = ∑ F_i 按正交分解 x 轴与 y 轴分别求和（∑ F_i cosα_i, ∑ F_i sinα_i）；恒力做功 W = F · s（标量）
  - 标签：向量几何应用、力的合成与分解、功的计算、正交分解
