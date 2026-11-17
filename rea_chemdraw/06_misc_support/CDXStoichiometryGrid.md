# 类反汇编规范：`CDXStoichiometryGrid`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXStoichiometryGrid::CDXStoichiometryGrid(int)` | 10 | Medium |
| `CDXStoichiometryGrid::CDXStoichiometryGrid(int)` | 10 | Medium |
| `CDXStoichiometryGrid::CDXStoichiometryGrid(CDXStoichiometryGrid const&)` | 8 | Medium |
| `CDXStoichiometryGrid::CDXStoichiometryGrid(CDXStoichiometryGrid const&)` | 8 | Medium |
| `CDXStoichiometryGrid::Clone() const` | 21 | Medium |
| `CDXStoichiometryGrid::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXStoichiometryGrid::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 1 | Trivial/Inline |
| `CDXStoichiometryGrid::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `CDXStoichiometryGrid::WriteAttributesTo(CDXDataSink&) const` | 1 | Trivial/Inline |
| `CDXStoichiometryGrid::XMLWriteAttributes(XMLDataSink&) const` | 1 | Trivial/Inline |
| `CDXStoichiometryGrid::~CDXStoichiometryGrid()` | 1 | Trivial/Inline |
| `CDXStoichiometryGrid::~CDXStoichiometryGrid()` | 5 | Medium |
| `CDXStoichiometryGrid::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXStoichiometryGrid::Clone() const`

- **符号原名**：`__ZNK20CDXStoichiometryGrid5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000002665a8	stp	x20, x19, [sp, #-0x20]!
00000000002665ac	stp	x29, x30, [sp, #0x10]
00000000002665b0	add	x29, sp, #0x10
00000000002665b4	mov	x20, x0
00000000002665b8	mov	w0, #0x138
00000000002665bc	bl	0x889298 ; symbol stub for: __Znwm
00000000002665c0	mov	x19, x0
00000000002665c4	mov	x1, x20
00000000002665c8	bl	__ZN16CDXGraphicObjectC2ERKS_
00000000002665cc	adrp	x8, 1884 ; 0x9c2000
00000000002665d0	add	x8, x8, #0xf68
00000000002665d4	str	x8, [x19]
00000000002665d8	mov	x0, x19
00000000002665dc	ldp	x29, x30, [sp, #0x10]
00000000002665e0	ldp	x20, x19, [sp], #0x20
00000000002665e4	ret
00000000002665e8	mov	x20, x0
00000000002665ec	mov	x0, x19
00000000002665f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002665f4	mov	x0, x20
00000000002665f8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXStoichiometryGrid::CDXStoichiometryGrid(int)`

- **符号原名**：`__ZN20CDXStoichiometryGridC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
0000000000266518	stp	x29, x30, [sp, #-0x10]!
000000000026651c	mov	x29, sp
0000000000266520	mov	x2, x1
0000000000266524	mov	w1, #0x8022
0000000000266528	bl	__ZN16CDXGraphicObjectC2Eti
000000000026652c	adrp	x8, 1884 ; 0x9c2000
0000000000266530	add	x8, x8, #0xf68
0000000000266534	str	x8, [x0]
0000000000266538	ldp	x29, x30, [sp], #0x10
000000000026653c	ret
```

### `CDXStoichiometryGrid::CDXStoichiometryGrid(int)`

- **符号原名**：`__ZN20CDXStoichiometryGridC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
0000000000266540	stp	x29, x30, [sp, #-0x10]!
0000000000266544	mov	x29, sp
0000000000266548	mov	x2, x1
000000000026654c	mov	w1, #0x8022
0000000000266550	bl	__ZN16CDXGraphicObjectC2Eti
0000000000266554	adrp	x8, 1884 ; 0x9c2000
0000000000266558	add	x8, x8, #0xf68
000000000026655c	str	x8, [x0]
0000000000266560	ldp	x29, x30, [sp], #0x10
0000000000266564	ret
```

### `CDXStoichiometryGrid::CDXStoichiometryGrid(CDXStoichiometryGrid const&)`

- **符号原名**：`__ZN20CDXStoichiometryGridC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
0000000000266568	stp	x29, x30, [sp, #-0x10]!
000000000026656c	mov	x29, sp
0000000000266570	bl	__ZN16CDXGraphicObjectC2ERKS_
0000000000266574	adrp	x8, 1884 ; 0x9c2000
0000000000266578	add	x8, x8, #0xf68
000000000026657c	str	x8, [x0]
0000000000266580	ldp	x29, x30, [sp], #0x10
0000000000266584	ret
```

### `CDXStoichiometryGrid::CDXStoichiometryGrid(CDXStoichiometryGrid const&)`

- **符号原名**：`__ZN20CDXStoichiometryGridC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
0000000000266588	stp	x29, x30, [sp, #-0x10]!
000000000026658c	mov	x29, sp
0000000000266590	bl	__ZN16CDXGraphicObjectC2ERKS_
0000000000266594	adrp	x8, 1884 ; 0x9c2000
0000000000266598	add	x8, x8, #0xf68
000000000026659c	str	x8, [x0]
00000000002665a0	ldp	x29, x30, [sp], #0x10
00000000002665a4	ret
```

### `CDXStoichiometryGrid::~CDXStoichiometryGrid()`

- **符号原名**：`__ZN20CDXStoichiometryGridD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000267484	stp	x29, x30, [sp, #-0x10]!
0000000000267488	mov	x29, sp
000000000026748c	bl	__ZN16CDXGraphicObjectD2Ev
0000000000267490	ldp	x29, x30, [sp], #0x10
0000000000267494	b	0x889280 ; symbol stub for: __ZdlPv
```

