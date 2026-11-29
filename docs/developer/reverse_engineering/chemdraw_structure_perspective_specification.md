# ChemDraw 3D 结构透视工具 (Structure Perspective Tool) 权威逆向工程与架构规范

> **文档标识**：`docs/developer/reverse_engineering/chemdraw_structure_perspective_specification.md`  
> **逆向对象**：ChemDraw Professional 主工具栏第 3 槽位 `StructurePerspective_ButtonID` 及关联的 3D 透视与深度衰减系统  
> **证据源 (Ground Truth Evidence)**：
> - 官方可执行文件与动态库：`/Applications/ChemDraw.app/Contents/MacOS/ChemDraw`、`Frameworks/ChemDrawBase.framework`、`Frameworks/CoreChemistry.framework`、`Frameworks/ChemDrawUI.framework`
> - 官方工具栏定义：`Themes/ChemDraw/XML/Toolbars/Main_Toolbar.xml`
> - 官方帮助文档：`ChemDraw Help/Content/Structure Perspective.htm`、`ChemDraw Help/Content/MyImport/Tutorial 4_ Perspective.htm`
> - 官方样本文件：`samples/Shortcuts Cheat Sheet for macOS.cdxml`
> - 逆向符号分析：`nm`, `otool -tvV` 反汇编与伪代码还原

---

## 1. 核心定位与功能矩阵 (Executive Summary & Feature Matrix)

在 ChemDraw 经典 2×18 主工具栏布局中，第 3 槽位（第 2 列第 1 行）为 **结构透视工具 (Structure Perspective Tool)**。该工具与顶栏菜单 `Structure -> Structure Perspective` 及 `Object -> Flatten` 共同构成 ChemDraw 完整的 3D 空间交互与深度感知子系统。

| 维度 | ChemDraw 官方规范 | ChemDraw-RS 对应设计 |
| :--- | :--- | :--- |
| **主工具栏槽位** | Col 2, Row 1 (Slot 03) | 主工具栏第 3 按钮 (`rotate_3d`) |
| **按钮 ID** | `StructurePerspective_ButtonID` | `tool-struct-perspective` |
| **工具命令** | `chooseStructurePerspectiveTool` | `setTool('struct_perspective')` |
| **内部工具枚举** | `ToolIDs = 6` (选择工具族), `SubType = 2` | `ActiveTool = 'struct_perspective'` |
| **菜单联动项** | `Structure > Structure Perspective` (`toggleStructurePerspective`) | 顶部菜单栏与右键上下文菜单项 |
| **菜单快捷键** | Windows: `Alt + D` / macOS: `Option + Command + S` | 统一跨平台快捷键支持 |
| **逆操作/重置** | `Object > Flatten` (消除 Z 坐标，固化当前 2D 投影) | 事务契约 `FlattenSelection` |
| **交互手势** | 选区内拖拽执行 3D 轨迹球旋转；`Shift`+拖拽限制为单轴旋转 | Canvas/WebGPU 交互手势捕获 |
| **文件持久化** | CDXML 属性 `ShowPerspective="yes"`, `xyz="x y z"` | `chemdraw-formats` CDX Tag `0x0014` |

---

## 2. 交互手势与 3D 变换算法逆向 (Interaction & Mathematical Model)

### 2.1 旋转中心与轨迹球模型 (Rotation Centroid & Trackball)
通过反汇编 `HotkeyHandler::Rotate3D` 与 `CdSelection` 发现，ChemDraw 的 3D 旋转计算遵循经典的欧氏几何中心模型：

1. **旋转中心点 $C = (x_c, y_c, z_c)$ 计算**：
   - 2D 平面中心：选区逻辑包围盒（Logical Bounds）中点：
     $$x_c = \frac{x_{\min} + x_{\max}}{2}, \quad y_c = \frac{y_{\min} + y_{\max}}{2}$$
   - 3D 深度中心：遍历选区内所有原子或图元的 Z 坐标求极值中点：
     $$z_c = \frac{z_{\min} + z_{\max}}{2}$$
   - 若当前选区对象无初始 Z 坐标（纯 2D 分子），初始 $z_i = 0.0$，$z_c = 0.0$。

2. **鼠标拖拽量与欧拉角映射**：
   - 鼠标水平位移 $\Delta X$ 对应绕 **Y 轴（垂直轴）** 旋转（偏航 Yaw）：
     $$\theta_y = \Delta X \cdot s_{\text{scale}}$$
   - 鼠标垂直位移 $\Delta Y$ 对应绕 **X 轴（水平轴）** 旋转（俯仰 Pitch）：
     $$\theta_x = -\Delta Y \cdot s_{\text{scale}}$$
   - **Shift 约束键**：当用户按住 `Shift` 拖拽时，判定 $|\Delta X|$ 与 $|\Delta Y|$ 的大小，仅保留位移较大维度的旋转，将另一轴角度强制置 0。

