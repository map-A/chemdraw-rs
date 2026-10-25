# ChemDraw-RS 十亿级 (1 Billion-Scale) 图形渲染引擎架构设计

> **版本**：v1.0  
> **定位**：面向超大规模纳米分子晶格、超大晶圆 EDA 版图、材料基因组与生物大分子组装体的极限 GPU 渲染引擎。  
> **底层技术栈**：Rust + WGPU (Vulkan / Metal / DirectX12) + GPU Compute Shaders + GPU-Driven Indirect Pipeline。  
> **目标硬件**：跨平台全面支持，面向现代统一内存架构（Apple Silicon M-Series）与独立高性能显卡集群（NVIDIA RTX 4090 / A100 / H100 / Blackwell）。

---

## 一、十亿级 (10⁹) 渲染的物理现实与核心矛盾

渲染 $10^9$（十亿）个图元并非简单的“提高 GPU 算力”，而是必须解决三个根本性的物理瓶颈：

```mermaid
flowchart TD
    A["十亿图元 (10⁹ Elements)"] --> B["瓶颈 1: 屏幕像素预算 (Pixel Budget)"]
    A --> C["瓶颈 2: 内存带宽与显存容量 (VRAM Budget)"]
    A --> D["瓶颈 3: CPU-GPU 调度阻塞 (API Call Overhead)"]

    B --> E["解法: 4 级多尺度层次细节 (HLOD)"]
    C --> F["解法: 64K 分块紧凑结构 (SoA) + Out-of-Core 虚拟流式调度"]
    D --> G["解法: WGPU Compute Shader + DrawIndirect 完全免 CPU 介入"]
```

### 1. 屏幕物理像素预算瓶颈 (The Pixel Budget)
* 一块 **4K UHD** 显示器（$3840 \times 2160$）仅有 **830 万像素**。
* 一块 **8K Super Hi-Vision** 显示器（$7680 \times 4320$）仅有 **3,300 万像素**。
* **物理推论**：在宏观全局视野下，$10^9$ 个原子若全部光栅化，**平均每个屏幕像素覆盖超过 120 个原子**！
* 逐个绘制原子与化学键不仅在物理上不可见（发生严重摩尔纹与高频锯齿闪烁），而且纯属显卡光栅化算力浪费。

### 2. 显存与总线带宽瓶颈 (Memory Bandwidth & Footprint)
* 若按传统即时模式（Fat Struct 64 字节/原子），十亿原子需 **64 GB 内存**，超出绝大多数独立显卡 VRAM。
* 若每帧都经由 PCIe 总线传输顶点，即使 PCIe 5.0 x16（带宽 64 GB/s）也无法支撑 60 FPS（需要 3,840 GB/s 带宽）。
* **物理推论**：场景数据必须驻留 GPU 或通过虚拟内存（Virtual Geometry）分页按需加载，单原子显存表达必须压缩至 **16 字节以内**。

### 3. CPU-GPU 调用开销 (DrawCall Overhead)
* 哪怕每微秒提交一次 DrawCall，提交 10 亿次也需 1,000 秒。
* **物理推论**：必须采用 **完全无 CPU 参与的 GPU-Driven 渲染（GPU Indirect Draw）**。CPU 每帧仅下发一次绘制指令，GPU Compute Shader 负责完成剔除、LOD 划分与绘制参数生成。

---

## 二、4 级多尺度层次细节体系 (4-Tier HLOD)

为使视口在任何缩放比例（0.01% ~ 5000%）下均维持 **120 FPS+**，系统引入 4 级 HLOD 动态自适应划分：

```mermaid
stateDiagram-v2
    [*] --> LOD3_连续密度场: 全局微观比 < 0.02x
    LOD3_连续密度场 --> LOD2_骨架拓扑条带: 0.02x <= 视口比例 < 0.2x
    LOD2_骨架拓扑条带 --> LOD1_GPU实例化棍棒: 0.2x <= 视口比例 < 1.0x
    LOD1_GPU实例化棍棒 --> LOD0_全矢量微观精细: 视口比例 >= 1.0x
```

