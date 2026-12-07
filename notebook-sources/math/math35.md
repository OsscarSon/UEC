# 数学 第35章：空间向量

- **教材出处**：《马来西亚华文独中教科书 · 高级数学（高三下册）》（2025年版）第35章
- **考纲编号**：UEC 高级数学（S04/S05纲要）· 高三下册第35章：右手空间直角坐标系与距离公式、空间向量列/基向量表示与分比公式、向量内积（夹角/投影/功）、向量外积（行列式/右手定则/平行四边形面积）、空间直线参数与对称式及平面标量方程（线面交点/两平面消元交线/四点共面）
- **适用大考**：pre_exam, sem2_final, uec

## 章节总览
第35章“空间向量”将高二平面向量与解析几何全面推广到三维空间。全章以右手空间直角坐标系与距离公式为起跑点（35.1）；建立 \(x\underline{i}+y\underline{j}+z\underline{k}\) 与列向量 \(\begin{pmatrix} x \\ y \\ z \end{pmatrix}\) 表示法、单位向量及内分/外分定比公式（35.2）；引入纯量型的**向量内积**求解夹角（角度制）、正交条件、向量投影与做功（35.3）；引入向量型的**向量外积**计算同时垂直于两向量的法方向及平行四边形/三角形面积（35.4）；最终结合方向向量与法向量，建立空间直线的参数与消参对称式及平面标量方程 \(ax + by + cz = d\)，解决线面交点、消元法两平面交线与四点共面等空间几何问题（35.5）。

### 核心知识脉络
- **35.1–35.2 空间坐标系与向量表示（高三下 P108–118）**：右手坐标系：四指从 +x 轴转至 +y 轴，大拇指指向 +z 轴；坐标轴/坐标平面特征；空间两点距离 AB = √((x₂-x₁)²+(y₂-y₁)²+(z₂-z₁)²)；向量记号：小写下划线 a̲ = x i̲ + y j̲ + z k̲ 或列向量；单位向量 â̲ = a̲/|a̲|；分比公式：内分 (m OB + n OA)/(m+n) 与外分 (m OB - n OA)/(m-n)；三点共线判定
- **35.3–35.4 内积与外积双引擎（高三下 P118–132）**：内积（纯量）：a̲·b̲ = a₁b₁+a₂b₂+a₃b₃ = |a̲||b̲|cosθ（0° ≤ θ ≤ 180°）；内积应用：垂直 a̲·b̲ = 0、投影向量 proj_u̲ a̲ = [(a̲·u̲)/|u̲|²]u̲ 与做功 W = F·d̲；外积（向量）：三阶行列式展开（注意 j̲ 项带负号），b̲×a̲ = -(a̲×b̲)；外积应用：同时垂直两向量、平行判定 a̲×b̲ = 0̲、平行四边形面积 |a̲×b̲|
- **35.5 空间直线与平面方程式（高三下 P132–145）**：直线：定点 P₀ + 方向向量 v̲ → 参数式（不唯一）与消参对称式（v₁,v₂,v₃ ≠ 0）；平面：法向量 n̲ = (a,b,c)ᵀ ⊥ P₀P → ax + by + cz = d；三点/线点用外积定法向量；位置与交点：平面平行 n₁̲ // n₂̲、垂直 n₁̲·n₂̲ = 0；线面交点；两平面交线（消元设 z = t）；四点共面

### 校内考与 UEC 统考命题重点
- Paper 1 选择题高频考法：① 长方体顶点读坐标或点到坐标轴/坐标面距离；② 空间线段内/外分点坐标与三点共线求参；③ 垂直求参（\(\underline{a}\cdot\underline{b}=0\)）及共起点向量夹角（如等边三角形 \(\overrightarrow{AB}\cdot\overrightarrow{BC}\)）；④ 外积基本性质（反交换律、基向量循环、\(|\underline{a}\times\underline{b}|^2+(\underline{a}\cdot\underline{b})^2=|\underline{a}|^2|\underline{b}|^2\)）；⑤ 由对称式读取方向向量或由平面平行/垂直求未知系数。
- Paper 2 作答题高频考法：① 求空间夹角（精确至 \(0.01^\circ\)）、投影向量 \(\operatorname{proj}_{\underline{u}}\underline{a}\) 与投影长度；② 已知三顶点或平行四边形连续三顶点求第四顶点及面积；③ 过不共线三点或“一线一点”求平面方程并检验四点共面；④ 求直线与平面交点、三平面交点，或用“消元设参法”求两平面交线参数式。
- 全章五大重灾区：① 求 \(\overrightarrow{AB}\cdot\overrightarrow{BC}\) 时忘记先令起点重合，错用内角代替外角；② 三阶行列式算外积时漏掉 \(\underline{j}\) 项前面的负号；③ 将投影向量 \(\operatorname{proj}_{\underline{u}}\underline{a}\) 漏乘 \(\underline{u}\) 或分母漏平方；④ 直线对称式遇到 \(\frac{2-y}{3}\) 时误把方向分量当 \(+3\)，或方向分量为 \(0\) 时强行写成除以 \(0\)；⑤ 混淆直线方向向量 \(\underline{v}\) 与平面法向量 \(\underline{n}\)，把线面平行写成 \(\underline{v} // \underline{n}\)。

---
## 35.1 空间直角坐标系（高三下 P108–111）
### 学习目标
- 掌握右手坐标系定则（四指从正 \(x\) 轴转至正 \(y\) 轴，大拇指指向正 \(z\) 轴），并在长方体中准确读出各顶点坐标
- 熟记 \(x, y, z\) 三轴与 \(xy, xz, yz\) 三坐标平面上点的坐标为零规律，会求点到坐标轴及坐标面的距离
- 熟练应用空间两点距离公式 \(AB = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}\) 求解等距点及判断三角形形状