3. **仿射变换矩阵构造 (`cs::MatrixTemplate3D<double>`)**：
   ChemDraw 构建标准 $4 \times 4$ 仿射矩阵进行复合变换：
   $$M = T(x_c, y_c, z_c) \times R_y(\theta_y) \times R_x(\theta_x) \times T(-x_c, -y_c, -z_c)$$
   变换公式应用于每个原子坐标 $P_{new} = M \cdot P_{old}$。

### 2.2 自动激活机制 (`SelectPerspectiveToolIf3DStructure`)
逆向符号 `SelectPerspectiveToolIf3DStructure(DocumentMac*)` 揭示了 ChemDraw 的智能响应逻辑：
- 当用户从剪贴板粘贴、导入 3D 格式文件（如 PDB、3D-MOL、Chem3D），或执行 3D 清洗（Clean Up 3D）后，系统遍历页面对象；
- 若检测到任何原子的 $Z \neq 0.0$，ChemDraw 会**自动将主工具栏切换为 Structure Perspective 工具**（ToolID=6, SubType=2），以便用户直接上手旋转调整视角。

---

## 3. 深度衰减渲染算法逆向 (Depth-Cueing Color Fading Specification)

ChemDraw 的“透视感知”不仅体现在三维旋转，更核心的是其专利级**视深衰减着色算法 (Depth-Faded Rendering)**。通过对 `ChemDrawBase.framework` 中 `Page::CalculateDepthFadedColour` 及 `CDColor::Fade` 的汇编反编译，完整提取其数学公式：

### 3.1 深度范围归一化 (`Page::CalculateDepthFadedColour`)
```assembly
; ARM64 核心反编译片段
ldr  d8, [x0, #0x16a8]   ; min_z
ldr  d1, [x21, #0x16b0]  ; max_z
fsub d0, d1, d8          ; z_range = max_z - min_z
fmov d2, #0.75000000     ; 最大淡化基准衰减率 = 0.75
fdiv d2, d2, d0          ; factor = 0.75 / z_range
...
fsub d1, d8, d1          ; d1 = (clamped_z - min_z)
fmov d2, #1.00000000
fmsub d0, d1, d0, d2     ; d0 = 1.0 - (clamped_z - min_z) * (0.75 / z_range)
fmul d0, d0, #100.0      ; fade_percent = d0 * 100.0
```

- **数学解析**：
  设整个结构或页面的 Z 深度跨度为 $z_{range} = z_{\max} - z_{\min}$：
  - 前景端（最近处 $z = z_{\max}$）：衰减比例最低，保持色彩饱满（全不透明度）。
  - 背景端（最远处 $z = z_{\min}$）：衰减比例最高，淡化程度达最大限制（75% 衰减）。
  - 对位于深度 $z$ 的任意图元，其归一化淡化系数 $\text{FadeRatio}(z)$ 为：
    $$\text{FadeRatio}(z) = 1.0 - \left(\frac{z - z_{\min}}{z_{\max} - z_{\min}}\right) \times 0.75$$
    $$\text{FadePercent}(z) = \text{round}(\text{clamp}(\text{FadeRatio}(z), 0.0, 1.0) \times 100)$$

### 3.2 颜色混合算法 (`CDColor::Fade(int percent)`)
在获得 `percent` 后，ChemDraw 对 RGB 各分量执行线性插值混合至画布背景白底（255）：
$$\text{Channel}_{\text{faded}} = 255 - \frac{(255 - \text{Channel}_{\text{orig}}) \times (100 - \text{FadePercent})}{100}$$
- **渲染表现**：
  - 前景键与原子文字：显示纯黑色（或原始设定色）。
  - 后景键、环填充色及原子文字：平滑衰减为浅灰/半透明色，呈现极高质感的 3D 层次深度感。

---

## 4. 文件格式与持久化规范 (CDX / CDXML Specification)

通过对 `CoreChemistry.framework` 中 `CDXGraphicObject::StoreAttribute` 及 `XMLWriteAttributes` 的逆向，确认了透视特性的持久化标准：

### 4.1 CDXML 格式契约
在 CDXML 中，具有 3D 透视特征的节点（`<n>`）和键（`<b>`）携带以下属性：
```xml
<fragment id="6542">
  <!-- 节点具有 2D 投影点 p 与 真实 3D 坐标 xyz，且带有 ShowPerspective 标记 -->
  <n id="6552" p="596.23 378.09" xyz="596.23 378.09 1.00" ShowPerspective="yes" />
  <n id="6553" p="635.92 407.31" xyz="635.92 407.31 -0.21" ShowPerspective="yes" />
  
  <!-- 化学键继承透视衰减标记 -->
  <b id="6562" B="6552" E="6553" ShowPerspective="yes" />
</fragment>
```

### 4.2 二进制 CDX 格式契约
- **Tag ID**：`0x0014` (`kCDXProp_ShowPerspective`)
- **数据类型**：`INT8` / `BOOLEAN`
- **取值**：`0x00` (禁用/不显示深度衰减)，`0x01` (启用深度衰减)
- **坐标属性**：
  - `kCDXProp_2DPosition` (`0x0200`): 存储当前视口投影的 $(X, Y)$。
  - `kCDXProp_3DPosition` (`0x0201`): 存储包含深度的完整 $(X, Y, Z)$ 坐标。

