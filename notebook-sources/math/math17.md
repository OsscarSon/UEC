# 数学 第17章：平面向量

- **教材出处**：《马来西亚华文独中教科书 · 高级数学（高二上册）》（2024年版）第17章（P90–P120）（`sm2-advmaths-2024`）
- **考纲编号**：UEC 高级数学（S04/S05纲要）· 几何代数化枢纽 & 高三空间向量底座 — 有向线段与自由向量、加减与纯量积、直角坐标系列向量 (x,y)^T / xi+yj、模长与单位向量、平行判别、向量分点与共线/交点比例应用（高二上不含数量积与空间向量）
- **适用大考**：上半年期末考 (sem1_final)、校内预试 (pre_exam)、毕业考 (sem2_final)、UEC 统考 (uec)

## 章节总览
第17章“平面向量”是把几何图形代数化与运算化的核心枢纽，也是高三空间向量（高三下册）的直接底座。需特别注意课本边界：**高二上第17章仅教二维平面向量的加减、纯量积（数乘）、直角坐标表示及共线/分点应用，不包含向量数量积（点积/内积）与三维空间向量**（两者均留待高三学习）。全章分为三大板块：17.1 建立自由向量加减（三角形/平行四边形法则）、零向量 \(\underline{0}\) 与平行充要条件 \(\underline{b} = k\underline{a}\)；17.2 引入列向量 \(\binom{x}{y}\) 与基向量 \(x\underline{i} + y\underline{j}\)，掌握模长、同向单位向量与坐标平行条件；17.3 掌握向量分点公式、三点共线证明、交点线段比“双表示对比系数法”及速度/力向量合成。

### 核心知识脉络
- **17.1 向量**：有向线段与自由向量：课本正文用底线 \underline{a}（亦记 \vec{a}）与 \overrightarrow{AB}；零向量 \underline{0} ≠ 实数 0；加法（三角形/平行四边形法则）与减法 \overrightarrow{PQ} = \overrightarrow{OQ} - \overrightarrow{OP}；平行充要条件：\underline{a} ∥ \underline{b} ⇔ 存在非零常数 k 使 \underline{b} = k\underline{a}
- **17.2 直角坐标系中的向量**：列向量 (x, y)^T 与单位正交基 x\underline{i} + y\underline{j}；两点向量 PQ = (x₂-x₁, y₂-y₁)^T；模长 |\underline{a}| = √(x²+y²)、纯量积模 |k\underline{a}| = |k||\underline{a}| 与同向单位向量 â = a/|a|；坐标平行充要条件 x₁/x₂ = y₁/y₂（或 x₁y₂ - x₂y₁ = 0）；注：本章不教数量积（内积）
- **17.3 平面向量的简单应用**：向量分点公式（P111）：P 内分 AB 成 m:n ⇒ OP = (m·OB + n·OA)/(m+n)；三点共线证明（P113）与交点线段比“双表示对比系数法”（例题 14，P114）；平面几何平行/中点证明及物理速度/力的向量加法合成（不含做功点积）

### 校内考与 UEC 统考命题重点
- UEC 统考高频向量运算与推理：Paper 1 选择题常考向量加减化简、坐标平行参数、同向单位向量及分点比例；Paper 2 作答题高频考查基底法求交点线段比（双表示对比系数法）与三点共线证明。
- 教材边界提示：本册第 17 章严格仅限二维平面向量的线性运算、坐标平行、分点与合成；向量的数量积（点积、夹角、垂直判别、做功）与三维空间向量属于高三下册内容，勿混入高二阶段。
- 全章五大失分重灾区：① 把零向量 \(0\overrightarrow{AB} = \underline{0}\) 错写成实数 \(0\)；② 向量减法指向搞反（把 \(\overrightarrow{OA} - \overrightarrow{OB}\) 错写成 \(\overrightarrow{AB}\)）；③ 求 \(|k\underline{a}|\) 时漏对负常数 \(k\) 取绝对值；④ 分点公式把 \(AP : AB\) 当成 \(AP : PB\) 或交叉乘错；⑤ 交点线段比不会设双路径对比不平行基向量 \(\underline{a}, \underline{b}\) 的系数。

### 标准解题流
1. 第1步 · 区分“基底线性法”与“坐标法”：无直角坐标但给边长比例的三角形/平行四边形题，用基底加减与分点公式；给出坐标 \((x, y)\) 或 \(\underline{i}, \underline{j}\) 时，直接用列向量分量加减与平行交叉条件。
2. 第2步 · 严守减法方向与零向量记号：向量减法 \(\overrightarrow{PQ} = \overrightarrow{OQ} - \overrightarrow{OP}\)（终点减起点）；零乘以向量结果为零向量 \(\underline{0}\) 而非实数 \(0\)。
3. 第3步 · 证明三点共线套三步模板：先算 \(\overrightarrow{PQ}\) 与 \(\overrightarrow{QR}\)（或 \(\overrightarrow{PR}\)），找到常数 \(k\) 使 \(\overrightarrow{PQ} = k\overrightarrow{QR}\)，再写明“有公共点 \(Q\)”即证共线。
4. 第4步 · 交点线段比必用“双表示对比系数法”：沿两条不同路线分别用未知比值 \(m, n\) 表示同一交点向量 \(\overrightarrow{OK}\)，再利用不平行基底 \(\underline{a}, \underline{b}\) 系数相等列方程组求解。

### 高频题型
- Paper 1 选择题：零向量与自由向量概念、向量加减化简、坐标向量模长与同向单位向量、平行参数求值、分点比例选择
- Paper 2 基础计算（4–6分）：利用基底表示几何图形线段、三点共线证明与求参数、利用坐标平行求平行四边形顶点
- Paper 2 综合压轴（6–10分）：双表示对比系数法求三角形内部两线段交点比（课本例题 14 经典题型）、中点四边形向量证明、渡河合速度矢量合成

### Paper 2 采分要点与扣分红线
- 证明三点共线时，必须写明两向量平行且具有公共点（如 \(\overrightarrow{PQ} = k\overrightarrow{QR}\) 且有公共点 \(Q\)），才能得出 \(P, Q, R\) 三点共线。
- 用基底唯一性列出系数方程时，需写明“因为 \(\underline{a}, \underline{b}\) 不平行（不共线）”，方可由 \(\alpha\underline{a} + \beta\underline{b} = \alpha'\underline{a} + \beta'\underline{b}\) 推出 \(\alpha = \alpha',\; \beta = \beta'\)。
- 写零向量时务必加底线或箭头（\(\underline{0}\) 或 \(\vec{0}\)），不可写成实数 \(0\)（课本 P96、P118 专门考此细节）。

### 推荐复习检索关键词
- **UEC 高数第17章：自由向量加减、坐标平行与同向单位向量**：`高中数学 平面向量 列向量 单位向量 平行`
- **向量分点公式、三点共线与双表示对比系数法求交点比**：`平面向量 分点公式 三点共线 双表示 对比系数`

---
## 17.1 向量（高二上 P92–P100）

### 01 考纲与教材锚点
- **教材页码**：高二上 P92–P100
- **考纲条目**：有向线段与自由向量、零向量 \underline{0}、加减法与纯量积、平行充要条件 \underline{b}=k\underline{a}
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
#### [核心定义] 向量的概念、课本底线记号与“指向被减”铁律（高二上 P92–P96）
既有大小（模长，记作 \(|\underline{a}|\) 或 \(|\overrightarrow{AB}|\)）又有方向的量称为向量（vector）。有向线段记作 \(\overrightarrow{AB}\)（\(A\) 为起点、\(B\) 为终点）；单个小写字母向量可写为 \(\underline{a}\)、\(\underset{\sim}{a}\)、\(\vec{a}\) 或粗体 \(\mathbf{a}\)（**课本正文与习题统一采用底线 \(\underline{a}\) 与箭头 \(\overrightarrow{AB}\) 混用**）。

长度等于 \(0\) 的称为零向量，记作 \(\underline{0}\)（或 \(\vec{0}, \mathbf{0}\)），其方向是任意的（P96《补充资料》）。课本 P96《想一想 2》及总复习题 17 第 1(i) 题（P118）专门强调：零向量 \(\underline{0}\) 与实数 \(0\) 不同，故 \(0\overrightarrow{AB} = \underline{0}\) 而非实数 \(0\)！

加法遵循三角形法则（首尾相连：\(\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}\)）或平行四边形法则；减法定义为 \(\underline{a} - \underline{b} = \underline{a} + (-\underline{b})\)，即 \(\overrightarrow{PQ} = \overrightarrow{OQ} - \overrightarrow{OP}\)（共起点，指向被减向量）。

> **核心提炼**：课本用 \(\underline{a}\) 与 \(\overrightarrow{AB}\) 表示向量；牢记 \(0\overrightarrow{AB} = \underline{0}\)（零向量），且 \(\overrightarrow{OQ} - \overrightarrow{OP} = \overrightarrow{PQ}\)！

#### [微观本质] 平行充要条件、基底唯一分解与分点前置联系（高二上 P97–P100）
平行充要条件（17.1，P97）：\(\underline{a} \parallel \underline{b} \iff\) 存在非零常数 \(k\) 使得 \(\underline{b} = k\underline{a}\)。若 \(\vec{p}, \vec{q}\) 是同一平面内两个不平行的非零向量（基底），则平面内任意向量都可唯一分解为 \(\alpha\vec{p} + \beta\vec{q}\)；特别地，若 \(\alpha\vec{p} + \beta\vec{q} = \vec{0}\)，必有 \(\alpha = \beta = 0\)。

