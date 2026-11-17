# 类反汇编规范：`TrackingHandlerMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `TrackingHandlerMac::TrackingHandlerMac(Page*, cs::PointTemplate3D<double> const&, bool, bool)` | 9 | Medium |
| `TrackingHandlerMac::TrackingHandlerMac(Page*, cs::PointTemplate3D<double> const&, bool, bool)` | 9 | Medium |
| `TrackingHandlerMac::GetPort() const` | 2 | Trivial/Inline |
| `TrackingHandlerMac::SetPort(CwPortBase*)` | 2 | Trivial/Inline |
| `TrackingHandlerMac::UseWorkBuffer(bool)` | 1 | Trivial/Inline |
| `TrackingHandlerMac::CopyBuffer()` | 1 | Trivial/Inline |
| `TrackingHandlerMac::AutoScroll()` | 2 | Trivial/Inline |
| `TrackingHandlerMac::~TrackingHandlerMac()` | 1 | Trivial/Inline |
| `TrackingHandlerMac::~TrackingHandlerMac()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `TrackingHandlerMac::TrackingHandlerMac(Page*, cs::PointTemplate3D<double> const&, bool, bool)`

- **符号原名**：`__ZN18TrackingHandlerMacC2EP4PageRKN2cs15PointTemplate3DIdEEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000003e1850	stp	x29, x30, [sp, #-0x10]!
00000000003e1854	mov	x29, sp
00000000003e1858	bl	__ZN19TrackingHandlerBaseC2EP4PageRKN2cs15PointTemplate3DIdEEbb
00000000003e185c	adrp	x8, 708 ; 0x6a5000
00000000003e1860	add	x8, x8, #0x58
00000000003e1864	str	x8, [x0]
00000000003e1868	str	xzr, [x0, #0x108]
00000000003e186c	ldp	x29, x30, [sp], #0x10
00000000003e1870	ret
```

### `TrackingHandlerMac::TrackingHandlerMac(Page*, cs::PointTemplate3D<double> const&, bool, bool)`

- **符号原名**：`__ZN18TrackingHandlerMacC1EP4PageRKN2cs15PointTemplate3DIdEEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000003e1874	stp	x29, x30, [sp, #-0x10]!
00000000003e1878	mov	x29, sp
00000000003e187c	bl	__ZN19TrackingHandlerBaseC2EP4PageRKN2cs15PointTemplate3DIdEEbb
00000000003e1880	adrp	x8, 708 ; 0x6a5000
00000000003e1884	add	x8, x8, #0x58
00000000003e1888	str	x8, [x0]
00000000003e188c	str	xzr, [x0, #0x108]
00000000003e1890	ldp	x29, x30, [sp], #0x10
00000000003e1894	ret
```

### `TrackingHandlerMac::~TrackingHandlerMac()`

- **符号原名**：`__ZN18TrackingHandlerMacD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003e18bc	stp	x29, x30, [sp, #-0x10]!
00000000003e18c0	mov	x29, sp
00000000003e18c4	bl	__ZN19TrackingHandlerBaseD2Ev
00000000003e18c8	ldp	x29, x30, [sp], #0x10
00000000003e18cc	b	0x5759a4 ; symbol stub for: __ZdlPv
```