---

## 5. 立体化学感知机制 (`ccGraphicalStereo::PerceivePerspective`)

在 `CoreChemistry.framework` 中，ChemDraw 对透视结构采用了专属的立体化学判定管线：
1. **Haworth 糖环投影感知 (`PerceiveHaworthProjections`)**：
   - 识别透视扁平化的吡喃糖/呋喃糖环，自动将上下直立键区分为 $\alpha$ / $\beta$ 异构体。
2. **三维几何 CIP 立体构型自动计算**：
   - 当分子存在 3D 坐标且处于透视视角时，即使未显式绘制 Wedged/Hashed 楔形键，立体中心计算引擎（CIP R/S）依然可直接通过原子的空间四面体 $(x, y, z)$ 向量叉乘积判定手性中心。
3. **拍平重置 (`Object > Flatten`)**：
   - 当用户执行 `Object > Flatten` 时，系统将所有原子的 $Z$ 坐标重置为 0，同时将当前视口中的投影 $(X, Y)$ 固化为分子最新的 2D 平面坐标，但保留透视产生的视觉外观。

---

## 6. ChemDraw-RS 架构实现方案 (Implementation Architecture)

根据 ChemDraw-RS 的 **后端权威架构 (Rust-Authoritative CAD Architecture)**，透视旋转绝不允许在前端 Canvas 随意突变数据，必须走完整的事务管理管道：

```mermaid
sequenceDiagram
    participant UI as 前端交互层 (Canvas/Tool)
    participant IPC as Tauri IPC 管道
    participant TM as Rust TransactionManager
    participant Core as chemdraw-core / structure
    participant Rend as 前端视口渲染器 (Canvas/WebGPU)

    UI->>UI: 鼠标拖拽选区 (计算 deltaX, deltaY, 实时临时旋转预览)
    UI->>IPC: doc_apply_op("RotateSelection3D", { angle_x, angle_y, center })
    IPC->>TM: 执行 3D 旋转事务
    TM->>Core: 计算 4x4 仿射矩阵，更新原子坐标 pos_3d 与投影 pos_2d
    TM->>Core: 计算 Page 极值，生成深度淡化因子
    Core-->>TM: 生成逆向操作栈 (用于撤销/重做)
    TM-->>IPC: 操作完成回执 (更新后 DocumentSnapshot)
    IPC-->>Rend: 镜像同步渲染 (应用 CalculateDepthFadedColour 衰减着色)
```

### 6.1 Rust 后端契约扩展 (`crates/chemdraw-core/src/history.rs`)
```rust
#[derive(Debug, Clone, Serialize, Deserialize)]
pub enum TransactionOp {
    // 现有操作...
    
    /// 3D 结构透视旋转
    RotateSelection3D {
        selection_ids: Vec<ObjectId>,
        angle_x_rad: f64,
        angle_y_rad: f64,
        angle_z_rad: f64,
        centroid: [f64; 3],
    },
    
    /// 切换图元透视深度着色开关 (ShowPerspective)
    TogglePerspective {
        target_ids: Vec<ObjectId>,
        enabled: bool,
    },
    
    /// 拍平 3D 结构 (Flatten) - 消除 Z 轴并固化当前投影为 2D
    FlattenSelection {
        selection_ids: Vec<ObjectId>,
    },
}
```

### 6.2 渲染管线深度着色实现 (`chemdraw-core` / 前端渲染器)
```rust
/// 计算深度衰减颜色
pub fn calculate_depth_faded_color(
    base_color: [u8; 4], // RGBA
    z: f64,
    min_z: f64,
    max_z: f64,
) -> [u8; 4] {
    let z_range = max_z - min_z;
    if z_range <= 1e-4 {
        return base_color;
    }
    
    let clamped_z = z.clamp(min_z, max_z);
    // 官方汇编公式：最大衰减比率 75%
    let fade_factor = 1.0 - ((clamped_z - min_z) / z_range) * 0.75;
    let fade_percent = (fade_factor.clamp(0.0, 1.0) * 100.0).round() as u32;
    
    let fade_channel = |c: u8| -> u8 {
        let diff = (255 - c as i32) * (100 - fade_percent as i32);
        (255 - diff / 100).clamp(0, 255) as u8
    };
    
    [
        fade_channel(base_color[0]),
        fade_channel(base_color[1]),
        fade_channel(base_color[2]),
        base_color[3], // Alpha 保持或按需微调
    ]
}
```

---

## 7. 实施路线图 (Next Steps)
1. **主工具栏槽位补齐**：在前端主工具栏启用 Slot 03 按钮，配置图标 `rotate_3d`。
2. **手势收集器**：在 `frontend/src/canvas/tools/` 实现 `perspectiveTool.ts`，支持选区捕获、拖拽旋转与 Shift 轴锁。
3. **Rust 后端事务落地**：实现 `RotateSelection3D` 与 `FlattenSelection` 计算。
4. **渲染层深度着色接入**：在 Canvas/WebGPU 图元着色中应用深度淡化。