定比分点衔接（课本正式推导见 17.3 P111）：若点 \(P\) 内分线段 \(AB\) 使 \(AP : PB = m : n\)，则对任意参考原点 \(O\) 均有 \(\overrightarrow{OP} = \frac{m\overrightarrow{OB} + n\overrightarrow{OA}}{m + n}\)（交叉相乘！）。推论：若 \(\overrightarrow{OP} = \alpha\overrightarrow{OA} + \beta\overrightarrow{OB}\) 且 \(\alpha + \beta = 1\)，则 \(P, A, B\) 三点共线。

> **核心提炼**：平行即数乘倍数 \(\underline{b} = k\underline{a}\)（\(k \ne 0\)）；定比分点正式公式在 17.3（P111）给出。

#### [对比速览] 题目特征 → 第一步动作触发器速查表（17.1）（高二上 P92–P100）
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
##### 向量加减法则、三角不等式与共线基本定理（高二上 P93–P97）

$$
\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}, \qquad \overrightarrow{OA} - \overrightarrow{OB} = \overrightarrow{BA}, \qquad ||\vec{a}| - |\vec{b}|| \le |\vec{a} + \vec{b}| \le |\vec{a}| + |\vec{b}|
$$

- **文字表述**：向量相加首尾相连，向量相减共起点指向被减向量；向量和的模长介于两模之差绝对值与两模之和之间。
- **适用条件与单位**：若 b // a 且 a ≠ 0，则存在唯一实数 λ 使 b = λa；等号分别在反向共线与同向共线时取到。
- **考场提醒**：任何封闭多边形一圈首尾相连的有向边向量之和恒为零向量 0。

##### 定比分点向量公式、中点与三角形重心公式（高二上 P111）

$$
\overrightarrow{OP} = \frac{m\overrightarrow{OB} + n\overrightarrow{OA}}{m + n}, \qquad \overrightarrow{OM} = \frac{1}{2}(\overrightarrow{OA} + \overrightarrow{OB}), \qquad \overrightarrow{OG} = \frac{1}{3}(\overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC})
$$

- **文字表述**：当 AP : PB = m : n 时，OP 等于交叉加权平均 (m·OB + n·OA)/(m+n)（课本 17.3 P111）；m=n=1 时为中点；三角形重心等于三顶点位置向量算术平均。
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
- **[高数二 高二上 P92–100] 向量的基本概念、加减法与共线基本定理**（定义 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高二上·下册））
  - 核心内容：向量既有大小（模）又有方向，课本采用底线记号 a 与零向量 0（满足 0·AB = 0_，P96）；加法遵循三角形或平行四边形法则，减法口诀为“共起点，指向被减向量”。
  $$
  \overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}, \qquad \overrightarrow{OA} - \overrightarrow{OB} = \overrightarrow{BA}, \qquad \underline{b} \parallel \underline{a} \iff \underline{b} = \lambda \underline{a}\ (\underline{a} \ne \underline{0})
  $$
  - 要点：零向量 0_ 模为 0、方向任意，记作 0·AB = 0_（不可写成数字 0，P96/P118）；数乘模长满足 |ka| = |k||a|
  - 要点：三角不等式：||a| - |b|| ≤ |a + b| ≤ |a| + |b|
  - 要点：共线定理与三点共线：若 AB = λ AC，则 A, B, C 共线；若 OP = α OA + β OB 且 α + β = 1，则 P, A, B 三点共线
  - 要点：平面向量分解唯一性：若 p, q 不共线且 αp + βq = 0_，则必有 α = β = 0
  - 标签：向量加减法、共线定理、单位向量、基底唯一性
- **[高数二 高二上 P92–100] 定比分点向量公式、中点与三角形重心公式**（公式 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高二上·下册））
  - 核心内容：若点 P 分线段 AB 的比例为 AP : PB = m : n，则位置向量 OP 由交叉相乘加权平均给出；当 m = n = 1 时退化为中点公式。
  $$
  \overrightarrow{OP} = \frac{n\overrightarrow{OA} + m\overrightarrow{OB}}{m + n}, \qquad \overrightarrow{OM} = \frac{1}{2}(\overrightarrow{OA} + \overrightarrow{OB}), \qquad \overrightarrow{OG} = \frac{1}{3}(\overrightarrow{OA} + \overrightarrow{OB} + \overrightarrow{OC})
  $$
  - 要点：记忆口诀“交叉相乘”：m 对应线段 AP，要乘以远端向量 OB；n 对应线段 PB，要乘以远端向量 OA
  - 要点：若 P 为线段 AB 的外分点，需结合方向将比例写成有向比或令其中一个分比取负号（如 AP : PB = m : (-n) 且 m ≠ n）
  - 要点：三角形重心 G 满足 GA + GB + GC = 0，等价于 OG = (OA + OB + OC) / 3
  - 标签：定比分点、中点向量、三角形重心

---
## 17.2 直角坐标系中的向量（高二上 P101–P109）

### 01 考纲与教材锚点
- **教材页码**：高二上 P101–P109
- **考纲条目**：列向量与正交单位基 x i + y j、两点向量坐标、向量的模与同向单位向量、坐标平行充要条件（高二上不含数量积）
- **适用大考**：上半年期末考 (sem1_final)、校内预试 (pre_exam)、毕业考 (sem2_final)、UEC 统考 (uec)
- **考频权重**：🔥 全章核心坐标计算（列向量运算、模长、同向单位向量与平行判别必考）
- **核心术语**：列向量 · 单位正交基 · 向量的模 · 同向单位向量 · 坐标平行判定
- **前置基础**：
  - 掌握 17.1 向量加减、纯量积与平行概念
  - 熟悉平面直角坐标系两点距离公式
- **学习目标**：
  - 熟练使用列向量 \(\begin{pmatrix} x \\ y \end{pmatrix}\) 与单位基底 \(x\underline{i} + y\underline{j}\) 互化，及求 \(\overrightarrow{PQ} = \begin{pmatrix} x_2 - x_1 \\ y_2 - y_1 \end{pmatrix}\)
  - 掌握模长 \(|\underline{a}| = \sqrt{x^2 + y^2}\)、纯量积模 \(|k\underline{a}| = |k||\underline{a}|\) 与同向单位向量 \(\hat{\underline{a}} = \frac{\underline{a}}{|\underline{a}|}\)
  - 熟练运用坐标平行充要条件 \(\frac{x_1}{x_2} = \frac{y_1}{y_2}\)（或 \(x_1 y_2 - x_2 y_1 = 0\)）求解平行参数与共线问题

### 02 核心概念、实验与对照表
#### [核心定义] 列向量与正交单位基底 \(x\underline{i} + y\underline{j}\) 及两点向量（高二上 P101–P103）
课本（P101–103）将直角坐标系中与 \(x\) 轴、\(y\) 轴正方向同向的单位向量分别记作 \(\underline{i} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}\) 与 \(\underline{j} = \begin{pmatrix} 0 \\ 1 \end{pmatrix}\)，平面内任意向量均可唯一表示为列向量 \(\begin{pmatrix} x \\ y \end{pmatrix}\) 或基底组合 \(x\underline{i} + y\underline{j}\)。

已知起点 \(P(x_1, y_1)\) 与终点 \(Q(x_2, y_2)\)，有向向量坐标为“终点减起点”：\(\overrightarrow{PQ} = \overrightarrow{OQ} - \overrightarrow{OP} = \begin{pmatrix} x_2 - x_1 \\ y_2 - y_1 \end{pmatrix}\)。坐标加减与纯量积直接对各分量分别运算：\(k\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} kx \\ ky \end{pmatrix}\)。

> **核心提炼**：求 \(\overrightarrow{PQ}\) 永远是“终点 \(Q\) 减起点 \(P\)”；列向量加减与数乘按上下分量逐一计算。

#### [微观本质] 向量的模、同向单位向量与坐标平行条件（不含数量积）（高二上 P104–P107）
向量 \(\underline{a} = \begin{pmatrix} x \\ y \end{pmatrix}\) 的模（大小）定义为 \(|\underline{a}| = \sqrt{x^2 + y^2}\)（P102）。对任意实数 \(k\)，纯量积的模满足 \(|k\underline{a}| = |k||\underline{a}|\)（P104，切记对负系数 \(k\) 取绝对值！）。与非零向量 \(\underline{a}\) 同方向的单位向量为 \(\hat{\underline{a}} = \frac{\underline{a}}{|\underline{a}|}\)（P107）。

坐标平行充要条件（P105 例题 7《补充资料》）：两非零向量 \(\underline{a} = \begin{pmatrix} x_1 \\ y_1 \end{pmatrix}\) 与 \(\underline{b} = \begin{pmatrix} x_2 \\ y_2 \end{pmatrix}\) 平行（共线）\(\iff \underline{b} = k\underline{a}\)，坐标形式为 \(\frac{x_1}{x_2} = \frac{y_1}{y_2}\)（当分母非零时），统一交叉相乘即为 \(x_1 y_2 - x_2 y_1 = 0\)。**教材边界说明**：高二上第 17 章仅教线性运算与平行判定，向量的数量积（点积）、夹角余弦与垂直判别均留待高三学习。

> **核心提炼**：记住坐标核心公式：模长 \(\sqrt{x^2+y^2}\)，同向单位向量 \(\frac{\underline{a}}{|\underline{a}|}\)，平行条件 \(x_1 y_2 - x_2 y_1 = 0\)。

