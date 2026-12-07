# 数学 第35章：空间向量

- **教材出处**：《马来西亚华文独中教科书 · 高级数学（高三下册）》（2025年版）第35章（`sm3-advmaths-2025`）
- **考纲编号**：UEC 高级数学（S04/S05纲要）· 高三下册第35章：右手空间直角坐标系与距离公式、空间向量列/基向量表示与分比公式、向量内积（夹角/投影/功）、向量外积（行列式/右手定则/平行四边形面积）、空间直线参数与对称式及平面标量方程（线面交点/两平面消元交线/四点共面）
- **适用大考**：校内预试 (pre_exam)、毕业考 (sem2_final)、UEC 统考 (uec)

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

### 标准解题流
1. **第 1 步 · 区分点与向量并建立右手坐标模型**
   - 执行动作：先看清题干给出的是空间点 \(P(x, y, z)\) 还是向量 \(\underline{a} = \begin{pmatrix} a_1 \\ a_2 \\ a_3 \end{pmatrix}\)；若涉及立体图形（长方体、四面体、三角形），先用 \(\overrightarrow{PQ} = \overrightarrow{OQ} - \overrightarrow{OP}\) 写出所需向量。
   - 核验检查：检查点与向量写法绝不混用，有向线段向量一律“终点减起点”。
2. **第 2 步 · 依目标锁定内积或外积工具**
   - 执行动作：算长度、夹角（角度制保留两位小数）、垂直判别（\(=0\)）、投影或做功，选**内积**；求同时垂直于两向量的法向量、判定平行（\(=\underline{0}\)）或求平行四边形/三角形面积，选**外积**。
   - 核验检查：内积结果必须是纯量（一个实数），外积结果必须是向量；算夹角前确认两向量是否已平移至“起点重合”；算外积确认 \(\underline{j}\) 项已加负号。
3. **第 3 步 · 翻译直线与平面的核心向量（\(\underline{v}\) 与 \(\underline{n}\)）**
   - 执行动作：写直线必找“一点 \(P_0\) + 方向向量 \(\underline{v}\)”，先写出参数式（遇非零分量才消参成对称式）；写平面必找“一点 \(P_0\) + 法向量 \(\underline{n}\)”，三点或线点定平面统一用外积造 \(\underline{n}\)。
   - 核验检查：看清“垂直”与“平行”的反向对应：平面平行 \(\underline{n}_1 // \underline{n}_2\)，平面垂直 \(\underline{n}_1\cdot\underline{n}_2=0\)；但直线平行于平面却是 \(\underline{v}\cdot\underline{n}=0\)！
4. **第 4 步 · 代数联立求交点、交线与共面检验**
   - 执行动作：线面交点把直线参数式代入平面解 \(t\)；两平面交线按教材消元法消去一未知数后再设 \(z = t\)；四点共面先由三点定出平面方程，再代入第四点检验或求参。
   - 核验检查：求出交点、平面方程或参数式后，代回原方程（令 \(t = 0, 1\) 验两平面交线）确认左端等于右端常数。

### 高频题型
- Paper 1 选择题：空间坐标与点到轴距离、分比公式与三点共线、垂直求参、内积外积性质辨析、直线方向向量与平面平行垂直
- Paper 2 基础计算（4–6分）：空间夹角（0.01°）与投影向量、外积求平行四边形/三角形面积、点法式/三点定平面
- Paper 2 综合求解（6–10分）：线点定平面、消元设参法求两平面交线、直线与平面交点、四点共面及长方体/立方体坐标几何综合

### Paper 2 采分要点与扣分红线
- 按照 2025 版教材规范，单字母向量在手写与作答时须带下划线（如 \(\underline{a}, \underline{i}, \underline{j}, \underline{k}\)），向量夹角采用角度制（如 \(45.49^\circ\)），非特殊角保留两位小数。
- 求外积与面积时，务必把三阶行列式 \(\begin{vmatrix} \underline{i} & \underline{j} & \underline{k} \\ a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \end{vmatrix}\) 展开步写出来，即使中间符号算错也可保住公式步骤分。
- 求两平面交线参数式时，按教材“消元设参法”先消去 \(x\)（或 \(y\)），写出两变量的线性关系后再设 \(z = t\)，无需超纲记忆额外公式。

### 推荐复习检索关键词
- **UEC 高数第35章：空间内积投影、外积行列式与面积秒杀**：`空间向量 内积 外积 投影 平行四边形面积 高中数学`
- **空间直线参数方程、平面法向量与消元法求两平面交线**：`空间直线 参数方程 平面方程 法向量 交线`

---
## 35.1 空间直角坐标系（高三下 P108–111）

### 01 考纲与教材锚点
- **教材页码**：高三下 P108–111
- **考纲条目**：右手空间直角坐标系、空间点的坐标表示、坐标轴与坐标平面特征、空间两点距离公式
- **适用大考**：校内预试 (pre_exam)、毕业考 (sem2_final)、UEC 统考 (uec)
- **考频权重**：三维空间起点工具（长方体读坐标与空间距离常在 Paper 1 与解答题首问出现）
- **核心术语**：右手坐标系 (Right-Hand System) · 空间直角坐标系 (3D Rectangular Coordinate System) · 坐标平面 (Coordinate Planes) · 空间两点距离公式 (Distance Formula in Space)
- **前置基础**：
  - 平面直角坐标系与毕氏定理（勾股定理）
  - 长方体顶点、棱、面对角线与体对角线空间结构
- **学习目标**：
  - 掌握右手坐标系定则（四指从正 \(x\) 轴转至正 \(y\) 轴，大拇指指向正 \(z\) 轴），并在长方体中准确读出各顶点坐标
  - 熟记 \(x, y, z\) 三轴与 \(xy, xz, yz\) 三坐标平面上点的坐标为零规律，会求点到坐标轴及坐标面的距离
  - 熟练应用空间两点距离公式 \(AB = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}\) 求解等距点及判断三角形形状

### 02 核心概念、实验与对照表
#### [核心定义] 右手空间直角坐标系与点、轴、面的坐标特征（高三下 P108–110）
在平面直角坐标系（\(x\) 轴与 \(y\) 轴）原点 \(O\) 处作垂直于 \(xy\) 平面的 \(z\) 轴，建立空间直角坐标系。教材采用**右手坐标系**：张开右手，让四指从正 \(x\) 轴向正 \(y\) 轴方向旋转，大拇指所指方向即为正 \(z\) 轴方向。

空间中任意一点 \(P(x, y, z)\) 的坐标由它在 \(xy\) 平面上的投影点 \(Q(x, y, 0)\) 及到 \(xy\) 平面的有向距离 \(z\) 唯一确定（在 \(xy\) 平面上方 \(z > 0\)，下方 \(z < 0\)）。

坐标轴与坐标平面上的特征规律：\(x\) 轴上的点满足 \(y = 0, z = 0\)；\(y\) 轴上 \(x = 0, z = 0\)；\(z\) 轴上 \(x = 0, y = 0\)。而三个坐标平面分别为：\(xy\) 平面 \(z = 0\)、\(xz\) 平面 \(y = 0\)、\(yz\) 平面 \(x = 0\)。

> **核心提炼**：记法口诀：“在哪个坐标轴上，另外两个坐标必为 \(0\)；在哪个坐标平面上，缺的那个字母坐标必为 \(0\)！”

#### [微观本质] 空间两点距离公式与点到坐标轴的距离（高三下 P110–111）
以空间两点 \(A(x_1, y_1, z_1)\) 与 \(B(x_2, y_2, z_2)\) 为体对角线两端点作各棱平行于坐标轴的长方体，三条棱长分别为 \(|x_2-x_1|\)、\(|y_2-y_1|\)、\(|z_2-z_1|\)。连续两次应用毕氏定理，即得空间两点距离公式：\(AB = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}\)。

由该公式立即推得点 \(P(x_0, y_0, z_0)\) 到坐标平面与坐标轴的距离：点 \(P\) 到 \(xy\) 平面（投影 \((x_0, y_0, 0)\)）的距离为 \(|z_0|\)；到 \(x\) 轴（垂足 \((x_0, 0, 0)\)）的距离为 \(\sqrt{y_0^2 + z_0^2}\)（其余各轴、面同理）。

> **核心提炼**：求点 \(P(x_0, y_0, z_0)\) 到某条坐标轴的距离，就是先写出 \(P\) 在该轴上的垂足（保留该轴坐标、其余两坐标置零），再用两点距离公式即得另外两坐标平方和开方！

#### [对比速览] 空间坐标定位与距离特征速查表（35.1）（高三下 P109–111）
快速定位点在特殊几何位置上的坐标形式及到参考元素的距离：

| 几何位置 / 条件 | 点的设法 | 点 P(x₀, y₀, z₀) 到该处距离 |
| --- | --- | --- |
| 原点 \(O\) | \((0, 0, 0)\) | \(\sqrt{x_0^2 + y_0^2 + z_0^2}\) |
| \(x\) 轴 / \(y\) 轴 / \(z\) 轴上 | \((a,0,0) / (0,b,0) / (0,0,c)\) | 到 \(x\) 轴距离 \(= \sqrt{y_0^2 + z_0^2}\) |
| \(xy\) 面 / \(xz\) 面 / \(yz\) 面 | \(z=0\) / \(y=0\) / \(x=0\) | 到 \(xy\) 面距离 \(= \|z_0\|\) |
| 等距条件 \(PA = PB\) | 先设轴上点 \((0,0,z)\) 等 | 列 \(PA^2 = PB^2\) 平方去根号解一次方程 |

> **核心提炼**：只要题目说“在 \(z\) 轴上找一点 \(P\) 使 \(PA = PB\)”，立刻设 \(P(0, 0, z)\) 并列 \(PA^2 = PB^2\)！

### 03 图表说明与必背公式卡
#### 必背公式与方程式
##### 空间两点距离公式（高三下 P110）

$$
AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}
$$

- **文字表述**：空间两点 A(x₁,y₁,z₁) 与 B(x₂,y₂,z₂) 的距离等于三坐标差的平方和的算术平方根。
- **适用条件与单位**：适用于右手空间直角坐标系内任意两点 \(A(x_1,y_1,z_1)\) 与 \(B(x_2,y_2,z_2)\)。
- **考场提醒**：建立等距方程或验证直角三角形 \(AB^2 + AC^2 = BC^2\) 时，直接比较距离平方可省去根号运算。

##### 点到原点与坐标轴的距离公式（高三下 P110, P146）

$$
OP = \sqrt{x_0^2 + y_0^2 + z_0^2}, \qquad d_x = \sqrt{y_0^2 + z_0^2}, \qquad d_y = \sqrt{x_0^2 + z_0^2}, \qquad d_z = \sqrt{x_0^2 + y_0^2}
$$

- **文字表述**：点 P(x₀,y₀,z₀) 到原点的距离为三坐标平方和开方；到某坐标轴的距离等于其余两坐标平方和开方。
- **适用条件与单位**：其中 \(d_x, d_y, d_z\) 分别表示点 \(P(x_0, y_0, z_0)\) 到 \(x\) 轴、\(y\) 轴、\(z\) 轴的距离。
- **考场提醒**：点到三个坐标平面 \(xy, xz, yz\) 的距离则分别直接等于 \(|z_0|, |y_0|, |x_0|\)。

### 04 高频陷阱与避坑辨析
#### 误区一：混淆点到坐标轴距离与点到坐标平面距离
- **典型错解**：求点 \(P(-3, 4, -5)\) 到 \(y\) 轴的距离时写成 \(|4| = 4\)；或到 \(xz\) 平面的距离写成 \(\sqrt{(-3)^2 + (-5)^2}\)。
- **病因诊断**：点到 \(y\) 轴的垂足是 \((0, 4, 0)\)，需要计算 \(y\) 以外另外两个坐标的平方和开方；而到 \(xz\) 平面的垂足是 \((-3, 0, -5)\)，只需要看缺掉的 \(y\) 坐标绝对值。
- **正解规范**：点 \(P(-3, 4, -5)\) 到 \(xz\) 平面距离为 \(|4| = 4\)；到 \(y\) 轴距离为 \(\sqrt{(-3)^2 + (-5)^2} = \sqrt{34}\)。
- **自检口诀**：每次先在草稿纸写出“垂足坐标”，用两点距离公式一算即零失误！

#### 误区二：含负坐标减法漏括号或求距离参数时丢掉负解
- **典型错解**：算 \(A(1, 2, k)\) 到 \(B(4, -2, 3)\) 距离 \(5\sqrt{2}\) 时，得到 \((3-k)^2 = 25\) 后只写出 \(3-k = 5 \implies k = -2\)。
- **病因诊断**：忘记平方根方程 \(u^2 = 25\) 有正负两个解 \(u = \pm 5\)。
- **正解规范**：拆开平方得 \(3 - k = \pm 5\)，完整写出 \(k = -2\) 或 \(k = 8\)。
- **自检口诀**：遇 \((a - k)^2 = c\)（\(c > 0\)）必须出现 \(\pm\) 两个解，除非题干额外注明 \(k > 0\)。

### 05 阶梯典例精讲
#### 例题 35.1 · 空间两点距离与点到坐标轴距离（L1 空间距离）
已知空间两点 \(P(4, -3, -2)\) 与 \(Q(-2, -5, -1)\)，求：(a) 两点之间的距离 \(PQ\)（教材例题 2）；(b) 点 \(P\) 到 \(x\) 轴的距离。

- **已知条件**：\(P(4, -3, -2)\)，\(Q(-2, -5, -1)\)。
- **审题线索**：
  - (a) 直接套用空间两点距离公式，注意负坐标减法的正负号
  - (b) 点 \(P\) 在 \(x\) 轴上的垂足为 \((4, 0, 0)\)
- **解题策略**：逐坐标求差平方后相加开方。
- **原理依据**：空间两点距离公式与毕氏定理。
- **规范解答步骤**：
  1. (a) \(PQ = \sqrt{(-2 - 4)^2 + [-5 - (-3)]^2 + [-1 - (-2)]^2} = \sqrt{(-6)^2 + (-2)^2 + 1^2}\)。
  2. 计算得 \(PQ = \sqrt{36 + 4 + 1} = \sqrt{41}\)。
  3. (b) 点 \(P\) 在 \(x\) 轴上的垂足为 \(H(4, 0, 0)\)，故 \(P\) 到 \(x\) 轴的距离 \(PH = \sqrt{(-3)^2 + (-2)^2} = \sqrt{9 + 4} = \sqrt{13}\)。
- **标准答案**：(a) \(\sqrt{41}\)；(b) \(\sqrt{13}\)。
- **采分点**：
  - 正确代入求得 \(PQ = \sqrt{41}\)（2分）
  - 正确求得点 \(P\) 到 \(x\) 轴距离 \(\sqrt{13}\)（2分）
- **验算核对**：若用 \((4 - (-2))^2 + (-3 - (-5))^2 + (-2 - (-1))^2\) 计算，仍为 \(36 + 4 + 1 = 41\)，结果一致。
- **易错提醒**：算 \(-5 - (-3)\) 时易误写成 \(-8\)，建议负号一律加括号。

#### 例题 35.2 · 长方体顶点坐标读法及对角线长度计算（L2 长方体定位）
如图思路，长方体 \(OABC-DEFG\) 以 \(O(0, 0, 0)\) 为原点，棱 \(OA, OC, OD\) 分别沿着正 \(x\) 轴、正 \(y\) 轴、正 \(z\) 轴放置，且顶面顶点 \(F\)（在 \(B\) 正上方）的坐标为 \((3, 5, 4)\)。写出其余顶点 \(A, B, C, D, E, G\) 的坐标，并求体对角线 \(OF\) 与面对角线 \(AF\) 的长。（教材例题 1 同型）

- **已知条件**：长方体顶点 \(O(0,0,0)\) 与 \(F(3,5,4)\)，棱沿正半轴分布。
- **审题线索**：
  - 由 \(F(3, 5, 4)\) 可知长方体长、宽、高分别为 \(3, 5, 4\)
  - 底面 \(OABC\) 全在 \(xy\) 平面（\(z = 0\)），顶面 \(DEFG\) 全在平面 \(z = 4\)
- **解题策略**：依据正轴与坐标面特征定出六个顶点坐标，再用距离公式求 \(OF\) 与 \(AF\)。
- **原理依据**：空间直角坐标系坐标定位与距离公式。
- **规范解答步骤**：
  1. 底面 \(z = 0\)：\(OA\) 在 \(x\) 轴上故 \(A(3, 0, 0)\)；\(OC\) 在 \(y\) 轴上故 \(C(0, 5, 0)\)；\(B\) 为底面角点故 \(B(3, 5, 0)\)。
  2. 顶面 \(z = 4\)：\(D\) 在 \(z\) 轴上为 \(D(0, 0, 4)\)；\(E\) 在 \(A\) 正上方为 \(E(3, 0, 4)\)；\(G\) 在 \(C\) 正上方为 \(G(0, 5, 4)\)。
  3. 体对角线 \(OF = \sqrt{3^2 + 5^2 + 4^2} = \sqrt{9 + 25 + 16} = \sqrt{50} = 5\sqrt{2}\)。
  4. 面对角线 \(AF = \sqrt{(3-3)^2 + (5-0)^2 + (4-0)^2} = \sqrt{0 + 25 + 16} = \sqrt{41}\)。
- **标准答案**：\(A(3,0,0),\; B(3,5,0),\; C(0,5,0),\; D(0,0,4),\; E(3,0,4),\; G(0,5,4)\)；\(OF = 5\sqrt{2}\)，\(AF = \sqrt{41}\)。
- **采分点**：
  - 准确写出全部 6 个顶点坐标（3分）
  - 正确算得 \(OF = 5\sqrt{2}\) 与 \(AF = \sqrt{41}\)（2分）
- **验算核对**：\(\triangle OAF\) 中 \(OA \perp AF\)，检验 \(OA^2 + AF^2 = 9 + 41 = 50 = OF^2\)，毕氏定理成立。
- **易错提醒**：容易把 \(E(3, 0, 4)\) 与 \(G(0, 5, 4)\) 的 \(x, y\) 坐标搞反。

### 06 四阶实战练习题组
#### 第 1 题（`35.1-p1` · L1 到面与轴距离 · Paper 1 选择题 · 选择题）
在空间直角坐标系中，点 \(P(-3, 4, -5)\) 到 \(xz\) 平面以及到 \(y\) 轴的距离分别为（　）

- A. \(4\) 与 \(\sqrt{34}\)
- B. \(5\) 与 \(\sqrt{34}\)
- C. \(4\) 与 \(4\)
- D. \(3\) 与 \(\sqrt{41}\)

- **正确选项**：A
- **已知条件**：点 \(P(-3, 4, -5)\)。
- **思路提示**：到 \(xz\) 平面看缺的 \(|y|\)；到 \(y\) 轴的垂足是 \((0, 4, 0)\)，算另外两坐标平方和开方。
- **审题线索**：到 \(xz\) 平面看缺的 \(|y|\)；到 \(y\) 轴的垂足是 \((0, 4, 0)\)，算另外两坐标平方和开方。
- **解题策略**：利用坐标平面与坐标轴投影垂足求距离。
- **原理依据**：空间直角坐标系距离规律。
- **规范解答步骤**：
  1. \(P\) 到 \(xz\) 平面的距离为 \(|y| = |4| = 4\)。
  2. \(P\) 在 \(y\) 轴上的垂足为 \((0, 4, 0)\)，距离为 \(\sqrt{(-3)^2 + (-5)^2} = \sqrt{9 + 25} = \sqrt{34}\)，选 A。