### 核心概念与本质
#### 右手空间直角坐标系与点、轴、面的坐标特征 (高三下 P108–110)
在平面直角坐标系（\(x\) 轴与 \(y\) 轴）原点 \(O\) 处作垂直于 \(xy\) 平面的 \(z\) 轴，建立空间直角坐标系。教材采用**右手坐标系**：张开右手，让四指从正 \(x\) 轴向正 \(y\) 轴方向旋转，大拇指所指方向即为正 \(z\) 轴方向。
空间中任意一点 \(P(x, y, z)\) 的坐标由它在 \(xy\) 平面上的投影点 \(Q(x, y, 0)\) 及到 \(xy\) 平面的有向距离 \(z\) 唯一确定（在 \(xy\) 平面上方 \(z > 0\)，下方 \(z < 0\)）。
坐标轴与坐标平面上的特征规律：\(x\) 轴上的点满足 \(y = 0, z = 0\)；\(y\) 轴上 \(x = 0, z = 0\)；\(z\) 轴上 \(x = 0, y = 0\)。而三个坐标平面分别为：\(xy\) 平面 \(z = 0\)、\(xz\) 平面 \(y = 0\)、\(yz\) 平面 \(x = 0\)。
> **核心提炼**：记法口诀：“在哪个坐标轴上，另外两个坐标必为 \(0\)；在哪个坐标平面上，缺的那个字母坐标必为 \(0\)！”

#### 空间两点距离公式与点到坐标轴的距离 (高三下 P110–111)
以空间两点 \(A(x_1, y_1, z_1)\) 与 \(B(x_2, y_2, z_2)\) 为体对角线两端点作各棱平行于坐标轴的长方体，三条棱长分别为 \(|x_2-x_1|\)、\(|y_2-y_1|\)、\(|z_2-z_1|\)。连续两次应用毕氏定理，即得空间两点距离公式：\(AB = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}\)。
由该公式立即推得点 \(P(x_0, y_0, z_0)\) 到坐标平面与坐标轴的距离：点 \(P\) 到 \(xy\) 平面（投影 \((x_0, y_0, 0)\)）的距离为 \(|z_0|\)；到 \(x\) 轴（垂足 \((x_0, 0, 0)\)）的距离为 \(\sqrt{y_0^2 + z_0^2}\)（其余各轴、面同理）。
> **核心提炼**：求点 \(P(x_0, y_0, z_0)\) 到某条坐标轴的距离，就是先写出 \(P\) 在该轴上的垂足（保留该轴坐标、其余两坐标置零），再用两点距离公式即得另外两坐标平方和开方！

#### 空间坐标定位与距离特征速查表（35.1） (高三下 P109–111)
快速定位点在特殊几何位置上的坐标形式及到参考元素的距离：
> **核心提炼**：只要题目说“在 \(z\) 轴上找一点 \(P\) 使 \(PA = PB\)”，立刻设 \(P(0, 0, z)\) 并列 \(PA^2 = PB^2\)！

### 必背公式与方程式
- **空间两点距离公式** (高三下 P110)：`空间两点 A(x₁,y₁,z₁) 与 B(x₂,y₂,z₂) 的距离等于三坐标差的平方和的算术平方根。` — 条件：适用于右手空间直角坐标系内任意两点 \(A(x_1,y_1,z_1)\) 与 \(B(x_2,y_2,z_2)\)。
- **点到原点与坐标轴的距离公式** (高三下 P110, P146)：`点 P(x₀,y₀,z₀) 到原点的距离为三坐标平方和开方；到某坐标轴的距离等于其余两坐标平方和开方。` — 条件：其中 \(d_x, d_y, d_z\) 分别表示点 \(P(x_0, y_0, z_0)\) 到 \(x\) 轴、\(y\) 轴、\(z\) 轴的距离。

### 高频陷阱与避坑指南
- **误区一：混淆点到坐标轴距离与点到坐标平面距离**：错解「求点 \(P(-3, 4, -5)\) 到 \(y\) 轴的距离时写成 \(|4| = 4\)；或到 \(xz\) 平面的距离写成 \(\sqrt{(-3)^2 + (-5)^2}\)。」→ 病因：点到 \(y\) 轴的垂足是 \((0, 4, 0)\)，需要计算 \(y\) 以外另外两个坐标的平方和开方；而到 \(xz\) 平面的垂足是 \((-3, 0, -5)\)，只需要看缺掉的 \(y\) 坐标绝对值。 → 正解：点 \(P(-3, 4, -5)\) 到 \(xz\) 平面距离为 \(|4| = 4\)；到 \(y\) 轴距离为 \(\sqrt{(-3)^2 + (-5)^2} = \sqrt{34}\)。（口诀：每次先在草稿纸写出“垂足坐标”，用两点距离公式一算即零失误！）
- **误区二：含负坐标减法漏括号或求距离参数时丢掉负解**：错解「算 \(A(1, 2, k)\) 到 \(B(4, -2, 3)\) 距离 \(5\sqrt{2}\) 时，得到 \((3-k)^2 = 25\) 后只写出 \(3-k = 5 \implies k = -2\)。」→ 病因：忘记平方根方程 \(u^2 = 25\) 有正负两个解 \(u = \pm 5\)。 → 正解：拆开平方得 \(3 - k = \pm 5\)，完整写出 \(k = -2\) 或 \(k = 8\)。（口诀：遇 \((a - k)^2 = c\)（\(c > 0\)）必须出现 \(\pm\) 两个解，除非题干额外注明 \(k > 0\)。）

### 考前 60 秒速记
- 右手定则：四指从 \(+x\) 轴转向 \(+y\) 轴，大拇指指向 \(+z\) 轴。
- \(x\) 轴上 \(y=0, z=0\)；\(xy\) 平面上 \(z=0\)；点 \((x_0, y_0, z_0)\) 到 \(x\) 轴距离 \(\sqrt{y_0^2+z_0^2}\)，到 \(xy\) 面距离 \(|z_0|\)。
- 空间两点距离公式：\(AB = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}\)；列等距方程先平方去根号。

### 教材原文溯源
- [高数三 高三下 P108–111] **右手空间直角坐标系与空间距离公式**：依据右手定则建立三维直角坐标系，掌握空间点在坐标轴与坐标平面上的坐标特征，并由长方体对角线与毕氏定理推得空间两点距离及点到轴/面距离公式。