#### [对比速览] 题目特征 → 第一步动作触发器速查表（17.2）（高二上 P101–P109）
面对坐标向量与平行判别高频设问时，按信号立刻触发公式：

| 题目核心特征 | 第一步标准动作 | 常见陷阱 |
| --- | --- | --- |
| 已知两点坐标 \(P(x_1, y_1),\; Q(x_2, y_2)\) | 立即写终点减起点 \(\overrightarrow{PQ} = \begin{pmatrix} x_2 - x_1 \\ y_2 - y_1 \end{pmatrix}\) | 把顺序写反成起点减终点（符号全反） |
| 求与向量 \(\underline{a}\) 同向（或平行）的单位向量 | 先算模长 \(\|\underline{a}\| = \sqrt{x^2 + y^2}\)，再写 \(\frac{\underline{a}}{\|\underline{a}\|}\) | 题目问“平行的单位向量”时漏掉反方向解 \(-\hat{\underline{a}}\) |
| 已知坐标判定两向量平行或求参数 | 直接列交叉相乘 \(x_1 y_2 - x_2 y_1 = 0\)（避免分母为 0） | 把比例写成 \(\frac{x_1}{y_2} = \frac{x_2}{y_1}\) 导致分子分母错位 |
| 已知平行四边形三顶点求第四顶点 \(D\) | 利用对边相等向量（如 \(\overrightarrow{AD} = \overrightarrow{BC}\)）列坐标相等方程 | 顶点字母顺序读错（顺/逆时针序不同会有多解） |

> **核心提炼**：判坐标平行优先写 \(x_1 y_2 - x_2 y_1 = 0\)，既防除零又一步到位！

### 03 图表说明与必背公式卡
#### 图表说明
- **直角坐标向量、单位向量与平行判定**
  - 图注：左图汇总正交基向量 i, j、列向量与模长公式；右图展示同向单位向量 â = a/|a| 与坐标平行判定 x₁y₂ - x₂y₁ = 0。
  - 图像路径：`assets/fig/v2/math17-dot-product-projection.svg`

#### 必背公式与方程式
##### 坐标向量、两点向量与模长公式（高二上 P102–P104）

$$
\overrightarrow{PQ} = \begin{pmatrix} x_2 - x_1 \\ y_2 - y_1 \end{pmatrix}, \qquad |\underline{a}| = \sqrt{x^2 + y^2}, \qquad |k\underline{a}| = |k||\underline{a}|
$$

- **文字表述**：两点向量等于终点坐标减起点坐标；向量的模等于横纵分量平方和的算术平方根；纯量积的模等于标量绝对值乘以原向量的模。
- **适用条件与单位**：向量坐标形式 a = (x, y)^T = x i + y j，k 为任意实常数。
- **考场提醒**：若求向量长度，务必先算出向量坐标后再取平方和开方。

##### 同向单位向量与坐标平行充要条件（高二上 P105, P107）

$$
\hat{\underline{a}} = \frac{\underline{a}}{|\underline{a}|}\ (\underline{a} \ne \underline{0}), \qquad \underline{a} \parallel \underline{b} \iff x_1 y_2 - x_2 y_1 = 0 \iff \frac{x_1}{x_2} = \frac{y_1}{y_2}\ (x_2, y_2 \ne 0)
$$

- **文字表述**：非零向量除以自身模长即得同向单位向量；两向量平行等价于分量成比例（交叉相乘之差为零）。
- **适用条件与单位**：单位向量要求原向量非零；使用分式比例时要求对应分母分量不为零。
- **考场提醒**：同向单位向量仅 1 个；若题目只说“平行于 a 的单位向量”，则有 ±a_hat 两个解。

### 04 高频陷阱与避坑辨析
#### 误区一：计算 \(|k\underline{a}|\) 时漏对负数 \(k\) 取绝对值，或把向量和的模直接相加
- **典型错解**：已知 \(|\underline{a}| = 5\)，求 \(|-3\underline{a}|\) 时写成 \(-3 \times 5 = -15\)；或认为 \(|\underline{a} + \underline{b}| = |\underline{a}| + |\underline{b}|\)。
- **病因诊断**：向量的模（长度）永远是非负实数，故 \(|k\underline{a}| = |k||\underline{a}| \ge 0\)；而向量加法遵循三角形法则（两边之和大于第三边），一般并不等于模长直接相加。
- **正解规范**：\(|-3\underline{a}| = |-3|\cdot 5 = 15\)；求 \(|\underline{a} + \underline{b}|\) 必须先算出合向量坐标再算 \(\sqrt{x^2 + y^2}\)。
- **自检口诀**：向量的模长绝不可能是负数！每次算完模长先瞄一眼符号。

#### 误区二：平行坐标比例写反，或忽略“反方向”的平行单位向量
- **典型错解**：看到 \(\underline{a} = (2, -3)\) 与 \(\underline{b} = (6, k)\) 平行，写成 \(2 \times 6 = -3k\)；或求“平行于 \(\underline{a}\) 的单位向量”只写正号那一个。
- **病因诊断**：平行要求对应分量比相等，即 \(\frac{x_1}{x_2} = \frac{y_1}{y_2}\)，交叉相乘是 \(x_1 y_2 = x_2 y_1\)（第 1 个的横配第 2 个的纵）；此外“平行”包含同向与反向两种方向。
- **正解规范**：列 \(2k = (-3)(6) \implies k = -9\)；求平行单位向量写 \(\pm\frac{\underline{a}}{|\underline{a}|}\)。
- **自检口诀**：解出参数 \(k\) 后心算检验 \(\underline{b}\) 是不是 \(\underline{a}\) 的某倍（如本题 \((6, -9) = 3(2, -3)\)）！

### 05 阶梯典例精讲
#### 例题 17.3 · 列向量线性运算、模长与同向单位向量（L1 坐标运算）
已知 \(\underline{a} = 3\underline{i} - 4\underline{j}\)，\(\underline{b} = \begin{pmatrix} 1 \\ 4 \end{pmatrix}\)，求：<br>(a) \(2\underline{a} - \underline{b}\) 的列向量表示及其模长；<br>(b) 与 \(\underline{a}\) 同方向的单位向量 \(\hat{\underline{a}}\)；<br>(c) 若 \(\underline{c} = \begin{pmatrix} k \\ 6 \end{pmatrix}\) 且 \(\underline{c} \parallel \underline{b}\)，求实数 \(k\) 的值。

- **已知条件**：\(\underline{a} = \begin{pmatrix} 3 \\ -4 \end{pmatrix},\; \underline{b} = \begin{pmatrix} 1 \\ 4 \end{pmatrix},\; \underline{c} = \begin{pmatrix} k \\ 6 \end{pmatrix}\)。
- **审题线索**：
  - 先把 \(\underline{a}\) 写成列向量 \(\begin{pmatrix} 3 \\ -4 \end{pmatrix}\)
  - 同向单位向量为 \(\frac{\underline{a}}{|\underline{a}|}\)；平行条件为 \(x_1 y_2 - x_2 y_1 = 0\)
- **解题策略**：按分量执行减法与纯量积，再分别套用模长、单位向量与平行坐标公式。
- **原理依据**：坐标向量线性运算、模长与平行充要条件。
- **规范解答步骤**：
  1. 解 (a)：\(2\underline{a} - \underline{b} = 2\begin{pmatrix} 3 \\ -4 \end{pmatrix} - \begin{pmatrix} 1 \\ 4 \end{pmatrix} = \begin{pmatrix} 6 - 1 \\ -8 - 4 \end{pmatrix} = \begin{pmatrix} 5 \\ -12 \end{pmatrix}\)（即 \(5\underline{i} - 12\underline{j}\)）。
  2. 模长 \(|2\underline{a} - \underline{b}| = \sqrt{5^2 + (-12)^2} = \sqrt{25 + 144} = 13\)。
  3. 解 (b)：因 \(|\underline{a}| = \sqrt{3^2 + (-4)^2} = 5\)，故同向单位向量 \(\hat{\underline{a}} = \frac{\underline{a}}{|\underline{a}|} = \frac{1}{5}\begin{pmatrix} 3 \\ -4 \end{pmatrix} = \frac{3}{5}\underline{i} - \frac{4}{5}\underline{j}\)。
  4. 解 (c)：由 \(\underline{c} \parallel \underline{b}\) 得 \(k(4) - 1(6) = 0 \implies 4k = 6 \implies k = \frac{3}{2}\)。
- **标准答案**：(a) \(\begin{pmatrix} 5 \\ -12 \end{pmatrix}\)，模长 \(13\)；(b) \(\frac{3}{5}\underline{i} - \frac{4}{5}\underline{j}\)；(c) \(k = \frac{3}{2}\)。
- **采分点**：
  - (a) 算得列向量 \((5, -12)^T\) 与模长 \(13\)（2分）
  - (b) 求得同向单位向量（1分）
  - (c) 解得 \(k = \frac{3}{2}\)（1分）
- **验算核对**：验证 \(|\hat{\underline{a}}| = \sqrt{(3/5)^2 + (-4/5)^2} = 1\)；验证 \(\begin{pmatrix} 3/2 \\ 6 \end{pmatrix} = \frac{3}{2}\begin{pmatrix} 1 \\ 4 \end{pmatrix}\)，确实平行。
- **易错提醒**：若题干问“与 \(\underline{a}\) 平行的单位向量”而非“同向”，答案须写 \(\pm(\frac{3}{5}\underline{i} - \frac{4}{5}\underline{j})\)。