- **标准答案**：A
- **采分点参考**：同时算对到 \(xz\) 面距离 \(4\) 与到 \(y\) 轴距离 \(\sqrt{34}\)（2分）
- **验算校核**：垂足分别是 \((-3, 0, -5)\) 与 \((0, 4, 0)\)，两点距离直接核对无误。
- **失分警示**：最常错把到 \(y\) 轴距离写成 \(|y| = 4\)（即陷阱选项 C）。

#### 第 2 题（`35.1-p2` · L2 距离求参数 · Paper 1 选择题 · 选择题）
已知点 \(A(1, 2, k)\) 与点 \(B(4, -2, 3)\) 之间的距离为 \(5\sqrt{2}\)，则实数 \(k\) 的值为（　）

- A. \(-2\) 或 \(8\)
- B. \(2\) 或 \(-8\)
- C. \(-2\)
- D. \(8\)

- **正确选项**：A
- **已知条件**：\(A(1, 2, k)\)，\(B(4, -2, 3)\)，\(AB = 5\sqrt{2}\)。
- **思路提示**：列 \(AB^2 = 50\) 后，注意开方得 \(3 - k = \pm 5\) 有两解！
- **审题线索**：列 \(AB^2 = 50\) 后，注意开方得 \(3 - k = \pm 5\) 有两解！
- **解题策略**：代入距离平方公式解一元二次方程。
- **原理依据**：空间两点距离公式。
- **规范解答步骤**：
  1. \((4 - 1)^2 + (-2 - 2)^2 + (3 - k)^2 = (5\sqrt{2})^2 = 50\)。
  2. \(9 + 16 + (3 - k)^2 = 50 \implies (3 - k)^2 = 25\)。
  3. 故 \(3 - k = \pm 5\)，解得 \(k = -2\) 或 \(k = 8\)，选 A。
- **标准答案**：A
- **采分点参考**：列对 \((3-k)^2 = 25\) 并保留正负两解（2分）
- **验算校核**：当 \(k=-2\) 时 \(3-(-2)=5\)；当 \(k=8\) 时 \(3-8=-5\)，平方皆为 \(25\)。
- **失分警示**：若漏掉负平方根就会错选 D 或 C。

#### 第 3 题（`35.1-p3` · L3 空间三角形形状 · Paper 2 规范计算 · 计算题）
已知空间三点 \(A(1, 2, 3)\)、\(B(3, 4, 2)\)、\(C(0, 4, 5)\)，计算 \(\triangle ABC\) 三边长的平方并判断该三角形的形状。

- **已知条件**：\(A(1,2,3),\; B(3,4,2),\; C(0,4,5)\)。
- **思路提示**：分别计算 \(AB^2, AC^2, BC^2\)，观察是否有两边相等及是否满足毕氏定理。
- **审题线索**：分别计算 \(AB^2, AC^2, BC^2\)，观察是否有两边相等及是否满足毕氏定理。
- **解题策略**：运用距离公式计算三边长并由边长关系判别形状。
- **原理依据**：空间距离公式与毕氏定理逆定理。
- **规范解答步骤**：
  1. \(AB^2 = (3 - 1)^2 + (4 - 2)^2 + (2 - 3)^2 = 4 + 4 + 1 = 9 \implies AB = 3\)。
  2. \(AC^2 = (0 - 1)^2 + (4 - 2)^2 + (5 - 3)^2 = 1 + 4 + 4 = 9 \implies AC = 3\)。
  3. \(BC^2 = (0 - 3)^2 + (4 - 4)^2 + (5 - 2)^2 = 9 + 0 + 9 = 18 \implies BC = 3\sqrt{2}\)。
  4. 因 \(AB = AC = 3\) 且 \(AB^2 + AC^2 = 9 + 9 = 18 = BC^2\)，故 \(\triangle ABC\) 是以 \(A\) 为直角顶点的等腰直角三角形。
- **标准答案**：\(AB = AC = 3,\; BC = 3\sqrt{2}\)；\(\triangle ABC\) 是以 \(\angle A = 90^\circ\) 的等腰直角三角形。
- **采分点参考**：
  - 正确算出三边长（或平方）\(9, 9, 18\)（3分）
  - 同时指出“等腰”与“以 A 为直角顶点”完成判定（1分）
- **验算校核**：检验证明：\(\overrightarrow{AB} = (2, 2, -1)^T\)，\(\overrightarrow{AC} = (-1, 2, 2)^T\)，两向量对应乘积和 \(-2 + 4 - 2 = 0\)，确为直角。
- **失分警示**：只答“等腰三角形”或只答“直角三角形”会被扣一半结论分，必须写全“等腰直角三角形”。

#### 第 4 题（`35.1-p4` · L4 轴上等距点 · Paper 2 综合题 · 计算题）
在 \(z\) 轴上求一点 \(P\)，使它到两点 \(A(1, -2, 3)\) 与 \(B(2, 1, 0)\) 的距离相等，并求出这个相等的距离。

- **已知条件**：\(P\) 在 \(z\) 轴上，\(PA = PB\)，\(A(1,-2,3),\; B(2,1,0)\)。
- **思路提示**：点 \(P\) 在 \(z\) 轴上故设 \(P(0, 0, z)\)，列 \(PA^2 = PB^2\) 消去 \(z^2\) 项。
- **审题线索**：点 \(P\) 在 \(z\) 轴上故设 \(P(0, 0, z)\)，列 \(PA^2 = PB^2\) 消去 \(z^2\) 项。
- **解题策略**：设出 \(z\) 轴上点坐标 \((0, 0, z)\)，平方去根号解线性方程。
- **原理依据**：\(z\) 轴点特征与空间两点距离公式。
- **规范解答步骤**：
  1. 因 \(P\) 在 \(z\) 轴上，设 \(P(0, 0, z)\)。
  2. 由 \(PA = PB\) 得 \(PA^2 = PB^2\)：\((0 - 1)^2 + (0 + 2)^2 + (z - 3)^2 = (0 - 2)^2 + (0 - 1)^2 + (z - 0)^2\)。
  3. 展开整理：\(1 + 4 + z^2 - 6z + 9 = 4 + 1 + z^2 \implies 14 - 6z = 5 \implies 6z = 9 \implies z = \frac{3}{2}\)。
  4. 所求点为 \(P\left(0, 0, \frac{3}{2}\right)\)，相等距离为 \(PB = \sqrt{4 + 1 + \left(\frac{3}{2}\right)^2} = \sqrt{\frac{29}{4}} = \frac{\sqrt{29}}{2}\)。
- **标准答案**：\(P\left(0, 0, \frac{3}{2}\right)\)，距离为 \(\frac{\sqrt{29}}{2}\)。
- **采分点参考**：
  - 正确设出 \(P(0, 0, z)\) 并列 \(PA^2 = PB^2\)（2分）
  - 解出 \(z = \frac{3}{2}\) 并算对距离 \(\frac{\sqrt{29}}{2}\)（2分）
- **验算校核**：代回验算 \(PA = \sqrt{1 + 4 + (3/2 - 3)^2} = \sqrt{5 + 9/4} = \frac{\sqrt{29}}{2} = PB\)，一致。
- **失分警示**：误将 \(z\) 轴上的点设成 \((x, y, 0)\)（那是 \(xy\) 平面！）是高发低级错误。

### 07 考前 60 秒速记
- 右手定则：四指从 \(+x\) 轴转向 \(+y\) 轴，大拇指指向 \(+z\) 轴。
- \(x\) 轴上 \(y=0, z=0\)；\(xy\) 平面上 \(z=0\)；点 \((x_0, y_0, z_0)\) 到 \(x\) 轴距离 \(\sqrt{y_0^2+z_0^2}\)，到 \(xy\) 面距离 \(|z_0|\)。
- 空间两点距离公式：\(AB = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}\)；列等距方程先平方去根号。

### 08 本节通关自检与教材知识库溯源
#### 本节通关快测
求空间两点 \(A(2, -1, 4)\) 与 \(B(-1, 3, -8)\) 之间的距离。

- **规范解答步骤**：
  1. \(AB = \sqrt{(-1 - 2)^2 + [3 - (-1)]^2 + (-8 - 4)^2} = \sqrt{(-3)^2 + 4^2 + (-12)^2}\)。
  2. \(AB = \sqrt{9 + 16 + 144} = \sqrt{169} = 13\)。
- **标准答案**：\(13\)
- **采分点参考**：
  - 正确代入坐标差（1分）
  - 算得 \(13\)（1分）

#### 关联教材知识库条目
- **[高数三 高三下 P108–111] 右手空间直角坐标系与空间距离公式**（定义 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高三上·下册））
  - 核心内容：依据右手定则建立三维直角坐标系，掌握空间点在坐标轴与坐标平面上的坐标特征，并由长方体对角线与毕氏定理推得空间两点距离及点到轴/面距离公式。
  $$
  AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}, \qquad d_x = \sqrt{y_0^2 + z_0^2}, \quad d_y = \sqrt{x_0^2 + z_0^2}, \quad d_z = \sqrt{x_0^2 + y_0^2}
  $$
  - 要点：右手定则：四指从正 \(x\) 轴转向正 \(y\) 轴，大拇指指向正 \(z\) 轴。
  - 要点：\(x\) 轴上 \(y=0, z=0\)，\(xy\) 平面上 \(z=0\)；点 \((x_0, y_0, z_0)\) 到 \(xy\) 面距离为 \(|z_0|\)。
  - 要点：列等距方程 \(PA = PB\) 或判直角三角形时，直接比较距离平方去根号。
  - 标签：空间直角坐标系、右手定则、空间距离、长方体坐标

---
## 35.2 空间向量几何（高三下 P112–118）

### 01 考纲与教材锚点
- **教材页码**：高三下 P112–118
- **考纲条目**：向量几何运算、标准基向量 i, j, k 与列向量表示、单位向量、分比公式（内分与外分）、中点公式、三点共线
- **适用大考**：校内预试 (pre_exam)、毕业考 (sem2_final)、UEC 统考 (uec)
- **考频权重**：空间代数语言的核心（分比公式、单位向量、三点共线与线性组合待定系数必考）
- **核心术语**：标准基向量 (Standard Basis Vectors) · 列向量 (Column Vector) · 单位向量 (Unit Vector) · 分比公式 (Section Formula: Internal & External) · 三点共线 (Collinear Points)
- **前置基础**：
  - 高二平面向量加减、数乘与分比概念
  - 空间直角坐标系点坐标读写
- **学习目标**：
  - 规范使用教材下划线向量记号 \(\underline{a} = x\underline{i} + y\underline{j} + z\underline{k} = \begin{pmatrix} x \\ y \\ z \end{pmatrix}\)，并能严格区分点坐标与列向量
  - 熟练求任意非零向量的模长、同向单位向量 \(\hat{\underline{a}} = \frac{\underline{a}}{|\underline{a}|}\)、反向定长向量及两点向量 \(\overrightarrow{PQ} = \overrightarrow{OQ} - \overrightarrow{OP}\)
  - 掌握线段内分与外分定比公式、中点公式，并能利用 \(\overrightarrow{AB} = k\overrightarrow{AC}\) 证明三点共线或求共线参数

### 02 核心概念、实验与对照表
#### [核心定义] 空间向量的记号规范、基向量与单位向量（高三下 P112–115）
2025 版教材一律使用**小写斜体加下划线**表示单字母向量（如 \(\underline{a}, \underline{b}, \underline{u}, \underline{v}, \underline{n}\)，零向量记为 \(\underline{0}\)），大写双字母加箭头表示有向线段 \(\overrightarrow{AB}\)。（注：其他参考书或物理中常见的粗体 \(\mathbf{a}\) 或箭头 \(\vec{a}\) 与教材 \(\underline{a}\) 完全等价。）

沿正 \(x, y, z\) 轴方向的标准单位基向量记为 \(\underline{i} = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}\)、\(\underline{j} = \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}\)、\(\underline{k} = \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}\)。原点 \(O\) 到点 \(P(x, y, z)\) 的位置向量写成 \(\overrightarrow{OP} = x\underline{i} + y\underline{j} + z\underline{k} = \begin{pmatrix} x \\ y \\ z \end{pmatrix}\)。教材全章不用横排 \((x, y, z)\) 表示向量，以与空间点明确区分。

非零向量 \(\underline{a}\) 的大小为 \(|\underline{a}| = \sqrt{x^2 + y^2 + z^2}\)，数乘性质为 \(|t\underline{a}| = |t||\underline{a}|\)。与 \(\underline{a}\) 同方向的单位向量记作 \(\hat{\underline{a}} = \frac{\underline{a}}{|\underline{a}|}\)；若求与 \(\underline{a}\) **反方向**且长度为 \(L\) 的向量，则直接写为 \(-L\hat{\underline{a}} = -\frac{L}{|\underline{a}|}\underline{a}\)。

> **核心提炼**：两点向量永远是“终点减起点”：\(\overrightarrow{PQ} = \overrightarrow{OQ} - \overrightarrow{OP}\)；求定长反向向量别忘乘负号！

#### [微观本质] 空间分比公式（内分/外分）与三点共线判定（高三下 P116–118）
若点 \(P\) **内分**线段 \(AB\) 成比 \(AP : PB = m : n\)（\(m, n > 0\)），则其位置向量为：**\(\overrightarrow{OP} = \frac{m\overrightarrow{OB} + n\overrightarrow{OA}}{m + n}\)**。口诀仍是交叉相乘：“近 \(A\) 端比例 \(m\) 乘远端 \(\overrightarrow{OB}\)，近 \(B\) 端比例 \(n\) 乘远端 \(\overrightarrow{OA}\)”。取 \(m = n = 1\) 即得中点公式 \(\overrightarrow{OM} = \frac{\overrightarrow{OA} + \overrightarrow{OB}}{2}\)。

当点 \(Q\) **外分**线段 \(AB\) 成 \(AQ : QB = m : n\)（\(m \ne n\)）时，只需把内分公式中的 \(n\) 替换为 \(-n\)，即得：**\(\overrightarrow{OQ} = \frac{m\overrightarrow{OB} - n\overrightarrow{OA}}{m - n}\)**（若 \(m > n\) 则 \(Q\) 在 \(B\) 的外侧延长线上；若 \(m < n\) 则在 \(A\) 的外侧反向延长线上）。

判定空间三点 \(A, B, C\) 共线的标准方法：检验是否存在常数 \(k \ne 0\) 使 \(\overrightarrow{AB} = k\overrightarrow{AC}\)（即两向量的 \(x, y, z\) 分量对应成比例）。

> **核心提炼**：遇到“求外分比或三点共线且求点在线段内外位置”时，统一设内分比 \(k : 1\)，若算得 \(k > 0\) 为内分、\(k < 0\) 为外分！

#### [对比速览] 空间向量几何常见题型触发器速查表（35.2）（高三下 P112–118）
读到以下题干指令时，立刻套用对应的向量表达式：

| 题目核心特征 | 第一步标准动作 | 常见陷阱 |
| --- | --- | --- |
| 求与 \(\underline{a}\) 同向单位向量 / 反向长为 \(L\) 的向量 | 先算 \(\|\underline{a}\|\)，分别写 \(\frac{\underline{a}}{\|\underline{a}\|}\) 与 \(-\frac{L}{\|\underline{a}\|}\underline{a}\) | 把“反向”的负号漏掉，或除以 \(\|\underline{a}\|^2\) 而非 \(\|\underline{a}\|\) |
| 已知 \(AP : PB = m : n\)（内分或外分） | 内分用 \(\frac{m\overrightarrow{OB}+n\overrightarrow{OA}}{m+n}\)；外分用 \(\frac{m\overrightarrow{OB}-n\overrightarrow{OA}}{m-n}\) | 将 \(m, n\) 交叉乘反（写成 \(m\overrightarrow{OA}+n\overrightarrow{OB}\)） |
| 证明或判定三点 \(A, B, C\) 共线 | 写出 \(\overrightarrow{AB}\) 与 \(\overrightarrow{AC}\)，检验 \(\overrightarrow{AC} = k\overrightarrow{AB}\) | 只比前两个分量成比例就收工，漏了检验第 3 个分量 |
| 已知平行四边形 \(ABCD\) 三顶点求 \(D\) | 依顶点顺序直接列 \(\overrightarrow{AD} = \overrightarrow{BC}\)（或 \(\overrightarrow{OD}=\overrightarrow{OA}+\overrightarrow{OC}-\overrightarrow{OB}\)） | 未注意字母顺序 \(ABCD\) 把对角线搞错 |

> **核心提炼**：证明“\(A, B, C\) 三点共线”，核心只有两句话：① \(\overrightarrow{AB} = k\overrightarrow{AC}\) 故两向量平行；② 又有公共点 \(A\)，所以 \(A, B, C\) 三点共线。

### 03 图表说明与必背公式卡
#### 必背公式与方程式
##### 空间向量模长、单位向量与两点向量（高三下 P113–115）

$$
|\underline{a}| = \sqrt{x^2 + y^2 + z^2}, \qquad \hat{\underline{a}} = \frac{\underline{a}}{|\underline{a}|} \; (\underline{a} \ne \underline{0}), \qquad \overrightarrow{PQ} = \overrightarrow{OQ} - \overrightarrow{OP}
$$

- **文字表述**：空间向量的模等于三坐标平方和开方；同向单位向量为原向量除以模长；两点向量等于终点位置向量减去起点位置向量。
- **适用条件与单位**：\(\underline{a} = x\underline{i} + y\underline{j} + z\underline{k}\)，\(P, Q\) 为空间任意两点。
- **考场提醒**：切记区分点 \(P(x, y, z)\) 与位置向量 \(\overrightarrow{OP} = \begin{pmatrix} x \\ y \\ z \end{pmatrix}\) 的括号书写格式。

##### 空间线段定比分点公式（内分与外分）（高三下 P116–117）

$$
\overrightarrow{OP}_{\mathrm{in}} = \frac{m\overrightarrow{OB} + n\overrightarrow{OA}}{m + n}, \qquad \overrightarrow{OP}_{\mathrm{out}} = \frac{m\overrightarrow{OB} - n\overrightarrow{OA}}{m - n} \; (m \ne n)
$$

- **文字表述**：点 P 分线段 AB 为 AP:PB = m:n 时的内分与外分位置向量公式。
- **适用条件与单位**：\(m, n > 0\)；中点公式为内分特例 \(m = n = 1\)，即 \(\overrightarrow{OM} = \frac{\overrightarrow{OA} + \overrightarrow{OB}}{2}\)。
- **考场提醒**：外分时分子与分母必须同步为“\(m\) 项减 \(n\) 项”，切勿分子用减、分母却写成 \(n - m\)。

### 04 高频陷阱与避坑辨析
#### 误区一：分比公式交叉权重写反，或外分公式符号未保持一致
- **典型错解**：已知 \(AP : PB = 1 : 2\)（内分），错算成 \(\overrightarrow{OP} = \frac{1\cdot\overrightarrow{OA} + 2\cdot\overrightarrow{OB}}{3}\)；或者外分 \(1 : 3\) 时写成 \(\frac{\overrightarrow{OB} - 3\overrightarrow{OA}}{3 - 1}\)。
- **病因诊断**：若 \(AP\) 只有 1 份、\(PB\) 有 2 份，点 \(P\) 必须更靠近 \(A\)，因此 \(\overrightarrow{OA}\) 的权重应是 \(2\) 而非 \(1\)；外分分子 \(\overrightarrow{OB} - 3\overrightarrow{OA}\) 时分母必须同序写成 \(1 - 3 = -2\)。
- **正解规范**：内分 \(AP : PB = m : n\) 固定写 \(\frac{m\overrightarrow{OB} + n\overrightarrow{OA}}{m + n}\)；外分固定写 \(\frac{m\overrightarrow{OB} - n\overrightarrow{OA}}{m - n}\)。
- **自检口诀**：算完内分点后，用眼估一下它是否更接近比例数值较小的一端！