---
## 35.2 空间向量几何（高三下 P112–118）
### 学习目标
- 规范使用教材下划线向量记号 \(\underline{a} = x\underline{i} + y\underline{j} + z\underline{k} = \begin{pmatrix} x \\ y \\ z \end{pmatrix}\)，并能严格区分点坐标与列向量
- 熟练求任意非零向量的模长、同向单位向量 \(\hat{\underline{a}} = \frac{\underline{a}}{|\underline{a}|}\)、反向定长向量及两点向量 \(\overrightarrow{PQ} = \overrightarrow{OQ} - \overrightarrow{OP}\)
- 掌握线段内分与外分定比公式、中点公式，并能利用 \(\overrightarrow{AB} = k\overrightarrow{AC}\) 证明三点共线或求共线参数

### 核心概念与本质
#### 空间向量的记号规范、基向量与单位向量 (高三下 P112–115)
2025 版教材一律使用**小写斜体加下划线**表示单字母向量（如 \(\underline{a}, \underline{b}, \underline{u}, \underline{v}, \underline{n}\)，零向量记为 \(\underline{0}\)），大写双字母加箭头表示有向线段 \(\overrightarrow{AB}\)。（注：其他参考书或物理中常见的粗体 \(\mathbf{a}\) 或箭头 \(\vec{a}\) 与教材 \(\underline{a}\) 完全等价。）
沿正 \(x, y, z\) 轴方向的标准单位基向量记为 \(\underline{i} = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}\)、\(\underline{j} = \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}\)、\(\underline{k} = \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}\)。原点 \(O\) 到点 \(P(x, y, z)\) 的位置向量写成 \(\overrightarrow{OP} = x\underline{i} + y\underline{j} + z\underline{k} = \begin{pmatrix} x \\ y \\ z \end{pmatrix}\)。教材全章不用横排 \((x, y, z)\) 表示向量，以与空间点明确区分。
非零向量 \(\underline{a}\) 的大小为 \(|\underline{a}| = \sqrt{x^2 + y^2 + z^2}\)，数乘性质为 \(|t\underline{a}| = |t||\underline{a}|\)。与 \(\underline{a}\) 同方向的单位向量记作 \(\hat{\underline{a}} = \frac{\underline{a}}{|\underline{a}|}\)；若求与 \(\underline{a}\) **反方向**且长度为 \(L\) 的向量，则直接写为 \(-L\hat{\underline{a}} = -\frac{L}{|\underline{a}|}\underline{a}\)。
> **核心提炼**：两点向量永远是“终点减起点”：\(\overrightarrow{PQ} = \overrightarrow{OQ} - \overrightarrow{OP}\)；求定长反向向量别忘乘负号！

#### 空间分比公式（内分/外分）与三点共线判定 (高三下 P116–118)
若点 \(P\) **内分**线段 \(AB\) 成比 \(AP : PB = m : n\)（\(m, n > 0\)），则其位置向量为：**\(\overrightarrow{OP} = \frac{m\overrightarrow{OB} + n\overrightarrow{OA}}{m + n}\)**。口诀仍是交叉相乘：“近 \(A\) 端比例 \(m\) 乘远端 \(\overrightarrow{OB}\)，近 \(B\) 端比例 \(n\) 乘远端 \(\overrightarrow{OA}\)”。取 \(m = n = 1\) 即得中点公式 \(\overrightarrow{OM} = \frac{\overrightarrow{OA} + \overrightarrow{OB}}{2}\)。
当点 \(Q\) **外分**线段 \(AB\) 成 \(AQ : QB = m : n\)（\(m \ne n\)）时，只需把内分公式中的 \(n\) 替换为 \(-n\)，即得：**\(\overrightarrow{OQ} = \frac{m\overrightarrow{OB} - n\overrightarrow{OA}}{m - n}\)**（若 \(m > n\) 则 \(Q\) 在 \(B\) 的外侧延长线上；若 \(m < n\) 则在 \(A\) 的外侧反向延长线上）。
判定空间三点 \(A, B, C\) 共线的标准方法：检验是否存在常数 \(k \ne 0\) 使 \(\overrightarrow{AB} = k\overrightarrow{AC}\)（即两向量的 \(x, y, z\) 分量对应成比例）。
> **核心提炼**：遇到“求外分比或三点共线且求点在线段内外位置”时，统一设内分比 \(k : 1\)，若算得 \(k > 0\) 为内分、\(k < 0\) 为外分！

#### 空间向量几何常见题型触发器速查表（35.2） (高三下 P112–118)
读到以下题干指令时，立刻套用对应的向量表达式：
> **核心提炼**：证明“\(A, B, C\) 三点共线”，核心只有两句话：① \(\overrightarrow{AB} = k\overrightarrow{AC}\) 故两向量平行；② 又有公共点 \(A\)，所以 \(A, B, C\) 三点共线。

### 必背公式与方程式
- **空间向量模长、单位向量与两点向量** (高三下 P113–115)：`空间向量的模等于三坐标平方和开方；同向单位向量为原向量除以模长；两点向量等于终点位置向量减去起点位置向量。` — 条件：\(\underline{a} = x\underline{i} + y\underline{j} + z\underline{k}\)，\(P, Q\) 为空间任意两点。
- **空间线段定比分点公式（内分与外分）** (高三下 P116–117)：`点 P 分线段 AB 为 AP:PB = m:n 时的内分与外分位置向量公式。` — 条件：\(m, n > 0\)；中点公式为内分特例 \(m = n = 1\)，即 \(\overrightarrow{OM} = \frac{\overrightarrow{OA} + \overrightarrow{OB}}{2}\)。