#### 例题 17.4 · 两点向量、坐标平行及平行四边形第四顶点求解（L2 平行四边形与共线）
已知平面上三点 \(A(1, -2)\)、\(B(4, 2)\)、\(C(2, 5)\)。<br>(a) 求向量 \(\overrightarrow{AB}\) 的坐标及其模长 \(|\overrightarrow{AB}|\)；<br>(b) 若四边形 \(ABCD\) 是平行四边形，求顶点 \(D\) 的坐标；<br>(c) 若点 \(E(m, 6)\) 满足 \(A, B, E\) 三点共线，求实数 \(m\) 的值。

- **已知条件**：\(A(1, -2),\; B(4, 2),\; C(2, 5),\; E(m, 6)\)。
- **审题线索**：
  - (b) 平行四边形 \(ABCD\)（按字母顺序）满足 \(\overrightarrow{AD} = \overrightarrow{BC}\)（或 \(\overrightarrow{AB} = \overrightarrow{DC}\)）
  - (c) \(A, B, E\) 共线等价于 \(\overrightarrow{AE} \parallel \overrightarrow{AB}\)
- **解题策略**：用终点减起点求各向量，分别利用向量相等与坐标平行条件建立方程。
- **原理依据**：有向向量坐标公式、相等向量及共线平行条件。
- **规范解答步骤**：
  1. 解 (a)：\(\overrightarrow{AB} = \begin{pmatrix} 4 - 1 \\ 2 - (-2) \end{pmatrix} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}\)，模长 \(|\overrightarrow{AB}| = \sqrt{3^2 + 4^2} = 5\)。
  2. 解 (b)：设 \(D(x, y)\)。因 \(ABCD\) 为平行四边形，故 \(\overrightarrow{AB} = \overrightarrow{DC}\)，即 \(\begin{pmatrix} 3 \\ 4 \end{pmatrix} = \begin{pmatrix} 2 - x \\ 5 - y \end{pmatrix}\)。
  3. 解得 \(2 - x = 3 \implies x = -1\)，\(5 - y = 4 \implies y = 1\)，故 \(D(-1, 1)\)。
  4. 解 (c)：\(\overrightarrow{AE} = \begin{pmatrix} m - 1 \\ 6 - (-2) \end{pmatrix} = \begin{pmatrix} m - 1 \\ 8 \end{pmatrix}\)。由 \(\overrightarrow{AE} \parallel \overrightarrow{AB}\) 得 \(4(m - 1) - 3(8) = 0 \implies 4m - 4 = 24 \implies m = 7\)。
- **标准答案**：(a) \(\overrightarrow{AB} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}\)，\(|\overrightarrow{AB}| = 5\)；(b) \(D(-1, 1)\)；(c) \(m = 7\)。
- **采分点**：
  - (a) 算得 \(\overrightarrow{AB} = (3, 4)^T\) 与模长 \(5\)（1分）
  - (b) 列出 \(\overrightarrow{AB} = \overrightarrow{DC}\) 求得 \(D(-1, 1)\)（2分）
  - (c) 利用共线平行条件求得 \(m = 7\)（1分）
- **验算核对**：验证 (b) 中对角线中点：\(AC\) 中点 \((\frac{1+2}{2}, \frac{-2+5}{2}) = (1.5, 1.5)\)，\(BD\) 中点 \((\frac{4-1}{2}, \frac{2+1}{2}) = (1.5, 1.5)\)，重合！验证 (c) 中 \(\overrightarrow{AE} = (6, 8)^T = 2\overrightarrow{AB}\)，确共线。
- **易错提醒**：在 (b) 中必须按字母序写 \(\overrightarrow{AB} = \overrightarrow{DC}\)（注意终点顺序），若误写为 \(\overrightarrow{AB} = \overrightarrow{CD}\) 会得出错误坐标！

### 06 四阶实战练习题组
#### 第 1 题（`17.2-p1` · L1 两点向量平行 · Paper 1 选择题）
已知点 \(A(2, -1)\)、\(B(-1, 3)\) 与向量 \(\underline{c} = \begin{pmatrix} 6 \\ k \end{pmatrix}\)，若 \(\overrightarrow{AB} \parallel \underline{c}\)，则实数 \(k\) 等于（　）

- A. \(-8\)
- B. \(8\)
- C. \(\frac{9}{2}\)
- D. \(-\frac{9}{2}\)

- **正确选项**：A
- **已知条件**：\(A(2, -1),\; B(-1, 3),\; \underline{c} = (6, k)^T,\; \overrightarrow{AB} \parallel \underline{c}\)。
- **审题线索**：先用终点减起点求出 \(\overrightarrow{AB}\)，再用平行条件 \(x_1 y_2 - x_2 y_1 = 0\)。
- **解题策略**：求两点向量坐标后代平行公式。
- **原理依据**：两点向量公式与共线坐标条件。
- **规范解答步骤**：
  1. \(\overrightarrow{AB} = \begin{pmatrix} -1 - 2 \\ 3 - (-1) \end{pmatrix} = \begin{pmatrix} -3 \\ 4 \end{pmatrix}\)。
  2. 由 \(\overrightarrow{AB} \parallel \underline{c}\) 得 \((-3)k - 4(6) = 0 \implies -3k = 24 \implies k = -8\)，选 A。
- **标准答案**：A
- **采分点参考**：
  - 算得 \(\overrightarrow{AB} = (-3, 4)^T\)（1分）
  - 用平行公式解得 \(k = -8\)，选 A（1分）
- **验算校核**：\(\underline{c} = (6, -8)^T = -2(-3, 4)^T = -2\overrightarrow{AB}\)，确平行。
- **失分警示**：若把交叉比例写反容易误选 C 项 \(\frac{9}{2}\)。

#### 第 2 题（`17.2-p2` · L2 纯量积模与单位向量 · Paper 1 选择题）
已知向量 \(\underline{a} = 6\underline{i} - 8\underline{j}\)，则 \(|-\frac{1}{2}\underline{a}|\) 的值及与 \(\underline{a}\) 同向的单位向量 \(\hat{\underline{a}}\) 分别为（　）

- A. \(-5\) 与 \(\frac{3}{5}\underline{i} - \frac{4}{5}\underline{j}\)
- B. \(5\) 与 \(\frac{3}{5}\underline{i} - \frac{4}{5}\underline{j}\)
- C. \(5\) 与 \(\frac{3}{5}\underline{i} + \frac{4}{5}\underline{j}\)
- D. \(10\) 与 \(\frac{4}{5}\underline{i} - \frac{3}{5}\underline{j}\)

- **正确选项**：B
- **已知条件**：\(\underline{a} = (6, -8)^T\)。
- **审题线索**：模长恒非负（\(|k\underline{a}| = |k||\underline{a}|\)）；同向单位向量为 \(\frac{\underline{a}}{|\underline{a}|}\)。
- **解题策略**：先求模长 \(|\underline{a}|\)，再分别求 \(|-\frac{1}{2}\underline{a}|\) 与 \(\hat{\underline{a}}\)。
- **原理依据**：向量的模非负性与同向单位向量公式。
- **规范解答步骤**：
  1. \(|\underline{a}| = \sqrt{6^2 + (-8)^2} = \sqrt{36 + 64} = 10\)。
  2. \(|-\frac{1}{2}\underline{a}| = \left|-\frac{1}{2}\right| \cdot |\underline{a}| = \frac{1}{2} \times 10 = 5\)（模长不可能为负！）。
  3. 同向单位向量 \(\hat{\underline{a}} = \frac{6\underline{i} - 8\underline{j}}{10} = \frac{3}{5}\underline{i} - \frac{4}{5}\underline{j}\)，选 B。
- **标准答案**：B
- **采分点参考**：
  - 正确取绝对值算得模长 5（1分）
  - 除以模长 10 得单位向量，选 B（1分）
- **验算校核**：\((\frac{3}{5})^2 + (-\frac{4}{5})^2 = \frac{9+16}{25} = 1\)，且符号与 \((6, -8)\) 一致。
- **失分警示**：A 选项未对 \(-\frac{1}{2}\) 取绝对值而算出负数模长 \(-5\)，极易踩坑。

#### 第 3 题（`17.2-p3` · L3 线性组合平行求参 · Paper 2 基础解答）
已知向量 \(\underline{a} = \begin{pmatrix} 1 \\ 2 \end{pmatrix}\)，\(\underline{b} = \begin{pmatrix} -2 \\ 3 \end{pmatrix}\)。若向量 \(\underline{a} + k\underline{b}\) 与向量 \(2\underline{a} - \underline{b}\) 平行，求实数 \(k\) 的值。

- **已知条件**：\(\underline{a} = (1, 2)^T,\; \underline{b} = (-2, 3)^T\)，\((\underline{a} + k\underline{b}) \parallel (2\underline{a} - \underline{b})\)。
- **审题线索**：先用列向量分别算出 \(\underline{a} + k\underline{b}\) 与 \(2\underline{a} - \underline{b}\)，再套用坐标平行条件 \(x_1 y_2 - x_2 y_1 = 0\)。
- **解题策略**：坐标线性组合 + 交叉相乘为零。
- **原理依据**：坐标向量平行充要条件。
- **规范解答步骤**：
  1. 计算两向量坐标：\(\underline{a} + k\underline{b} = \begin{pmatrix} 1 - 2k \\ 2 + 3k \end{pmatrix}\)；\(2\underline{a} - \underline{b} = \begin{pmatrix} 2 - (-2) \\ 4 - 3 \end{pmatrix} = \begin{pmatrix} 4 \\ 1 \end{pmatrix}\)。
  2. 因为两向量平行，所以 \((1 - 2k)(1) - (2 + 3k)(4) = 0\)。
  3. 展开求解：\(1 - 2k - 8 - 12k = 0 \implies -14k - 7 = 0 \implies k = -\frac{1}{2}\)。