#### 误区二：把空间点坐标写成列向量，或算 \(\overrightarrow{AB}\) 时写成起点减终点
- **典型错解**：已知 \(A(1, -2, 4),\; B(3, 2, 0)\)，把 \(\overrightarrow{AB}\) 错算成 \(A - B = \begin{pmatrix} -2 \\ -4 \\ 4 \end{pmatrix}\)。
- **病因诊断**：\(\overrightarrow{AB}\) 是从 \(A\) 指向 \(B\) 的位移，由三角形法则 \(\overrightarrow{OA} + \overrightarrow{AB} = \overrightarrow{OB} \implies \overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA}\)。
- **正解规范**：永远用“终点坐标减去起点坐标”：\(\overrightarrow{AB} = \begin{pmatrix} 3-1 \\ 2-(-2) \\ 0-4 \end{pmatrix} = \begin{pmatrix} 2 \\ 4 \\ -4 \end{pmatrix}\)。
- **自检口诀**：用心算复核：起点 \(A\) 加上算出的 \(\overrightarrow{AB}\) 是否恰好回到终点 \(B\)？

### 05 阶梯典例精讲
#### 例题 35.3 · 求两点向量、同向单位向量及反向定长向量（L1 单位与定长向量）
已知空间两点 \(A(1, -2, 4)\) 与 \(B(3, 2, 0)\)，求：(a) 向量 \(\overrightarrow{AB}\) 及其模长；(b) 与 \(\overrightarrow{AB}\) 同方向的单位向量；(c) 与 \(\overrightarrow{AB}\) 反方向且长度为 \(12\) 的向量。（教材例题 4 与随堂练习 35.2b 同型）

- **已知条件**：\(A(1, -2, 4)\)，\(B(3, 2, 0)\)。
- **审题线索**：
  - 终点减起点得 \(\overrightarrow{AB}\)
  - 同向单位向量为 \(\frac{\overrightarrow{AB}}{|\overrightarrow{AB}|}\)；反向定长 \(12\) 再乘 \(-12\)
- **解题策略**：先求两点向量与模长，再缩放为单位向量与反向定长向量。
- **原理依据**：两点向量表示、模长公式与单位向量定义。
- **规范解答步骤**：
  1. (a) \(\overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA} = \begin{pmatrix} 3 - 1 \\ 2 - (-2) \\ 0 - 4 \end{pmatrix} = \begin{pmatrix} 2 \\ 4 \\ -4 \end{pmatrix}\)（或 \(2\underline{i} + 4\underline{j} - 4\underline{k}\)）。
  2. 模长 \(|\overrightarrow{AB}| = \sqrt{2^2 + 4^2 + (-4)^2} = \sqrt{4 + 16 + 16} = \sqrt{36} = 6\)。
  3. (b) 同向单位向量为 \(\frac{1}{6}\begin{pmatrix} 2 \\ 4 \\ -4 \end{pmatrix} = \begin{pmatrix} \frac{1}{3} \\ \frac{2}{3} \\ -\frac{2}{3} \end{pmatrix}\)。
  4. (c) 反向且长度为 \(12\) 的向量为 \(-12 \cdot \begin{pmatrix} \frac{1}{3} \\ \frac{2}{3} \\ -\frac{2}{3} \end{pmatrix} = \begin{pmatrix} -4 \\ -8 \\ 8 \end{pmatrix}\)。
- **标准答案**：(a) \(\begin{pmatrix} 2 \\ 4 \\ -4 \end{pmatrix}\)，模长 \(6\)；(b) \(\begin{pmatrix} \frac{1}{3} \\ \frac{2}{3} \\ -\frac{2}{3} \end{pmatrix}\)；(c) \(\begin{pmatrix} -4 \\ -8 \\ 8 \end{pmatrix}\)。
- **采分点**：
  - 算对 \(\overrightarrow{AB}\) 与模长 \(6\)（2分）
  - 求出同向单位向量与反向定长向量（2分）
- **验算核对**：\(\left(\frac{1}{3}\right)^2 + \left(\frac{2}{3}\right)^2 + \left(-\frac{2}{3}\right)^2 = \frac{1+4+4}{9} = 1\)；且 \(\sqrt{(-4)^2+(-8)^2+8^2} = \sqrt{144} = 12\)。
- **易错提醒**：在 (c) 中容易忘记负号而写成与 \(\overrightarrow{AB}\) 同向的 \(\begin{pmatrix} 4 \\ 8 \\ -8 \end{pmatrix}\)。

#### 例题 35.4 · 空间线段内分点与外分点坐标对照（L2 内分与外分）
已知空间两点 \(A(2, -1, 5)\) 与 \(B(-4, 5, -1)\)，求：(a) 内分线段 \(AB\) 成 \(AP : PB = 1 : 2\) 的点 \(P\) 坐标；(b) 外分线段 \(AB\) 成 \(AQ : QB = 5 : 2\) 的点 \(Q\) 坐标。（教材例题 5 与随堂练习 35.2c 同型）

- **已知条件**：\(A(2, -1, 5)\)，\(B(-4, 5, -1)\)。
- **审题线索**：
  - (a) 内分公式交叉相乘：\(1\cdot\overrightarrow{OB} + 2\cdot\overrightarrow{OA}\)
  - (b) 外分公式将 \(n=2\) 换为 \(-2\)：\(\frac{5\overrightarrow{OB} - 2\overrightarrow{OA}}{5 - 2}\)
- **解题策略**：套用列向量形式的内分与外分定比公式，逐分量计算后写成点坐标形式。
- **原理依据**：空间线段分比公式。
- **规范解答步骤**：
  1. (a) 内分 \(m = 1,\; n = 2\)：\(\overrightarrow{OP} = \frac{1\cdot\overrightarrow{OB} + 2\cdot\overrightarrow{OA}}{1 + 2} = \frac{1}{3}\left[\begin{pmatrix} -4 \\ 5 \\ -1 \end{pmatrix} + 2\begin{pmatrix} 2 \\ -1 \\ 5 \end{pmatrix}\right] = \frac{1}{3}\begin{pmatrix} 0 \\ 3 \\ 9 \end{pmatrix} = \begin{pmatrix} 0 \\ 1 \\ 3 \end{pmatrix}\)，故 \(P(0, 1, 3)\)。
  2. (b) 外分 \(m = 5,\; n = 2\)：\(\overrightarrow{OQ} = \frac{5\cdot\overrightarrow{OB} - 2\cdot\overrightarrow{OA}}{5 - 2} = \frac{1}{3}\left[5\begin{pmatrix} -4 \\ 5 \\ -1 \end{pmatrix} - 2\begin{pmatrix} 2 \\ -1 \\ 5 \end{pmatrix}\right] = \frac{1}{3}\begin{pmatrix} -24 \\ 27 \\ -15 \end{pmatrix} = \begin{pmatrix} -8 \\ 9 \\ -5 \end{pmatrix}\)，故 \(Q(-8, 9, -5)\)。
- **标准答案**：(a) \(P(0, 1, 3)\)；(b) \(Q(-8, 9, -5)\)。
- **采分点**：
  - (a) 正确代入交叉比例算得 \(P(0, 1, 3)\)（2分）
  - (b) 正确套用外分公式算得 \(Q(-8, 9, -5)\)（2分）
- **验算核对**：验证 (b)：\(\overrightarrow{AQ} = (-10, 10, -10)^T\)，\(\overrightarrow{QB} = (4, -4, 4)^T\)，可见 \(AQ : QB = 10 : 4 = 5 : 2\) 且同向在延长线上，精确无误。
- **易错提醒**：在 (b) 中若写成 \(\frac{5\overrightarrow{OA} - 2\overrightarrow{OB}}{3}\)，分点会跑到 \(A\) 外侧导致比例倒置。

### 06 四阶实战练习题组
#### 第 1 题（`35.2-p1` · L1 线性运算与模 · Paper 1 选择题 · 选择题）
已知向量 \(\underline{a} = 2\underline{i} - \underline{j} + 2\underline{k}\)，\(\underline{b} = -\underline{i} + 3\underline{j} - 2\underline{k}\)，则 \(|\underline{a} + 2\underline{b}|\) 等于（　）

- A. \(\sqrt{21}\)
- B. \(\sqrt{29}\)
- C. \(3\)
- D. \(\sqrt{41}\)

- **正确选项**：B
- **已知条件**：\(\underline{a} = 2\underline{i}-\underline{j}+2\underline{k}\)，\(\underline{b} = -\underline{i}+3\underline{j}-2\underline{k}\)。
- **思路提示**：先分别将 \(\underline{i}, \underline{j}, \underline{k}\) 分量算出 \(\underline{a} + 2\underline{b}\)，再求模长。
- **审题线索**：先分别将 \(\underline{i}, \underline{j}, \underline{k}\) 分量算出 \(\underline{a} + 2\underline{b}\)，再求模长。
- **解题策略**：分量数乘加法后套用模长公式。
- **原理依据**：空间向量线性运算与模长。
- **规范解答步骤**：
  1. \(\underline{a} + 2\underline{b} = (2 - 2)\underline{i} + (-1 + 6)\underline{j} + (2 - 4)\underline{k} = 5\underline{j} - 2\underline{k}\)。
  2. \(|\underline{a} + 2\underline{b}| = \sqrt{0^2 + 5^2 + (-2)^2} = \sqrt{25 + 4} = \sqrt{29}\)，选 B。
- **标准答案**：B
- **采分点参考**：算对线性组合 \(5\underline{j}-2\underline{k}\) 并求模 \(\sqrt{29}\)（2分）
- **验算校核**：\(\underline{i}\) 分量 \(2+2(-1)=0\)，\(\underline{j}\) 分量 \(-1+6=5\)，\(\underline{k}\) 分量 \(2-4=-2\)，无误。
- **失分警示**：误把 \(|\underline{a} + 2\underline{b}|\) 当成 \(|\underline{a}| + 2|\underline{b}|\) 分别求模相加。

#### 第 2 题（`35.2-p2` · L2 三点共线求参 · Paper 1 选择题 · 选择题）
若空间三点 \(A(1, 2, -1)\)、\(B(3, -2, 3)\)、\(C(p, q, 5)\) 共线，则 \(p + q\) 的值为（　）

- A. \(-2\)
- B. \(2\)
- C. \(0\)
- D. \(8\)

- **正确选项**：C
- **已知条件**：共线三点 \(A(1,2,-1),\; B(3,-2,3),\; C(p,q,5)\)。
- **思路提示**：由 \(\overrightarrow{AC} = k\overrightarrow{AB}\)，先通过 \(z\) 分量比例求出 \(k\)。
- **审题线索**：由 \(\overrightarrow{AC} = k\overrightarrow{AB}\)，先通过 \(z\) 分量比例求出 \(k\)。
- **解题策略**：利用共线向量 \(\overrightarrow{AC} = k\overrightarrow{AB}\) 对应分量相等求解。
- **原理依据**：空间向量平行与三点共线条件。
- **规范解答步骤**：
  1. \(\overrightarrow{AB} = \begin{pmatrix} 3-1 \\ -2-2 \\ 3-(-1) \end{pmatrix} = \begin{pmatrix} 2 \\ -4 \\ 4 \end{pmatrix}\)，\(\overrightarrow{AC} = \begin{pmatrix} p-1 \\ q-2 \\ 5-(-1) \end{pmatrix} = \begin{pmatrix} p-1 \\ q-2 \\ 6 \end{pmatrix}\)。
  2. 因 \(\overrightarrow{AC} = k\overrightarrow{AB}\)，比较 \(z\) 分量得 \(4k = 6 \implies k = \frac{3}{2}\)。
  3. 代入其余两分量：\(p - 1 = 2 \cdot \frac{3}{2} = 3 \implies p = 4\)；\(q - 2 = -4 \cdot \frac{3}{2} = -6 \implies q = -4\)。
  4. 故 \(p + q = 4 + (-4) = 0\)，选 C。
- **标准答案**：C
- **采分点参考**：算对比例系数 \(k = \frac{3}{2}\) 并解得 \(p=4, q=-4\)（2分）
- **验算校核**：可由分比验算：\(C(4, -4, 5)\) 为 \(AB\) 延长线外分点 \(AC:CB = 3:1\)。
- **失分警示**：算 \(5 - (-1)\) 时易算成 \(4\) 导致比例误得 \(k = 1\)。

#### 第 3 题（`35.2-p3` · L3 平行四边形顶点 · Paper 2 规范计算 · 计算题）
已知平行四边形 \(ABCD\) 的三个顶点按顺序为 \(A(1, 3, -2)\)、\(B(4, 1, 5)\)、\(C(2, -3, 1)\)，求第四顶点 \(D\) 的坐标。

- **已知条件**：平行四边形 \(ABCD\) 三顶点 \(A, B, C\)。
- **思路提示**：平行四边形 \(ABCD\) 满足向量相等 \(\overrightarrow{AD} = \overrightarrow{BC}\)（或对角线 \(AC, BD\) 中点重合）。
- **审题线索**：平行四边形 \(ABCD\) 满足向量相等 \(\overrightarrow{AD} = \overrightarrow{BC}\)（或对角线 \(AC, BD\) 中点重合）。
- **解题策略**：利用平行四边形对边向量相等 \(\overrightarrow{AD} = \overrightarrow{BC}\) 求解。
- **原理依据**：空间向量相等与加法。
- **规范解答步骤**：
  1. 在平行四边形 \(ABCD\) 中，\(\overrightarrow{AD} = \overrightarrow{BC}\)。
  2. 计算 \(\overrightarrow{BC} = \overrightarrow{OC} - \overrightarrow{OB} = \begin{pmatrix} 2 - 4 \\ -3 - 1 \\ 1 - 5 \end{pmatrix} = \begin{pmatrix} -2 \\ -4 \\ -4 \end{pmatrix}\)。
  3. \(\overrightarrow{OD} = \overrightarrow{OA} + \overrightarrow{AD} = \begin{pmatrix} 1 \\ 3 \\ -2 \end{pmatrix} + \begin{pmatrix} -2 \\ -4 \\ -4 \end{pmatrix} = \begin{pmatrix} -1 \\ -1 \\ -6 \end{pmatrix}\)。
  4. 故顶点 \(D\) 的坐标为 \((-1, -1, -6)\)。
- **标准答案**：\(D(-1, -1, -6)\)
- **采分点参考**：
  - 正确建立 \(\overrightarrow{AD} = \overrightarrow{BC}\)（2分）
  - 准确算得 \(D(-1, -1, -6)\)（2分）
- **验算校核**：验证对角线中点：\(AC\) 中点 \(\left(\frac{3}{2}, 0, -\frac{1}{2}\right)\)，\(BD\) 中点 \(\left(\frac{4-1}{2}, \frac{1-1}{2}, \frac{5-6}{2}\right) = \left(\frac{3}{2}, 0, -\frac{1}{2}\right)\)，完全一致。
- **失分警示**：若把 \(\overrightarrow{AD} = \overrightarrow{CB}\) 方向写反，会错得 \((3, 7, 2)\)。

#### 第 4 题（`35.2-p4` · L4 线性组合待定系数 · Paper 2 综合题 · 计算题）
已知向量 \(\underline{a} = \begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix}\)，\(\underline{b} = \begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix}\)，\(\underline{c} = \begin{pmatrix} 0 \\ 2 \\ 1 \end{pmatrix}\)。若 \(\underline{d} = \begin{pmatrix} 5 \\ 7 \\ 3 \end{pmatrix}\) 可表示为 \(\underline{d} = x\underline{a} + y\underline{b} + z\underline{c}\)，求实数 \(x, y, z\) 的值。（教材习题 35.2 Q10 同型）

- **已知条件**：\(\underline{a}, \underline{b}, \underline{c}, \underline{d}\) 列向量，\(\underline{d} = x\underline{a} + y\underline{b} + z\underline{c}\)。
- **思路提示**：按 \(\underline{i}, \underline{j}, \underline{k}\) 三个分量相等列出三元一次方程组，先利用第 (1) 式无 \(z\) 的特点消去 \(x\)！
- **审题线索**：按 \(\underline{i}, \underline{j}, \underline{k}\) 三个分量相等列出三元一次方程组，先利用第 (1) 式无 \(z\) 的特点消去 \(x\)！
- **解题策略**：向量相等拆分为三元一次线性方程组消元求解。
- **原理依据**：空间向量线性组合与列矩阵相等条件。
- **规范解答步骤**：
  1. 展开右侧 \(x\underline{a} + y\underline{b} + z\underline{c} = \begin{pmatrix} x + 2y \\ -x + y + 2z \\ 2x - y + z \end{pmatrix} = \begin{pmatrix} 5 \\ 7 \\ 3 \end{pmatrix}\)。
  2. 列方程组：\(\begin{cases} x + 2y = 5 & (1) \\ -x + y + 2z = 7 & (2) \\ 2x - y + z = 3 & (3) \end{cases}\)。
  3. \((1) + (2)\) 消去 \(x\) 得 \(3y + 2z = 12\)（4）；由 \(2\times(1) - (3)\) 消去 \(x\) 得 \(5y - z = 7 \implies z = 5y - 7\)（5）。
  4. 将 (5) 代入 (4)：\(3y + 2(5y - 7) = 12 \implies 13y = 26 \implies y = 2\)。
  5. 回代得 \(z = 5(2) - 7 = 3\)，\(x = 5 - 2(2) = 1\)。
- **标准答案**：\(x = 1,\; y = 2,\; z = 3\)
- **采分点参考**：
  - 正确列出三元一次方程组（2分）
  - 消元准确解出 \(x=1, y=2, z=3\)（3分）
- **验算校核**：\(1\begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix} + 2\begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix} + 3\begin{pmatrix} 0 \\ 2 \\ 1 \end{pmatrix} = \begin{pmatrix} 1+4+0 \\ -1+2+6 \\ 2-2+3 \end{pmatrix} = \begin{pmatrix} 5 \\ 7 \\ 3 \end{pmatrix}\)，完全正确。
- **失分警示**：在列第 (1) 方程时注意 \(\underline{c}\) 的首分量为 \(0\)，切勿错带入其他分量。

### 07 考前 60 秒速记
- 教材用小写下划线 \(\underline{a} = x\underline{i} + y\underline{j} + z\underline{k} = \begin{pmatrix} x \\ y \\ z \end{pmatrix}\) 表示向量；点用横排 \(P(x, y, z)\)。
- 同向单位向量 \(\hat{\underline{a}} = \frac{\underline{a}}{|\underline{a}|}\)；两点向量 \(\overrightarrow{PQ} = \overrightarrow{OQ} - \overrightarrow{OP}\)。
- 内分 \(\frac{m\overrightarrow{OB}+n\overrightarrow{OA}}{m+n}\)，外分 \(\frac{m\overrightarrow{OB}-n\overrightarrow{OA}}{m-n}\)；三点共线 \(\iff \overrightarrow{AB} = k\overrightarrow{AC}\)。

### 08 本节通关自检与教材知识库溯源
#### 本节通关快测
已知 \(A(3, -4, 1)\) 与 \(B(-1, 2, 7)\)，求线段 \(AB\) 的中点坐标及 \(|\overrightarrow{AB}|\)。

- **规范解答步骤**：
  1. 中点 \(M\left(\frac{3-1}{2}, \frac{-4+2}{2}, \frac{1+7}{2}\right) = (1, -1, 4)\)。
  2. \(\overrightarrow{AB} = \begin{pmatrix} -4 \\ 6 \\ 6 \end{pmatrix}\)，故 \(|\overrightarrow{AB}| = \sqrt{(-4)^2 + 6^2 + 6^2} = \sqrt{16 + 36 + 36} = \sqrt{88} = 2\sqrt{22}\)。
- **标准答案**：中点 \((1, -1, 4)\)，\(|\overrightarrow{AB}| = 2\sqrt{22}\)
- **采分点参考**：
  - 算对中点 \((1,-1,4)\)（1分）
  - 算对模长 \(2\sqrt{22}\)（1分）