### 高频陷阱与避坑指南
- **误区一：分比公式交叉权重写反，或外分公式符号未保持一致**：错解「已知 \(AP : PB = 1 : 2\)（内分），错算成 \(\overrightarrow{OP} = \frac{1\cdot\overrightarrow{OA} + 2\cdot\overrightarrow{OB}}{3}\)；或者外分 \(1 : 3\) 时写成 \(\frac{\overrightarrow{OB} - 3\overrightarrow{OA}}{3 - 1}\)。」→ 病因：若 \(AP\) 只有 1 份、\(PB\) 有 2 份，点 \(P\) 必须更靠近 \(A\)，因此 \(\overrightarrow{OA}\) 的权重应是 \(2\) 而非 \(1\)；外分分子 \(\overrightarrow{OB} - 3\overrightarrow{OA}\) 时分母必须同序写成 \(1 - 3 = -2\)。 → 正解：内分 \(AP : PB = m : n\) 固定写 \(\frac{m\overrightarrow{OB} + n\overrightarrow{OA}}{m + n}\)；外分固定写 \(\frac{m\overrightarrow{OB} - n\overrightarrow{OA}}{m - n}\)。（口诀：算完内分点后，用眼估一下它是否更接近比例数值较小的一端！）
- **误区二：把空间点坐标写成列向量，或算 \(\overrightarrow{AB}\) 时写成起点减终点**：错解「已知 \(A(1, -2, 4),\; B(3, 2, 0)\)，把 \(\overrightarrow{AB}\) 错算成 \(A - B = \begin{pmatrix} -2 \\ -4 \\ 4 \end{pmatrix}\)。」→ 病因：\(\overrightarrow{AB}\) 是从 \(A\) 指向 \(B\) 的位移，由三角形法则 \(\overrightarrow{OA} + \overrightarrow{AB} = \overrightarrow{OB} \implies \overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA}\)。 → 正解：永远用“终点坐标减去起点坐标”：\(\overrightarrow{AB} = \begin{pmatrix} 3-1 \\ 2-(-2) \\ 0-4 \end{pmatrix} = \begin{pmatrix} 2 \\ 4 \\ -4 \end{pmatrix}\)。（口诀：用心算复核：起点 \(A\) 加上算出的 \(\overrightarrow{AB}\) 是否恰好回到终点 \(B\)？）

### 考前 60 秒速记
- 教材用小写下划线 \(\underline{a} = x\underline{i} + y\underline{j} + z\underline{k} = \begin{pmatrix} x \\ y \\ z \end{pmatrix}\) 表示向量；点用横排 \(P(x, y, z)\)。
- 同向单位向量 \(\hat{\underline{a}} = \frac{\underline{a}}{|\underline{a}|}\)；两点向量 \(\overrightarrow{PQ} = \overrightarrow{OQ} - \overrightarrow{OP}\)。
- 内分 \(\frac{m\overrightarrow{OB}+n\overrightarrow{OA}}{m+n}\)，外分 \(\frac{m\overrightarrow{OB}-n\overrightarrow{OA}}{m-n}\)；三点共线 \(\iff \overrightarrow{AB} = k\overrightarrow{AC}\)。

### 教材原文溯源
- [高数三 高三下 P112–118] **空间向量表示、单位向量、分比公式与三点共线**：规范空间向量的基向量 \(\underline{i}, \underline{j}, \underline{k}\) 与列向量表示，掌握单位向量、两点向量 \(\overrightarrow{PQ} = \overrightarrow{OQ} - \overrightarrow{OP}\)、线段内分与外分公式及三点共线判定。

---
## 35.3 向量的内积（高三下 P118–127）
### 学习目标
- 熟练计算两向量的内积 \(\underline{a}\cdot\underline{b} = a_1 b_1 + a_2 b_2 + a_3 b_3\)，并运用内积分配律展开模长平方 \(|\underline{a}\pm\underline{b}|^2\)
- 掌握夹角公式 \(\cos\theta = \frac{\underline{a}\cdot\underline{b}}{|\underline{a}||\underline{b}|}\)（\(0^\circ \le \theta \le 180^\circ\)，角度制保留两位小数），且懂得先平移使两向量起点重合
- 熟练运用垂直条件 \(\underline{a}\cdot\underline{b} = 0\)、投影向量 \(\operatorname{proj}_{\underline{u}}\underline{a} = \frac{\underline{a}\cdot\underline{u}}{|\underline{u}|^2}\underline{u}\)（及投影长度）与功 \(W = \overrightarrow{F}\cdot\underline{d}\)

### 核心概念与本质
#### 内积的代数与几何双定义（结果为纯量） (高三下 P118–120)
设 \(\underline{a} = a_1\underline{i}+a_2\underline{j}+a_3\underline{k}\) 与 \(\underline{b} = b_1\underline{i}+b_2\underline{j}+b_3\underline{k}\)，两向量的内积（inner product）是一个**纯量**（实数），定义为：**\(\underline{a}\cdot\underline{b} = a_1 b_1 + a_2 b_2 + a_3 b_3\)**。对标准基向量有 \(\underline{i}\cdot\underline{i} = \underline{j}\cdot\underline{j} = \underline{k}\cdot\underline{k} = 1\)，不同基向量两两内积均为 \(0\)。
由三角形余弦定理推得内积的几何表达：**\(\underline{a}\cdot\underline{b} = |\underline{a}||\underline{b}|\cos\theta\)**，其中 \(\theta\) 为两向量**起点重合**时的夹角，范围严格为 \(0^\circ \le \theta \le 180^\circ\)。全章夹角统一采用**角度制（\(^\circ\)）**，非特殊角保留两位小数。
内积满足交换律（\(\underline{a}\cdot\underline{b}=\underline{b}\cdot\underline{a}\)）、数乘结合律、分配律，且有极其好用的模长平方桥接公式：**\(\underline{a}\cdot\underline{a} = |\underline{a}|^2\)**，由此可展开 \(|\underline{a} \pm \underline{b}|^2 = |\underline{a}|^2 \pm 2\underline{a}\cdot\underline{b} + |\underline{b}|^2\)。
> **核心提炼**：求三角形或封闭图形中两向量夹角（如 \(\overrightarrow{AB}\) 与 \(\overrightarrow{BC}\)），必须先平移让起点重合——\(\overrightarrow{AB}\) 与 \(\overrightarrow{BC}\) 的夹角是 \(B\) 处的外角 \(180^\circ - \angle B\)！