- **标准答案**：\(k = -\frac{1}{2}\)。
- **采分点参考**：
  - 正确写出 \(\underline{a}+k\underline{b}\) 与 \(2\underline{a}-\underline{b}\) 坐标（2分）
  - 套平行条件解得 \(k = -\frac{1}{2}\)（1分）
- **验算校核**：当 \(k = -\frac{1}{2}\) 时，\(\underline{a} + k\underline{b} = \begin{pmatrix} 2 \\ 1/2 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 4 \\ 1 \end{pmatrix}\)，确实平行！
- **失分警示**：算 \(2\underline{a} - \underline{b}\) 的横分量时注意 \(2 - (-2) = 4\)，勿漏负负得正。

#### 第 4 题（`17.2-p4` · L4 坐标基底系数求解 · Paper 2 综合求解）
已知 \(\underline{p} = \begin{pmatrix} 2 \\ -1 \end{pmatrix}\)，\(\underline{q} = \begin{pmatrix} 1 \\ 3 \end{pmatrix}\)，\(\underline{r} = \begin{pmatrix} -4 \\ 9 \end{pmatrix}\)。(a) 验证 \(\underline{p}\) 与 \(\underline{q}\) 不平行；(b) 将 \(\underline{r}\) 表示为 \(m\underline{p} + n\underline{q}\) 的形式（求实数 \(m, n\)）；(c) 若向量 \(t\underline{p} + \underline{q}\) 的模长为 \(\sqrt{29}\)，求实数 \(t\) 的所有可能值。

- **已知条件**：三个二维列向量 \(\underline{p},\; \underline{q},\; \underline{r}\)。
- **审题线索**：(a) 检查 \(2(3) - (-1)(1) \ne 0\)；(b) 列二元一次方程组；(c) 写出列向量后令平方和等于 \(29\)。
- **解题策略**：平行交叉判据 + 基底分解方程组 + 模长平方方程。
- **原理依据**：不平行基底唯一分解与坐标模长公式。
- **规范解答步骤**：
  1. 解 (a)：因 \(2(3) - (-1)(1) = 7 \ne 0\)，故 \(\underline{p}\) 与 \(\underline{q}\) 不平行。
  2. 解 (b)：由 \(\underline{r} = m\underline{p} + n\underline{q}\) 得 \(\begin{pmatrix} -4 \\ 9 \end{pmatrix} = \begin{pmatrix} 2m + n \\ -m + 3n \end{pmatrix}\)。
  3. 列方程组 \(\begin{cases} 2m + n = -4 \\ -m + 3n = 9 \end{cases}\)：第二式乘 2 加第一式得 \(7n = 14 \implies n = 2\)，回代得 \(m = -3\)。故 \(\underline{r} = -3\underline{p} + 2\underline{q}\)。
  4. 解 (c)：\(t\underline{p} + \underline{q} = \begin{pmatrix} 2t + 1 \\ -t + 3 \end{pmatrix}\)，由模长为 \(\sqrt{29}\) 得 \((2t + 1)^2 + (3 - t)^2 = 29\)。
  5. 展开化简：\(4t^2 + 4t + 1 + 9 - 6t + t^2 = 29 \implies 5t^2 - 2t - 19 = 0\)，由求根公式得 \(t = \frac{2 \pm \sqrt{4 + 380}}{10} = \frac{1 \pm 4\sqrt{6}}{5}\)。
- **标准答案**：(a) \(2(3)-(-1)(1)=7 \ne 0\)，不平行；(b) \(m = -3,\; n = 2\)（\(\underline{r} = -3\underline{p} + 2\underline{q}\)）；(c) \(t = \frac{1 \pm 4\sqrt{6}}{5}\)。
- **采分点参考**：
  - (a) 算得交叉差非零证不平行（1分）
  - (b) 解得 \(m = -3,\; n = 2\)（2分）
  - (c) 列模长平方方程并解得两根（2分）
- **验算校核**：检验 (b)：\(-3(2, -1)^T + 2(1, 3)^T = (-6+2, 3+6)^T = (-4, 9)^T = \underline{r}\)；检验 (c) 判别式 \(1 + 95 = 96 = 16 \times 6\)，根式正确。
- **失分警示**：在 (c) 中解一元二次方程时记得有两个实根，不要漏掉负号根。

### 07 考前 60 秒速记
- \(\overrightarrow{PQ} = \begin{pmatrix} x_2-x_1 \\ y_2-y_1 \end{pmatrix}\)；模长 \(|\underline{a}| = \sqrt{x^2+y^2}\)，且 \(|k\underline{a}| = |k||\underline{a}|\)。
- 同向单位向量 \(\hat{\underline{a}} = \frac{\underline{a}}{|\underline{a}|}\)；坐标平行 \(\iff x_1 y_2 - x_2 y_1 = 0\)（或 \(\frac{x_1}{x_2} = \frac{y_1}{y_2}\)）。
- 高二上第 17 章仅含坐标线性运算、模与平行判别；数量积与垂直判别留待高三下册。

### 08 本节通关自检与教材知识库溯源
#### 本节通关快测
已知 \(\underline{a} = \begin{pmatrix} 3 \\ -1 \end{pmatrix}\)，\(\underline{b} = \begin{pmatrix} 1 \\ 2 \end{pmatrix}\)，求向量 \(\underline{a} + 2\underline{b}\) 的坐标及其模长。

- **规范解答步骤**：
  1. \(\underline{a} + 2\underline{b} = \begin{pmatrix} 3 + 2(1) \\ -1 + 2(2) \end{pmatrix} = \begin{pmatrix} 5 \\ 3 \end{pmatrix}\)。
  2. 模长 \(|\underline{a} + 2\underline{b}| = \sqrt{5^2 + 3^2} = \sqrt{34}\)。
- **标准答案**：坐标为 \(\begin{pmatrix} 5 \\ 3 \end{pmatrix}\)，模长为 \(\sqrt{34}\)。
- **采分点参考**：
  - 算得坐标 \((5, 3)^T\)（1分）
  - 算得模长 \(\sqrt{34}\)（1分）

#### 关联教材知识库条目
- **[高数二 高二上 P101–109] 平面向量的直角坐标表示、单位向量与平行判定（17.2）**（公式 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高二上·下册））
  - 核心内容：利用正交单位基向量 i, j 将平面向量表示为 xi + yj 或列向量 (x, y)^T；掌握模长、单位向量与坐标平行条件（注：课本第 17 章未引入数量积/内积、夹角与投影，属高三内容）。
  $$
  \underline{a} = x\underline{i} + y\underline{j} = \begin{pmatrix} x \\ y \end{pmatrix}, \qquad |\underline{a}| = \sqrt{x^2 + y^2}, \qquad \hat{\underline{a}} = \frac{\underline{a}}{|\underline{a}|}, \qquad \underline{a} \parallel \underline{b} \iff x_1 y_2 - x_2 y_1 = 0
  $$
  - 要点：两点向量坐标：若 A(x₁, y₁), B(x₂, y₂)，则 AB = OB - OA = (x₂ - x₁)i + (y₂ - y₁)j，模长 |AB| = √[(x₂-x₁)² + (y₂-y₁)²]。
  - 要点：单位向量：与非零向量 a 同向的单位向量为 a / |a|；反向单位向量为 -a / |a|。
  - 要点：平行坐标判定：a ∥ b <=> b = ka <=> x₁y₂ - x₂y₁ = 0（交叉相乘相等，若分量非零即 x₁/x₂ = y₁/y₂）。
  - 要点：课本界限提示：高二上第 17 章仅涵盖坐标线性运算、模、单位向量与平行判定，数量积 a·b 与两向量夹角属于高三课程。
  - 标签：向量坐标、基向量、单位向量、平行判定

---
## 17.3 平面向量的简单应用（高二上 P109–P117（总复习题17 P118–P120））

### 01 考纲与教材锚点
- **教材页码**：高二上 P109–P117（总复习题17 P118–P120）
- **考纲条目**：向量分点公式（P111）、三点共线证明（P113）、交点线段比“双表示对比系数法”（例题 14）及物理力/速度合成
- **适用大考**：上半年期末考 (sem1_final)、校内预试 (pre_exam)、毕业考 (sem2_final)、UEC 统考 (uec)
- **考频权重**：🔥 Paper 2 必考大题重点（分点公式、三点共线与交点线段比年年高频）
- **核心术语**：向量分点公式 · 三点共线证明 · 基底唯一分解 · 双表示对比系数法 · 矢量合成
- **前置基础**：
  - 熟练掌握 17.1 向量加减、纯量积与平行充要条件
  - 掌握 17.2 直角坐标系列向量运算
- **学习目标**：
  - 熟练使用课本 17.3 向量分点公式 \(\overrightarrow{OP} = \frac{m\overrightarrow{OB} + n\overrightarrow{OA}}{m + n}\) 处理内分点、中点与外分点问题
  - 按课本《补充资料》（P113）规范证明三点共线（证两向量平行且有公共点）
  - 熟练运用课本例题 14（P114）“双表示对比系数法”求图形交点线段比，并会进行力/速度矢量合成