#### 关联教材知识库条目
- **[高数三 高三下 P112–118] 空间向量表示、单位向量、分比公式与三点共线**（公式 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高三上·下册））
  - 核心内容：规范空间向量的基向量 \(\underline{i}, \underline{j}, \underline{k}\) 与列向量表示，掌握单位向量、两点向量 \(\overrightarrow{PQ} = \overrightarrow{OQ} - \overrightarrow{OP}\)、线段内分与外分公式及三点共线判定。
  $$
  \underline{a} = x\underline{i} + y\underline{j} + z\underline{k} = \begin{pmatrix} x \\ y \\ z \end{pmatrix}, \quad \hat{\underline{a}} = \frac{\underline{a}}{|\underline{a}|}, \quad \overrightarrow{OP}_{\mathrm{in}} = \frac{m\overrightarrow{OB} + n\overrightarrow{OA}}{m + n}, \quad \overrightarrow{OP}_{\mathrm{out}} = \frac{m\overrightarrow{OB} - n\overrightarrow{OA}}{m - n}
  $$
  - 要点：教材用小写下划线 \(\underline{a}\) 或列向量表示向量，横排三元组 \(P(x, y, z)\) 专用于空间点。
  - 要点：同向单位向量为 \(\frac{\underline{a}}{|\underline{a}|}\)；反向且长为 \(L\) 的向量为 \(-L\frac{\underline{a}}{|\underline{a}|}\)。
  - 要点：三点 \(A, B, C\) 共线 \(\iff\) 存在常数 \(k \ne 0\) 使 \(\overrightarrow{AB} = k\overrightarrow{AC}\)。
  - 标签：空间向量、列向量、单位向量、分比公式、三点共线

---
## 35.3 向量的内积（高三下 P118–127）

### 01 考纲与教材锚点
- **教材页码**：高三下 P118–127
- **考纲条目**：内积代数定义与性质、余弦定理夹角公式（角度制）、垂直/平行判别、向量投影与投影长度、力所做的功
- **适用大考**：校内预试 (pre_exam)、毕业考 (sem2_final)、UEC 统考 (uec)
- **考频权重**：🔥 章节高频得分王（求夹角 0.01°、垂直求参、投影与做功几乎年年考）
- **核心术语**：向量的内积 / 纯量积 (Inner Product / Scalar Product) · 向量夹角 (Angle Between Vectors) · 互相垂直 / 正交 (Orthogonal / Perpendicular) · 向量投影 (Vector Projection) · 功 (Work)
- **前置基础**：
  - 空间向量分量表示与模长公式
  - 三角形余弦定理与反余弦 \(\cos^{-1}\) 计算器角度制（DEG）模式
- **学习目标**：
  - 熟练计算两向量的内积 \(\underline{a}\cdot\underline{b} = a_1 b_1 + a_2 b_2 + a_3 b_3\)，并运用内积分配律展开模长平方 \(|\underline{a}\pm\underline{b}|^2\)
  - 掌握夹角公式 \(\cos\theta = \frac{\underline{a}\cdot\underline{b}}{|\underline{a}||\underline{b}|}\)（\(0^\circ \le \theta \le 180^\circ\)，角度制保留两位小数），且懂得先平移使两向量起点重合
  - 熟练运用垂直条件 \(\underline{a}\cdot\underline{b} = 0\)、投影向量 \(\operatorname{proj}_{\underline{u}}\underline{a} = \frac{\underline{a}\cdot\underline{u}}{|\underline{u}|^2}\underline{u}\)（及投影长度）与功 \(W = \overrightarrow{F}\cdot\underline{d}\)

### 02 核心概念、实验与对照表
#### [核心定义] 内积的代数与几何双定义（结果为纯量）（高三下 P118–120）
设 \(\underline{a} = a_1\underline{i}+a_2\underline{j}+a_3\underline{k}\) 与 \(\underline{b} = b_1\underline{i}+b_2\underline{j}+b_3\underline{k}\)，两向量的内积（inner product）是一个**纯量**（实数），定义为：**\(\underline{a}\cdot\underline{b} = a_1 b_1 + a_2 b_2 + a_3 b_3\)**。对标准基向量有 \(\underline{i}\cdot\underline{i} = \underline{j}\cdot\underline{j} = \underline{k}\cdot\underline{k} = 1\)，不同基向量两两内积均为 \(0\)。

由三角形余弦定理推得内积的几何表达：**\(\underline{a}\cdot\underline{b} = |\underline{a}||\underline{b}|\cos\theta\)**，其中 \(\theta\) 为两向量**起点重合**时的夹角，范围严格为 \(0^\circ \le \theta \le 180^\circ\)。全章夹角统一采用**角度制（\(^\circ\)）**，非特殊角保留两位小数。

内积满足交换律（\(\underline{a}\cdot\underline{b}=\underline{b}\cdot\underline{a}\)）、数乘结合律、分配律，且有极其好用的模长平方桥接公式：**\(\underline{a}\cdot\underline{a} = |\underline{a}|^2\)**，由此可展开 \(|\underline{a} \pm \underline{b}|^2 = |\underline{a}|^2 \pm 2\underline{a}\cdot\underline{b} + |\underline{b}|^2\)。

> **核心提炼**：求三角形或封闭图形中两向量夹角（如 \(\overrightarrow{AB}\) 与 \(\overrightarrow{BC}\)），必须先平移让起点重合——\(\overrightarrow{AB}\) 与 \(\overrightarrow{BC}\) 的夹角是 \(B\) 处的外角 \(180^\circ - \angle B\)！