#### 垂直/平行判别、向量投影 \(\operatorname{proj}_{\underline{u}}\underline{a}\) 与功 (高三下 P121–125)
对非零向量 \(\underline{a}, \underline{b}\)：当 \(\theta = 90^\circ\) 时 \(\cos 90^\circ = 0\)，故 **\(\underline{a} \perp \underline{b} \iff \underline{a}\cdot\underline{b} = 0\)**；当 \(\theta = 0^\circ\) 或 \(180^\circ\) 时，**\(\underline{a} // \underline{b} \iff \underline{a}\cdot\underline{b} = \pm |\underline{a}||\underline{b}|\)**（正号同向、负号反向）。
将向量 \(\underline{a}\) 正交分解为平行于 \(\underline{u}\) 与垂直于 \(\underline{u}\) 两部分，即推得 \(\underline{a}\) 在非零向量 \(\underline{u}\) 方向上的**投影向量**：**\(\operatorname{proj}_{\underline{u}}\underline{a} = \frac{\underline{a}\cdot\underline{u}}{|\underline{u}|^2}\underline{u}\)**。若题问仅要求“投影的长度”（如教材习题 35.3 Q11），则取绝对值模长：**\(|\operatorname{proj}_{\underline{u}}\underline{a}| = \frac{|\underline{a}\cdot\underline{u}|}{|\underline{u}|}\)**。
物理应用：恒力 \(\overrightarrow{F}\)（单位：\(\text{N}\)）沿位移 \(\underline{d}\)（单位：\(\text{m}\)）所做的功为纯量 **\(W = \overrightarrow{F}\cdot\underline{d} = |\overrightarrow{F}||\underline{d}|\cos\theta\)**（单位：焦耳 \(\text{J}\)）。
> **核心提炼**：盯紧投影下标！\(\operatorname{proj}_{\underline{u}}\underline{a}\) 是在 \(\underline{u}\) 方向上的投影，所以分母 \(|\underline{u}|^2\) 与外侧向量 \(\underline{u}\) 都是下标那个向量！

#### 内积四大高频考向触发器速查表（35.3） (高三下 P118–127)
看见以下关键词时，立即对应最简内积公式：
> **核心提炼**：求 \(|\underline{a} + \underline{b}|\) 或 \(|2\underline{a} - 3\underline{b}|\) 没有分量时，永远是“先平方、用内积展开、最后开根号”！

### 必背公式与方程式
- **向量内积定义、夹角公式与正交条件** (高三下 P118–122)：`两向量的内积等于对应分量乘积之和，也等于两模长之积乘以夹角余弦；非零两向量垂直当且仅当内积为零。` — 条件：\(\underline{a}, \underline{b}\) 为非零空间向量；夹角 \(\theta\) 在起点重合时量取，范围 \(0^\circ \le \theta \le 180^\circ\)。
- **向量投影、投影长度与物理做功公式** (高三下 P123–125)：`向量 a 在向量 u 方向上的投影为内积除以 u 模长平方再乘以向量 u；恒力做的功等于力向量与位移向量的内积。` — 条件：投影方向向量 \(\underline{u} \ne \underline{0}\)；做功单位为 \(\text{J}\)（力 \(\text{N}\)，位移 \(\text{m}\)）。

### 高频陷阱与避坑指南
- **误区一：计算 \(\overrightarrow{AB}\cdot\overrightarrow{BC}\) 未先让起点重合，直接代入三角形内角**：错解「在边长为 \(2\) 的等边三角形 \(ABC\) 中，算 \(\overrightarrow{AB}\cdot\overrightarrow{BC} = 2 \times 2 \times \cos 60^\circ = 2\)。」→ 病因：\(\overrightarrow{AB}\) 指向 \(B\)，而 \(\overrightarrow{BC}\) 从 \(B\) 出发，两向量首尾相接！把 \(\overrightarrow{AB}\) 平移至从 \(B\) 出发后，它与 \(\overrightarrow{BC}\) 的夹角是外角 \(180^\circ - 60^\circ = 120^\circ\)。 → 正解：夹角取 \(120^\circ\)，故 \(\overrightarrow{AB}\cdot\overrightarrow{BC} = 2 \times 2 \times \cos 120^\circ = -2\)（或先改写 \(\overrightarrow{AB} = -\overrightarrow{BA}\) 再算 \(-\overrightarrow{BA}\cdot\overrightarrow{BC}\)）。（口诀：算几何图形中两有向线段内积前，先圈出两向量起点字母是否相同！若首尾相接，夹角必取补角 \(180^\circ - \theta_{\mathrm{in}}\)（内角补角）。）
- **误区二：套用投影公式把分母忘平方或把下标 \(\underline{u}\) 与 \(\underline{a}\) 搞反**：错解「求 \(\underline{b}\) 在 \(\underline{a}\) 方向上的投影 \(\operatorname{proj}_{\underline{a}}\underline{b}\) 时，错写成 \(\frac{\underline{a}\cdot\underline{b}}{|\underline{a}|}\underline{a}\) 或错乘上 \(\underline{b}\)。」→ 病因：单位方向向量 \(\hat{\underline{a}} = \frac{\underline{a}}{|\underline{a}|}\) 已经有一个 \(|\underline{a}|\)，标量投影 \(\frac{\underline{a}\cdot\underline{b}}{|\underline{a}|}\) 再乘以单位向量 \(\frac{\underline{a}}{|\underline{a}|}\)，分母合并必为 \(|\underline{a}|^2\)！ → 正解：拆成两步最不容易错：① 单位化方向向量 \(\hat{\underline{a}} = \frac{\underline{a}}{|\underline{a}|}\)；② 投影向量 \(= (\underline{b}\cdot\hat{\underline{a}})\hat{\underline{a}} = \frac{\underline{b}\cdot\underline{a}}{|\underline{a}|^2}\underline{a}\)。（口诀：记住“方向在谁身上，分母平方与末尾向量就是谁”！）

### 考前 60 秒速记
- \(\underline{a}\cdot\underline{b} = a_1 b_1 + a_2 b_2 + a_3 b_3 = |\underline{a}||\underline{b}|\cos\theta\)（纯量！夹角 \(0^\circ \le \theta \le 180^\circ\)，起点必重合）。
- 垂直 \(\iff \underline{a}\cdot\underline{b} = 0\)；展开 \(|\underline{a} \pm \underline{b}|^2 = |\underline{a}|^2 \pm 2(\underline{a}\cdot\underline{b}) + |\underline{b}|^2\)。
- 投影向量 \(\operatorname{proj}_{\underline{u}}\underline{a} = \frac{\underline{a}\cdot\underline{u}}{|\underline{u}|^2}\underline{u}\)；投影长度 \(\frac{|\underline{a}\cdot\underline{u}|}{|\underline{u}|}\)；功 \(W = \overrightarrow{F}\cdot\underline{d}\)。

### 教材原文溯源
- [高数三 高三下 P118–127] **向量的内积（夹角、垂直、投影与功）**：定义空间向量内积 \(\underline{a}\cdot\underline{b} = a_1 b_1 + a_2 b_2 + a_3 b_3 = |\underline{a}||\underline{b}|\cos\theta\)，解决角度制夹角（保留两位小数）、正交垂直判别、向量投影 \(\operatorname{proj}_{\underline{u}}\underline{a}\) 及恒力做功 \(W = \overrightarrow{F}\cdot\underline{d}\)。

---
## 35.4 向量的外积（高三下 P127–132）
### 学习目标
- 熟练使用三阶行列式计算两空间向量的外积 \(\underline{a}\times\underline{b}\)，并能利用内积为零检验正交性
- 掌握外积反交换律 \(\underline{b}\times\underline{a} = -\underline{a}\times\underline{b}\)、基向量循环表与外积判平行 \(\underline{a}\times\underline{b} = \underline{0}\)
- 应用 \(|\underline{a}\times\underline{b}| = |\underline{a}||\underline{b}|\sin\theta\) 计算邻边平行四边形面积 \(|\overrightarrow{AB}\times\overrightarrow{AD}|\) 与三角形面积 \(\frac{1}{2}|\overrightarrow{AB}\times\overrightarrow{AC}|\)

### 核心概念与本质
#### 外积的三阶行列式定义与右手定则方向 (高三下 P127–130)
两个空间向量 \(\underline{a} = a_1\underline{i}+a_2\underline{j}+a_3\underline{k}\) 与 \(\underline{b} = b_1\underline{i}+b_2\underline{j}+b_3\underline{k}\) 的外积 \(\underline{a}\times\underline{b}\) 是一个**向量**（而非纯量！），通过三阶行列式第一行展开定义为：\(\underline{a}\times\underline{b} = \begin{vmatrix} \underline{i} & \underline{j} & \underline{k} \\ a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \end{vmatrix} = \begin{vmatrix} a_2 & a_3 \\ b_2 & b_3 \end{vmatrix}\underline{i} - \begin{vmatrix} a_1 & a_3 \\ b_1 & b_3 \end{vmatrix}\underline{j} + \begin{vmatrix} a_1 & a_2 \\ b_1 & b_2 \end{vmatrix}\underline{k}\)。
由 \(\underline{a}\cdot(\underline{a}\times\underline{b}) = 0\) 与 \(\underline{b}\cdot(\underline{a}\times\underline{b}) = 0\) 可知，**\(\underline{a}\times\underline{b}\) 同时垂直于 \(\underline{a}\) 与 \(\underline{b}\)**，其方向符合**右手定则**：右手四指从 \(\underline{a}\) 沿小于 \(180^\circ\) 的角弯向 \(\underline{b}\)，大拇指所指即 \(\underline{a}\times\underline{b}\) 的方向。
标准基向量外积遵循顺时针循环：\(\underline{i}\times\underline{j} = \underline{k}\)，\(\underline{j}\times\underline{k} = \underline{i}\)，\(\underline{k}\times\underline{i} = \underline{j}\)；逆序取负号（如 \(\underline{j}\times\underline{i} = -\underline{k}\)）；自身外积为零向量（\(\underline{i}\times\underline{i} = \underline{0}\)）。
> **核心提炼**：外积算完立刻心算一个内积检验：把算出的 \(\underline{a}\times\underline{b}\) 和原向量 \(\underline{a}\) 点乘，若不等于 \(0\)，必定算错符号或行列式！

#### 反交换律、外积模长 \(|\underline{a}\times\underline{b}|\) 与几何面积 (高三下 P128–132)
外积代数性质：**反交换律 \(\underline{b}\times\underline{a} = -(\underline{a}\times\underline{b})\)**、\(\underline{a}\times\underline{a} = \underline{0}\)、分配律 \(\underline{a}\times(\underline{b}+\underline{c}) = \underline{a}\times\underline{b}+\underline{a}\times\underline{c}\) 与数乘结合律。注意：**外积一般不满足结合律**（即 \((\underline{a}\times\underline{b})\times\underline{c} \ne \underline{a}\times(\underline{b}\times\underline{c})\)）。
由拉格朗日恒等式 \(|\underline{a}\times\underline{b}|^2 + (\underline{a}\cdot\underline{b})^2 = |\underline{a}|^2|\underline{b}|^2\) 结合 \(0^\circ \le \theta \le 180^\circ\)（\(\sin\theta \ge 0\)），推得外积模长公式：**\(|\underline{a}\times\underline{b}| = |\underline{a}||\underline{b}|\sin\theta\)**。从而非零两向量平行当且仅当 **\(\underline{a}\times\underline{b} = \underline{0}\)**。
面积应用：以 \(\overrightarrow{OA}\) 与 \(\overrightarrow{OB}\) 为邻边的平行四边形 \(OACB\) 面积为 **\(|\overrightarrow{OA}\times\overrightarrow{OB}|\)**；以 \(\overrightarrow{AB}\) 与 \(\overrightarrow{AC}\) 为邻边的 \(\triangle ABC\) 面积为其一半，即 **\(\frac{1}{2}|\overrightarrow{AB}\times\overrightarrow{AC}|\)**。
> **核心提炼**：求平行四边形 \(PQRS\) 面积，务必用**共起点两条邻边**（如 \(\overrightarrow{PQ}\) 与 \(\overrightarrow{PS}\)，或 \(\overrightarrow{QP}\) 与 \(\overrightarrow{QR}\)）作外积取模，绝不能拿对边或任意不共面向量乱乘！

#### 向量的内积 vs 外积全面对比速查表（35.4） (高三下 P118–132)
考试高频混淆“内积”与“外积”的结果类型、交换性与几何判别，对照下表一眼厘清：
> **核心提炼**：记住最简口诀：内积零是**垂直**（\(\cos 90^\circ = 0\)），外积零是**平行**（\(\sin 0^\circ = 0\)）！

### 必背公式与方程式
- **向量外积的三阶行列式定义与反交换律** (高三下 P127–128)：`两向量的外积由三阶行列式第一行按代数余子式展开定义，调换相乘顺序结果变为相反向量。` — 条件：适用于三维空间向量 \(\underline{a}, \underline{b}\)；外积向量同时垂直于 \(\underline{a}\) 与 \(\underline{b}\)。
- **外积大小、平行四边形面积与三角形面积** (高三下 P130–131)：`外积的模等于两向量模长积乘以夹角正弦，几何上等于以两向量为邻边的平行四边形面积；三角形面积为其一半。` — 条件：夹角 \(0^\circ \le \theta \le 180^\circ\)；面积计算中的两向量必须是从同一顶点出发的两条邻边。

### 高频陷阱与避坑指南
- **误区一：展开三阶行列式求外积时漏掉 \(\underline{j}\) 分量前面的负号**：错解「计算 \(\underline{a}\times\underline{b}\) 时直接把中间项写成 \(+\begin{vmatrix} a_1 & a_3 \\ b_1 & b_3 \end{vmatrix}\underline{j}\)。」→ 病因：\(\underline{j}\) 位于行列式第 1 行第 2 列，代数余子式符号因子 \((-1)^{1+2} = -1\)，不加负号会导致算出的向量根本不垂直于 \(\underline{a}, \underline{b}\)。 → 正解：展开式中间固定写负号：\((a_2 b_3 - a_3 b_2)\underline{i} - (a_1 b_3 - a_3 b_1)\underline{j} + (a_1 b_2 - a_2 b_1)\underline{k}\)。（口诀：每次算完外积用 3 秒钟心算：结果与第一个向量 \(\underline{a}\) 的点乘和是否为 \(0\)？只要不是 \(0\)，马上重点复查 \(\underline{j}\) 分量的正负号！）
- **误区二：求三角形面积忘记乘 \(\frac{1}{2}\)，或随意用两条不对接的边算外积**：错解「算 \(\triangle ABC\) 面积直接答 \(|\overrightarrow{AB}\times\overrightarrow{AC}|\)；或求平行四边形 \(PQRS\) 面积用 \(\overrightarrow{PQ}\times\overrightarrow{RS}\)。」→ 病因：\(\overrightarrow{PQ}\) 与 \(\overrightarrow{RS}\) 是平行的对边，外积直接为 \(\underline{0}\)；而外积模长给出的是平行四边形面积而非三角形面积。 → 正解：平行四边形取邻边 \(\overrightarrow{PQ}\times\overrightarrow{PS}\)（或 \(\overrightarrow{QP}\times\overrightarrow{QR}\)）取模；三角形取 \(\frac{1}{2}|\overrightarrow{AB}\times\overrightarrow{AC}|\)。（口诀：先在草稿纸画个小四边形标上 \(P-Q-R-S\) 顺时针顺序，确认挑出的两条边共顶点且不平行！）

### 考前 60 秒速记
- 外积 \(\underline{a}\times\underline{b}\) 是同时垂直于 \(\underline{a}\) 与 \(\underline{b}\) 的**向量**，算完立刻点乘原向量验正交；\(\underline{j}\) 项带负号！
- \(\underline{b}\times\underline{a} = -(\underline{a}\times\underline{b})\)；\(\underline{a} // \underline{b} \iff \underline{a}\times\underline{b} = \underline{0}\)。
- 平行四边形面积 \(|\overrightarrow{PQ}\times\overrightarrow{PS}|\)；三角形面积 \(\frac{1}{2}|\overrightarrow{AB}\times\overrightarrow{AC}|\)。

### 教材原文溯源
- [高数三 高三下 P127–132] **向量的外积（三阶行列式、右手定则与面积）**：利用三阶行列式定义向量外积 \(\underline{a}\times\underline{b}\)，掌握其同时垂直于两向量、反交换律、右手定则、外积为零判平行，以及平行四边形面积 \(|\overrightarrow{PQ}\times\overrightarrow{PS}|\) 与三角形面积公式。

---
## 35.5 空间中的直线与平面方程式（高三下 P132–145）
### 学习目标
- 能由“定点 \(P_0\) + 方向向量 \(\underline{v}\)”写出空间直线的参数方程式与消参对称式（注意零分量不可作分母），并判定点是否在线上
- 掌握平面法向量 \(\underline{n}\) 与标量方程 \(ax + by + cz = d\)，能熟练求解点法式、不共线三点平面与“一线一点”平面
- 掌握平面平行/垂直判别、直线与平面交点、三平面交点、四点共面检验，以及教材标准“消元设参法”求两平面交线

### 核心概念与本质
#### 空间直线的参数方程式与消参对称式 (高三下 P132–137)
过空间定点 \(P_0(x_0, y_0, z_0)\) 且平行于非零**方向向量** \(\underline{v} = \begin{pmatrix} v_1 \\ v_2 \\ v_3 \end{pmatrix}\) 的直线 \(L\)，其上任一点 \(P(x, y, z)\) 满足 \(\overrightarrow{P_0 P} = t\underline{v}\)（\(t \in \boldsymbol{R}\) 为参数），从而得直线**参数方程式**：\(\begin{cases} x = x_0 + t v_1 \\ y = y_0 + t v_2 \\ z = z_0 + t v_3 \end{cases}\)。**注意直线的参数式不是唯一的**（更换起点或将方向向量放缩均可）。
当且仅当三个分量 \(v_1, v_2, v_3\) **都不等于 \(0\)** 时，消去参数 \(t\) 得对称式：\(\frac{x - x_0}{v_1} = \frac{y - y_0}{v_2} = \frac{z - z_0}{v_3}\)。若某分量为 \(0\)（如 \(v_2 = 0\)），则**绝不能除以 \(0\)**，须保留参数式或联立 \(y = y_0\)。
判定点 \(Q\) 是否在直线 \(L\) 上有两种教材标准方法：法一把 \(Q\) 坐标代入参数式，检查三个方程解出的参数 \(t\) 是否完全一致；法二检验向量 \(\overrightarrow{P_0 Q} // \underline{v}\)。
> **核心提炼**：从对称式读取方向向量前，务必先确认分子 \(x, y, z\) 的系数全部是 \(+1\)！例如 \(\frac{2 - y}{3}\) 必须改写为 \(\frac{y - 2}{-3}\)，方向分量是 \(-3\) 而非 \(+3\)！

#### 空间平面方程 \(ax + by + cz = d\)、线面位置与交线消元法 (高三下 P137–145)
垂直于平面内所有直线的非零向量称为**法向量** \(\underline{n} = \begin{pmatrix} a \\ b \\ c \end{pmatrix}\)。由 \(\underline{n}\cdot\overrightarrow{P_0 P} = 0\) 得平面点法式 \(a(x - x_0) + b(y - y_0) + c(z - z_0) = 0\)，整理为标量形式 **\(ax + by + cz = d\)**（其中 \(a, b, c\) 不全为 \(0\)，且直接给出法向量 \(\underline{n} = \begin{pmatrix} a \\ b \\ c \end{pmatrix}\)）。特殊平面如 \(xy\) 平面 \(z = 0\)，平行于 \(xz\) 平面为 \(y = d\)。
求平面法向量的两大几何途径：① **过不共线三点 \(A, B, C\)**：取 \(\underline{n} = \overrightarrow{AB}\times\overrightarrow{AC}\)；② **含直线 \(L\) 及线外一点 \(P\)**：在 \(L\) 上任取一点 \(Q\)（如令 \(t=0\)），取 \(\underline{n} = \underline{v}\times\overrightarrow{QP}\)。位置判别：两平面平行 \(\iff \underline{n}_1 // \underline{n}_2\)（分量成比例）；两平面垂直 \(\iff \underline{n}_1\cdot\underline{n}_2 = 0\)。
交点、交线与共面标准动作（严守 2025 版教材方法）：① **线面交点**：将直线转为参数式代入平面解出 \(t\)；② **两平面交线**：联立两平面方程消去一个未知数（如消去 \(x\)），再设 \(z = t\) 写出参数式（教材不用 \(\underline{n}_1\times\underline{n}_2\)）；③ **三平面交点**：联立三元一次方程组；④ **四点共面**：由三点定平面，再代入第四点检验是否满足。（注：本册不教点面距、异面直线距、线面角、二面角及截距式。）
> **核心提炼**：求直线或平面位置关系时，先在草稿纸画个“小矢量箭头”：方向向量 \(\underline{v}\) 沿线躺着，法向量 \(\underline{n}\) 垂直平面立着——线面平行时两人反而垂直（\(\underline{v}\cdot\underline{n}=0\)）！

#### 空间直线与平面题型 → 第一步动作触发器速查表（35.5） (高三下 P132–145)
遇到空间线面综合大题时，按题干构型立刻锁定法向量/方向向量来源：
> **核心提炼**：消元设参法求两平面交线极稳：先消去一个未知数得二元关系，再令 \(z = t\)（若系数合适亦可设 \(y = t\)），最后代回另一平面求其余两坐标！

### 必背公式与方程式
- **空间直线参数方程式与消参对称式** (高三下 P133–134)：`过定点 P₀ 且方向向量为 v 的直线参数方程及三方向分量皆非零时的对称式。` — 条件：方向向量 \(\underline{v} = (v_1, v_2, v_3)^T \ne \underline{0}\)；对称式仅在 \(v_1, v_2, v_3\) 全不为 \(0\) 时成立。
- **空间平面点法式与标量方程式** (高三下 P138–141)：`过定点 P₀ 且法向量为 n = (a, b, c)ᵀ 的平面方程式。` — 条件：法向量 \(\underline{n} = (a, b, c)^T \ne \underline{0}\)（即 \(a, b, c\) 不全为 \(0\)）。

### 高频陷阱与避坑指南
- **误区一：方向向量含零分量强写对称式，或分子符号倒置未先化为 \(+1\)**：错解「过点 \((1, 2, 3)\) 方向向量 \((2, 0, -1)^T\) 写成 \(\frac{x-1}{2} = \frac{y-2}{0} = \frac{z-3}{-1}\)；或从 \(\frac{2-y}{1}\) 直接读取方向分量为 \(+1\)。」→ 病因：数学中分母绝不能为 \(0\)；且对称式 \(\frac{y-y_0}{v_2}\) 要求分子必须是 \(+y\) 减常数。 → 正解：遇零分量保留参数式 \(x = 1 + 2t,\; y = 2,\; z = 3 - t\)；遇 \(\frac{2 - y}{1}\) 先上下同乘 \(-1\) 改写为 \(\frac{y - 2}{-1}\) 再读方向分量 \(-1\)。（口诀：每次读对称式前，把三个分子上的 \(x, y, z\) 前系数圈出来，确认全部为 \(+1\) 才读分母！）
- **误区二：把“直线方向向量”和“平面法向量”的垂直平行关系彻底弄反**：错解「题目求“过点 \(P\) 且平行于已知平面 \(2x - y + 3z = 4\) 的直线”或求“线面平行条件”时，误令 \(\underline{v} // \underline{n}\)。」→ 病因：平面法向量 \(\underline{n}\) 本身就**垂直于**该平面！因此直线**垂直于**平面时才 \(\underline{v} // \underline{n}\)；直线**平行于**平面时，\(\underline{v}\) 反而是垂直于 \(\underline{n}\)（即 \(\underline{v}\cdot\underline{n} = 0\)）。 → 正解：垂直平面找方向向量直接取 \(\underline{v} = \underline{n}\)；线面平行检验或列式用 \(\underline{v}\cdot\underline{n} = 0\)。（口诀：遇到线与面关系，用一支笔垂直立在桌面上当 \(\underline{n}\)，另一支笔当直线 \(\underline{v}\)，比划 1 秒零出错！）

### 考前 60 秒速记
- 直线参数式（不唯一）：\(x=x_0+tv_1,\; y=y_0+tv_2,\; z=z_0+tv_3\)；零分量绝不作对称式分母。
- 平面 \(ax+by+cz=d\) 法向量 \(\underline{n} = (a,b,c)^T\)；三点用 \(\overrightarrow{AB}\times\overrightarrow{AC}\)，线点用 \(\underline{v}\times\overrightarrow{QP}\)。
- 平面平行 \(\underline{n}_1 // \underline{n}_2\)，垂直 \(\underline{n}_1\cdot\underline{n}_2 = 0\)；两平面交线用消元后设 \(z = t\) 求参数式。

### 教材原文溯源
- [高数三 高三下 P132–145] **空间直线的参数与对称式及平面标量方程**：由方向向量建立直线参数方程式与消参对称式（方向分量非零），由法向量建立平面方程 \(ax+by+cz=d\)，覆盖三点/线点定平面、平行垂直判定、线面交点、四点共面及消元设参法求两平面交线。