### 02 核心概念、实验与对照表
#### [核心定义] 向量分点公式（P111）与几何中点/平行证明（高二上 P109–P112）
课本在 17.3 节正式给出**向量分点公式（P111）**：若点 \(P\) 在线段 \(AB\) 上且 \(AP : PB = m : n\)（内分），则对任意参考原点 \(O\) 均有 \(\overrightarrow{OP} = \frac{m\overrightarrow{OB} + n\overrightarrow{OA}}{m + n}\)（注意交叉相乘：远端比率 \(m\) 乘 \(\overrightarrow{OB}\)，近端比率 \(n\) 乘 \(\overrightarrow{OA}\)）。当 \(m = n = 1\) 时即中点公式 \(\overrightarrow{OM} = \frac{1}{2}(\overrightarrow{OA} + \overrightarrow{OB})\)。

利用向量证明平面几何平行与等长关系（如三角形中位线、中点四边形）：选取两条不平行边为基底 \(\underline{a}, \underline{b}\)，用加减法与分点公式表示目标线段向量，证明 \(\overrightarrow{EF} = k\overrightarrow{GH}\)（且不重合）即可得 \(EF \parallel GH\) 且 \(EF = |k|GH\)。

> **核心提炼**：分点公式 \(\overrightarrow{OP} = \frac{m\overrightarrow{OB}+n\overrightarrow{OA}}{m+n}\) 记住“交叉乘”，证平行只需证 \(\overrightarrow{EF} = k\overrightarrow{GH}\)！

#### [微观本质] 三点共线证明（P113）、交点线段比（例题 14）与矢量合成（高二上 P113–P117）
三点共线标准证法（P113《补充资料》）：欲证 \(P, Q, R\) 三点共线，只需先求出 \(\overrightarrow{PQ}, \overrightarrow{QR}, \overrightarrow{PR}\) 中的任意两个向量，证明它们互相平行（如 \(\overrightarrow{PQ} = k\overrightarrow{QR}\)）且**具有公共点**即可。

交点线段比大招——“双表示对比系数法”（课本例题 14 P114，总复习题 17 第 8–9 题 P119）：求两条线段交点 \(K\) 的分比 \(m, n\) 时，用**两条不同途径**（分别沿两直线引入参数）表示同一交点向量 \(\overrightarrow{OK}\)，再借助不平行基向量 \(\underline{a}, \underline{b}\) 对应系数相等列出联立方程组解出 \(m, n\)。

物理简单应用：多个共点力（或水流与船速）同时作用时，合矢量等于各分向量的矢量和 \(\underline{v}_{\text{net}} = \underline{v}_1 + \underline{v}_2\)，可用平行四边形法则或直角坐标正交相加求出合矢量大小与方向角（高二上不含做功点积）。

> **核心提炼**：课本例题 14 核心套路：同一交点 \(\overrightarrow{OK}\) 用两路表出，对照不平行基底 \(\underline{a}, \underline{b}\) 系数秒解比值！

#### [对比速览] 题目特征 → 第一步动作触发器速查表（17.3）（高二上 P109–P117）
把几何证明或物理合成题干特征直接翻译为向量运算：

| 题目核心特征 | 第一步标准动作 | 常见陷阱 |
| --- | --- | --- |
| 已知 \(AP : PB = m : n\) 求 \(\overrightarrow{OP}\) | 套分点公式 \(\overrightarrow{OP} = \frac{m\overrightarrow{OB} + n\overrightarrow{OA}}{m + n}\) | 给 \(AP : AB\) 未先减出 \(PB\)，或交叉权重乘反 |
| 证明 \(P, Q, R\) 三点共线 | 算出 \(\overrightarrow{PQ}\) 与 \(\overrightarrow{QR}\)，证 \(\overrightarrow{PQ} = k\overrightarrow{QR}\) 并写明有公共点 \(Q\) | 只写平行不提“公共点”，逻辑不严密 |
| 三角形内两条线段相交于 \(K\)，求线段比 | 设两段分比参数，用两条路径写出 \(\overrightarrow{OK}\)，按基底 \(\underline{a}, \underline{b}\) 对比系数 | 未说明“\(\underline{a}, \underline{b}\) 不平行”就直接令系数相等 |
| 河船渡河或两力合成求合速度/合力 | 画正交或平行四边形示意图，先相加向量再算模长与正切角 | 把正北与正东的夹角正切分子分母写反 |

> **核心提炼**：看见“三角形内部两条分线交于一点求比值”，条件反射写下“沿路径一表示 \(\overrightarrow{OK}\)，沿路径二表示 \(\overrightarrow{OK}\)”！

### 03 图表说明与必背公式卡
#### 必背公式与方程式
##### 向量分点公式与中点公式（课本 P111）（高二上 P111）

$$
\overrightarrow{OP} = \frac{m\overrightarrow{OB} + n\overrightarrow{OA}}{m + n}, \qquad \overrightarrow{OM} = \frac{1}{2}(\overrightarrow{OA} + \overrightarrow{OB})
$$

- **文字表述**：当 P 内分线段 AB 成 AP : PB = m : n 时，OP = (m·OB + n·OA)/(m+n)；中点即 m = n = 1 的特例。
- **适用条件与单位**：O 为任意参考点，内分点 m, n > 0（若为外分点则利用外分比转化为线段向量加减）。
- **考场提醒**：口诀：“交叉相乘除以比例和”。

##### 三点共线与基底唯一分解系数对比公式（高二上 P113–P115）

$$
\overrightarrow{PQ} = k\overrightarrow{QR}\ (k \ne 0) \implies P, Q, R\text{ collinear}; \qquad \alpha\underline{a} + \beta\underline{b} = \alpha'\underline{a} + \beta'\underline{b} \implies \alpha = \alpha',\; \beta = \beta'
$$

- **文字表述**：有公共点且互相平行的两向量必共线；用同一组不平行基向量表示同一向量时，对应系数必定唯一相等。
- **适用条件与单位**：系数对比要求基向量 a 与 b 均非零且互不平行。
- **考场提醒**：此即课本例题 14（P114）求交点线段比与总复习题 17 第 8–9 题（P119）的核心原理。

### 04 高频陷阱与避坑辨析
#### 误区一：证明三点共线时漏写“公共点”，或基底未验“不平行”直接比系数
- **典型错解**：只算出 \(\overrightarrow{PQ} = 2\overrightarrow{RS}\) 就说共线；或未写“\(\underline{a}, \underline{b}\) 不平行”直接由 \(x\underline{a} + y\underline{b} = 3\underline{a} + 2\underline{b}\) 写 \(x=3, y=2\)。
- **病因诊断**：\(\overrightarrow{PQ} = 2\overrightarrow{RS}\) 没有公共点时两线段可能只是互相平行（如梯形上下底），绝不共线！此外只有当基向量不平行时分解才唯一。
- **正解规范**：证共线务必选取共点向量（如 \(\overrightarrow{PQ}\) 与 \(\overrightarrow{QR}\)）并注明“有公共点 \(Q\)”；对比系数前固定写一句“因为 \(\underline{a}, \underline{b}\) 不平行”。
- **自检口诀**：写完共线证明后自查两词：“成倍数”+“公共点”！

#### 误区二：物理矢量合成把“与正北夹角”和“与正东夹角”正切搞反
- **典型错解**：船向正北以 \(4\text{ km/h}\) 行驶，水流向正东 \(3\text{ km/h}\)，求航向与正北方向夹角 \(\theta\) 时写成 \(\tan\theta = \frac{4}{3}\)。
- **病因诊断**：画出直角三角形：正北分量 \(4\) 是 \(\theta\) 的邻边，正东分量 \(3\) 是 \(\theta\) 的对边，故 \(\tan\theta = \frac{\text{对边}}{\text{邻边}} = \frac{3}{4}\)。
- **正解规范**：每次先画出方向矢量三角形，标明所问角 \(\theta\) 的对边与邻边再写三角比。
- **自检口诀**：角度靠近哪条轴，那条轴的分量就是邻边（分母）！

### 05 阶梯典例精讲
#### 例题 17.5 · 利用向量分点公式与“双表示对比系数法”求交点线段比（课本例题 14 型）（L3 双表示求交点比）
在 \(\triangle OAB\) 中，设 \(\overrightarrow{OA} = \underline{a}\)，\(\overrightarrow{OB} = \underline{b}\)。点 \(M\) 是 \(OA\) 的中点，点 \(N\) 在 \(OB\) 上且 \(ON : NB = 2 : 1\)。线段 \(AN\) 与 \(BM\) 交于点 \(K\)，若 \(\overrightarrow{AK} = h\overrightarrow{AN}\) 且 \(\overrightarrow{BK} = k\overrightarrow{BM}\)，试用双表示对比系数法求 \(h\) 与 \(k\) 的值，并用 \(\underline{a}, \underline{b}\) 表示 \(\overrightarrow{OK}\)。

- **已知条件**：\(\overrightarrow{OM} = \frac{1}{2}\underline{a},\; \overrightarrow{ON} = \frac{2}{3}\underline{b},\; \overrightarrow{AK} = h\overrightarrow{AN},\; \overrightarrow{BK} = k\overrightarrow{BM}\)。
- **审题线索**：
  - 途径一：\(\overrightarrow{OK} = \overrightarrow{OA} + h\overrightarrow{AN}\)
  - 途径二：\(\overrightarrow{OK} = \overrightarrow{OB} + k\overrightarrow{BM}\)，再对不平行基底 \(\underline{a}, \underline{b}\) 对比系数