#### [微观本质] 垂直/平行判别、向量投影 \(\operatorname{proj}_{\underline{u}}\underline{a}\) 与功（高三下 P121–125）
对非零向量 \(\underline{a}, \underline{b}\)：当 \(\theta = 90^\circ\) 时 \(\cos 90^\circ = 0\)，故 **\(\underline{a} \perp \underline{b} \iff \underline{a}\cdot\underline{b} = 0\)**；当 \(\theta = 0^\circ\) 或 \(180^\circ\) 时，**\(\underline{a} // \underline{b} \iff \underline{a}\cdot\underline{b} = \pm |\underline{a}||\underline{b}|\)**（正号同向、负号反向）。

将向量 \(\underline{a}\) 正交分解为平行于 \(\underline{u}\) 与垂直于 \(\underline{u}\) 两部分，即推得 \(\underline{a}\) 在非零向量 \(\underline{u}\) 方向上的**投影向量**：**\(\operatorname{proj}_{\underline{u}}\underline{a} = \frac{\underline{a}\cdot\underline{u}}{|\underline{u}|^2}\underline{u}\)**。若题问仅要求“投影的长度”（如教材习题 35.3 Q11），则取绝对值模长：**\(|\operatorname{proj}_{\underline{u}}\underline{a}| = \frac{|\underline{a}\cdot\underline{u}|}{|\underline{u}|}\)**。

物理应用：恒力 \(\overrightarrow{F}\)（单位：\(\text{N}\)）沿位移 \(\underline{d}\)（单位：\(\text{m}\)）所做的功为纯量 **\(W = \overrightarrow{F}\cdot\underline{d} = |\overrightarrow{F}||\underline{d}|\cos\theta\)**（单位：焦耳 \(\text{J}\)）。

> **核心提炼**：盯紧投影下标！\(\operatorname{proj}_{\underline{u}}\underline{a}\) 是在 \(\underline{u}\) 方向上的投影，所以分母 \(|\underline{u}|^2\) 与外侧向量 \(\underline{u}\) 都是下标那个向量！

#### [对比速览] 内积四大高频考向触发器速查表（35.3）（高三下 P118–127）
看见以下关键词时，立即对应最简内积公式：

| 题目关键词 | 核心公式 / 动作 | 常见陷阱 |
| --- | --- | --- |
| 两向量互相垂直（正交） | 列 \(\underline{a}\cdot\underline{b} = 0\) 求解参数 | 若涉及已知模长的线性组合（如 \((\underline{a}+k\underline{b})\perp(\underline{a}-k\underline{b})\)），用 \(\underline{a}\cdot\underline{a} = \|\underline{a}\|^2\) 展开 |
| 求 \(\underline{a}\) 与 \(\underline{b}\) 的夹角 \(\theta\) | \(\cos\theta = \frac{\underline{a}\cdot\underline{b}}{\|\underline{a}\|\|\underline{b}\|}\)（\(0^\circ \le \theta \le 180^\circ\)） | 计算器忘切 DEG 模式；或算 \(\triangle ABC\) 内角时终点接起点未取反 |
| 求 \(\underline{a}\) 在 \(\underline{u}\) 上的投影（或投影长） | 投影向量 \(\frac{\underline{a}\cdot\underline{u}}{\|\underline{u}\|^2}\underline{u}\)；投影长 \(\frac{\|\underline{a}\cdot\underline{u}\|}{\|\underline{u}\|}\) | 漏掉 \(\underline{u}\) 写成纯量，或分母忘平方 |
| 已知 \(\|\underline{a}\|, \|\underline{b}\|, \theta\) 求 \(\|\underline{a} \pm k\underline{b}\|\) | 先求平方 \(\|\underline{a}\pm k\underline{b}\|^2 = \|\underline{a}\|^2 \pm 2k(\underline{a}\cdot\underline{b}) + k^2\|\underline{b}\|^2\)，再开方 | 直接把模长线性相加减（忘开方或丢交叉项） |

> **核心提炼**：求 \(|\underline{a} + \underline{b}|\) 或 \(|2\underline{a} - 3\underline{b}|\) 没有分量时，永远是“先平方、用内积展开、最后开根号”！

### 03 图表说明与必背公式卡
#### 图表说明
- **空间右手坐标系内积投影模型与外积右手定则平行四边形面积图**（高三下 P108, P123, P129–131）
  - 图注：图 35.1 右手坐标系与向量投影 \(\operatorname{proj}_{\underline{u}}\underline{a}\)（左）及向量外积与平行四边形面积（右）
  - 图像路径：`assets/fig/v2/math35-3d-dot-cross-product.svg`

#### 必背公式与方程式
##### 向量内积定义、夹角公式与正交条件（高三下 P118–122）

$$
\underline{a}\cdot\underline{b} = a_1 b_1 + a_2 b_2 + a_3 b_3 = |\underline{a}||\underline{b}|\cos\theta \; (0^\circ \le \theta \le 180^\circ), \qquad \underline{a}\perp\underline{b} \iff \underline{a}\cdot\underline{b} = 0
$$

- **文字表述**：两向量的内积等于对应分量乘积之和，也等于两模长之积乘以夹角余弦；非零两向量垂直当且仅当内积为零。
- **适用条件与单位**：\(\underline{a}, \underline{b}\) 为非零空间向量；夹角 \(\theta\) 在起点重合时量取，范围 \(0^\circ \le \theta \le 180^\circ\)。
- **考场提醒**：平行条件：\(\underline{a} // \underline{b} \iff \underline{a}\cdot\underline{b} = \pm|\underline{a}||\underline{b}|\)（正号同向 \(0^\circ\)，负号反向 \(180^\circ\)）。

##### 向量投影、投影长度与物理做功公式（高三下 P123–125）

$$
\operatorname{proj}_{\underline{u}}\underline{a} = \frac{\underline{a}\cdot\underline{u}}{|\underline{u}|^2}\underline{u}, \qquad |\operatorname{proj}_{\underline{u}}\underline{a}| = \frac{|\underline{a}\cdot\underline{u}|}{|\underline{u}|}, \qquad W = \overrightarrow{F}\cdot\underline{d}
$$

- **文字表述**：向量 a 在向量 u 方向上的投影为内积除以 u 模长平方再乘以向量 u；恒力做的功等于力向量与位移向量的内积。
- **适用条件与单位**：投影方向向量 \(\underline{u} \ne \underline{0}\)；做功单位为 \(\text{J}\)（力 \(\text{N}\)，位移 \(\text{m}\)）。
- **考场提醒**：注意区别：\(\operatorname{proj}_{\underline{u}}\underline{a}\) 结果是**向量**，而投影长度及功的结果均为**纯量**。

### 04 高频陷阱与避坑辨析
#### 误区一：计算 \(\overrightarrow{AB}\cdot\overrightarrow{BC}\) 未先让起点重合，直接代入三角形内角
- **典型错解**：在边长为 \(2\) 的等边三角形 \(ABC\) 中，算 \(\overrightarrow{AB}\cdot\overrightarrow{BC} = 2 \times 2 \times \cos 60^\circ = 2\)。
- **病因诊断**：\(\overrightarrow{AB}\) 指向 \(B\)，而 \(\overrightarrow{BC}\) 从 \(B\) 出发，两向量首尾相接！把 \(\overrightarrow{AB}\) 平移至从 \(B\) 出发后，它与 \(\overrightarrow{BC}\) 的夹角是外角 \(180^\circ - 60^\circ = 120^\circ\)。
- **正解规范**：夹角取 \(120^\circ\)，故 \(\overrightarrow{AB}\cdot\overrightarrow{BC} = 2 \times 2 \times \cos 120^\circ = -2\)（或先改写 \(\overrightarrow{AB} = -\overrightarrow{BA}\) 再算 \(-\overrightarrow{BA}\cdot\overrightarrow{BC}\)）。
- **自检口诀**：算几何图形中两有向线段内积前，先圈出两向量起点字母是否相同！若首尾相接，夹角必取补角 \(180^\circ - \theta_{\mathrm{in}}\)（内角补角）。

#### 误区二：套用投影公式把分母忘平方或把下标 \(\underline{u}\) 与 \(\underline{a}\) 搞反
- **典型错解**：求 \(\underline{b}\) 在 \(\underline{a}\) 方向上的投影 \(\operatorname{proj}_{\underline{a}}\underline{b}\) 时，错写成 \(\frac{\underline{a}\cdot\underline{b}}{|\underline{a}|}\underline{a}\) 或错乘上 \(\underline{b}\)。
- **病因诊断**：单位方向向量 \(\hat{\underline{a}} = \frac{\underline{a}}{|\underline{a}|}\) 已经有一个 \(|\underline{a}|\)，标量投影 \(\frac{\underline{a}\cdot\underline{b}}{|\underline{a}|}\) 再乘以单位向量 \(\frac{\underline{a}}{|\underline{a}|}\)，分母合并必为 \(|\underline{a}|^2\)！
- **正解规范**：拆成两步最不容易错：① 单位化方向向量 \(\hat{\underline{a}} = \frac{\underline{a}}{|\underline{a}|}\)；② 投影向量 \(= (\underline{b}\cdot\hat{\underline{a}})\hat{\underline{a}} = \frac{\underline{b}\cdot\underline{a}}{|\underline{a}|^2}\underline{a}\)。
- **自检口诀**：记住“方向在谁身上，分母平方与末尾向量就是谁”！

### 05 阶梯典例精讲
#### 例题 35.5 · 利用模长与正交条件求解线性组合参数（L2 模长正交）
已知 \(|\underline{a}| = 1\)，\(|\underline{b}| = 2\)，且向量 \(\underline{a} + k\underline{b}\) 与 \(\underline{a} - k\underline{b}\) 互相垂直，求实数 \(k\) 的值。（教材例题 10）

- **已知条件**：\(|\underline{a}| = 1,\; |\underline{b}| = 2\)，\((\underline{a}+k\underline{b})\perp(\underline{a}-k\underline{b})\)。
- **审题线索**：
  - 两向量垂直等价于内积为零
  - 利用内积分配律及 \(\underline{a}\cdot\underline{a} = |\underline{a}|^2\) 展开平方差结构
- **解题策略**：直接展开两垂直向量的内积方程，交叉项抵消后化为关于 \(k^2\) 的方程。
- **原理依据**：垂直条件 \(\underline{u}\cdot\underline{v} = 0\) 与 \(\underline{a}\cdot\underline{a} = |\underline{a}|^2\)。
- **规范解答步骤**：
  1. 因 \((\underline{a} + k\underline{b}) \perp (\underline{a} - k\underline{b})\)，故 \((\underline{a} + k\underline{b})\cdot(\underline{a} - k\underline{b}) = 0\)。
  2. 按内积分配律展开：\(\underline{a}\cdot\underline{a} - k(\underline{a}\cdot\underline{b}) + k(\underline{b}\cdot\underline{a}) - k^2(\underline{b}\cdot\underline{b}) = 0\)。
  3. 交叉项抵消得 \(|\underline{a}|^2 - k^2|\underline{b}|^2 = 0\)。
  4. 代入 \(|\underline{a}| = 1,\; |\underline{b}| = 2\)：\(1^2 - k^2(2^2) = 0 \implies 4k^2 = 1 \implies k = \pm\frac{1}{2}\)。
- **标准答案**：\(k = \pm\frac{1}{2}\)
- **采分点**：
  - 列出垂直内积为 \(0\) 并展开得 \(|\underline{a}|^2 - k^2|\underline{b}|^2 = 0\)（2分）
  - 正确解得 \(k = \pm\frac{1}{2}\)（1分）
- **验算核对**：几何意义：在菱形或等腰梯形中，\(\underline{a}\) 与 \(\pm\frac{1}{2}\underline{b}\) 长度均为 \(1\)，其和与差为菱形两条互相垂直的对角线！
- **易错提醒**：开方 \(k^2 = \frac{1}{4}\) 时容易漏掉负解 \(-\frac{1}{2}\)。

#### 例题 35.6 · 空间向量夹角（精确至 0.01°）与投影计算（L3 夹角与投影）
已知 \(\underline{a} = 2\underline{i} - \underline{j} + 2\underline{k}\) 与 \(\underline{b} = \underline{i} + 2\underline{j} - 2\underline{k}\)，求：(a) \(\underline{a}\) 与 \(\underline{b}\) 的夹角 \(\theta\)（精确至 \(0.01^\circ\)）；(b) \(\underline{b}\) 在 \(\underline{a}\) 方向上的投影 \(\operatorname{proj}_{\underline{a}}\underline{b}\) 及其投影长度。

- **已知条件**：\(\underline{a} = 2\underline{i}-\underline{j}+2\underline{k}\)，\(\underline{b} = \underline{i}+2\underline{j}-2\underline{k}\)。
- **审题线索**：
  - 先算出内积 \(\underline{a}\cdot\underline{b}\)、模 \(|\underline{a}|\) 与 \(|\underline{b}|\)
  - 注意投影下标是 \(\underline{a}\)，因此投影是 \(\underline{a}\) 的数乘倍数
- **解题策略**：算出内积与两模长后分别套用夹角公式和投影公式。
- **原理依据**：内积夹角公式与向量投影公式。
- **规范解答步骤**：
  1. 计算内积与模长：\(\underline{a}\cdot\underline{b} = 2(1) + (-1)(2) + 2(-2) = 2 - 2 - 4 = -4\)；\(|\underline{a}| = \sqrt{2^2 + (-1)^2 + 2^2} = 3\)；\(|\underline{b}| = \sqrt{1^2 + 2^2 + (-2)^2} = 3\)。
  2. (a) \(\cos\theta = \frac{\underline{a}\cdot\underline{b}}{|\underline{a}||\underline{b}|} = \frac{-4}{3 \times 3} = -\frac{4}{9}\)。因 \(0^\circ \le \theta \le 180^\circ\)，用角度制算得 \(\theta = \cos^{-1}\left(-\frac{4}{9}\right) \approx 116.39^\circ\)。
  3. (b) \(\operatorname{proj}_{\underline{a}}\underline{b} = \frac{\underline{b}\cdot\underline{a}}{|\underline{a}|^2}\underline{a} = \frac{-4}{3^2}(2\underline{i} - \underline{j} + 2\underline{k}) = -\frac{8}{9}\underline{i} + \frac{4}{9}\underline{j} - \frac{8}{9}\underline{k}\)。
  4. 投影长度为 \(|\operatorname{proj}_{\underline{a}}\underline{b}| = \frac{|\underline{b}\cdot\underline{a}|}{|\underline{a}|} = \frac{|-4|}{3} = \frac{4}{3}\)。
- **标准答案**：(a) \(116.39^\circ\)；(b) 投影为 \(-\frac{8}{9}\underline{i} + \frac{4}{9}\underline{j} - \frac{8}{9}\underline{k}\)，投影长度为 \(\frac{4}{3}\)。
- **采分点**：
  - 正确算出 \(\underline{a}\cdot\underline{b}=-4\) 及模 \(3, 3\)，求得 \(\theta \approx 116.39^\circ\)（3分）
  - 正确写出投影向量与非负投影长度 \(\frac{4}{3}\)（2分）
- **验算核对**：验证投影向量模长：\(\sqrt{\left(-\frac{8}{9}\right)^2 + \left(\frac{4}{9}\right)^2 + \left(-\frac{8}{9}\right)^2} = \frac{\sqrt{64+16+64}}{9} = \frac{12}{9} = \frac{4}{3}\)，完全吻合。
- **易错提醒**：投影长度必须取非负绝对值 \(\frac{4}{3}\)，不可保留负号 \(-\frac{4}{3}\)。

### 06 四阶实战练习题组
#### 第 1 题（`35.3-p1` · L1 正交求参 · Paper 1 选择题 · 选择题）
已知向量 \(\underline{a} = \begin{pmatrix} 3 \\ -2 \\ k \end{pmatrix}\) 与 \(\underline{b} = \begin{pmatrix} 2 \\ 5 \\ -1 \end{pmatrix}\) 互相垂直，则实数 \(k\) 的值为（　）

- A. \(4\)
- B. \(-4\)
- C. \(16\)
- D. \(-16\)

- **正确选项**：B
- **已知条件**：\(\underline{a} \perp \underline{b}\)。
- **思路提示**：两向量垂直直接令内积 \(a_1 b_1 + a_2 b_2 + a_3 b_3 = 0\)。
- **审题线索**：两向量垂直直接令内积 \(a_1 b_1 + a_2 b_2 + a_3 b_3 = 0\)。
- **解题策略**：利用正交内积为零求解。
- **原理依据**：\(\underline{a}\perp\underline{b} \iff \underline{a}\cdot\underline{b} = 0\)。
- **规范解答步骤**：
  1. \(3(2) + (-2)(5) + k(-1) = 0 \implies 6 - 10 - k = 0 \implies k = -4\)，选 B。
- **标准答案**：B
- **采分点参考**：正确列出内积为零解出 \(k = -4\)（2分）
- **验算校核**：\(3(2) + (-2)(5) + (-4)(-1) = 6 - 10 + 4 = 0\)。
- **失分警示**：移项 \(-4 - k = 0\) 时符号弄错变成 \(k = 4\)。

#### 第 2 题（`35.3-p2` · L2 起点重合夹角 · Paper 1 选择题 · 选择题）
在边长为 \(2\) 的等边三角形 \(ABC\) 中，\(\overrightarrow{AB}\cdot\overrightarrow{BC}\) 的值为（　）（教材例题 7(c)）

- A. \(-2\)
- B. \(2\)
- C. \(-2\sqrt{3}\)
- D. \(2\sqrt{3}\)

- **正确选项**：A
- **已知条件**：等边 \(\triangle ABC\) 边长 \(2\)。
- **思路提示**：平移使两向量起点重合，\(\overrightarrow{AB}\) 与 \(\overrightarrow{BC}\) 的夹角是 \(120^\circ\) 而非 \(60^\circ\)！
- **审题线索**：平移使两向量起点重合，\(\overrightarrow{AB}\) 与 \(\overrightarrow{BC}\) 的夹角是 \(120^\circ\) 而非 \(60^\circ\)！
- **解题策略**：找出起点重合夹角后套用 \(|\overrightarrow{AB}||\overrightarrow{BC}|\cos\theta\)。
- **原理依据**：内积几何定义与起点重合准则。
- **规范解答步骤**：
  1. 延长 \(AB\) 使 \(\overrightarrow{AB}\) 与 \(\overrightarrow{BC}\) 起点重合于 \(B\)，夹角 \(\theta = 180^\circ - 60^\circ = 120^\circ\)。
  2. \(\overrightarrow{AB}\cdot\overrightarrow{BC} = 2 \times 2 \times \cos 120^\circ = 4 \times \left(-\frac{1}{2}\right) = -2\)，选 A。
- **标准答案**：A
- **采分点参考**：正确取外角 \(120^\circ\) 算得 \(-2\)（2分）
- **验算校核**：改写 \(\overrightarrow{AB} = -\overrightarrow{BA}\)，则 \(-\overrightarrow{BA}\cdot\overrightarrow{BC} = -(2\cdot 2\cos 60^\circ) = -2\)。
- **失分警示**：误代入内角 \(60^\circ\) 就会直接落入陷阱选项 B。

#### 第 3 题（`35.3-p3` · L3 空间恒力做功 · Paper 2 物理应用 · 计算题）
一恒力 \(\overrightarrow{F} = 3\underline{i} + 4\underline{j} - 2\underline{k}\)（单位：\(\text{N}\)）将某物体从点 \(A(1, 0, 2)\) 沿直线移动至点 \(B(4, 2, -1)\)（坐标单位：\(\text{m}\)），求该力所做的功 \(W\)。

- **已知条件**：\(\overrightarrow{F} = 3\underline{i} + 4\underline{j} - 2\underline{k}\text{ N}\)，起点 \(A(1,0,2)\)，终点 \(B(4,2,-1)\)。
- **思路提示**：先求出位移向量 \(\underline{d} = \overrightarrow{AB}\)，再计算内积 \(W = \overrightarrow{F}\cdot\underline{d}\)。
- **审题线索**：先求出位移向量 \(\underline{d} = \overrightarrow{AB}\)，再计算内积 \(W = \overrightarrow{F}\cdot\underline{d}\)。
- **解题策略**：求位移向量后与力向量作内积。
- **原理依据**：功的向量内积公式 \(W = \overrightarrow{F}\cdot\underline{d}\)。
- **规范解答步骤**：
  1. 位移向量 \(\underline{d} = \overrightarrow{AB} = \begin{pmatrix} 4 - 1 \\ 2 - 0 \\ -1 - 2 \end{pmatrix} = \begin{pmatrix} 3 \\ 2 \\ -3 \end{pmatrix}\text{ m}\)。
  2. 所做的功 \(W = \overrightarrow{F}\cdot\underline{d} = 3(3) + 4(2) + (-2)(-3) = 9 + 8 + 6 = 23\text{ J}\)。
- **标准答案**：\(23\text{ J}\)
- **采分点参考**：
  - 算对位移向量 \(\overrightarrow{AB}\)（1分）
  - 利用内积求得 \(23\text{ J}\)（2分）
- **验算校核**：逐项符号检查：\(3\times 3 = 9\)，\(4\times 2 = 8\)，\((-2)(-3) = +6\)，总和 \(23\)。
- **失分警示**：若把位移错算成 \(\overrightarrow{BA}\) 会得出负功 \(-23\text{ J}\)；且勿忘标明单位 \(\text{J}\)。

#### 第 4 题（`35.3-p4` · L4 单位向量组合综合 · Paper 2 综合题 · 计算题）
已知两个单位向量 \(\underline{u}\) 与 \(\underline{v}\) 的夹角为 \(60^\circ\)，若 \((\underline{u} + 2\underline{v}) \perp (k\underline{u} - \underline{v})\)，求实数 \(k\) 的值，并计算 \(|\underline{u} - 2\underline{v}|\)。（参考教材习题 35.3 Q7 与总复习题 Q15）

- **已知条件**：\(|\underline{u}| = |\underline{v}| = 1\)，夹角 \(60^\circ\)，\((\underline{u}+2\underline{v})\perp(k\underline{u}-\underline{v})\)。
- **思路提示**：由单位向量知 \(|\underline{u}| = |\underline{v}| = 1\)，先算出 \(\underline{u}\cdot\underline{v} = \frac{1}{2}\)，再分别展开正交内积及模长平方。
- **审题线索**：由单位向量知 \(|\underline{u}| = |\underline{v}| = 1\)，先算出 \(\underline{u}\cdot\underline{v} = \frac{1}{2}\)，再分别展开正交内积及模长平方。
- **解题策略**：先求基础内积 \(\underline{u}\cdot\underline{v}\)，再展开垂直方程与模平方。
- **原理依据**：内积几何定义、分配律与模长平方公式。
- **规范解答步骤**：
  1. 因 \(\underline{u}, \underline{v}\) 为单位向量，故 \(|\underline{u}|^2 = |\underline{v}|^2 = 1\)，且 \(\underline{u}\cdot\underline{v} = 1 \cdot 1 \cdot \cos 60^\circ = \frac{1}{2}\)。
  2. 由正交条件：\((\underline{u} + 2\underline{v})\cdot(k\underline{u} - \underline{v}) = k|\underline{u}|^2 + (2k - 1)(\underline{u}\cdot\underline{v}) - 2|\underline{v}|^2 = 0\)。
  3. 代入数值：\(k + (2k - 1)\cdot\frac{1}{2} - 2 = 0 \implies 2k + 2k - 1 - 4 = 0 \implies 4k = 5 \implies k = \frac{5}{4}\)。
  4. 计算模长平方：\(|\underline{u} - 2\underline{v}|^2 = |\underline{u}|^2 - 4(\underline{u}\cdot\underline{v}) + 4|\underline{v}|^2 = 1 - 4\left(\frac{1}{2}\right) + 4(1) = 3\)，故 \(|\underline{u} - 2\underline{v}| = \sqrt{3}\)。
- **标准答案**：\(k = \frac{5}{4}\)，\(|\underline{u} - 2\underline{v}| = \sqrt{3}\)
- **采分点参考**：
  - 算出 \(\underline{u}\cdot\underline{v} = \frac{1}{2}\)（1分）
  - 展开正交内积求得 \(k = \frac{5}{4}\)（2分）
  - 展开 \(|\underline{u}-2\underline{v}|^2 = 3\) 并开方得 \(\sqrt{3}\)（2分）
- **验算校核**：当 \(k = \frac{5}{4}\) 时，\(\frac{5}{4} + \frac{3}{2}\cdot\frac{1}{2} - 2 = \frac{5+3}{4} - 2 = 0\)，成立；三角形边长 \(1, 2\) 夹角 \(60^\circ\) 由余弦定理对边长确为 \(\sqrt{1+4-2} = \sqrt{3}\)。
- **失分警示**：算完 \(|\underline{u} - 2\underline{v}|^2 = 3\) 后忘记开平方根而直接答 \(3\)！

### 07 考前 60 秒速记
- \(\underline{a}\cdot\underline{b} = a_1 b_1 + a_2 b_2 + a_3 b_3 = |\underline{a}||\underline{b}|\cos\theta\)（纯量！夹角 \(0^\circ \le \theta \le 180^\circ\)，起点必重合）。
- 垂直 \(\iff \underline{a}\cdot\underline{b} = 0\)；展开 \(|\underline{a} \pm \underline{b}|^2 = |\underline{a}|^2 \pm 2(\underline{a}\cdot\underline{b}) + |\underline{b}|^2\)。
- 投影向量 \(\operatorname{proj}_{\underline{u}}\underline{a} = \frac{\underline{a}\cdot\underline{u}}{|\underline{u}|^2}\underline{u}\)；投影长度 \(\frac{|\underline{a}\cdot\underline{u}|}{|\underline{u}|}\)；功 \(W = \overrightarrow{F}\cdot\underline{d}\)。

### 08 本节通关自检与教材知识库溯源
#### 本节通关快测
求向量 \(\underline{a} = \begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix}\) 在向量 \(\underline{u} = \begin{pmatrix} 2 \\ -1 \\ 2 \end{pmatrix}\) 方向上的投影向量 \(\operatorname{proj}_{\underline{u}}\underline{a}\)。

- **规范解答步骤**：
  1. \(\underline{a}\cdot\underline{u} = 1(2) + 2(-1) + 2(2) = 4\)，\(|\underline{u}|^2 = 2^2 + (-1)^2 + 2^2 = 9\)。
  2. \(\operatorname{proj}_{\underline{u}}\underline{a} = \frac{4}{9}\begin{pmatrix} 2 \\ -1 \\ 2 \end{pmatrix} = \begin{pmatrix} \frac{8}{9} \\ -\frac{4}{9} \\ \frac{8}{9} \end{pmatrix}\)。
- **标准答案**：\(\begin{pmatrix} \frac{8}{9} \\ -\frac{4}{9} \\ \frac{8}{9} \end{pmatrix}\)
- **采分点参考**：
  - 算对 \(\underline{a}\cdot\underline{u}=4\) 与 \(|\underline{u}|^2=9\)（1分）
  - 写出投影向量（1分）

#### 关联教材知识库条目
- **[高数三 高三下 P118–127] 向量的内积（夹角、垂直、投影与功）**（公式 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高三上·下册））
  - 核心内容：定义空间向量内积 \(\underline{a}\cdot\underline{b} = a_1 b_1 + a_2 b_2 + a_3 b_3 = |\underline{a}||\underline{b}|\cos\theta\)，解决角度制夹角（保留两位小数）、正交垂直判别、向量投影 \(\operatorname{proj}_{\underline{u}}\underline{a}\) 及恒力做功 \(W = \overrightarrow{F}\cdot\underline{d}\)。
  $$
  \underline{a}\cdot\underline{b} = a_1 b_1 + a_2 b_2 + a_3 b_3 = |\underline{a}||\underline{b}|\cos\theta \; (0^\circ \le \theta \le 180^\circ), \quad \operatorname{proj}_{\underline{u}}\underline{a} = \frac{\underline{a}\cdot\underline{u}}{|\underline{u}|^2}\underline{u}, \quad W = \overrightarrow{F}\cdot\underline{d}
  $$
  - 要点：算夹角必须先平移令两向量“起点重合”（如 \(\overrightarrow{AB}\) 与 \(\overrightarrow{BC}\) 夹角为外角 \(180^\circ - B\)）。
  - 要点：非零向量 \(\underline{a}\perp\underline{b} \iff \underline{a}\cdot\underline{b}=0\)；展开模长平方用 \(|\underline{a}\pm\underline{b}|^2 = |\underline{a}|^2 \pm 2\underline{a}\cdot\underline{b} + |\underline{b}|^2\)。
  - 要点：投影向量结果是向量，投影长度 \(\frac{|\underline{a}\cdot\underline{u}|}{|\underline{u}|}\) 取非负纯量。
  - 标签：向量内积、夹角、正交、向量投影、做功

---
## 35.4 向量的外积（高三下 P127–132）

### 01 考纲与教材锚点
- **教材页码**：高三下 P127–132
- **考纲条目**：外积三阶行列式定义、反交换律与右手定则、正交性、|a × b| = |a||b|sinθ、平行条件、平行四边形与三角形面积
- **适用大考**：校内预试 (pre_exam)、毕业考 (sem2_final)、UEC 统考 (uec)
- **考频权重**：求空间法向量与几何面积的必杀技（35.5 求三点/线点平面全靠外积）
- **核心术语**：向量的外积 / 叉积 (Cross Product) · 三阶行列式展开 (3x3 Determinant Expansion) · 反交换律 (Anticommutativity) · 右手定则 (Right-Hand Rule) · 平行四边形面积 (Area of Parallelogram)
- **前置基础**：
  - 二阶与三阶行列式按第一行展开计算
  - 空间向量内积与模长计算
- **学习目标**：
  - 熟练使用三阶行列式计算两空间向量的外积 \(\underline{a}\times\underline{b}\)，并能利用内积为零检验正交性
  - 掌握外积反交换律 \(\underline{b}\times\underline{a} = -\underline{a}\times\underline{b}\)、基向量循环表与外积判平行 \(\underline{a}\times\underline{b} = \underline{0}\)
  - 应用 \(|\underline{a}\times\underline{b}| = |\underline{a}||\underline{b}|\sin\theta\) 计算邻边平行四边形面积 \(|\overrightarrow{AB}\times\overrightarrow{AD}|\) 与三角形面积 \(\frac{1}{2}|\overrightarrow{AB}\times\overrightarrow{AC}|\)

### 02 核心概念、实验与对照表
#### [核心定义] 外积的三阶行列式定义与右手定则方向（高三下 P127–130）
两个空间向量 \(\underline{a} = a_1\underline{i}+a_2\underline{j}+a_3\underline{k}\) 与 \(\underline{b} = b_1\underline{i}+b_2\underline{j}+b_3\underline{k}\) 的外积 \(\underline{a}\times\underline{b}\) 是一个**向量**（而非纯量！），通过三阶行列式第一行展开定义为：\(\underline{a}\times\underline{b} = \begin{vmatrix} \underline{i} & \underline{j} & \underline{k} \\ a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \end{vmatrix} = \begin{vmatrix} a_2 & a_3 \\ b_2 & b_3 \end{vmatrix}\underline{i} - \begin{vmatrix} a_1 & a_3 \\ b_1 & b_3 \end{vmatrix}\underline{j} + \begin{vmatrix} a_1 & a_2 \\ b_1 & b_2 \end{vmatrix}\underline{k}\)。

由 \(\underline{a}\cdot(\underline{a}\times\underline{b}) = 0\) 与 \(\underline{b}\cdot(\underline{a}\times\underline{b}) = 0\) 可知，**\(\underline{a}\times\underline{b}\) 同时垂直于 \(\underline{a}\) 与 \(\underline{b}\)**，其方向符合**右手定则**：右手四指从 \(\underline{a}\) 沿小于 \(180^\circ\) 的角弯向 \(\underline{b}\)，大拇指所指即 \(\underline{a}\times\underline{b}\) 的方向。

标准基向量外积遵循顺时针循环：\(\underline{i}\times\underline{j} = \underline{k}\)，\(\underline{j}\times\underline{k} = \underline{i}\)，\(\underline{k}\times\underline{i} = \underline{j}\)；逆序取负号（如 \(\underline{j}\times\underline{i} = -\underline{k}\)）；自身外积为零向量（\(\underline{i}\times\underline{i} = \underline{0}\)）。

> **核心提炼**：外积算完立刻心算一个内积检验：把算出的 \(\underline{a}\times\underline{b}\) 和原向量 \(\underline{a}\) 点乘，若不等于 \(0\)，必定算错符号或行列式！

#### [微观本质] 反交换律、外积模长 \(|\underline{a}\times\underline{b}|\) 与几何面积（高三下 P128–132）
外积代数性质：**反交换律 \(\underline{b}\times\underline{a} = -(\underline{a}\times\underline{b})\)**、\(\underline{a}\times\underline{a} = \underline{0}\)、分配律 \(\underline{a}\times(\underline{b}+\underline{c}) = \underline{a}\times\underline{b}+\underline{a}\times\underline{c}\) 与数乘结合律。注意：**外积一般不满足结合律**（即 \((\underline{a}\times\underline{b})\times\underline{c} \ne \underline{a}\times(\underline{b}\times\underline{c})\)）。

由拉格朗日恒等式 \(|\underline{a}\times\underline{b}|^2 + (\underline{a}\cdot\underline{b})^2 = |\underline{a}|^2|\underline{b}|^2\) 结合 \(0^\circ \le \theta \le 180^\circ\)（\(\sin\theta \ge 0\)），推得外积模长公式：**\(|\underline{a}\times\underline{b}| = |\underline{a}||\underline{b}|\sin\theta\)**。从而非零两向量平行当且仅当 **\(\underline{a}\times\underline{b} = \underline{0}\)**。

面积应用：以 \(\overrightarrow{OA}\) 与 \(\overrightarrow{OB}\) 为邻边的平行四边形 \(OACB\) 面积为 **\(|\overrightarrow{OA}\times\overrightarrow{OB}|\)**；以 \(\overrightarrow{AB}\) 与 \(\overrightarrow{AC}\) 为邻边的 \(\triangle ABC\) 面积为其一半，即 **\(\frac{1}{2}|\overrightarrow{AB}\times\overrightarrow{AC}|\)**。

> **核心提炼**：求平行四边形 \(PQRS\) 面积，务必用**共起点两条邻边**（如 \(\overrightarrow{PQ}\) 与 \(\overrightarrow{PS}\)，或 \(\overrightarrow{QP}\) 与 \(\overrightarrow{QR}\)）作外积取模，绝不能拿对边或任意不共面向量乱乘！

#### [对比速览] 向量的内积 vs 外积全面对比速查表（35.4）（高三下 P118–132）
考试高频混淆“内积”与“外积”的结果类型、交换性与几何判别，对照下表一眼厘清：

| 对比项目 | 向量内积 \(\underline{a}\cdot\underline{b}\) | 向量外积 \(\underline{a}\times\underline{b}\) |
| --- | --- | --- |
| 运算结果类型 | 纯量（一个实数） | 向量（三维列向量） |
| 交换性 | 满足交换律：\(\underline{a}\cdot\underline{b} = \underline{b}\cdot\underline{a}\) | 反交换律：\(\underline{b}\times\underline{a} = -(\underline{a}\times\underline{b})\) |
| 模长夹角式 | \(\underline{a}\cdot\underline{b} = \|\underline{a}\|\|\underline{b}\|\cos\theta\) | \(\|\underline{a}\times\underline{b}\| = \|\underline{a}\|\|\underline{b}\|\sin\theta\) |
| 等于零的条件（非零向量） | \(\underline{a}\cdot\underline{b} = 0 \iff \underline{a} \perp \underline{b}\)（垂直） | \(\underline{a}\times\underline{b} = \underline{0} \iff \underline{a} // \underline{b}\)（平行） |

> **核心提炼**：记住最简口诀：内积零是**垂直**（\(\cos 90^\circ = 0\)），外积零是**平行**（\(\sin 0^\circ = 0\)）！

### 03 图表说明与必背公式卡
#### 必背公式与方程式
##### 向量外积的三阶行列式定义与反交换律（高三下 P127–128）

$$
\underline{a}\times\underline{b} = \begin{vmatrix} \underline{i} & \underline{j} & \underline{k} \\ a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \end{vmatrix} = (a_2 b_3 - a_3 b_2)\underline{i} - (a_1 b_3 - a_3 b_1)\underline{j} + (a_1 b_2 - a_2 b_1)\underline{k}, \qquad \underline{b}\times\underline{a} = -\underline{a}\times\underline{b}
$$

- **文字表述**：两向量的外积由三阶行列式第一行按代数余子式展开定义，调换相乘顺序结果变为相反向量。
- **适用条件与单位**：适用于三维空间向量 \(\underline{a}, \underline{b}\)；外积向量同时垂直于 \(\underline{a}\) 与 \(\underline{b}\)。
- **考场提醒**：展开时中间项 \(\underline{j}\) 前面**必须带有负号**！外积等于 \(\underline{0}\) 千万不要漏写下划线写成纯量 \(0\)。

##### 外积大小、平行四边形面积与三角形面积（高三下 P130–131）

$$
|\underline{a}\times\underline{b}| = |\underline{a}||\underline{b}|\sin\theta, \qquad S_{PQRS} = |\overrightarrow{PQ}\times\overrightarrow{PS}|, \qquad S_{\triangle ABC} = \frac{1}{2}|\overrightarrow{AB}\times\overrightarrow{AC}|
$$

- **文字表述**：外积的模等于两向量模长积乘以夹角正弦，几何上等于以两向量为邻边的平行四边形面积；三角形面积为其一半。
- **适用条件与单位**：夹角 \(0^\circ \le \theta \le 180^\circ\)；面积计算中的两向量必须是从同一顶点出发的两条邻边。
- **考场提醒**：结合内积与外积的恒等式：\(|\underline{a}\times\underline{b}|^2 + (\underline{a}\cdot\underline{b})^2 = |\underline{a}|^2|\underline{b}|^2\) 常在选择题直接考查。

### 04 高频陷阱与避坑辨析
#### 误区一：展开三阶行列式求外积时漏掉 \(\underline{j}\) 分量前面的负号
- **典型错解**：计算 \(\underline{a}\times\underline{b}\) 时直接把中间项写成 \(+\begin{vmatrix} a_1 & a_3 \\ b_1 & b_3 \end{vmatrix}\underline{j}\)。
- **病因诊断**：\(\underline{j}\) 位于行列式第 1 行第 2 列，代数余子式符号因子 \((-1)^{1+2} = -1\)，不加负号会导致算出的向量根本不垂直于 \(\underline{a}, \underline{b}\)。
- **正解规范**：展开式中间固定写负号：\((a_2 b_3 - a_3 b_2)\underline{i} - (a_1 b_3 - a_3 b_1)\underline{j} + (a_1 b_2 - a_2 b_1)\underline{k}\)。
- **自检口诀**：每次算完外积用 3 秒钟心算：结果与第一个向量 \(\underline{a}\) 的点乘和是否为 \(0\)？只要不是 \(0\)，马上重点复查 \(\underline{j}\) 分量的正负号！

#### 误区二：求三角形面积忘记乘 \(\frac{1}{2}\)，或随意用两条不对接的边算外积
- **典型错解**：算 \(\triangle ABC\) 面积直接答 \(|\overrightarrow{AB}\times\overrightarrow{AC}|\)；或求平行四边形 \(PQRS\) 面积用 \(\overrightarrow{PQ}\times\overrightarrow{RS}\)。
- **病因诊断**：\(\overrightarrow{PQ}\) 与 \(\overrightarrow{RS}\) 是平行的对边，外积直接为 \(\underline{0}\)；而外积模长给出的是平行四边形面积而非三角形面积。
- **正解规范**：平行四边形取邻边 \(\overrightarrow{PQ}\times\overrightarrow{PS}\)（或 \(\overrightarrow{QP}\times\overrightarrow{QR}\)）取模；三角形取 \(\frac{1}{2}|\overrightarrow{AB}\times\overrightarrow{AC}|\)。
- **自检口诀**：先在草稿纸画个小四边形标上 \(P-Q-R-S\) 顺时针顺序，确认挑出的两条边共顶点且不平行！

### 05 阶梯典例精讲
#### 例题 35.7 · 计算外积 \(\underline{a}\times\underline{b}\)、\(\underline{b}\times\underline{a}\) 并验证正交性（L1 外积与正交）
已知向量 \(\underline{a} = \begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix}\) 与 \(\underline{b} = \begin{pmatrix} 1 \\ 4 \\ -2 \end{pmatrix}\)，求 \(\underline{a}\times\underline{b}\) 与 \(\underline{b}\times\underline{a}\)，并验证 \(\underline{a}\times\underline{b}\) 同时垂直于 \(\underline{a}\) 与 \(\underline{b}\)。（教材例题 13 同型）

- **已知条件**：\(\underline{a} = 2\underline{i}-\underline{j}+3\underline{k}\)，\(\underline{b} = \underline{i}+4\underline{j}-2\underline{k}\)。
- **审题线索**：
  - 按三阶行列式第一行展开，中间 \(\underline{j}\) 项带负号
  - 直接用 \(\underline{b}\times\underline{a} = -(\underline{a}\times\underline{b})\)，再用内积为零验正交
- **解题策略**：三阶行列式展开求 \(\underline{a}\times\underline{b}\)，取相反向量得 \(\underline{b}\times\underline{a}\)，再计算内积检验正交。
- **原理依据**：外积行列式定义、反交换律与正交性。
- **规范解答步骤**：
  1. \(\underline{a}\times\underline{b} = \begin{vmatrix} \underline{i} & \underline{j} & \underline{k} \\ 2 & -1 & 3 \\ 1 & 4 & -2 \end{vmatrix} = \begin{vmatrix} -1 & 3 \\ 4 & -2 \end{vmatrix}\underline{i} - \begin{vmatrix} 2 & 3 \\ 1 & -2 \end{vmatrix}\underline{j} + \begin{vmatrix} 2 & -1 \\ 1 & 4 \end{vmatrix}\underline{k}\)。
  2. 计算各二阶行列式：\((2 - 12)\underline{i} - (-4 - 3)\underline{j} + (8 - (-1))\underline{k} = -10\underline{i} + 7\underline{j} + 9\underline{k}\)。
  3. 由反交换律：\(\underline{b}\times\underline{a} = -(\underline{a}\times\underline{b}) = 10\underline{i} - 7\underline{j} - 9\underline{k}\)。
  4. 正交验证：\(\underline{a}\cdot(\underline{a}\times\underline{b}) = 2(-10) + (-1)(7) + 3(9) = -20 - 7 + 27 = 0\)；\(\underline{b}\cdot(\underline{a}\times\underline{b}) = 1(-10) + 4(7) + (-2)(9) = -10 + 28 - 18 = 0\)，故 \(\underline{a}\times\underline{b}\) 同时垂直于 \(\underline{a}\) 与 \(\underline{b}\)。
- **标准答案**：\(\underline{a}\times\underline{b} = -10\underline{i} + 7\underline{j} + 9\underline{k}\)，\(\underline{b}\times\underline{a} = 10\underline{i} - 7\underline{j} - 9\underline{k}\)；内积皆为 \(0\) 得证正交。
- **采分点**：
  - 正确展开行列式算得 \(\underline{a}\times\underline{b}\) 与 \(\underline{b}\times\underline{a}\)（3分）
  - 算出两个内积皆为零完成正交验证（1分）
- **验算核对**：两内积均为 \(0\) 即自证计算零失误。
- **易错提醒**：在 \(\underline{j}\) 项计算 \(-(-4-3)\) 时容易漏掉一层负号错算成 \(-7\underline{j}\)。

#### 例题 35.8 · 利用外积求空间三角形面积与公共垂直单位向量（L2 面积与法向）
已知空间三点 \(A(1, 2, -1)\)、\(B(3, 0, 2)\)、\(C(0, 3, 1)\)，求：(a) \(\triangle ABC\) 的面积；(b) 同时垂直于 \(\overrightarrow{AB}\) 与 \(\overrightarrow{AC}\) 的单位向量。

- **已知条件**：\(A(1,2,-1),\; B(3,0,2),\; C(0,3,1)\)。
- **审题线索**：
  - 先求共起点邻边 \(\overrightarrow{AB}\) 与 \(\overrightarrow{AC}\) 并算其外积
  - (a) 面积为外积模的一半；(b) 公共垂直单位向量有正反两个方向（\(\pm\)）
- **解题策略**：计算 \(\overrightarrow{AB}\times\overrightarrow{AC}\)，取一半模长求面积，再单位化加 \(\pm\) 号。
- **原理依据**：外积的正交性、单位向量与三角形面积公式。
- **规范解答步骤**：
  1. \(\overrightarrow{AB} = \begin{pmatrix} 2 \\ -2 \\ 3 \end{pmatrix}\)，\(\overrightarrow{AC} = \begin{pmatrix} -1 \\ 1 \\ 2 \end{pmatrix}\)。
  2. \(\overrightarrow{AB}\times\overrightarrow{AC} = \begin{vmatrix} \underline{i} & \underline{j} & \underline{k} \\ 2 & -2 & 3 \\ -1 & 1 & 2 \end{vmatrix} = (-4 - 3)\underline{i} - (4 + 3)\underline{j} + (2 - 2)\underline{k} = \begin{pmatrix} -7 \\ -7 \\ 0 \end{pmatrix}\)。
  3. 模长 \(|\overrightarrow{AB}\times\overrightarrow{AC}| = \sqrt{(-7)^2 + (-7)^2 + 0^2} = \sqrt{98} = 7\sqrt{2}\)。
  4. (a) \(S_{\triangle ABC} = \frac{1}{2}|\overrightarrow{AB}\times\overrightarrow{AC}| = \frac{7\sqrt{2}}{2}\)。
  5. (b) 所求单位向量有两个方向：\(\pm\frac{1}{7\sqrt{2}}\begin{pmatrix} -7 \\ -7 \\ 0 \end{pmatrix} = \pm\begin{pmatrix} \frac{\sqrt{2}}{2} \\ \frac{\sqrt{2}}{2} \\ 0 \end{pmatrix}\)（即 \(\pm\left(\frac{\sqrt{2}}{2}\underline{i} + \frac{\sqrt{2}}{2}\underline{j}\right)\)）。
- **标准答案**：(a) \(\frac{7\sqrt{2}}{2}\)；(b) \(\pm\left(\frac{\sqrt{2}}{2}\underline{i} + \frac{\sqrt{2}}{2}\underline{j}\right)\)。
- **采分点**：
  - 算对 \(\overrightarrow{AB}\times\overrightarrow{AC} = (-7, -7, 0)^T\) 及模长（2分）
  - 求得 \(S_{\triangle ABC} = \frac{7\sqrt{2}}{2}\) 与带 \(\pm\) 号的两个单位向量（3分）
- **验算核对**：验算内积：\((-7)(2)+(-7)(-2)+0=0\)，\((-7)(-1)+(-7)(1)+0=0\)，正交成立。
- **易错提醒**：第 (b) 问只写出一个正方向而漏掉反方向的 \(-\) 号，容易被扣 1 分！

### 06 四阶实战练习题组
#### 第 1 题（`35.4-p1` · L1 基向量循环外积 · Paper 1 选择题 · 选择题）
化简 \(\underline{i}\times(\underline{j}\times\underline{k}) + \underline{j}\times(\underline{i}\times\underline{j})\) 的结果为（　）

- A. \(\underline{i}\)
- B. \(-\underline{i}\)
- C. \(\underline{k}\)
- D. \(\underline{0}\)

- **正确选项**：A
- **已知条件**：标准基向量复合外积式。
- **思路提示**：由内向外先算括号：\(\underline{j}\times\underline{k} = \underline{i}\)，\(\underline{i}\times\underline{j} = \underline{k}\)，注意自身外积为 \(\underline{0}\)。
- **审题线索**：由内向外先算括号：\(\underline{j}\times\underline{k} = \underline{i}\)，\(\underline{i}\times\underline{j} = \underline{k}\)，注意自身外积为 \(\underline{0}\)。
- **解题策略**：按括号顺序套用基向量外积循环表。
- **原理依据**：基向量外积 \(\underline{i}\times\underline{j}=\underline{k},\; \underline{j}\times\underline{k}=\underline{i},\; \underline{k}\times\underline{i}=\underline{j}\)。
- **规范解答步骤**：
  1. \(\underline{j}\times\underline{k} = \underline{i}\), 故 \(\underline{i}\times(\underline{j}\times\underline{k}) = \underline{i}\times\underline{i} = \underline{0}\)。
  2. \(\underline{i}\times\underline{j} = \underline{k}\), 故 \(\underline{j}\times(\underline{i}\times\underline{j}) = \underline{j}\times\underline{k} = \underline{i}\)。
  3. 原式 \(= \underline{0} + \underline{i} = \underline{i}\)，选 A。
- **标准答案**：A
- **采分点参考**：正确算得两项外积和为 \(\underline{i}\)（2分）
- **验算校核**：若误用结合律改变括号，第二项会错成 \((\underline{j}\times\underline{i})\times\underline{j} = (-\underline{k})\times\underline{j} = \underline{i}\)（碰巧相同），但第一项若改括号 \((\underline{i}\times\underline{j})\times\underline{k} = \underline{k}\times\underline{k}=\underline{0}\)；仍须严守先算括号原则。
- **失分警示**：记反 \(\underline{j}\times\underline{k}\) 方向或误以为 \(\underline{i}\times\underline{i}=1\)。

#### 第 2 题（`35.4-p2` · L2 内积外积恒等式 · Paper 1 选择题 · 选择题）
已知 \(|\underline{a}| = 3\)，\(|\underline{b}| = 4\)，且 \(\underline{a}\cdot\underline{b} = -6\)，则 \(|\underline{a}\times\underline{b}|\) 的值为（　）

- A. \(6\sqrt{3}\)
- B. \(6\)
- C. \(12\)
- D. \(6\sqrt{5}\)

- **正确选项**：A
- **已知条件**：\(|\underline{a}|=3,\; |\underline{b}|=4,\; \underline{a}\cdot\underline{b}=-6\)。
- **思路提示**：直接利用教材恒等式 \(|\underline{a}\times\underline{b}|^2 + (\underline{a}\cdot\underline{b})^2 = |\underline{a}|^2|\underline{b}|^2\)（或先求 \(\cos\theta\) 再求 \(\sin\theta\)）。
- **审题线索**：直接利用教材恒等式 \(|\underline{a}\times\underline{b}|^2 + (\underline{a}\cdot\underline{b})^2 = |\underline{a}|^2|\underline{b}|^2\)（或先求 \(\cos\theta\) 再求 \(\sin\theta\)）。
- **解题策略**：套用恒等式 \(|\underline{a}\times\underline{b}|^2 = |\underline{a}|^2|\underline{b}|^2 - (\underline{a}\cdot\underline{b})^2\)。
- **原理依据**：外积大小与内积平方恒等关系。
- **规范解答步骤**：
  1. \(|\underline{a}\times\underline{b}|^2 = 3^2 \cdot 4^2 - (-6)^2 = 144 - 36 = 108\)。
  2. 因为模长非负，故 \(|\underline{a}\times\underline{b}| = \sqrt{108} = 6\sqrt{3}\)，选 A。
- **标准答案**：A
- **采分点参考**：运用恒等式算得 \(\sqrt{108} = 6\sqrt{3}\)（2分）
- **验算校核**：由 \(\cos\theta = -6/12 = -1/2 \implies \theta = 120^\circ\)，故 \(|\underline{a}\times\underline{b}| = 3\cdot 4\sin 120^\circ = 6\sqrt{3}\)。
- **失分警示**：计算 \(144 - (-6)^2\) 时把 \((-6)^2\) 错算成 \(-36\) 得 \(144 + 36 = 180\)（即陷阱选项 D）。

#### 第 3 题（`35.4-p3` · L3 平行四边形顶点与面积 · Paper 2 规范计算 · 计算题）
已知平行四边形 \(PQRS\) 的三个连续顶点为 \(P(1, 0, -2)\)、\(Q(3, -1, 1)\)、\(R(2, 4, 0)\)，求顶点 \(S\) 的坐标及平行四边形 \(PQRS\) 的面积。（教材例题 14 与习题 35.4 Q3 同型）

- **已知条件**：平行四边形 \(PQRS\) 连续三顶点 \(P, Q, R\)。
- **思路提示**：由 \(\overrightarrow{PS} = \overrightarrow{QR}\) 求出 \(S\)，再计算共起点邻边 \(\overrightarrow{PQ}\times\overrightarrow{PS}\) 的模长。
- **审题线索**：由 \(\overrightarrow{PS} = \overrightarrow{QR}\) 求出 \(S\)，再计算共起点邻边 \(\overrightarrow{PQ}\times\overrightarrow{PS}\) 的模长。
- **解题策略**：向量相等定第四顶点，外积模长求面积。
- **原理依据**：外积平行四边形面积公式。
- **规范解答步骤**：
  1. \(\overrightarrow{PS} = \overrightarrow{QR} = \begin{pmatrix} 2 - 3 \\ 4 - (-1) \\ 0 - 1 \end{pmatrix} = \begin{pmatrix} -1 \\ 5 \\ -1 \end{pmatrix}\)，故 \(\overrightarrow{OS} = \begin{pmatrix} 1 \\ 0 \\ -2 \end{pmatrix} + \begin{pmatrix} -1 \\ 5 \\ -1 \end{pmatrix} = \begin{pmatrix} 0 \\ 5 \\ -3 \end{pmatrix}\)，即 \(S(0, 5, -3)\)。
  2. 取邻边 \(\overrightarrow{PQ} = \begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix}\) 与 \(\overrightarrow{PS} = \begin{pmatrix} -1 \\ 5 \\ -1 \end{pmatrix}\)。
  3. \(\overrightarrow{PQ}\times\overrightarrow{PS} = (1 - 15)\underline{i} - (-2 + 3)\underline{j} + (10 - 1)\underline{k} = -14\underline{i} - \underline{j} + 9\underline{k}\)。
  4. 面积 \(= |\overrightarrow{PQ}\times\overrightarrow{PS}| = \sqrt{(-14)^2 + (-1)^2 + 9^2} = \sqrt{196 + 1 + 81} = \sqrt{278}\)。