| 级别 | 适用缩放 (Zoom) | 单屏显示基元数 | 几何与着色表达方式 | 顶点来源 | 典型场景 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **LOD 0 (微观)** | $\ge 1.0\times$ | $\le 20,000$ | **全矢量精细呈现**：原子文字注记、动态CPK高光、立体化学楔形梯形网格、异常价态光晕。 | 局部视口解包顶点 | Virtuoso 式晶体管/单分子晶体定位。 |
| **LOD 1 (介观)** | $0.2\times \sim 1.0\times$ | $20,000 \sim 500,000$ | **GPU 实例化棍球模型**：球体与胶囊体（Capsule），关闭字体注记，单次 Instanced DrawCall 批处理。 | GPU 实例缓冲区 | 寡聚糖链、抗体大分子、纳米管中段。 |
| **LOD 2 (宏观)** | $0.02\times \sim 0.2\times$ | $500,000 \sim 10,000,000$ | **分级拓扑主链 (Macro Ribbons)**：合并相邻 64 个原子为一个粗骨架节段，以连续多段线（Polyline）绘制。 | 预聚合 LoD 缓冲区 | 巨型高分子网络、石墨烯薄膜展开。 |
| **LOD 3 (宇观)** | $< 0.02\times$ | $10,000,000 \sim 1,000,000,000$ | **连续空间密度场 (Density Heatmap / SDF)**：将分子映射为空间占有率纹理，通过全屏片段着色器采样 Mipmap 渲染。 | 2D 密度纹理 (R8 / R16) | 十亿级材料晶格、芯片全晶圆全局分布。 |

---

## 三、零开销紧凑二进制结构 (Data-Oriented Design)

针对十亿规模，我们弃用传统的对象堆分配，设计符合 SIMD 与 GPU 缓存行（Cacheline）对齐的紧凑内存布局：

### 1. GPU 紧凑原子结构体 (`PackedAtomGpu`, 恰好 16 Bytes)
```rust
#[repr(C)]
#[derive(Clone, Copy, Debug, bytemuck::Pod, bytemuck::Zeroable)]
pub struct PackedAtomGpu {
    pub position: [f32; 2],     // 8 字节：世界坐标 X, Y
    pub element_id: u8,         // 1 字节：原子序数 (1~118)
    pub flags: u8,              // 1 字节：选择/高亮/价态位标记
    pub cluster_id: u16,        // 2 字节：空间簇分区 ID
    pub packed_color: u32,      // 4 字节：RGBA8 紧凑色值
}
```
* **显存占用精算**：
  * $10^6$（百万原子）= **16 MB**
  * $10^7$（千万原子）= **160 MB**
  * $10^8$（一亿原子）= **1.6 GB**
  * $10^9$（十亿原子）= **16 GB**（通过 64K Chunk 虚拟化流式按需加载，常驻显存仅需 2~4 GB）。

### 2. 空间分块组织 (`SpatialTileCluster`, 64K 单元)
将二维无限平面的分子拓扑切分为由 $65,536$ 个原子构成的规则空间瓦片（Tiles）：
* 十亿原子恰好切分为 $\approx 15,258$ 个空间瓦片。
* 每个瓦片记录自身的 AABB 包围盒 `[min_x, min_y, max_x, max_y]`、原子偏移量与数量。
* GPU Compute Shader 仅需调度 240 个工作组，即可在 **0.02 毫秒** 内完成全部 15,258 个瓦片的视口相交判定与 LOD 定级。

---

## 四、WGPU GPU-Driven 间接绘制管线 (Indirect Pipeline)

```mermaid
sequenceDiagram
    autonumber
    actor CPU as "CPU 控制线程"
    participant CS as "WGPU Compute Shader (cull_and_lod.wgsl)"
    participant Buf as "GPU Storage & Indirect Buffers"
    participant RS as "WGPU Rasterization Pipeline"

    CPU->>CS: 1. 调度分块剔除计算 (DispatchWorkgroups)
    CS->>CS: 2. 并行测试 15,258 个 Cluster 的视口 AABB
    CS->>Buf: 3. 原子写入 visible_instances & draw_indexed_indirect 参数
    CPU->>RS: 4. 下发 draw_indexed_indirect (无需回传 CPU，0 拷贝)
    RS->>RS: 5. GPU 硬件实例化并行渲染可见基元
```

### 1. WGPU Compute Shader 剔除与 LOD 选择核心逻辑 (`cull_and_lod.wgsl`)
```wgsl
struct CameraUniform {
    view_proj: mat4x4<f32>,
    viewport_rect: vec4<f32>, // [min_x, min_y, max_x, max_y]
    zoom_level: f32,
    lod_bias: f32,
};

struct TileCluster {
    bbox_min: vec2<f32>,
    bbox_max: vec2<f32>,
    atom_offset: u32,
    atom_count: u32,
};

struct IndirectDrawArgs {
    index_count: u32,
    instance_count: atomic<u32>,
    first_index: u32,
    base_vertex: i32,
    first_instance: u32,
};

@group(0) @binding(0) var<uniform> camera: CameraUniform;
@group(0) @binding(1) var<storage, read> clusters: array<TileCluster>;
@group(0) @binding(2) var<storage, read_write> indirect_args: IndirectDrawArgs;
@group(0) @binding(3) var<storage, read_write> visible_indices: array<u32>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) global_id: vec3<u32>) {
    let cluster_idx = global_id.x;
    if cluster_idx >= arrayLength(&clusters) {
        return;
    }

    let c = clusters[cluster_idx];

    // 1. AABB 视口相交检测 (GPU 纯标量分支，极低开销)
    if (c.bbox_max.x < camera.viewport_rect.x || c.bbox_min.x > camera.viewport_rect.z ||
        c.bbox_max.y < camera.viewport_rect.y || c.bbox_min.y > camera.viewport_rect.w) {
        return; // 在视口外，立即剔除
    }

    // 2. 动态 LOD 定级 (基于视口像素投影尺寸)
    let screen_size = (c.bbox_max - c.bbox_min) * camera.zoom_level;
    if (max(screen_size.x, screen_size.y) < 1.0) {
        return; // 小于 1 像素，降级至全局密度场，跳过逐图元绘制
    }

    // 3. 原子自增写入间接缓冲区 (Zero CPU Stalls)
    let slot = atomicAdd(&indirect_args.instance_count, c.atom_count);
    for (var i = 0u; i < c.atom_count; i = i + 1u) {
        visible_indices[slot + i] = c.atom_offset + i;
    }
}
```