- **解题策略**：分别沿着“经过 \(A\)”与“经过 \(B\)”两条路径写出 \(\overrightarrow{OK}\)，再比较 \(\underline{a}, \underline{b}\) 系数求解。
- **原理依据**：向量三角形加法与不平行基底分解唯一性。
- **规范解答步骤**：
  1. 依题意 \(\overrightarrow{OM} = \frac{1}{2}\underline{a}\)，\(\overrightarrow{ON} = \frac{2}{3}\underline{b}\)，故 \(\overrightarrow{AN} = \frac{2}{3}\underline{b} - \underline{a}\)，\(\overrightarrow{BM} = \frac{1}{2}\underline{a} - \underline{b}\)。
  2. 途径一（经由 \(A\)）：\(\overrightarrow{OK} = \overrightarrow{OA} + h\overrightarrow{AN} = \underline{a} + h\left(\frac{2}{3}\underline{b} - \underline{a}\right) = (1 - h)\underline{a} + \frac{2}{3}h\underline{b}\)。
  3. 途径二（经由 \(B\)）：\(\overrightarrow{OK} = \overrightarrow{OB} + k\overrightarrow{BM} = \underline{b} + k\left(\frac{1}{2}\underline{a} - \underline{b}\right) = \frac{1}{2}k\underline{a} + (1 - k)\underline{b}\)。
  4. 因 \(\underline{a}, \underline{b}\) 不平行，对比系数得：\(\begin{cases} 1 - h = \frac{1}{2}k \\ \frac{2}{3}h = 1 - k \end{cases}\)。
  5. 由第一式得 \(k = 2 - 2h\)，代入第二式：\(\frac{2}{3}h = 1 - (2 - 2h) = 2h - 1 \implies \frac{4}{3}h = 1 \implies h = \frac{3}{4}\)，回代得 \(k = \frac{1}{2}\)。
  6. 代入得 \(\overrightarrow{OK} = \frac{1}{4}\underline{a} + \frac{1}{2}\underline{b}\)。
- **标准答案**：\(h = \frac{3}{4},\; k = \frac{1}{2}\)；\(\overrightarrow{OK} = \frac{1}{4}\underline{a} + \frac{1}{2}\underline{b}\)。
- **采分点**：
  - 正确写出两路径的 \(\overrightarrow{OK}\) 表达式（2分）
  - 对比系数联立解得 \(h = \frac{3}{4},\; k = \frac{1}{2}\)（2分）
  - 回代写出 \(\overrightarrow{OK} = \frac{1}{4}\underline{a} + \frac{1}{2}\underline{b}\)（1分）
- **验算核对**：检查途径二：\(\frac{1}{2}(\frac{1}{2})\underline{a} + (1 - \frac{1}{2})\underline{b} = \frac{1}{4}\underline{a} + \frac{1}{2}\underline{b}\)，完全一致！
- **易错提醒**：对比系数前必须写出“因 \(\underline{a}, \underline{b}\) 不平行”，且两路径一定要统一换算成从同一原点 \(O\) 出发的向量 \(\overrightarrow{OK}\)。

#### 例题 17.6 · 三点共线证明与河船渡河合速度计算（L2 共线与速度合成）
(a) 已知向量 \(\overrightarrow{PQ} = 2\underline{a} - 3\underline{b}\)，\(\overrightarrow{QR} = -6\underline{a} + 9\underline{b}\)，证明 \(P, Q, R\) 三点共线；<br>(b) 某人以 \(3\text{ m/s}\) 的速度正对北岸游过一条河，若水流向东的速度为 \(4\text{ m/s}\)，求此人实际合速度的大小及方向（与正北方向的夹角，准确至 \(0.1^\circ\)）。

- **已知条件**：(a) \(\overrightarrow{PQ},\; \overrightarrow{QR}\)；(b) 北向速度 \(3\text{ m/s}\)，东向水速 \(4\text{ m/s}\)。
- **审题线索**：
  - (a) 验证 \(\overrightarrow{QR} = k\overrightarrow{PQ}\) 并指出公共点 \(Q\)
  - (b) 画直角矢量三角形：北分量 \(3\)、东分量 \(4\)
- **解题策略**：提取公因数证倍数关系；用矢量加法与勾股定理求合速度。
- **原理依据**：三点共线判定（P113）与速度矢量合成。
- **规范解答步骤**：
  1. 解 (a)：观察 \(\overrightarrow{QR} = -6\underline{a} + 9\underline{b} = -3(2\underline{a} - 3\underline{b}) = -3\overrightarrow{PQ}\)。
  2. 因此 \(\overrightarrow{QR} \parallel \overrightarrow{PQ}\)，又因为两向量具有公共点 \(Q\)，故 \(P, Q, R\) 三点共线。
  3. 解 (b)：设合速度为 \(\underline{v} = \underline{v}_{\text{swim}} + \underline{v}_{\text{water}}\)，大小 \(|\underline{v}| = \sqrt{3^2 + 4^2} = 5\text{ m/s}\)。
  4. 设合速度与正北方向的夹角为 \(\theta\)，则 \(\tan\theta = \frac{4}{3} \implies \theta \approx 53.1^\circ\)（即北偏东 \(53.1^\circ\)）。
- **标准答案**：(a) 证毕；(b) 合速度大小为 \(5\text{ m/s}\)，方向为北偏东 \(53.1^\circ\)。
- **采分点**：
  - (a) 提取 \(-3\) 并写明“有公共点 \(Q\)”证出共线（2分）
  - (b) 算得合速度 \(5\text{ m/s}\) 与方向北偏东 \(53.1^\circ\)（2分）
- **验算核对**：(a) 中 \(k = -3\) 说明点 \(Q\) 位于线段 \(PR\) 之外或反向延伸；(b) 中水速 \(4\) 大于游速 \(3\)，偏角必大于 \(45^\circ\)，\(53.1^\circ\) 合理。
- **易错提醒**：(a) 切勿只写 \(\overrightarrow{QR} = -3\overrightarrow{PQ}\) 就下结论，必补“且有公共点 \(Q\)”。

### 06 四阶实战练习题组
#### 第 1 题（`17.3-p1` · L1 分点公式套用 · Paper 1 选择题）
在 \(\triangle OAB\) 中，\(\overrightarrow{OA} = \underline{a}\)，\(\overrightarrow{OB} = \underline{b}\)，点 \(P\) 在线段 \(AB\) 上且 \(AP : PB = 3 : 2\)，则 \(\overrightarrow{OP}\) 等于（　）

- A. \(\frac{3}{5}\underline{a} + \frac{2}{5}\underline{b}\)
- B. \(\frac{2}{5}\underline{a} + \frac{3}{5}\underline{b}\)
- C. \(\frac{3}{2}\underline{a} + \frac{2}{3}\underline{b}\)
- D. \(\frac{2}{3}\underline{a} + \frac{1}{3}\underline{b}\)

- **正确选项**：B
- **已知条件**：\(AP : PB = 3 : 2\)，\(\overrightarrow{OA} = \underline{a},\; \overrightarrow{OB} = \underline{b}\)。
- **审题线索**：套用课本 17.3 分点公式 \(\overrightarrow{OP} = \frac{m\overrightarrow{OB} + n\overrightarrow{OA}}{m + n}\)（其中 \(m = 3, n = 2\)）。
- **解题策略**：直接代入向量分点交叉相乘公式。
- **原理依据**：课本 P111 向量分点公式。
- **规范解答步骤**：
  1. 由分点公式，\(\overrightarrow{OP} = \frac{3\overrightarrow{OB} + 2\overrightarrow{OA}}{3 + 2} = \frac{2}{5}\underline{a} + \frac{3}{5}\underline{b}\)，选 B。
- **标准答案**：B
- **采分点参考**：正确交叉相乘套用分点公式，选 B（1分）
- **验算校核**：点 \(P\) 更靠近 \(B\)，故 \(\underline{b}\) 的系数 \(\frac{3}{5}\) 大于 \(\underline{a}\) 的系数 \(\frac{2}{5}\)。
- **失分警示**：A 选项把 \(m, n\) 乘反了对象。

#### 第 2 题（`17.3-p2` · L2 河船合速度 · Paper 1 选择题）
一艘船在静水中的航速为 \(4\text{ km/h}\)，船头正对正北方向横渡一条水流速度为 \(3\text{ km/h}\)（向正东）的河流，则船实际航行的合速度大小 \(v\) 及航向与正北方向夹角 \(\theta\) 的正切值分别为（　）

- A. \(5\text{ km/h}\)，\(\tan\theta = \frac{3}{4}\)
- B. \(5\text{ km/h}\)，\(\tan\theta = \frac{4}{3}\)
- C. \(7\text{ km/h}\)，\(\tan\theta = \frac{3}{4}\)
- D. \(\sqrt{7}\text{ km/h}\)，\(\tan\theta = \frac{4}{3}\)