- **标准答案**：\(S(0, 5, -3)\)，面积为 \(\sqrt{278}\)
- **采分点参考**：
  - 正确求得 \(S(0, 5, -3)\)（2分）
  - 算对 \(\overrightarrow{PQ}\times\overrightarrow{PS}\) 及面积 \(\sqrt{278}\)（3分）
- **验算校核**：正交验算：\((-14)(2)+(-1)(-1)+9(3) = -28+1+27 = 0\)；\((-14)(-1)+(-1)(5)+9(-1) = 14-5-9 = 0\)。
- **失分警示**：若改用 \(\overrightarrow{PQ}\) 与 \(\overrightarrow{QR}\) 算外积，其模长虽恰好相等，但逻辑上务必用共起点邻边如 \(\overrightarrow{QP}\times\overrightarrow{QR}\) 或 \(\overrightarrow{PQ}\times\overrightarrow{PS}\)。

#### 第 4 题（`35.4-p4` · L4 零外积平行与面积 · Paper 2 综合题 · 计算题）
已知向量 \(\underline{a} = \begin{pmatrix} 2 \\ -1 \\ m \end{pmatrix}\) 与 \(\underline{b} = \begin{pmatrix} n \\ 3 \\ -6 \end{pmatrix}\) 互相平行，利用外积为零求实数 \(m, n\) 的值；再求以 \(\underline{a}\) 与 \(\underline{c} = \begin{pmatrix} 1 \\ 2 \\ 1 \end{pmatrix}\) 为邻边的平行四边形面积。