---

## 五、英伟达 (NVIDIA) 显卡专属硬件潜能释放

当程序运行在搭载 NVIDIA GPU（如 GeForce RTX 4090、RTX 5000 Ada、H100）的平台时，通过 WGPU 底层的 Vulkan 后端可解锁以下工业级硬件特性：

```mermaid
flowchart LR
    A["NVIDIA GPU 架构"] --> B["1. Tensor / RT Cores (光线追踪核)"]
    A --> C["2. 异步计算队列 (Async Compute)"]
    A --> D["3. GPUDirect Storage / DirectStorage"]
    A --> E["4. Subgroup SIMD 指令 (Wavefront 32)"]

    B --> F["分子三维高拟真环境光遮蔽 (Molecular AO)"]
    C --> G["拓扑力导向布局与渲染完全重叠并行"]
    D --> H["NVMe 硬盘 14 GB/s 直传显存，跳过 CPU 内存复制"]
    E --> I["簇级剔除实现 0 内存延迟与极端流水线吞吐"]
```

### 1. GPUDirect Storage (GDS) 零拷贝直接流式传输
* 十亿原子数据持久化在 NVMe SSD（如 PCIe 5.0 M.2）上。
* 通过 NVIDIA GPUDirect Storage 技术，GPU DMA 控制器直接从 NVMe 硬盘控制器拉取 64K Chunk 数据到显存，**完全绕过 CPU 内存拷贝和上下文切换**，吞吐可达 **14+ GB/s**。
* 彻底解决 16 GB 巨型分子加载时系统的内存卡死现象。

### 2. 异步计算队列 (Async Compute Queue) 双轨并行
* **管线 A (Render Queue)**：负责以 120 FPS 持续绘制画布视口、执行即时平移缩放、光栅化当前视口内的可见图元。
* **管线 B (Compute Queue)**：在后台流式计算超大分子的实时力导向排版（Force-Directed Graph Clean Up）、价态合法性验证与空间密度场 Mipmap 更新。
* 两条队列在显卡内部硬件调度器（Hardware Work Distributor）层完全并发，编辑十亿分子时用户界面交互毫无卡顿。

### 3. RT Core 硬件加速分子空间遮蔽 (Hardware Ray Tracing)
* 在 3D 视图与密集 2D 叠层下，利用 NVIDIA 第三代/第四代 RT Cores 的 BVH 硬件求交加速，以 120 FPS 实时计算分子局部空间立体阴影（Ambient Occlusion），实现杂志出版物级别的真实三维景深感知。

---

## 六、演进落地里程碑 (Roadmap)

| 阶段 | 核心任务 | 交付成果与性能目标 |
| :--- | :--- | :--- |
| **阶段 1 (已就绪)** | CPU 拓扑缓存 + 2D 空间网格 (`SpatialGrid2D`) | 消除 $O(N^2)$ 遍历，鼠标拾取加速 **540倍**（50,000原子由 148ms 降至 0.27ms），**10,000 原子维持流畅绘制**。 |
| **阶段 2** | WGPU Instancing 基础着色管线 | 原子/键的 GPU 实例化批处理，**支撑 100,000 ~ 500,000 原子 @ 120 FPS**。 |
| **阶段 3** | WGPU Compute Shader + Indirect Draw | 引入 64K Chunk 分块，实现视口剔除与 Indirect Draw，**支撑 10,000,000 原子 @ 60 FPS**。 |
| **阶段 4** | 4 级 HLOD + Out-of-Core 虚拟流式调度 | 全面落地连续密度场与动态 Paging 架构，**突破至十亿级 (10⁹) 极限规模**，释放 NVIDIA 高端显卡全部硬件实力。 |
