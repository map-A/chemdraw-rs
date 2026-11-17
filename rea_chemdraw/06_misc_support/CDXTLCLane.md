# 类反汇编规范：`CDXTLCLane`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXTLCLane::CDXTLCLane(int)` | 10 | Medium |
| `CDXTLCLane::CDXTLCLane(int)` | 10 | Medium |
| `CDXTLCLane::CDXTLCLane(CDXTLCLane const&)` | 8 | Medium |
| `CDXTLCLane::CDXTLCLane(CDXTLCLane const&)` | 8 | Medium |
| `CDXTLCLane::Clone() const` | 21 | Medium |
| `CDXTLCLane::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXTLCLane::~CDXTLCLane()` | 1 | Trivial/Inline |
| `CDXTLCLane::~CDXTLCLane()` | 5 | Medium |
| `CDXTLCLane::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXTLCLane::Clone() const`

- **符号原名**：`__ZNK10CDXTLCLane5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000004cd530	stp	x20, x19, [sp, #-0x20]!
00000000004cd534	stp	x29, x30, [sp, #0x10]
00000000004cd538	add	x29, sp, #0x10
00000000004cd53c	mov	x20, x0
00000000004cd540	mov	w0, #0x138
00000000004cd544	bl	0x889298 ; symbol stub for: __Znwm
00000000004cd548	mov	x19, x0
00000000004cd54c	mov	x1, x20
00000000004cd550	bl	__ZN16CDXGraphicObjectC2ERKS_
00000000004cd554	adrp	x8, 1277 ; 0x9ca000
00000000004cd558	add	x8, x8, #0x638
00000000004cd55c	str	x8, [x19]
00000000004cd560	mov	x0, x19
00000000004cd564	ldp	x29, x30, [sp, #0x10]
00000000004cd568	ldp	x20, x19, [sp], #0x20
00000000004cd56c	ret
00000000004cd570	mov	x20, x0
00000000004cd574	mov	x0, x19
00000000004cd578	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004cd57c	mov	x0, x20
00000000004cd580	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXTLCLane::CDXTLCLane(int)`

- **符号原名**：`__ZN10CDXTLCLaneC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000004cd4a0	stp	x29, x30, [sp, #-0x10]!
00000000004cd4a4	mov	x29, sp
00000000004cd4a8	mov	x2, x1
00000000004cd4ac	mov	w1, #0x802f
00000000004cd4b0	bl	__ZN16CDXGraphicObjectC2Eti
00000000004cd4b4	adrp	x8, 1277 ; 0x9ca000
00000000004cd4b8	add	x8, x8, #0x638
00000000004cd4bc	str	x8, [x0]
00000000004cd4c0	ldp	x29, x30, [sp], #0x10
00000000004cd4c4	ret
```

### `CDXTLCLane::CDXTLCLane(int)`

- **符号原名**：`__ZN10CDXTLCLaneC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000004cd4c8	stp	x29, x30, [sp, #-0x10]!
00000000004cd4cc	mov	x29, sp
00000000004cd4d0	mov	x2, x1
00000000004cd4d4	mov	w1, #0x802f
00000000004cd4d8	bl	__ZN16CDXGraphicObjectC2Eti
00000000004cd4dc	adrp	x8, 1277 ; 0x9ca000
00000000004cd4e0	add	x8, x8, #0x638
00000000004cd4e4	str	x8, [x0]
00000000004cd4e8	ldp	x29, x30, [sp], #0x10
00000000004cd4ec	ret
```

### `CDXTLCLane::CDXTLCLane(CDXTLCLane const&)`

- **符号原名**：`__ZN10CDXTLCLaneC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000004cd4f0	stp	x29, x30, [sp, #-0x10]!
00000000004cd4f4	mov	x29, sp
00000000004cd4f8	bl	__ZN16CDXGraphicObjectC2ERKS_
00000000004cd4fc	adrp	x8, 1277 ; 0x9ca000
00000000004cd500	add	x8, x8, #0x638
00000000004cd504	str	x8, [x0]
00000000004cd508	ldp	x29, x30, [sp], #0x10
00000000004cd50c	ret
```

### `CDXTLCLane::CDXTLCLane(CDXTLCLane const&)`

- **符号原名**：`__ZN10CDXTLCLaneC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000004cd510	stp	x29, x30, [sp, #-0x10]!
00000000004cd514	mov	x29, sp
00000000004cd518	bl	__ZN16CDXGraphicObjectC2ERKS_
00000000004cd51c	adrp	x8, 1277 ; 0x9ca000
00000000004cd520	add	x8, x8, #0x638
00000000004cd524	str	x8, [x0]
00000000004cd528	ldp	x29, x30, [sp], #0x10
00000000004cd52c	ret
```

### `CDXTLCLane::~CDXTLCLane()`

- **符号原名**：`__ZN10CDXTLCLaneD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000004cd69c	stp	x29, x30, [sp, #-0x10]!
00000000004cd6a0	mov	x29, sp
00000000004cd6a4	bl	__ZN16CDXGraphicObjectD2Ev
00000000004cd6a8	ldp	x29, x30, [sp], #0x10
00000000004cd6ac	b	0x889280 ; symbol stub for: __ZdlPv
```