- **已知条件**：\(\underline{a} // \underline{b}\)，\(\underline{c} = (1, 2, 1)^T\)。
- **思路提示**：列 \(\underline{a}\times\underline{b} = \underline{0}\) 令三个分量全为零解出 \(m, n\)，再算 \(|\underline{a}\times\underline{c}|\)。
- **审题线索**：列 \(\underline{a}\times\underline{b} = \underline{0}\) 令三个分量全为零解出 \(m, n\)，再算 \(|\underline{a}\times\underline{c}|\)。
- **解题策略**：利用外积为零求平行参数，再计算外积模长。
- **原理依据**：\(\underline{a} // \underline{b} \iff \underline{a}\times\underline{b} = \underline{0}\) 与平行四边形面积公式。
- **规范解答步骤**：
  1. 因 \(\underline{a} // \underline{b}\)，故 \(\underline{a}\times\underline{b} = \begin{vmatrix} \underline{i} & \underline{j} & \underline{k} \\ 2 & -1 & m \\ n & 3 & -6 \end{vmatrix} = (6 - 3m)\underline{i} - (-12 - mn)\underline{j} + (6 + n)\underline{k} = \underline{0}\)。
  2. 由三分量皆为 \(0\)：\(6 - 3m = 0 \implies m = 2\)；\(6 + n = 0 \implies n = -6\)（检验 \(-12 - (2)(-6) = 0\) 成立）。
  3. 得 \(\underline{a} = \begin{pmatrix} 2 \\ -1 \\ 2 \end{pmatrix}\)，计算 \(\underline{a}\times\underline{c} = \begin{vmatrix} \underline{i} & \underline{j} & \underline{k} \\ 2 & -1 & 2 \\ 1 & 2 & 1 \end{vmatrix} = (-1 - 4)\underline{i} - (2 - 2)\underline{j} + (4 + 1)\underline{k} = -5\underline{i} + 5\underline{k}\)。
  4. 所求平行四边形面积 \(= |\underline{a}\times\underline{c}| = \sqrt{(-5)^2 + 0^2 + 5^2} = \sqrt{50} = 5\sqrt{2}\)。
- **标准答案**：\(m = 2,\; n = -6\)；平行四边形面积为 \(5\sqrt{2}\)
- **采分点参考**：
  - 令 \(\underline{a}\times\underline{b} = \underline{0}\) 正确解得 \(m = 2, n = -6\)（2分）
  - 算对 \(\underline{a}\times\underline{c} = -5\underline{i}+5\underline{k}\) 及面积 \(5\sqrt{2}\)（3分）
- **验算校核**：平行比例验证：\(\frac{2}{-6} = \frac{-1}{3} = \frac{2}{-6} = -\frac{1}{3}\)，确为反向平行。
- **失分警示**：如果按成比例 \(\underline{b} = k\underline{a}\) 来算，结果相同；但若题干指定“利用外积为零”，务必写出三阶行列式步骤。

### 07 考前 60 秒速记
- 外积 \(\underline{a}\times\underline{b}\) 是同时垂直于 \(\underline{a}\) 与 \(\underline{b}\) 的**向量**，算完立刻点乘原向量验正交；\(\underline{j}\) 项带负号！
- \(\underline{b}\times\underline{a} = -(\underline{a}\times\underline{b})\)；\(\underline{a} // \underline{b} \iff \underline{a}\times\underline{b} = \underline{0}\)。
- 平行四边形面积 \(|\overrightarrow{PQ}\times\overrightarrow{PS}|\)；三角形面积 \(\frac{1}{2}|\overrightarrow{AB}\times\overrightarrow{AC}|\)。

### 08 本节通关自检与教材知识库溯源
#### 本节通关快测
计算外积 \(\begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix} \times \begin{pmatrix} 3 \\ 0 \\ 2 \end{pmatrix}\)。

- **规范解答步骤**：
  1. \((2\cdot 2 - (-1)\cdot 0)\underline{i} - (1\cdot 2 - (-1)\cdot 3)\underline{j} + (1\cdot 0 - 2\cdot 3)\underline{k}\)。
  2. 化简得 \(4\underline{i} - 5\underline{j} - 6\underline{k}\)（或列向量 \(\begin{pmatrix} 4 \\ -5 \\ -6 \end{pmatrix}\)）。
- **标准答案**：\(4\underline{i} - 5\underline{j} - 6\underline{k}\)
- **采分点参考**：
  - 正确展开二阶余子式并带 \(\underline{j}\) 负号（1分）
  - 算对 \(4\underline{i} - 5\underline{j} - 6\underline{k}\)（1分）

#### 关联教材知识库条目
- **[高数三 高三下 P127–132] 向量的外积（三阶行列式、右手定则与面积）**（公式 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高三上·下册））
  - 核心内容：利用三阶行列式定义向量外积 \(\underline{a}\times\underline{b}\)，掌握其同时垂直于两向量、反交换律、右手定则、外积为零判平行，以及平行四边形面积 \(|\overrightarrow{PQ}\times\overrightarrow{PS}|\) 与三角形面积公式。
  $$
  \underline{a}\times\underline{b} = \begin{vmatrix} \underline{i} & \underline{j} & \underline{k} \\ a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \end{vmatrix}, \quad |\underline{a}\times\underline{b}| = |\underline{a}||\underline{b}|\sin\theta, \quad S_{PQRS} = |\overrightarrow{PQ}\times\overrightarrow{PS}|, \quad S_{\triangle ABC} = \frac{1}{2}|\overrightarrow{AB}\times\overrightarrow{AC}|
  $$
  - 要点：展开三阶行列式时 \(\underline{j}\) 分量前务必加负号；可用 \(\underline{a}\cdot(\underline{a}\times\underline{b}) = 0\) 秒验对错。
  - 要点：反交换律 \(\underline{b}\times\underline{a} = -(\underline{a}\times\underline{b})\)；非零向量平行 \(\iff \underline{a}\times\underline{b} = \underline{0}\)。
  - 要点：求面积必须取共起点的两条邻边作外积，且三角形别忘乘以 \(\frac{1}{2}\)。
  - 标签：向量外积、三阶行列式、右手定则、平行四边形面积

---
## 35.5 空间中的直线与平面方程式（高三下 P132–145）

### 01 考纲与教材锚点
- **教材页码**：高三下 P132–145
- **考纲条目**：直线参数方程式与消参对称式、平面点法式与标量方程式 ax+by+cz=d、三点/线点定平面、平行垂直判定、两平面消元交线、线面交点、三平面交点与四点共面
- **适用大考**：校内预试 (pre_exam)、毕业考 (sem2_final)、UEC 统考 (uec)
- **考频权重**：🔥 压轴必考综合大节（线面/面面综合应用几乎独占 Paper 2 一道大题）
- **核心术语**：方向向量 (Direction Vector) · 参数方程式 (Parametric Equation) · 对称式 (Symmetric Form) · 法向量 (Normal Vector) · 四点共面 (Coplanar Points)
- **前置基础**：
  - 空间向量内积正交条件与外积三阶行列式计算
  - 三元一次线性方程组消元法
- **学习目标**：
  - 能由“定点 \(P_0\) + 方向向量 \(\underline{v}\)”写出空间直线的参数方程式与消参对称式（注意零分量不可作分母），并判定点是否在线上
  - 掌握平面法向量 \(\underline{n}\) 与标量方程 \(ax + by + cz = d\)，能熟练求解点法式、不共线三点平面与“一线一点”平面
  - 掌握平面平行/垂直判别、直线与平面交点、三平面交点、四点共面检验，以及教材标准“消元设参法”求两平面交线

### 02 核心概念、实验与对照表
#### [核心定义] 空间直线的参数方程式与消参对称式（高三下 P132–137）
过空间定点 \(P_0(x_0, y_0, z_0)\) 且平行于非零**方向向量** \(\underline{v} = \begin{pmatrix} v_1 \\ v_2 \\ v_3 \end{pmatrix}\) 的直线 \(L\)，其上任一点 \(P(x, y, z)\) 满足 \(\overrightarrow{P_0 P} = t\underline{v}\)（\(t \in \boldsymbol{R}\) 为参数），从而得直线**参数方程式**：\(\begin{cases} x = x_0 + t v_1 \\ y = y_0 + t v_2 \\ z = z_0 + t v_3 \end{cases}\)。**注意直线的参数式不是唯一的**（更换起点或将方向向量放缩均可）。

当且仅当三个分量 \(v_1, v_2, v_3\) **都不等于 \(0\)** 时，消去参数 \(t\) 得对称式：\(\frac{x - x_0}{v_1} = \frac{y - y_0}{v_2} = \frac{z - z_0}{v_3}\)。若某分量为 \(0\)（如 \(v_2 = 0\)），则**绝不能除以 \(0\)**，须保留参数式或联立 \(y = y_0\)。

判定点 \(Q\) 是否在直线 \(L\) 上有两种教材标准方法：法一把 \(Q\) 坐标代入参数式，检查三个方程解出的参数 \(t\) 是否完全一致；法二检验向量 \(\overrightarrow{P_0 Q} // \underline{v}\)。

> **核心提炼**：从对称式读取方向向量前，务必先确认分子 \(x, y, z\) 的系数全部是 \(+1\)！例如 \(\frac{2 - y}{3}\) 必须改写为 \(\frac{y - 2}{-3}\)，方向分量是 \(-3\) 而非 \(+3\)！

#### [微观本质] 空间平面方程 \(ax + by + cz = d\)、线面位置与交线消元法（高三下 P137–145）
垂直于平面内所有直线的非零向量称为**法向量** \(\underline{n} = \begin{pmatrix} a \\ b \\ c \end{pmatrix}\)。由 \(\underline{n}\cdot\overrightarrow{P_0 P} = 0\) 得平面点法式 \(a(x - x_0) + b(y - y_0) + c(z - z_0) = 0\)，整理为标量形式 **\(ax + by + cz = d\)**（其中 \(a, b, c\) 不全为 \(0\)，且直接给出法向量 \(\underline{n} = \begin{pmatrix} a \\ b \\ c \end{pmatrix}\)）。特殊平面如 \(xy\) 平面 \(z = 0\)，平行于 \(xz\) 平面为 \(y = d\)。

求平面法向量的两大几何途径：① **过不共线三点 \(A, B, C\)**：取 \(\underline{n} = \overrightarrow{AB}\times\overrightarrow{AC}\)；② **含直线 \(L\) 及线外一点 \(P\)**：在 \(L\) 上任取一点 \(Q\)（如令 \(t=0\)），取 \(\underline{n} = \underline{v}\times\overrightarrow{QP}\)。位置判别：两平面平行 \(\iff \underline{n}_1 // \underline{n}_2\)（分量成比例）；两平面垂直 \(\iff \underline{n}_1\cdot\underline{n}_2 = 0\)。

交点、交线与共面标准动作（严守 2025 版教材方法）：① **线面交点**：将直线转为参数式代入平面解出 \(t\)；② **两平面交线**：联立两平面方程消去一个未知数（如消去 \(x\)），再设 \(z = t\) 写出参数式（教材不用 \(\underline{n}_1\times\underline{n}_2\)）；③ **三平面交点**：联立三元一次方程组；④ **四点共面**：由三点定平面，再代入第四点检验是否满足。（注：本册不教点面距、异面直线距、线面角、二面角及截距式。）

> **核心提炼**：求直线或平面位置关系时，先在草稿纸画个“小矢量箭头”：方向向量 \(\underline{v}\) 沿线躺着，法向量 \(\underline{n}\) 垂直平面立着——线面平行时两人反而垂直（\(\underline{v}\cdot\underline{n}=0\)）！

#### [对比速览] 空间直线与平面题型 → 第一步动作触发器速查表（35.5）（高三下 P132–145）
遇到空间线面综合大题时，按题干构型立刻锁定法向量/方向向量来源：

| 题目构型 | 核心向量 / 关键动作 | 常见陷阱 |
| --- | --- | --- |
| 求过两点 \(P, Q\) 的直线 | 取 \(\underline{v} = \overrightarrow{PQ}\)，过 \(P\) 写参数式 | 某个分量 \(v_i=0\) 时硬写对称式 \(/0\) |
| 求过三点 \(A, B, C\) 的平面 / 四点共面 | 算 \(\underline{n} = \overrightarrow{AB}\times\overrightarrow{AC}\) 代入点 \(A\) 得方程（再验第四点） | 外积算错 \(\underline{j}\) 负号导致平面错误 |
| 求含直线 \(L\) 与线外一点 \(P\) 的平面 | 在 \(L\) 上取 \(t=0\) 得 \(Q\)，算 \(\underline{n} = \underline{v}\times\overrightarrow{QP}\) | 误把直线方向向量 \(\underline{v}\) 直接当平面法向量 |
| 求过 \(P_0\) 且垂直于已知平面的直线 | 已知平面法向量 \(\underline{n}\) 直接充当直线方向向量 \(\underline{v}\) | 过度复杂化再去乱找两个向量叉乘 |
| 求两平面交线 / 线面交点 | 交线：消去 \(x\) 后设 \(z = t\) 得参数式；交点：参数式代平面解 \(t\) | 直接套对称式分子求交线忘化 \(x,y,z\) 系数为 \(+1\) |

> **核心提炼**：消元设参法求两平面交线极稳：先消去一个未知数得二元关系，再令 \(z = t\)（若系数合适亦可设 \(y = t\)），最后代回另一平面求其余两坐标！

### 03 图表说明与必背公式卡
#### 图表说明
- **空间直线方向向量参数对称式与平面法向量位置关系图**（高三下 P133–144）
  - 图注：图 35.2 空间直线参数/对称式（左）与空间平面法向量及交点/交线模型（右）
  - 图像路径：`assets/fig/v2/math35-3d-line-plane-equations.svg`

#### 必背公式与方程式
##### 空间直线参数方程式与消参对称式（高三下 P133–134）

$$
\begin{cases} x = x_0 + t v_1 \\ y = y_0 + t v_2 \\ z = z_0 + t v_3 \end{cases} \; (t \in \boldsymbol{R}), \qquad \frac{x - x_0}{v_1} = \frac{y - y_0}{v_2} = \frac{z - z_0}{v_3} \; (v_1, v_2, v_3 \ne 0)
$$

- **文字表述**：过定点 P₀ 且方向向量为 v 的直线参数方程及三方向分量皆非零时的对称式。
- **适用条件与单位**：方向向量 \(\underline{v} = (v_1, v_2, v_3)^T \ne \underline{0}\)；对称式仅在 \(v_1, v_2, v_3\) 全不为 \(0\) 时成立。
- **考场提醒**：同一条直线的参数方程式不唯一；若 \(v_1 = 0\) 而 \(v_2, v_3 \ne 0\)，可写为参数式或 \(x = x_0,\; \frac{y-y_0}{v_2}=\frac{z-z_0}{v_3}\)。

##### 空间平面点法式与标量方程式（高三下 P138–141）

$$
a(x - x_0) + b(y - y_0) + c(z - z_0) = 0 \iff ax + by + cz = d \quad (d = a x_0 + b y_0 + c z_0)
$$

- **文字表述**：过定点 P₀ 且法向量为 n = (a, b, c)ᵀ 的平面方程式。
- **适用条件与单位**：法向量 \(\underline{n} = (a, b, c)^T \ne \underline{0}\)（即 \(a, b, c\) 不全为 \(0\)）。
- **考场提醒**：缺某变量（如 \(3x + 2y = 5\) 缺 \(z\)）时法向量 \(z\) 分量为 \(0\)，表示该平面平行于 \(z\) 轴。

### 04 高频陷阱与避坑辨析
#### 误区一：方向向量含零分量强写对称式，或分子符号倒置未先化为 \(+1\)
- **典型错解**：过点 \((1, 2, 3)\) 方向向量 \((2, 0, -1)^T\) 写成 \(\frac{x-1}{2} = \frac{y-2}{0} = \frac{z-3}{-1}\)；或从 \(\frac{2-y}{1}\) 直接读取方向分量为 \(+1\)。
- **病因诊断**：数学中分母绝不能为 \(0\)；且对称式 \(\frac{y-y_0}{v_2}\) 要求分子必须是 \(+y\) 减常数。
- **正解规范**：遇零分量保留参数式 \(x = 1 + 2t,\; y = 2,\; z = 3 - t\)；遇 \(\frac{2 - y}{1}\) 先上下同乘 \(-1\) 改写为 \(\frac{y - 2}{-1}\) 再读方向分量 \(-1\)。
- **自检口诀**：每次读对称式前，把三个分子上的 \(x, y, z\) 前系数圈出来，确认全部为 \(+1\) 才读分母！

#### 误区二：把“直线方向向量”和“平面法向量”的垂直平行关系彻底弄反
- **典型错解**：题目求“过点 \(P\) 且平行于已知平面 \(2x - y + 3z = 4\) 的直线”或求“线面平行条件”时，误令 \(\underline{v} // \underline{n}\)。
- **病因诊断**：平面法向量 \(\underline{n}\) 本身就**垂直于**该平面！因此直线**垂直于**平面时才 \(\underline{v} // \underline{n}\)；直线**平行于**平面时，\(\underline{v}\) 反而是垂直于 \(\underline{n}\)（即 \(\underline{v}\cdot\underline{n} = 0\)）。
- **正解规范**：垂直平面找方向向量直接取 \(\underline{v} = \underline{n}\)；线面平行检验或列式用 \(\underline{v}\cdot\underline{n} = 0\)。
- **自检口诀**：遇到线与面关系，用一支笔垂直立在桌面上当 \(\underline{n}\)，另一支笔当直线 \(\underline{v}\)，比划 1 秒零出错！

### 05 阶梯典例精讲
#### 例题 35.9 · 求过不共线三点的平面方程并检验第四点是否共面（L2 三点平面与共面）
已知空间三点 \(A(1, 0, -1)\)、\(B(2, 3, 1)\)、\(C(0, 1, 2)\)，求过 \(A, B, C\) 三点的平面方程式，并判断点 \(D(3, 2, 1)\) 是否与 \(A, B, C\) 共面。（教材例题 20 与习题 35.5c Q5 同型）

- **已知条件**：\(A(1,0,-1),\; B(2,3,1),\; C(0,1,2),\; D(3,2,1)\)。
- **审题线索**：
  - 先求 \(\overrightarrow{AB}\) 与 \(\overrightarrow{AC}\)，用外积算出平面法向量 \(\underline{n}\)
  - 写出平面方程后，将点 \(D(3, 2, 1)\) 代入左右两边比较
- **解题策略**：外积定法向量 \(\to\) 点法式写平面方程 \(\to\) 代入第四点检验。
- **原理依据**：外积正交性、平面点法式与四点共面判定。
- **规范解答步骤**：
  1. \(\overrightarrow{AB} = \begin{pmatrix} 1 \\ 3 \\ 2 \end{pmatrix}\)，\(\overrightarrow{AC} = \begin{pmatrix} -1 \\ 1 \\ 3 \end{pmatrix}\)。
  2. 法向量 \(\underline{n} = \overrightarrow{AB}\times\overrightarrow{AC} = (9 - 2)\underline{i} - (3 + 2)\underline{j} + (1 + 3)\underline{k} = \begin{pmatrix} 7 \\ -5 \\ 4 \end{pmatrix}\)。
  3. 代入点 \(A(1, 0, -1)\) 得平面方程：\(7(x - 1) - 5(y - 0) + 4(z + 1) = 0 \implies 7x - 5y + 4z = 3\)。
  4. 检验点 \(D(3, 2, 1)\)：左端 \(= 7(3) - 5(2) + 4(1) = 21 - 10 + 4 = 15 \ne 3\)，故点 \(D\) 与 \(A, B, C\) 不共面。
- **标准答案**：平面方程为 \(7x - 5y + 4z = 3\)；点 \(D\) 与 \(A, B, C\) 不共面。
- **采分点**：
  - 正确算出法向量 \(\underline{n} = (7, -5, 4)^T\)（2分）
  - 求得平面方程 \(7x - 5y + 4z = 3\) 并代点 \(D\) 判出不共面（3分）
- **验算核对**：代入 \(B(2,3,1)\)：\(14 - 15 + 4 = 3\)；代入 \(C(0,1,2)\)：\(0 - 5 + 8 = 3\)，三点皆在平面上。
- **易错提醒**：算完方程 \(7x - 5y + 4z = 3\) 后建议顺手代一次 \(B, C\) 验算，只要全成立即可保证法向量零错误。

#### 例题 35.10 · 求直线与平面交点及消元设参法求两平面交线（L3 线面交点与交线）
(a) 求直线 \(L: \frac{x - 1}{2} = \frac{y + 2}{-1} = \frac{z - 3}{4}\) 与平面 \(2x + y - z = 5\) 的交点（教材例题 24 同型）；(b) 用消元设参法求两平面 \(x - y + 2z = 5\) 与 \(2x - y + z = 7\) 相交直线的参数方程式（教材例题 23 同型）。

- **已知条件**：(a) 对称式直线与平面；(b) 两相交平面方程。
- **审题线索**：
  - (a) 令对称式等于 \(t\) 转为参数式，代入平面解出 \(t\)
  - (b) 联立两式先消去 \(x\) 得出 \(y\) 与 \(z\) 的关系，再令 \(z = t\) 回代求 \(x, y\)
- **解题策略**：严格按教材先化参数式代平面求交点；再消元设 \(z = t\) 求交线参数式。
- **原理依据**：直线参数与对称式互化及消元设参法。
- **规范解答步骤**：
  1. (a) 设 \(\frac{x - 1}{2} = \frac{y + 2}{-1} = \frac{z - 3}{4} = t\)，得直线参数式 \(x = 1 + 2t,\; y = -2 - t,\; z = 3 + 4t\)。
  2. 代入平面方程：\(2(1 + 2t) + (-2 - t) - (3 + 4t) = 5 \implies -t - 3 = 5 \implies t = -8\)。
  3. 回代 \(t = -8\)：\(x = 1 - 16 = -15\)，\(y = -2 - (-8) = 6\)，\(z = 3 + 4(-8) = -29\)，故交点为 \((-15, 6, -29)\)。
  4. (b) 联立 \(\begin{cases} x - y + 2z = 5 & (1) \\ 2x - y + z = 7 & (2) \end{cases}\)。用 \(2\times(1) - (2)\) 消去 \(x\)：\((2x - 2y + 4z) - (2x - y + z) = 10 - 7 \implies -y + 3z = 3 \implies y = -3 + 3z\)。
  5. 将 \(y = -3 + 3z\) 代回 (1)：\(x - (-3 + 3z) + 2z = 5 \implies x - z + 3 = 5 \implies x = 2 + z\)。
  6. 令参数 \(z = t\)（\(t \in \boldsymbol{R}\)），即得交线参数方程式：\(\begin{cases} x = 2 + t \\ y = -3 + 3t \\ z = t \end{cases}\)。
- **标准答案**：(a) \((-15, 6, -29)\)；(b) \(\begin{cases} x = 2 + t \\ y = -3 + 3t \\ z = t \end{cases}\)（\(t \in \boldsymbol{R}\)）。
- **采分点**：
  - (a) 正确化参数式求得 \(t = -8\) 及交点 \((-15, 6, -29)\)（2分）
  - (b) 正确消元并设 \(z = t\) 写出直线参数方程式（3分）
- **验算核对**：检验 (a)：\(2(-15) + 6 - (-29) = -30 + 6 + 29 = 5\)；检验 (b)：代回两平面 \((2+t)-(-3+3t)+2t = 5\) 与 \(2(2+t)-(-3+3t)+t = 7\)，恒成立。
- **易错提醒**：在 (b) 中若忘记先写“令 \(z = t\)”或消元时漏乘右端常数，会导致方向或定点全错。

### 06 四阶实战练习题组
#### 第 1 题（`35.5-p1` · L1 平行平面求参 · Paper 1 选择题 · 选择题）
已知两平面 \(2x - ay + 3z = 7\) 与 \(-4x + 6y - bz = 1\) 互相平行，则 \(a + b\) 的值为（　）（教材例题 25 同型）

- A. \(-9\)
- B. \(3\)
- C. \(9\)
- D. \(-3\)

- **正确选项**：C
- **已知条件**：两平行平面 \(2x - ay + 3z = 7\) 与 \(-4x + 6y - bz = 1\)。
- **思路提示**：两平面平行等价于两法向量平行，即 \(x, y, z\) 系数对应成比例！
- **审题线索**：两平面平行等价于两法向量平行，即 \(x, y, z\) 系数对应成比例！
- **解题策略**：利用法向量分量对应成比例列等式求 \(a, b\)。
- **原理依据**：两平面平行条件 \(\underline{n}_1 // \underline{n}_2\)。
- **规范解答步骤**：
  1. 两法向量为 \(\underline{n}_1 = \begin{pmatrix} 2 \\ -a \\ 3 \end{pmatrix}\) 与 \(\underline{n}_2 = \begin{pmatrix} -4 \\ 6 \\ -b \end{pmatrix}\)。
  2. 由分量成比例：\(\frac{2}{-4} = \frac{-a}{6} = \frac{3}{-b}\)，即比值为 \(-\frac{1}{2}\)。
  3. 解得 \(\frac{-a}{6} = -\frac{1}{2} \implies a = 3\)，\(\frac{3}{-b} = -\frac{1}{2} \implies b = 6\)。
  4. 故 \(a + b = 3 + 6 = 9\)，选 C。
- **标准答案**：C
- **采分点参考**：正确列出分量比例求得 \(a=3, b=6\) 及和为 \(9\)（2分）
- **验算校核**：验证比例 \(2 : (-3) : 3 = (-4) : 6 : (-6)\)，且常数项比 \(7 : 1 \ne -1/2\)，故确为平行不重合。
- **失分警示**：读取系数时容易把负号漏掉，写成 \(\frac{a}{6}\) 或 \(\frac{3}{b}\)。

#### 第 2 题（`35.5-p2` · L2 对称式点在线判定 · Paper 1 选择题 · 选择题）
下列四个点中，位于直线 \(L: \frac{x - 3}{2} = \frac{2 - y}{1} = \frac{z + 1}{-3}\) 上的是（　）

- A. \((5, 3, -4)\)
- B. \((5, 1, -4)\)
- C. \((1, 1, 2)\)
- D. \((3, -2, -1)\)

- **正确选项**：B
- **已知条件**：直线 \(L: \frac{x - 3}{2} = \frac{2 - y}{1} = \frac{z + 1}{-3}\)。
- **思路提示**：直接将各点代入三个分式，或者先把 \(\frac{2 - y}{1}\) 写成 \(\frac{y - 2}{-1}\) 后转化为参数式！
- **审题线索**：直接将各点代入三个分式，或者先把 \(\frac{2 - y}{1}\) 写成 \(\frac{y - 2}{-1}\) 后转化为参数式！
- **解题策略**：规范化对称式转为参数式（或逐点代入验三值相等）。
- **原理依据**：直线对称式与参数式互化及点在线判定。
- **规范解答步骤**：
  1. 改写标准对称式：\(\frac{x - 3}{2} = \frac{y - 2}{-1} = \frac{z + 1}{-3} = t\)，即 \(x = 3 + 2t,\; y = 2 - t,\; z = -1 - 3t\)。
  2. 当 \(t = 1\) 时，得 \(x = 5,\; y = 1,\; z = -4\)，即点 \((5, 1, -4)\) 在直线上，选 B。
- **标准答案**：B
- **采分点参考**：准确处理 \(2-y\) 符号并验证点 \((5,1,-4)\) 选 B（2分）
- **验算校核**：直接代入原式：\(\frac{5-3}{2} = 1\)，\(\frac{2-1}{1} = 1\)，\(\frac{-4+1}{-3} = 1\)，三者全相等！
- **失分警示**：若把 \(2 - y\) 错当成 \(y - 2\)，就会落入陷阱选项 A。

#### 第 3 题（`35.5-p3` · L3 线与点定平面 · Paper 2 规范计算 · 计算题）
求包含直线 \(L: \begin{cases} x = 1 + 2t \\ y = -1 + t \\ z = 2 - t \end{cases}\) 及线外一点 \(P(2, 1, 0)\) 的平面方程式。（教材例题 22 同型）

- **已知条件**：直线 \(L\) 参数式及线外一点 \(P(2, 1, 0)\)。
- **思路提示**：在直线 \(L\) 上令 \(t = 0\) 取出一点 \(Q\)，则直线方向向量 \(\underline{v}\) 与 \(\overrightarrow{QP}\) 均平行于所求平面，取两者的外积作法向量 \(\underline{n}\)！
- **审题线索**：在直线 \(L\) 上令 \(t = 0\) 取出一点 \(Q\)，则直线方向向量 \(\underline{v}\) 与 \(\overrightarrow{QP}\) 均平行于所求平面，取两者的外积作法向量 \(\underline{n}\)！
- **解题策略**：由线上取点 \(Q\) 构造 \(\overrightarrow{QP}\)，再与方向向量 \(\underline{v}\) 外积定法向量。
- **原理依据**：空间直线方向向量与平面法向量垂直性。
- **规范解答步骤**：
  1. 在直线 \(L\) 上令 \(t = 0\) 得定点 \(Q(1, -1, 2)\)，方向向量为 \(\underline{v} = \begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix}\)。
  2. 计算向量 \(\overrightarrow{QP} = \begin{pmatrix} 2 - 1 \\ 1 - (-1) \\ 0 - 2 \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \\ -2 \end{pmatrix}\)。
  3. 求法向量：\(\underline{n} = \underline{v}\times\overrightarrow{QP} = \begin{vmatrix} \underline{i} & \underline{j} & \underline{k} \\ 2 & 1 & -1 \\ 1 & 2 & -2 \end{vmatrix} = (-2 + 2)\underline{i} - (-4 + 1)\underline{j} + (4 - 1)\underline{k} = \begin{pmatrix} 0 \\ 3 \\ 3 \end{pmatrix}\)。
  4. 取简化同向法向量 \(\underline{n}' = \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}\)，代入点 \(P(2, 1, 0)\) 得：\(0(x - 2) + 1(y - 1) + 1(z - 0) = 0 \implies y + z = 1\)。
- **标准答案**：\(y + z = 1\)
- **采分点参考**：
  - 取出 \(Q(1,-1,2)\) 与 \(\underline{v}\) 并算对 \(\overrightarrow{QP}\)（2分）
  - 外积求出法向量并化简平面方程为 \(y + z = 1\)（3分）
- **验算校核**：将直线 \(L\) 任一点代入方程：\(y + z = (-1 + t) + (2 - t) = 1\) 恒成立；代入 \(P(2, 1, 0)\)：\(1 + 0 = 1\) 亦成立。
- **失分警示**：若点 \(P\) 恰好落在直线上则 \(\underline{v}\times\overrightarrow{QP} = \underline{0}\)；且勿误将 \(\underline{v}\) 当作法向量。

#### 第 4 题（`35.5-p4` · L4 共面求参与轴交点 · Paper 2 综合题 · 计算题）
已知空间四点 \(A(1, 1, 0)\)、\(B(2, 0, 1)\)、\(C(0, 2, 1)\)、\(D(3, k, 2)\) 共面。(a) 求实数 \(k\) 的值；(b) 求过 \(A, B, C\) 三点的平面与 \(x\) 轴的交点坐标。（参考教材习题 35.5c Q5, Q8）

- **已知条件**：共面四点 \(A(1,1,0),\; B(2,0,1),\; C(0,2,1),\; D(3,k,2)\)。
- **思路提示**：先由 \(A, B, C\) 三点用外积求平面方程，再分别代入 \(D(3, k, 2)\) 与 \(x\) 轴特点 \((x, 0, 0)\)。
- **审题线索**：先由 \(A, B, C\) 三点用外积求平面方程，再分别代入 \(D(3, k, 2)\) 与 \(x\) 轴特点 \((x, 0, 0)\)。
- **解题策略**：三点外积定平面方程，再代入共面点与坐标轴条件求解。
- **原理依据**：三点定平面、四点共面及 \(x\) 轴特征。
- **规范解答步骤**：
  1. \(\overrightarrow{AB} = \begin{pmatrix} 1 \\ -1 \\ 1 \end{pmatrix}\)，\(\overrightarrow{AC} = \begin{pmatrix} -1 \\ 1 \\ 1 \end{pmatrix}\)。
  2. 法向量 \(\underline{n} = \overrightarrow{AB}\times\overrightarrow{AC} = (-1 - 1)\underline{i} - (1 + 1)\underline{j} + (1 - 1)\underline{k} = \begin{pmatrix} -2 \\ -2 \\ 0 \end{pmatrix}\)。
  3. 取简化法向量 \(\underline{n}' = \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}\)，过点 \(A(1, 1, 0)\) 得平面方程：\(1(x - 1) + 1(y - 1) + 0(z - 0) = 0 \implies x + y = 2\)。
  4. (a) 因 \(D(3, k, 2)\) 共面，代入平面方程：\(3 + k = 2 \implies k = -1\)。
  5. (b) \(x\) 轴上的点满足 \(y = 0,\; z = 0\)，代入 \(x + y = 2\) 得 \(x = 2\)，故交点为 \((2, 0, 0)\)。
- **标准答案**：(a) \(k = -1\)；(b) \((2, 0, 0)\)
- **采分点参考**：
  - 算对法向量并求得平面方程 \(x + y = 2\)（3分）
  - 解出 \(k = -1\) 与 \(x\) 轴交点 \((2, 0, 0)\)（2分）
- **验算校核**：验算 \(A, B, C, D\) 的前两坐标之和：\(1+1=2\)、\(2+0=2\)、\(0+2=2\)、\(3+(-1)=2\)，完全一致。
- **失分警示**：看到平面方程 \(x + y = 2\) 缺了 \(z\) 项时不要慌张，缺 \(z\) 项代表 \(z\) 任意取值且平面平行于 \(z\) 轴。

### 07 考前 60 秒速记
- 直线参数式（不唯一）：\(x=x_0+tv_1,\; y=y_0+tv_2,\; z=z_0+tv_3\)；零分量绝不作对称式分母。
- 平面 \(ax+by+cz=d\) 法向量 \(\underline{n} = (a,b,c)^T\)；三点用 \(\overrightarrow{AB}\times\overrightarrow{AC}\)，线点用 \(\underline{v}\times\overrightarrow{QP}\)。
- 平面平行 \(\underline{n}_1 // \underline{n}_2\)，垂直 \(\underline{n}_1\cdot\underline{n}_2 = 0\)；两平面交线用消元后设 \(z = t\) 求参数式。

### 08 本节通关自检与教材知识库溯源
#### 本节通关快测
求过点 \(A(2, -1, 3)\) 且垂直于平面 \(3x - 2y + z = 8\) 的直线参数方程式。

- **规范解答步骤**：
  1. 已知平面的法向量 \(\underline{n} = \begin{pmatrix} 3 \\ -2 \\ 1 \end{pmatrix}\) 即为所求垂直直线的方向向量 \(\underline{v}\)。
  2. 过点 \(A(2, -1, 3)\) 写参数式：\(\begin{cases} x = 2 + 3t \\ y = -1 - 2t \\ z = 3 + t \end{cases}\)（\(t \in \boldsymbol{R}\)）。
- **标准答案**：\(\begin{cases} x = 2 + 3t \\ y = -1 - 2t \\ z = 3 + t \end{cases}\)（\(t \in \boldsymbol{R}\)）
- **采分点参考**：
  - 识别出方向向量为平面法向量 \((3,-2,1)^T\)（1分）
  - 正确写出参数方程式（1分）

#### 关联教材知识库条目
- **[高数三 高三下 P132–145] 空间直线的参数与对称式及平面标量方程**（公式 · 马来西亚华文独中教科书 · 高中适用 · 高级数学（高三上·下册））
  - 核心内容：由方向向量建立直线参数方程式与消参对称式（方向分量非零），由法向量建立平面方程 \(ax+by+cz=d\)，覆盖三点/线点定平面、平行垂直判定、线面交点、四点共面及消元设参法求两平面交线。
  $$
  \begin{cases} x = x_0 + t v_1 \\ y = y_0 + t v_2 \\ z = z_0 + t v_3 \end{cases}, \qquad \frac{x - x_0}{v_1} = \frac{y - y_0}{v_2} = \frac{z - z_0}{v_3}, \qquad ax + by + cz = d
  $$
  - 要点：直线参数式不唯一；方向向量有零分量时不写对称式；读取对称式前先化分子系数为 \(+1\)。
  - 要点：三点定平面 \(\underline{n} = \overrightarrow{AB}\times\overrightarrow{AC}\)；线点定平面取线上一点 \(Q\) 算 \(\underline{n} = \underline{v}\times\overrightarrow{QP}\)。
  - 要点：两平面平行 \(\underline{n}_1 \parallel \underline{n}_2\)、垂直 \(\underline{n}_1\cdot\underline{n}_2 = 0\)；两平面交线先消元再设 \(z = t\)；四点共面先三点定面再验第四点。
  - 标签：空间直线、参数方程式、平面方程式、法向量、消元设参法、四点共面