- **正确选项**：A
- **已知条件**：\(\underline{v}_{\text{water}} = (3, 0)^T\)，\(\underline{v}_{\text{boat}} = (0, 4)^T\)。
- **审题线索**：以正东为 \(+x\) 轴、正北为 \(+y\) 轴，水速为 \((3, 0)^T\)，船速为 \((0, 4)^T\)。
- **解题策略**：正交速度向量相加。
- **原理依据**：速度矢量合成法则。
- **规范解答步骤**：
  1. 合速度 \(\underline{v} = \begin{pmatrix} 3 \\ 0 \end{pmatrix} + \begin{pmatrix} 0 \\ 4 \end{pmatrix} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}\)。
  2. 合速度大小 \(|\underline{v}| = \sqrt{3^2 + 4^2} = 5\text{ km/h}\)。
  3. 航向与正北（\(+y\) 轴）夹角 \(\theta\) 满足 \(\tan\theta = \frac{3}{4}\)，选 A。
- **标准答案**：A
- **采分点参考**：
  - 算得合速度大小 \(5\text{ km/h}\)（1分）
  - 判出与正北夹角正切 \(\frac{3}{4}\)，选 A（1分）
- **验算校核**：东向速度 \(3\) 为对边、北向速度 \(4\) 为邻边，故 \(\tan\theta = \frac{3}{4}\)。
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

#### 第 4 题（`17.3-p4` · L4 交点比与分点综合 · Paper 2 压轴综合）
在 \(\triangle OAB\) 中，\(\overrightarrow{OA} = \underline{a}\)，\(\overrightarrow{OB} = \underline{b}\)。点 \(C\) 是 \(OA\) 上靠近 \(A\) 的三等分点（即 \(OC = \frac{2}{3}OA\)），点 \(D\) 为 \(OB\) 的中点，线段 \(AD\) 与 \(BC\) 相交于点 \(P\)。<br>(a) 用 \(\underline{a}, \underline{b}\) 表示向量 \(\overrightarrow{OP}\)；<br>(b) 求比值 \(BP : PC\) 与 \(AP : PD\)。

- **已知条件**：\(\overrightarrow{OC} = \frac{2}{3}\underline{a},\; \overrightarrow{OD} = \frac{1}{2}\underline{b},\; P = AD \cap BC\)。
- **审题线索**：设 \(\overrightarrow{OP} = \overrightarrow{OA} + s\overrightarrow{AD}\) 与 \(\overrightarrow{OP} = \overrightarrow{OB} + t\overrightarrow{BC}\)，对比不平行基底 \(\underline{a}, \underline{b}\) 的系数求解 \(s\) 与 \(t\)！
- **解题策略**：双表示对比系数法。
- **原理依据**：基底唯一性与交点线段比例转换。
- **规范解答步骤**：
  1. 依题意 \(\overrightarrow{AD} = \frac{1}{2}\underline{b} - \underline{a}\)，\(\overrightarrow{BC} = \frac{2}{3}\underline{a} - \underline{b}\)。
  2. 设 \(\overrightarrow{AP} = s\overrightarrow{AD}\) 且 \(\overrightarrow{BP} = t\overrightarrow{BC}\)（\(0 < s, t < 1\)）。
  3. 途径一：\(\overrightarrow{OP} = \underline{a} + s\left(\frac{1}{2}\underline{b} - \underline{a}\right) = (1 - s)\underline{a} + \frac{s}{2}\underline{b}\)。
  4. 途径二：\(\overrightarrow{OP} = \underline{b} + t\left(\frac{2}{3}\underline{a} - \underline{b}\right) = \frac{2t}{3}\underline{a} + (1 - t)\underline{b}\)。
  5. 因 \(\underline{a}, \underline{b}\) 不平行，对比系数得 \(\begin{cases} 1 - s = \frac{2t}{3} \\ \frac{s}{2} = 1 - t \end{cases}\)。
  6. 由第二式 \(s = 2 - 2t\) 代入第一式：\(1 - (2 - 2t) = \frac{2t}{3} \implies 2t - 1 = \frac{2t}{3} \implies \frac{4t}{3} = 1 \implies t = \frac{3}{4}\)，从而 \(s = \frac{1}{2}\)。
  7. 解 (a)：\(\overrightarrow{OP} = \frac{1}{2}\underline{a} + \frac{1}{4}\underline{b}\)；解 (b)：由 \(t = \frac{3}{4}\) 得 \(BP : PC = 3 : 1\)，由 \(s = \frac{1}{2}\) 得 \(AP : PD = 1 : 1\)。
- **标准答案**：(a) \(\overrightarrow{OP} = \frac{1}{2}\underline{a} + \frac{1}{4}\underline{b}\)；(b) \(BP : PC = 3 : 1\)，\(AP : PD = 1 : 1\)。
- **采分点参考**：
  - (a) 列出两路径 \(\overrightarrow{OP}\) 表达式并解出 \(s = \frac{1}{2},\; t = \frac{3}{4}\)（3分）
  - (a) 写出 \(\overrightarrow{OP} = \frac{1}{2}\underline{a} + \frac{1}{4}\underline{b}\)（1分）
  - (b) 正确转化比例 \(BP:PC = 3:1\) 与 \(AP:PD = 1:1\)（1分）
- **验算校核**：验证途径一：\((1 - \frac{1}{2})\underline{a} + \frac{1/2}{2}\underline{b} = \frac{1}{2}\underline{a} + \frac{1}{4}\underline{b}\)；用分点公式验 \(BP:PC=3:1\)：\(\frac{3\overrightarrow{OC}+1\overrightarrow{OB}}{4} = \frac{3(\frac{2}{3}\underline{a})+\underline{b}}{4} = \frac{1}{2}\underline{a}+\frac{1}{4}\underline{b}\)，完全吻合！
- **失分警示**：算完 \(t = \frac{3}{4}\) 后注意 \(BP = \frac{3}{4}BC\)，所以 \(BP : PC = 3 : 1\)（绝不是 \(3 : 4\)）。

### 07 考前 60 秒速记
- 向量分点公式（P111）：若 \(AP : PB = m : n\)，则 \(\overrightarrow{OP} = \frac{m\overrightarrow{OB} + n\overrightarrow{OA}}{m + n}\)（交叉相乘）。
- 三点共线证法（P113）：证 \(\overrightarrow{PQ} = k\overrightarrow{QR}\)（平行）且有公共点 \(Q\)。
- 交点线段比（例题 14）：用两条不同路径表达 \(\overrightarrow{OK}\)，对不平行基底 \(\underline{a}, \underline{b}\) 对比系数解出比例。

### 08 本节通关自检与教材知识库溯源
#### 本节通关快测
已知在 \(\triangle OAB\) 中，\(\overrightarrow{OA} = \underline{a}\)，\(\overrightarrow{OB} = \underline{b}\)，点 \(P\) 在线段 \(AB\) 上且 \(AP : PB = 1 : 3\)。试用 \(\underline{a}, \underline{b}\) 表示 \(\overrightarrow{OP}\)，并判断 \(Q\) 若满足 \(\overrightarrow{OQ} = \frac{3}{2}\underline{a} + \frac{1}{2}\underline{b}\)，则 \(O, P, Q\) 是否共线？

- **规范解答步骤**：
  1. 由分点公式，\(\overrightarrow{OP} = \frac{1\overrightarrow{OB} + 3\overrightarrow{OA}}{1 + 3} = \frac{3}{4}\underline{a} + \frac{1}{4}\underline{b}\)。
  2. 观察 \(\overrightarrow{OQ} = \frac{3}{2}\underline{a} + \frac{1}{2}\underline{b} = 2\left(\frac{3}{4}\underline{a} + \frac{1}{4}\underline{b}\right) = 2\overrightarrow{OP}\)。
  3. 因 \(\overrightarrow{OQ} \parallel \overrightarrow{OP}\) 且有公共点 \(O\)，故 \(O, P, Q\) 三点共线。
- **标准答案**：\(\overrightarrow{OP} = \frac{3}{4}\underline{a} + \frac{1}{4}\underline{b}\)；\(O, P, Q\) 三点共线。
- **采分点参考**：
  - 用分点公式算出 \(\overrightarrow{OP}\)（1分）
  - 写出 \(\overrightarrow{OQ} = 2\overrightarrow{OP}\) 并说明有公共点 \(O\) 证出共线（1分）

#### 关联教材知识库条目
- **[高数二 高二上 P109–117（总复习题17 P118–120）] 平面向量在几何证明（分点、共线、双路径求比）与速度合成中的应用**（定律/定理 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高二上·下册））
  - 核心内容：用基底向量法证明线线平行、三点共线，通过双路径分解求交点线段比例（P114 例题 14），以及处理物理速度/位移矢量合成（P115–116）。
  $$
  \overrightarrow{OP} = \frac{n\overrightarrow{OA} + m\overrightarrow{OB}}{m + n}, \qquad \alpha \underline{a} + \beta \underline{b} = \alpha' \underline{a} + \beta' \underline{b} \implies \alpha = \alpha',\; \beta = \beta'
  $$
  - 要点：17.3 定比分点坐标式与向量式（P111）：点 P 内分 AB 成 m:n 时 OP = (n OA + m OB)/(m+n)。
  - 要点：三点共线与平行证明（P113）：选两个不共线基底向量 a, b，写出待证向量，证得 AB = k BC（共起点 B）即得共线。
  - 要点：双路径定交点比例（P114 例题 14）：用两种不同路径把同一向量 OP 表成 λa + μb，由基底分解唯一性令对应系数相等即可求比。
  - 要点：物理应用（P115–116）：速度与位移合成遵循平行四边形法则（船渡河、飞机逆风真实航向与合速率）；第 17 章不含功 W = F·s。
  - 标签：定比分点、三点共线、双路径系数对比、速度合成
